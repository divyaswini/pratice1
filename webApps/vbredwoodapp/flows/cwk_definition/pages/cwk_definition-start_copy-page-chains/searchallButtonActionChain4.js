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

  class searchallButtonActionChain4 extends ActionChain {

    /**
     * @param {Object} context
     * @param {Object} params
     * @param {object} params.event
     * @param {any} params.originalEvent
     */
    async run(context, { event, originalEvent }) {
      const { $page, $flow, $application, $constants, $variables, $functions } = context;

      debugger;

      const response = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getCWK_MASTER_UPSERT',
      });

      $variables.tabledata.data = response.body.items;

       const response2 = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getCWK_MASTER_UPSERT',
      });

      const paginationGenerator = await $functions.paginationGenerator(response2.body.items);

      $variables.tabledata2 = paginationGenerator;

      const ojDialog19089676621Open = await Actions.callComponentMethod(context, {
        selector: '#oj-dialog-1908967662-1',
        method: 'open',
      });
    }
  }

  return searchallButtonActionChain4;
});
