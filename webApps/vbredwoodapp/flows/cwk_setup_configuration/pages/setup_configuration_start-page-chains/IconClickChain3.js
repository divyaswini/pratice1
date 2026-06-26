define([
  'vb/action/actionChain',
  'vb/action/actions'
], function (
  ActionChain,
  Actions
) {
  'use strict';

  class IconClickChain3 extends ActionChain {

    /**
     * @param {Object} context
     * @param {Object} params
     * @param {any} params.key   // rowKey (id)
     */
  async run(context, { key }) {
      const { $variables } = context;

      /* ----------------------------------
       * STEP 1: Source array
       * ---------------------------------- */
      const list = $variables.AllowanceDataList;

      /* ----------------------------------
       * STEP 2: Find row index
       * ---------------------------------- */
      const index = list.findIndex(row => row.id === key);

      if (index === -1) {
        await Actions.fireNotificationEvent(context, {
          summary: 'Error',
          message: 'Row not found',
          type: 'error'
        });
        return;
      }

      /* ----------------------------------
       * STEP 3: Get DB ID
       * ---------------------------------- */
      const allowanceId = list[index].p_allowance_id;

      /* ----------------------------------
       * STEP 4: Call DELETE API (only if saved row)
       * ---------------------------------- */
      if (allowanceId) {
        const response = await Actions.callRest(context, {
          endpoint: 'CRW_ORDS/deleteCWK_ALLOWANCES_TYPE',
          uriParams: {
            ALLOWANCE_ID: allowanceId
          }
        });

        // ❌ Delete failed
        if (!response || response.status !== 200) {
          await Actions.fireNotificationEvent(context, {
            summary: 'Delete Failed',
            message: 'Unable to delete allowance. Please try again.',
            type: 'error'
          });
          return;
        }
      }

      /* ----------------------------------
       * STEP 5: Remove row from ARRAY
       * ---------------------------------- */
      list.splice(index, 1);

      /* ----------------------------------
       * STEP 6: Refresh ADP
       * ---------------------------------- */
      $variables.AllowanceDefinitionADP.data = [...list];

      /* ----------------------------------
       * STEP 7: Success notification
       * ---------------------------------- */
      await Actions.fireNotificationEvent(context, {
        summary: 'Deleted',
        message: 'Allowance deleted successfully',
        type: 'confirmation'
      });
    }
  }

  return IconClickChain3;
});
