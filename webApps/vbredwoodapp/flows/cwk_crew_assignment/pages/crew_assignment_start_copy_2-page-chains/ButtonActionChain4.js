define([
  'vb/action/actionChain',
  'vb/action/actions'
], (
  ActionChain,
  Actions
) => {
  'use strict';

  class ButtonActionChain3 extends ActionChain {

    async run(context, { index, current }) {
      const { $variables } = context;

      if (!current || !current.item || !current.item.data) {
        await Actions.fireNotificationEvent(context, {
          summary: 'Allowance Deleted failed',
          message: 'Row data not available',
          type: 'error',
          displayMode: 'transient',
        });
        return;
      }

      const row = current.item.data;

      /* ----------------------------------
       * STEP 1: DELETE FROM DATABASE
       * ---------------------------------- */
      if (row.crew_allow_id) {
        const response = await Actions.callRest(context, {
          endpoint: 'CRW_ORDS/deleteCREW_ALLOWANCE',
          queryParams: {
            CREW_ALLOW_ID: row.crew_allow_id   // ✅ ONLY THIS
          }
        });

        if (!response || !response.ok) {
          await Actions.fireNotificationEvent(context, {
            summary: 'Allowance Deleted failed',
            message: 'Database delete failed',
            type: 'error',
            displayMode: 'transient',
          });
          return;
        }
      }

      /* ----------------------------------
       * STEP 2: DELETE FROM UI
       * ---------------------------------- */
      const data = $variables.crewAllowanceadp.data;

      if (Array.isArray(data) && index !== undefined && index !== null) {
        data.splice(index, 1);
        $variables.crewAllowanceadp.data = [...data];
      }

      /* ----------------------------------
       * STEP 3: SUCCESS MESSAGE
       * ---------------------------------- */
      await Actions.fireNotificationEvent(context, {
        summary: 'Allowance Deleted',
        message: 'Data Deleted',
        type: 'error',
        displayMode: 'transient',
      });
    }
  }

  return ButtonActionChain3;
});
