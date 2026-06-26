define([
  'vb/action/actionChain',
  'vb/action/actions',
], (
  ActionChain,
  Actions
) => {
  'use strict';

  class yesButtonActionChain extends ActionChain {

    async run(context) {
      const { $variables } = context;
      debugger;

      /* =====================================================
       * 0️⃣ VALIDATION
       * ===================================================== */
      if (!$variables.selectedCrewId || !$variables.start_date || !$variables.end_date) {
        await Actions.fireNotificationEvent(context, {
          summary: 'ERROR',
          message: 'Please select Crew and Week Date',
          type: 'error'
        });
        return;
      }

      /* =====================================================
       * 1️⃣ CALL ORDS
       * ===================================================== */
      const ordsResp = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getCwk_timesheet_test2',
        uriParams: {
          crew_id: $variables.selectedCrewId,
          start_date: $variables.start_date,
          end_date: $variables.end_date
        }
      });

      if (!ordsResp.ok || !ordsResp.body?.items?.length) {
        await Actions.fireNotificationEvent(context, {
          summary: 'ERROR',
          message: 'No data returned from ORDS',
          type: 'error'
        });
        return;
      }

      /* =====================================================
       * 2️⃣ PARSE json_output (STRING → OBJECT)
       * ===================================================== */
      let jsonOutput = ordsResp.body.items[0].json_output;

      if (typeof jsonOutput === 'string') {
        jsonOutput = JSON.parse(jsonOutput);
      }

      debugger;

      /* =====================================================
       * 3️⃣ PARSE + DEDUP timeRecordEvent
       * ===================================================== */
      const uniqueMap = new Map();

      jsonOutput.timeRecordEvent.forEach(strRow => {

        // 🔴 each item is a STRING → parse it
        const row = JSON.parse(strRow);

        // extract PayrollTimeType (important for OT vs Regular)
        const payrollType =
          (row.timeRecordEventAttribute || [])
            .find(a => a.attributeName === 'PayrollTimeType')
            ?.attributeValue || '';

        // 🔑 Dedup key
        const key =
          row.reporterId + '|' +
          row.assignmentNumber + '|' +
          row.startTime + '|' +
          row.stopTime + '|' +
          payrollType;

        if (!uniqueMap.has(key)) {
          uniqueMap.set(key, row);
        }
      });

      const uniqueEvents = Array.from(uniqueMap.values());

      console.log('Unique events count:', uniqueEvents.length);

      /* =====================================================
       * 4️⃣ BUILD HCM PAYLOAD (CLEAN)
       * ===================================================== */
      const hcmPayload = {
        processInline: jsonOutput.processInline || 'Y',
        processMode: jsonOutput.processMode || 'TIME_SUBMIT',
        timeRecordEvent: []
      };

      uniqueEvents.forEach(row => {
        hcmPayload.timeRecordEvent.push({
          startTime: row.startTime,
          stopTime: row.stopTime,
          reporterIdType: row.reporterIdType || 'PERSON',
          comment: row.comment,
          reporterId: row.reporterId,
          assignmentNumber: row.assignmentNumber,
          measure: Number(row.measure || 0),
          operationType: row.operationType || 'ADD',
          timeRecordEventAttribute: row.timeRecordEventAttribute || []
        });
      });

      console.log('FINAL HCM PAYLOAD:', JSON.stringify(hcmPayload));

      /* =====================================================
       * 5️⃣ POST TO HCM
       * ===================================================== */
      // const hcmResp = await Actions.callRest(context, {
      //   endpoint: 'hcmApi/post11_13_18_05TimeRecordEventRequests',
      //   method: 'POST',
      //   body: hcmPayload
      // });

      const hcmResp = await Actions.callRest(context, {
        endpoint: 'hcmApi/post11_13_18_05TimeRecordEventRequests',
        body: hcmPayload,
      });

      if (!hcmResp.ok) {
        await Actions.fireNotificationEvent(context, {
          summary: 'ERROR',
          message: 'HCM submission failed',
          type: 'error'
        });
        return;
      }

      /* =====================================================
       * 6️⃣ UI STATE UPDATE
       * ===================================================== */
      $variables.currentStatus = 'approve';
      $variables.activeTrainStep = '3';
      $variables.isTableReadonly = true;
     // $variables.showUpdateButton = false;
      $variables.showSubmitButton = false;
      $variables.showApproveRejectButtons = false;

      await Actions.fireNotificationEvent(context, {
        summary: 'Timesheet Approved successfully',
        type: 'confirmation',
        displayMode: 'transient',
      });

      const ojDialog1331449971Close = await Actions.callComponentMethod(context, {
        selector: '#oj-dialog--133144997-1',
        method: 'close',
      });

      // await Actions.callComponentMethod(context, {
      //   selector: '#oj-dialog--133144997-1',
      //   method: 'close'
      // });
    }
  }

  return yesButtonActionChain;
});
