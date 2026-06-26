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

  class ButtonActionChain1 extends ActionChain {

    /**
     * @param {Object} context
     * @param {Object} params
     * @param {object} params.event
     * @param {any} params.originalEvent
     * @param {any} params.key
     * @param {number} params.index
     * @param {any} params.current
     */
    async run(context, { event, originalEvent, key, index, current }) {
      const { $page, $flow, $application, $constants, $variables } = context;
      const response = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/deleteCWK_CREW_MASTER_UPSERT',
        uriParams: {
          'CREW_MEMBER_ID': key,
        },
      });

      const response2 = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getCWK_CREW_MASTER_UPSERT',
      });

      $variables.tableadp.data = response2.body.items;

            if (response.ok) {
        await Actions.fireNotificationEvent(context, {
          summary: 'Data deleted',
          displayMode: 'transient',
          type: 'confirmation',
        });
      }
    }
  }

  return ButtonActionChain1;
});
