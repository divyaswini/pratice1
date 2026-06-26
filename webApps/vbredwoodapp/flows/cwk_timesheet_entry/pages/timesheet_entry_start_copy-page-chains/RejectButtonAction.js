define([
  'vb/action/actionChain',
  'vb/action/actions'
], (
  ActionChain,
  Actions
) => {
  'use strict';

  class RejectButtonActionChain extends ActionChain {

    async run(context) {
      const { $variables } = context;

      debugger;

    

      const rows = $variables.crewWeeklyTimesheetData;

      /* -----------------------------
       * 1️⃣ VALIDATION
       * ----------------------------- */
      if (!rows || rows.length === 0) {
        await Actions.fireNotificationEvent(context, {
          summary: 'INFO',
          message: 'No records to reject',
          displayMode: 'transient',
          type: 'info'
        });
        return;
      }

      /* -----------------------------
       * 2️⃣ UPDATE STATUS IN DB → SAVE
       * ----------------------------- */
      for (const row of rows) {

        const data = [];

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

        // 🔴 IMPORTANT: Status goes back to SAVE
        data.push({
          info_type: 'status',
          info_value: 'Save'
        });

        await Actions.callRest(context, {
          endpoint: 'CRW_ORDS/postTimesheetUpsert',
          body: {
            crew_id: row.crew_id,
            cwk_worker_id: row.cwk_worker_id,
            row_unique_id: row.row_unique_id || 0,
            data
          }
        });
      }

      /* -----------------------------
       * 3️⃣ UI STATE (ONLY SAVE GREEN)
       * ----------------------------- */

      // Status dropdown
      $variables.currentStatus = 'save';

      // 🔥 THIS IS THE MOST IMPORTANT LINE

      await Actions.resetVariables(context, {
        variables: [
    '$variables.activeTrainStep',
  ],
      });
     
      
      document.getElementById('timeEntryTrain').refresh();
      
      $variables.activeTrainStep = null;


      // Table editable
      $variables.isTableReadonly = false;

      // Enable save
      $variables.isSaveEnabled = true;

     // Button visibility
      $variables.showSaveButton = true;
      $variables.showSubmitButton = false;
      $variables.showUpdateButton = false;
      $variables.showApproveRejectButtons = false;

      /* -----------------------------
       * 4️⃣ SUCCESS MESSAGE
       * ----------------------------- */
      await Actions.fireNotificationEvent(context, {
        summary: 'Timesheet Rejected',
        message: 'Timesheet rejected. Status moved back to Save for correction.',
        displayMode: 'transient',
        type: 'error',
      });

   $variables.trainarray =[];

      $variables.trainarray = [
    {
        "id": "0",
        "label": "Save"
    },
    {
        "id": "1",
        "label": "Submit"
    },
    {
        "id": "2",
        "label": "Approve"
    },
    {
        "id": "3",
        "label": "ERP"
    }
];

      $variables.activeTrainStep = 1;
    }
  }

  return RejectButtonActionChain;
});
