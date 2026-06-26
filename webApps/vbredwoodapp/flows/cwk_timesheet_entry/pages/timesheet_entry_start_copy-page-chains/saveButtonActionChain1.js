define([
  'vb/action/actionChain',
  'vb/action/actions'
], (ActionChain, Actions) => {
  'use strict';

  class saveButtonActionChain1 extends ActionChain {

    async run(context) {
      const { $variables } = context;
      debugger;

      const rows = $variables.crewWeeklyTimesheetData;

      /* ===============================
       * 1️⃣ VALIDATION
       * =============================== */
      if (!rows || rows.length === 0) {
        await Actions.fireNotificationEvent(context, {
          summary: 'INFO',
          message: 'No records to save',
          displayMode: 'transient',
          type: 'info'
        });
        return;
      }

      /* ===============================
       * 2️⃣ SAVE ALL ROWS (POST UPSERT)
       * =============================== */
      for (const row of rows) {

        const data = [];

        /* BASIC FIELDS */
        [
          'workername',
          'project',
          'task',
          'start_date',
          'end_date',
          'rate',
          'amount',
          'po_balance'
        ].forEach(key => {
          data.push({
            info_type: key,
            info_value: String(row[key] ?? '')
          });
        });

        /* DAY + RECORD TYPE */
        const dayMap = [
          { field: 'mon', label: 'MONDAY' },
          { field: 'tue', label: 'TUESDAY' },
          { field: 'wed', label: 'WEDNESDAY' },
          { field: 'thu', label: 'THURSDAY' },
          { field: 'fri', label: 'FRIDAY' },
          { field: 'sat', label: 'SATURDAY' },
          { field: 'sun', label: 'SUNDAY' },
          { field: 'total', label: 'TOTAL_HOURS' }
        ];

        const recordType = (row.record_type || '').toUpperCase();

        dayMap.forEach(d => {
          data.push({
            info_type: `${d.label}_${recordType}`,
            info_value: String(row[d.field] ?? 0)
          });
        });

        /* STATUS */
        const statusMap = {
          '0': 'Save',
          '1': 'Submit',
          '2': 'Approve',
          '3': 'ERP'
        };

        data.push({
          info_type: 'status',
          info_value: statusMap[$variables.activeTrainStep] || 'Save'
        });

       
       
        /* POST UPSERT */
        const response2 = await Actions.callRest(context, {
          endpoint: 'CRW_ORDS/postTimesheetUpsert',
          body: {
            crew_id: row.crew_id,
            cwk_worker_id: row.cwk_worker_id,
            row_unique_id: row.row_unique_id || 0,
            data
          }
        });



        const response = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getTimesheetDetailed',
        uriParams: {
          crew_id: $variables.selectedCrewId,
          start_date: $variables.start_date,
          end_date: $variables.end_date
        }
      });
/* FILTER BASED ON record_type */
const record = response.body.find(
  item => item.record_type?.toUpperCase().trim() === row.record_type?.toUpperCase().trim()
);


/* ASSIGN row_unique_id TO ROW */
if (record) {
  row.row_unique_id = record.row_unique_id;
}
        row.isEdited = false;
      }

      /* ===============================
       * 3️⃣ RESET EDIT TRACKING
       * =============================== */
      $variables.editedRowKeys = [];

      /* ===============================
       * 4️⃣ RECALCULATE SUMMARY (🔥 MAIN REQUIREMENT)
       * =============================== */
      let regularHours = 0;
      let overtimeHours = 0;
      let totalCost = 0;
      const workerSet = new Set();

      rows.forEach(row => {
        const rowTotal = Number(row.total || 0);
        const rowAmount = Number(row.amount || 0);

        if (row.workername) {
          workerSet.add(row.workername);
        }

        if (row.record_type === 'REGULAR') {
          regularHours += rowTotal;
        }

        if (row.record_type === 'OVERTIME') {
          overtimeHours += rowTotal;
        }

        totalCost += rowAmount;
      });

      /* ===============================
       * 5️⃣ UPDATE SUMMARY UI VARIABLES
       * =============================== */
      $variables.crewSummaryData.total_workers =
        workerSet.size;

      $variables.crewSummaryData.total_regular_hours =
        regularHours;

      $variables.crewSummaryData.total_overtime_hours =
        overtimeHours;

      $variables.crewSummaryData.total_hours =
        regularHours + overtimeHours;

      $variables.totalCost = totalCost;

      /* ===============================
       * 6️⃣ UI STATE AFTER SAVE
       * =============================== */
      $variables.currentStatus = 'save';
      $variables.isTableReadonly = true;
      $variables.isSaveEnabled = false;
      $variables.showUpdateButton = true;
      $variables.showSubmitButton = true;
      $variables.showApproveRejectButtons = false;

      $variables.activeTrainStep = 1;

      

      /* ===============================
       * 7️⃣ SUCCESS MESSAGE
       * =============================== */
      await Actions.fireNotificationEvent(context, {
        summary: 'All records saved successfully',
        displayMode: 'transient',
        type: 'confirmation',
      });


    }
  }

  return saveButtonActionChain1;
});
