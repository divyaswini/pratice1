define([
  'vb/action/actionChain',
  'vb/action/actions',
], (
  ActionChain,
  Actions
) => {
  'use strict';

  class yesButtonActionChain extends ActionChain {

    /* ==========================================
     * 🔧 HELPER: dd-MM-yyyy → yyyy-MM-dd
     * ========================================== */
    formatToHcmDate(dateStr) {
      if (!dateStr) return null;

      // Example input: 26-01-2026T08:00:00.000-08:00
      const [datePart, timePart] = dateStr.split('T');
      const [dd, MM, yyyy] = datePart.split('-');

      return `${yyyy}-${MM}-${dd}T${timePart}`;
    }

    async run(context) {
      const { $variables } = context;
      debugger;

      /* =====================================================
       * 1️⃣ GET ORDS TIMESHEET DATA
       * ===================================================== */
      const response3 = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getCwk_timesheet_test2',
      });

      if (!response3.ok || !response3.body?.items?.length) {
        await Actions.fireNotificationEvent(context, {
          summary: 'ERROR',
          message: 'No data available for HCM submission',
          type: 'error'
        });
        return;
      }

      /* =====================================================
       * 🔴 ORDS RESPONSE IS STRING → PARSE IT
       * ===================================================== */
      let ordsResponse = response3.body.items[0].response;
      if (typeof ordsResponse === 'string') {
        ordsResponse = JSON.parse(ordsResponse);
      }

      debugger;

      /* =====================================================
       * 2️⃣ BUILD HCM PAYLOAD (FIXED DATE FORMAT)
       * ===================================================== */
      const hcmPayload = {
        processInline: ordsResponse.processInline,
        processMode: ordsResponse.processMode,
        timeRecordEvent: []
      };

      ordsResponse.timeRecordEvent.forEach(row => {
        hcmPayload.timeRecordEvent.push({
          startTime: this.formatToHcmDate(row.startTime),
          stopTime: this.formatToHcmDate(row.stopTime),
          reporterIdType: row.reporterIdType,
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
       * 3️⃣ POST TO HCM TIME API
       * ===================================================== */
      const response2 = await Actions.callRest(context, {
        endpoint: 'hcmApi/post11_13_18_05TimeRecordEventRequests',
        method: 'POST',
        body: hcmPayload
      });

      if (!response2.ok) {
        await Actions.fireNotificationEvent(context, {
          summary: 'ERROR',
          message: 'HCM rejected time record submission',
          type: 'error'
        });
        return;
      }

      /* =====================================================
       * 4️⃣ UI STATE UPDATE (ERP STEP)
       * ===================================================== */
      $variables.currentStatus = 'approve';
      $variables.activeTrainStep = '3';
      $variables.isTableReadonly = true;
      $variables.showUpdateButton = false;
      $variables.showSubmitButton = false;
      $variables.showApproveRejectButtons = false;

      await Actions.fireNotificationEvent(context, {
        summary: 'SUCCESS',
        message: 'Timesheet approved and successfully submitted to HCM',
        displayMode: 'transient',
        type: 'confirmation'
      });

      await Actions.callComponentMethod(context, {
        selector: '#oj-dialog--133144997-1',
        method: 'close',
      });
    }
  }

  return yesButtonActionChain;
});
