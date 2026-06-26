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

  class IconClickChain extends ActionChain {

    /**
     * @param {Object} context
     * @param {Object} params
     * @param {object} params.event
     * @param {any} params.key
     * @param {number} params.index
     * @param {any} params.current
     */
    async run(context, { event, key, index, current }) {
      const { $page, $flow, $application, $constants, $variables, $functions } = context;
           debugger;
      await Actions.resetVariables(context, {
        variables: [
    '$variables.shiftallowance.amount',
    '$variables.shiftallowance.allowance_name',
  ],
      });

      $variables.shiftallowance.cwk_worker_id = current.row.cwk_worker_id;

      const ojDialog12342715652Open = await Actions.callComponentMethod(context, {
        selector: '#oj-dialog--1234271565-2',
        method: 'open',
      });

      const response = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getCREW_SHIFT_ALLOWANCES',
      });

      const removeDuplicates = await $functions.removeDuplicates(response.body.items);

      $variables.shiftworker.data = removeDuplicates;

 

      const response2 = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getCWK_WORKER_ALLOW_GETBYID',
        uriParams: {
          'worker_id': current.row.cwk_worker_id,
        },
      });

      $variables.tableworkeradp.data = response2.body.items;

      // $variables.workerid = current.row.cwk_worker_id;

     
    }
  }

  return IconClickChain;
});
