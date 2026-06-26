define([
  'vb/action/actionChain',
  'vb/action/actions'
], (
  ActionChain,
  Actions
) => {
  'use strict';

  class AddButtonActionChain extends ActionChain {

    async run(context) {


      const { $variables, $functions } = context;


      debugger;



      const shiftObj = ($variables.shiftdata?.data || []).find(
        s => s.shift_id === $variables.headerinfo.shift_id
      );

      if (!$variables.headerinfo.shift_id) {
        await Actions.fireNotificationEvent(context, {
          summary: 'Please Create Header Information fields ',
          type: 'warning',
        });
        return;
      }

      const newRow = {
        ...$variables.tablevariable_copy,

        id: $variables.tableadp.data.length === 0
          ? 1
          : $variables.tableadp.data.length + 1,



        isedit: true,
        isnew: "Y",

        worker_name: '',



        // Header values
        crew_name: $variables.headerinfo.crew_name,
        crew_start_date: $variables.headerinfo.crew_start_date,
        crew_end_date: $variables.headerinfo.crew_end_date,

        from_date: $variables.headerinfo.crew_start_date,
        to_date: $variables.headerinfo.crew_end_date,

        // ✅ REQUIRED FOR API
        default_shift_id: $variables.headerinfo.shift_id,

        // For UI display
        shift_id: $variables.headerinfo.shift_id,
        shift_name: shiftObj ? shiftObj.shift_name : null
      };


      // Add row at top
      $variables.tableadp.data = [
        newRow,
        ...$variables.tableadp.data
      ];


      const response = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getCWK_MASTER_UPSERT',
      });


      const removeDuplicatesworker = await $functions.removeDuplicatesworker(response.body.items);

      $variables.workernameadp.data = removeDuplicatesworker;
    }
  }

  return AddButtonActionChain;
});
