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

  class dialogboxButtonActionChain extends ActionChain {

    /**
     * @param {Object} context
     * @param {Object} params
     * @param {object} params.event
     * @param {any} params.originalEvent
     * @param {any} params.data
     */
    async run(context, { event, originalEvent, data }) {
      const { $page, $flow, $application, $constants, $variables, $functions } = context;
      debugger;

      $variables.buttonhide = true;

      const ojDialog12342715651Open = await Actions.callComponentMethod(context, {
        selector: '#oj-dialog--1234271565-1',
        method: 'open',
      });

      await Actions.resetVariables(context, {
        variables: [
    '$variables.getallowance.amount',
    '$variables.getallowance.allowance_name',
  ],
      });

      const response = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getCREW_SHIFT_ALLOWANCES',
      });

      const removeDuplicates = await $functions.removeDuplicates(response.body.items);

      const response2 = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getCREW_ALLOWANCE',
        uriParams: {
          'crew_id': $variables.crewid,
        },
      });

      $variables.shiftadp.data = removeDuplicates;

      $variables.crewAllowanceadp.data = response2.body.items;
    }
  }

  return dialogboxButtonActionChain;
});
