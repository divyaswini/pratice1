define([
  'vb/action/actionChain',
  'vb/action/actions'
], function (
  ActionChain,
  Actions
) {
  'use strict';

  class ButtonActionChain1 extends ActionChain {

    /**
     * @param {Object} context
     * @param {Object} params
     * @param {any} params.key   // rowKey (id from table)
     */
    async run(context, { key }) {
      const { $variables } = context;

        /* -----------------------------------
       * 1️⃣ GET SELECTED SHIFT
       * ----------------------------------- */
      const selectedShift = $variables.selectedShift;
      if (!selectedShift) return;

      /* -----------------------------------
       * 2️⃣ DELETE FROM DB (IF SAVED)
       * ----------------------------------- */
      const shiftId = selectedShift.p_shift_id;

      if (shiftId) {
        const response = await Actions.callRest(context, {
          endpoint: 'CRW_ORDS/deleteCWK_SHIFT_ALLOWANCE',
          uriParams: {
            SHIFT_ID: shiftId
          }
        });

        if (!response || response.status !== 200) {
          await Actions.fireNotificationEvent(context, {
            summary: 'Delete Failed',
            message: 'Unable to delete shift',
            type: 'error'
          });
          return;
        }
      }

      /* -----------------------------------
       * 3️⃣ REMOVE FROM UI LIST
       * ----------------------------------- */
      $variables.shiftDefinitionDataList =
        $variables.shiftDefinitionDataList.filter(
          row => row.p_shift_id !== shiftId
        );

      $variables.shiftDataADP.data =
        $variables.shiftDefinitionDataList;

      /* -----------------------------------
       * 4️⃣ CLOSE POPUP
       * ----------------------------------- */
      await Actions.callComponentMethod(context, {
        selector: '#action',
        method: 'close'
      });

      /* -----------------------------------
       * 5️⃣ SUCCESS MESSAGE
       * ----------------------------------- */
      await Actions.fireNotificationEvent(context, {
        summary: 'Deleted',
        message: 'Shift deleted successfully',
        type: 'confirmation'
      });
    }
  }

  return ButtonActionChain1;
});
