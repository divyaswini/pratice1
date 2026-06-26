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

  class ComboValueChangeChain extends ActionChain {

    /**
     * @param {Object} context
     * @param {Object} params
     * @param {object} params.event
     * @param {any} params.previousValue
     * @param {any} params.value
     * @param {string} params.updatedFrom
     * @param {any} params.data
     */
    async run(context, { event, previousValue, value, updatedFrom  }) {
      const { $page, $flow, $application, $constants, $variables, $functions } = context;
let cid = $page.variables.tableadp.data.length === 0 ? 1 : $page.variables.tableadp.data.length + 1;

     
     const tdata = await $functions.getCrewName($variables.crewdetails, value);
     debugger;
     
      tdata[0].isedit = false;

      await Actions.fireDataProviderEvent(context, {
        target: $variables.tableadp,
        add: {
          data: tdata[0],
          keys: cid,
        },
      });

 $variables.shiftdatavariable.shift_id = tdata[0].default_shift_id;
 $variables.tablevariable.crew_start_date = tdata[0].crew_start_date ;
 $variables.tablevariable.crew_end_date = tdata[0].crew_end_date;


     
      
    }
  }

  return ComboValueChangeChain;
});
