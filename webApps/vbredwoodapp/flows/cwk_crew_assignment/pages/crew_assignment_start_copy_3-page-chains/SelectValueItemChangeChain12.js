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

  class SelectValueItemChangeChain12 extends ActionChain {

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
      const { $page, $flow, $application, $constants, $variables } = context;

      debugger;

      const response = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getCWK_GET_WORKER_DATA_BY_NAME',
        uriParams: {
          'p_worker_name': $variables.tablevariable.worker_name,
        },
      });

      // $variables.tablevariable.po_number = response.body.items[0].po_number;

       const items = response.body.items;

      for (let i = 0; i < items.length; i++) {
        if (items[i].task_number === $variables.tablevariable.task_number) {
          $variables.tablevariable.po_number = items[i].po_number;
          break;
        }
      }
 
    }
  }

  return SelectValueItemChangeChain12;
});
