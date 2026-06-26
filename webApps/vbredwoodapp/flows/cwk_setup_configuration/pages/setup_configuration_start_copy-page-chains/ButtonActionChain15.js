define([
  'vb/action/actionChain',
  'vb/action/actions'
], function (
  ActionChain,
  Actions
) {
  'use strict';

  class ButtonActionChain15 extends ActionChain {

    /**
     * @param {Object} context
     * @param {Object} params
     * @param {any} params.key   // rowKey from table
     */
    async run(context, { key }) {
      const { $variables } = context;

      /* -----------------------------------
       * STEP 1: Source array
       * ----------------------------------- */
      const list = $variables.integrationEndpointDataList;
      /* -----------------------------------
       * STEP 2: Find row index using key
       * ----------------------------------- */
      const rowIndex = list.findIndex(row => row.id === key);

      if (rowIndex === -1) {
        await Actions.fireNotificationEvent(context, {
          summary: 'Error',
          message: 'Record not found',
          type: 'error'
        });
        return;
      }

      /* -----------------------------------
       * STEP 3: Get DB ID
       * ----------------------------------- */
      const endpointId = list[rowIndex].p_int_endpoint_id;
console.log(endpointId,"endpointId");
      /* -----------------------------------
       * STEP 4: Call DELETE API (only if saved)
       * ----------------------------------- */
      if (endpointId) {
        const response = await Actions.callRest(context, {
          endpoint: 'CRW_ORDS/deleteCwk_int_endpoint',
          uriParams: {
            'INT_ENDPOINT_ID': endpointId,
          },
        });

        if (!response || response.status !== 200) {
          await Actions.fireNotificationEvent(context, {
            summary: 'Delete Failed',
            message: 'Unable to delete integration endpoint.',
            type: 'error'
          });
          return;
        }
      }

      /* -----------------------------------
       * STEP 5: Remove row from ARRAY
       * ----------------------------------- */
      list.splice(rowIndex, 1);

      /* -----------------------------------
       * STEP 6: Refresh ADP
       * ----------------------------------- */
      $variables.integrationEndpointADP.data = [...list];

      /* -----------------------------------
       * STEP 7: Success notification
       * ----------------------------------- */
      await Actions.fireNotificationEvent(context, {
        summary: 'Deleted',
        message: 'Integration endpoint deleted successfully',
        type: 'confirmation'
      });
    }
  }

  return ButtonActionChain15;
});
