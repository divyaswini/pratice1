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

  class ButtonActionChain2 extends ActionChain {

    /**
     * @param {Object} context
     * @param {Object} params
     * @param {object} params.event
     * @param {any} params.originalEvent
     */
    async run(context, { event, originalEvent }) {
      const { $page, $flow, $application, $constants, $variables } = context;

      const response = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/deleteCWK_CREW_DELETE',
        uriParams: {
          'p_crew_id': $variables.crewid,
        },
      });

      if (response.ok) {
        await Actions.fireNotificationEvent(context, {
          summary: 'Data Deleted',
          displayMode: 'transient',
          type: 'error',
        });
      }

      await Actions.resetVariables(context, {
        variables: [
    '$variables.headerinfo.crew_end_date',
    '$variables.headerinfo.weekendday',
    '$variables.headerinfo.worklogin_type',
    '$variables.headerinfo.shift_id',
    '$variables.headerinfo.crew_start_date',
    '$variables.crewnameid',
    '$variables.headerinfo.work_hours',
    '$variables.headerinfo.crew_name',
    '$variables.headerinfo.timesheet_approval_method',
    '$variables.headerinfo.timesheet_submission_method',
    '$variables.headerinfo.timesheet_frequency',
    '$variables.headerinfo.weekstartday',
    '$variables.tableadp.data',
    '$variables.crewdata',
  ],
      });

        //      setTimeout(() => {
        //    window.location.reload();
        // }, 500);
    }
  }

  return ButtonActionChain2;
});
