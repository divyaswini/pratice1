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

  class PageVbEnterChain1 extends ActionChain {

    /**
     * @param {Object} context
     * @param {Object} params
     * @param {object} params.event
     * @param {any} params.data
     */
    async run(context, { event, data }) {
      const { $page, $flow, $application, $constants, $variables, $functions } = context;

      const response = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getCWK_SHIFT_ALLOWANCE',
      });

      const removeDuplicatesshift = await $functions.removeDuplicatesshift(response.body.items);

      $variables.shiftdata.data = removeDuplicatesshift;

      $variables.tableshift.data = removeDuplicatesshift;

      // let response2 = await Actions.callRest(context, {
      //   endpoint: 'CRW_ORDS/getCWK_MASTER_UPSERT',
      // });

      // $variables.workernameadp.data = response2.body.items;

      let response3 = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getCWK_CREW_MASTER_UPSERT',
      });

      $variables.crewdetails = response3.body.items;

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

  return PageVbEnterChain1;
});
