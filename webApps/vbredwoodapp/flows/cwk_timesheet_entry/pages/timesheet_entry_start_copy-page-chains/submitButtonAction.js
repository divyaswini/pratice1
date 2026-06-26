define([
  'vb/action/actionChain',
  'vb/action/actions'
], (ActionChain, Actions) => {
  'use strict';

  class submitButtonAction extends ActionChain {

    async run(context) {
      const { $variables } = context;
      const rows = $variables.crewWeeklyTimesheetData;

      if (!rows || rows.length === 0) {
        await Actions.fireNotificationEvent(context, {
          summary: 'INFO',
          message: 'No records to submit',
          displayMode: 'transient',
          type: 'info'
        });
        return;
      }

      for (const row of rows) {

        const data = [];

        [
          'workername','project','task',
          'start_date','end_date',
          'rate','amount','po_balance'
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

        data.push({ info_type: 'status', info_value: 'Submit' });


        const response = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getTimesheetDetailed',
        uriParams: {
          crew_id: $variables.selectedCrewId,
          start_date: $variables.start_date,
          end_date: $variables.end_date
        }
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

      /* UI STATE */
      $variables.currentStatus = 'submit';
      $variables.isTableReadonly = true;
      $variables.showUpdateButton = false;
      $variables.showSubmitButton = false;
      $variables.showApproveRejectButtons = true;

      await Actions.fireNotificationEvent(context, {
        summary: 'Timesheet submitted successfully',
        displayMode: 'transient',
        type: 'confirmation',
      });

     $variables.activeTrainStep = 2;

$variables.showSaveButton = false;
$variables.showSubmitButton = false;
$variables.showUpdateButton = false;      
$variables.showApproveRejectButtons = true;


    }
  }

  return submitButtonAction;
});
