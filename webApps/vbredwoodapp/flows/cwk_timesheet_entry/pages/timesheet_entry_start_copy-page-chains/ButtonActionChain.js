define([
  'vb/action/actionChain'
], (
  ActionChain
) => {
  'use strict';

  class ButtonActionChain extends ActionChain {

    async run(context) {
      const { $variables } = context;

      /* -----------------------------------
       * 1️⃣ CALCULATE NEXT ID (FROM ARRAY)
       * ----------------------------------- */
      const nextId =
        $variables.crewWeeklyTimesheetData.length === 0
          ? 1
          : Math.max(
            ...$variables.crewWeeklyTimesheetData.map(r => r.id)
          ) + 1;

      /* -----------------------------------
       * 2️⃣ CREATE NEW ROW (FULL SHAPE)
       * ----------------------------------- */
      const newRow = {
        id: nextId,
        isNewRow: true,

        crew_id: null,
        cwk_worker_id: null,
        row_unique_id: null,
record_type: '',

        workername: '',
        project: '',
        task: '',
        start_date: '',
        end_date: '',
        mon: 0,
        tue: 0,
        wed: 0,
        thu: 0,
        fri: 0,
        sat: 0,
        sun: 0,

        total: 0,

        rate: 0,
        amount: 0,
        po_balance: '0'
      };

      /* -----------------------------------
       * 3️⃣ PUSH INTO SOURCE ARRAY
       * ----------------------------------- */
      $variables.crewWeeklyTimesheetData = [
        newRow,
        ...$variables.crewWeeklyTimesheetData
      ];

      /* -----------------------------------
       * 4️⃣ REFRESH ADP
       * ----------------------------------- */
      $variables.crewWeeklyTimesheetADP.data =
        $variables.crewWeeklyTimesheetData;
    }
  }

  return ButtonActionChain;
});
