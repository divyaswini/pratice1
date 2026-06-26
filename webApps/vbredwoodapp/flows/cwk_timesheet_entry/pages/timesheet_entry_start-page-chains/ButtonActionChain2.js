define([
  'vb/action/actionChain',
  'vb/action/actions'
], (
  ActionChain,
  Actions
) => {
  'use strict';

  class ButtonActionChain2 extends ActionChain {

    async run(context) {
      const { $variables } = context;

      /* -----------------------------------
       * 1️⃣ CALL DETAILED TIMESHEET API
       * ----------------------------------- */
      const response = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getTimesheetDetailed',
        uriParams: {
          crew_id: $variables.selectedCrewId,
          start_date: $variables.start_date,
          end_date: $variables.end_date
        }
      });

      let items = [];

      if (response && response.body) {
        if (Array.isArray(response.body)) {
          items = response.body;
        } else if (typeof response.body === 'string') {
          try {
            items = JSON.parse(response.body);
          } catch (e) {
            items = [];
          }
        }
      }

      /* -----------------------------------
       * 2️⃣ CALL CREW SUMMARY API
       * ----------------------------------- */
      const summaryResponse = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getGET_TIMESHEET_CREW_DETAILS',
        uriParams: {
          crew_id: $variables.selectedCrewId,
          week_start_date: $variables.start_date,
          week_end_date: $variables.end_date
        }
      });

      let summaryData = null;
      if (summaryResponse?.body) {
        if (summaryResponse.body.items?.length) {
          summaryData = summaryResponse.body.items[0];
        } else if (summaryResponse.body.total_workers !== undefined) {
          summaryData = summaryResponse.body;
        }
      }

      /* -----------------------------------
       * 3️⃣ DATA FOUND
       * ----------------------------------- */
      if (items.length > 0) {

        let id = 0;
        const mappedItems = items.map(item => ({
          id: id++,
          isNewRow: false,

          crew_id: $variables.selectedCrewId,
          cwk_worker_id: item.cwk_worker_id,
          row_unique_id: item.row_unique_id,

          start_date: item.start_date,
          end_date: item.end_date,
          record_type: item.record_type,
          status: item.status,

          workername: item.worker_name,
          project: item.project,
          task: item.task,

          mon: item.mon || 0,
          tue: item.tue || 0,
          wed: item.wed || 0,
          thu: item.thu || 0,
          fri: item.fri || 0,
          sat: item.sat || 0,
          sun: item.sun || 0,

          total: item.total_hours || 0,
          rate: item.rate || 0,
          amount: item.amount || 0,
          po_balance: item.po_balance || 0
        }));

        $variables.crewWeeklyTimesheetData = mappedItems;
        $variables.crewWeeklyTimesheetADP.data = mappedItems;

        /* Summary */
        if (summaryData) {
          $variables.crewSummaryData = {
            total_workers: summaryData.total_workers || 0,
            total_hours: summaryData.total_hours || 0,
            total_regular_hours: summaryData.total_regular_hours || 0,
            total_overtime_hours: summaryData.total_overtime_hours || 0
          };
        }

        /* Total Cost */
        let totalCost = 0;
        mappedItems.forEach(r => totalCost += (r.amount || 0));
        $variables.totalCost = totalCost;

        $variables.currentStatus = "";     // keep EMPTY on search
        $variables.isTableReadonly = false;
        $variables.showSubmitButton = false;
        $variables.showApproveRejectButtons = false;
      }

      /* -----------------------------------
       * 4️⃣ NO DATA FOUND
       * ----------------------------------- */
      else {
        $variables.crewWeeklyTimesheetData = [];
        $variables.crewWeeklyTimesheetADP.data = [];

        $variables.crewSummaryData = {
          total_workers: 0,
          total_hours: 0,
          total_regular_hours: 0,
          total_overtime_hours: 0
        };

        $variables.totalCost = 0;

        /* ❌ STATUS SHOULD NOT COME */
        $variables.currentStatus = "";
        $variables.isTableReadonly = false;

        /* Open Auto-Generate dialog */
        await Actions.callComponentMethod(context, {
          selector: '#oj-dialog-1265843751-1',
          method: 'open'
        });
      }
    }
  }

  return ButtonActionChain2;
});
