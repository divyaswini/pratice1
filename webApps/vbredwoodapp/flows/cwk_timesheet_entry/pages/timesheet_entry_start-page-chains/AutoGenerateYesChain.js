define([
  'vb/action/actionChain',
  'vb/action/actions'
], (
  ActionChain,
  Actions
) => {
  'use strict';

  class AutoGenerateYesChain extends ActionChain {

    async run(context) {
      const { $variables } = context;

      /* -----------------------------------
       * 1️⃣ CALL API (crew_name ONLY)
       * ----------------------------------- */
      const response = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getGETTIMESHEET',
        uriParams: {
          crew_name: $variables.selectedCrewName
        }
      });

      /* -----------------------------------
       * 2️⃣ READ ITEMS CORRECTLY
       * ----------------------------------- */
      const items = response?.body?.items ?? [];
console.log(items,"items")
      /* -----------------------------------
       * 3️⃣ MAP DATA TO TABLE
       * ----------------------------------- */
      let id = 0;
      $variables.crewWeeklyTimesheetData = items.map(item => ({
        id: id++,
        isNewRow: false,

        crew_id: $variables.selectedCrewId,
        cwk_worker_id: item.cwk_worker_id,
        row_unique_id: item.row_unique_id,
        start_date: $variables.start_date,
        end_date: $variables.end_date,

        workername: item.worker_name,
        project: item.project,
        task: item.task,

        mon: item.mon ,
        tue: item.tue,
        wed: item.wed,
        thu: item.thu ,
        fri: item.fri ,
        sat: item.sat,
        sun: item.sun,

        total: item.total_hours ,
        rate: item.rate,
        amount: item.amount,
        po_balance: item.po_balance,

        record_type: item.record_type   
      }));

      
      $variables.crewWeeklyTimesheetADP.data =
        $variables.crewWeeklyTimesheetData;
   $variables.isTableReadonly = false;
         $variables.isSaveEnabled = true;      // save enabled
$variables.showUpdateButton = false;  // update hidden

      const ojDialog12658437511Close = await Actions.callComponentMethod(context, {
        selector: '#oj-dialog-1265843751-1',
        method: 'close',
      });
    }
  }

  return AutoGenerateYesChain;
});
