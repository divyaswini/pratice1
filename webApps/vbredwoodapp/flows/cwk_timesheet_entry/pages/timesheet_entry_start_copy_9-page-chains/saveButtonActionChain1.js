define([
  'vb/action/actionChain',
  'vb/action/actions'
], (ActionChain, Actions) => {
  'use strict';

  class saveButtonActionChain1 extends ActionChain {

    async run(context) {
      const { $variables } = context;

      const rows = $variables.crewWeeklyTimesheetData;

      /* 1️⃣ VALIDATION */
      if (!rows || rows.length === 0) {
        await Actions.fireNotificationEvent(context, {
          summary: 'INFO',
          message: 'No records to save',
          displayMode: 'transient',
          type: 'info'
        });
        return;
      }

           /* -----------------------------------
       * 2️⃣ SAVE ALL ROWS (POST UPSERT)
       * ----------------------------------- */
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

        /* STATUS - Set based on train step */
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
        await Actions.callRest(context, {
          endpoint: 'CRW_ORDS/postTimesheetUpsert',
          body: {
            crew_id: row.crew_id,
            cwk_worker_id: row.cwk_worker_id,
            row_unique_id: row.row_unique_id || 0,
            data
          }
        });

        row.isEdited = false;
      }

      /* -----------------------------------
       * 3️⃣ RESET EDIT TRACKING
       * ----------------------------------- */

      $variables.editedRowKeys = [];

        const response = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getTimesheetDetailed',
        uriParams: {
          crew_id: $variables.selectedCrewId,
          start_date: $variables.start_date,
          end_date: $variables.end_date
        }
      });
            let items = []

            if (response?.body) {
        if (Array.isArray(response.body)) {
          items = response.body;
        } else if (typeof response.body === 'string') {
          items = JSON.parse(response.body);
        }
      }

        const summaryResponse = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getGET_TIMESHEET_CREW_DETAILS',
        uriParams: {
          'crew_id': $variables.selectedCrewId,
          'week_start_date': $variables.start_date,
          'week_end_date': $variables.end_date,
        },
      });


      /* 3️⃣ REFRESH DATA */
       let summaryData = null;

      if (summaryResponse && summaryResponse.body) {
        // Check if response has items array (ORDS format)
        if (summaryResponse.body.items && summaryResponse.body.items.length > 0) {
          summaryData = summaryResponse.body.items[0];
        }
        // Handle if response is direct object
        else if (summaryResponse.body.total_workers !== undefined) {
          summaryData = summaryResponse.body;
        }
      }

      
      const mappedItems = items.map((item, index) => ({
        id: index,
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

      /* 4️⃣ UI STATE */
      $variables.currentStatus = 'save';
      $variables.isTableReadonly = true;
      $variables.isSaveEnabled = false;
      $variables.showUpdateButton = true;
      $variables.showSubmitButton = true;
      $variables.showApproveRejectButtons = false;

      await Actions.fireNotificationEvent(context, {
        summary: 'SUCCESS',
        message: 'All records saved successfully!',
        displayMode: 'transient',
        type: 'confirmation'
      });
     $variables.currentStatus = 'save';
     /* AFTER SAVE SUCCESS */
     /* AFTER SAVE SUCCESS */
$variables.activeTrainStep = 1;     // Save green

$variables.showSaveButton = true;
$variables.showSubmitButton = true;
$variables.showUpdateButton = true;   
$variables.showApproveRejectButtons = false;



    }
  }

  return saveButtonActionChain1;
});
