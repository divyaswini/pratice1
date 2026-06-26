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

  class IconClickChain3 extends ActionChain {

    /**
     * @param {Object} context
     * @param {Object} params
     * @param {object} params.event
     * @param {any} params.key
     * @param {number} params.index
     * @param {any} params.current
     */
    async run(context, { event, key, index, current }) {
      const { $page, $flow, $application, $constants, $variables } = context;
debugger;
      if (current.item.data.crew_member_id) {

        const response = await Actions.callRest(context, {
          endpoint: 'CRW_ORDS/deleteCWK_CREW_MASTER_UPSERT',
          uriParams: {
            'CREW_MEMBER_ID': current.item.data.crew_member_id,
          },
        });

        if (response.ok) {
          await Actions.fireNotificationEvent(context, {
            summary: 'Data Deleted',
            displayMode: 'transient',
            type: 'error',
          });
        
          
        
        }
      }

      await Actions.callChain(context, {
        chain: 'searchButtonActionChain1',
      });
    }
  }

  return IconClickChain3;
});
