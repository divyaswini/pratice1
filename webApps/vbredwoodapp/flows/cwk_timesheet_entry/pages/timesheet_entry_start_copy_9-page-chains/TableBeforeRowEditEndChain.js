define([
  'vb/action/actionChain',
  'vb/action/actions',
  'vb/action/actionUtils',
], (
  ActionChain,
  Actions,
  ActionUtils
) => {
  'use strict';

  class TableBeforeRowEditEndChain extends ActionChain {

    async run(context, { rowIndex }) {
      const { $variables } = context;

      const r = $variables.crew_weekly_timesheet;

      /* -----------------------------------
       * 1️⃣ CALCULATE TOTAL HOURS
       * ----------------------------------- */
      const totalHours =
        (Number(r.mon) || 0) +
        (Number(r.tue) || 0) +
        (Number(r.wed) || 0) +
        (Number(r.thu) || 0) +
        (Number(r.fri) || 0) +
        (Number(r.sat) || 0) +
        (Number(r.sun) || 0);

      r.total = totalHours;

      /* -----------------------------------
       * 2️⃣ CALCULATE AMOUNT = HOURS × RATE
       * ----------------------------------- */
      const rate = Number(r.rate) || 0;
      r.amount = totalHours * rate;

      /* -----------------------------------
       * 3️⃣ PO BALANCE = TOTAL HOURS (HRS)
       * ----------------------------------- */
      r.po_balance = totalHours;

      /* -----------------------------------
       * 4️⃣ MARK ROW AS EDITED
       * ----------------------------------- */
      r.isEdited = true;

      if (!$variables.editedRowKeys.includes(rowIndex)) {
        $variables.editedRowKeys.push(rowIndex);
      }

      /* -----------------------------------
       * 5️⃣ UPDATE SOURCE ARRAY
       * ----------------------------------- */
      $variables.crewWeeklyTimesheetData[rowIndex] = { ...r };

      /* -----------------------------------
       * 6️⃣ REFRESH TABLE
       * ----------------------------------- */
      $variables.crewWeeklyTimesheetADP.data = [
        ...$variables.crewWeeklyTimesheetData
      ];
    }
  }

  return TableBeforeRowEditEndChain;
});
