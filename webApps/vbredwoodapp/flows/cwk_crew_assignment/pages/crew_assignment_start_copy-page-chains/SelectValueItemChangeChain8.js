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

  class SelectValueItemChangeChain8 extends ActionChain {

    /**
     * @param {Object} context
     * @param {Object} params
     * @param {object} params.event
     * @param {any} params.previousValue
     * @param {any} params.value
     * @param {string} params.updatedFrom
     * @param {any} params.key
     * @param {any} params.data
     * @param {any} params.metadata
     * @param {any} params.valueItem
     * @param {number} params.index
     * @param {any} params.current
     */
    async run(context, { event, previousValue, value, updatedFrom, key, data, metadata, valueItem, index, current }) {
      const { $page, $flow, $application, $constants, $variables, $functions } = context;
      debugger;
      if(current.row.isnew!=='N'){
      // $variables.tablevariable.project_number = data.project_number;
      // $variables.tablevariable.po_number = data.po_number;
      $variables.tablevariable.po_line = data.po_line;
      $variables.tablevariable.unit_rate = data.rate;
      // $variables.tablevariable.task_number = data.task_number;
      $variables.tablevariable.cwk_worker_number = data.cwk_worker_number;
      $variables.tablevariable.cwk_worker_id = data.cwk_worker_id;
      $variables.tablevariable.assign_crew_id = data.cwk_assignment_id;
      $variables.tablevariable.qty = data.qty;
      $variables.tablevariable.percentage_of_allowcation = data.percentage_of_allowcation;

      }

      if (!$variables.tablevariable.po_number) {
        $variables.tablevariable.po_number = data.po_number;
      }

      
      if (!$variables.tablevariable.task_number) {
        $variables.tablevariable.task_number = data.task_number;
      }

      if (!$variables.tablevariable.project_number) {
        $variables.tablevariable.project_number = data.project_number;
      }


      const response = await Actions.callRest(context, {
      endpoint: 'CRW_ORDS/getCWK_GET_WORKER_DATA_BY_NAME',
      uriParams: {
        'p_worker_name': $variables.tablevariable.worker_name,
      },
      });

      const removeDuplicates1 = await $functions.removeDuplicates1(response.body.items);

      $variables.projectadp.data = removeDuplicates1;


        const response2 = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getCWK_GET_WORKER_DATA_BY_NAME',
        uriParams: {
          'p_worker_name': $variables.tablevariable.worker_name,
        },
      });

      const removeDuplicates2 = await $functions.removeDuplicates2(response2.body.items);

      $variables.taskadp.data = removeDuplicates2;

      const response3 = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getCWK_GET_WORKER_DATA_BY_NAME',
        uriParams: {
          'p_worker_name': $variables.tablevariable.worker_name,
        },
      });

      const removeDuplicates3 = await $functions.removeDuplicates3(response3.body.items);

      $variables.ponumadp.data = removeDuplicates3;

      const response4 = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getCWK_MASTER_UPSERT',
        uriParams: {
          'p_worker_name': $variables.tablevariable.worker_name,
        },
      });

      const removeDuplicates4 = await $functions.removeDuplicates4(response4.body.items);

      $variables.workernameadp.data = removeDuplicates4;

    }
  }

  return SelectValueItemChangeChain8;
});
