define([
  'vb/action/actionChain',
  'vb/action/actions'
], function (ActionChain, Actions) {
  'use strict';

  class searchButtonActionChain1 extends ActionChain {

    async run(context) {
      const { $variables, $functions } = context;

      $variables.buttonhide = true;

      await Actions.resetVariables(context, {
        variables: [
          '$variables.headerinfo.crew_name',
          '$variables.headerinfo.crew_end_date',
          '$variables.headerinfo.crew_start_date',
          '$variables.headerinfo.shift_id',
          '$variables.headerinfo.shift_name'
        ]
      });


      const response = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getCWK_CREW_MASTER_UPSERT',
        uriParams: {
          crew_name: $variables.crewdata
        }
      });

      const items = response.body.items || [];


      const tableData = await $functions.getcrewData(items);

      const filteredTableData = tableData.filter(row =>
        row && row.worker_name && row.cwk_worker_id
      );

      $variables.tableadp.data = filteredTableData;


      const header = items.find(
        i => i.crew_start_date || i.crew_end_date || i.default_shift_id || i.weekstartday || i.weekendday || i.timesheet_frequency || i.work_hours || i.worklogin_type || i.timesheet_submission_method


      );

      if (header) {
        $variables.headerinfo.crew_name = header.crew_name;

        $variables.headerinfo.crew_start_date =
          header.crew_start_date ? header.crew_start_date.substring(0, 10) : null;

        $variables.headerinfo.crew_end_date =
          header.crew_end_date ? header.crew_end_date.substring(0, 10) : null;

        $variables.headerinfo.shift_id =
          header.default_shift_id || header.shift_id || null;

        $variables.headerinfo.timesheet_frequency =
          header.timesheet_frequency || null;

        $variables.headerinfo.weekstartday =
          header.weekstartday || null;

        $variables.headerinfo.weekendday =
          header.weekendday || null;

        $variables.headerinfo.work_hours = header.work_hours || null;
         
         $variables.headerinfo.worklogin_type = header.worklogin_type || null;

         $variables.headerinfo.timesheet_approval_method = header.timesheet_approval_method || null;

         $variables.headerinfo.timesheet_submission_method = header.timesheet_submission_method || null;





       
 
          




      }

      $variables.readonly = true;
    }
  }

  return searchButtonActionChain1;
});
