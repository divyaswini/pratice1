define([
  'vb/action/actionChain',
  'vb/action/actions'
], (
  ActionChain,
  Actions
) => {
  'use strict';
 
  class ButtonActionChain3 extends ActionChain {
 
    /**
     * @param {Object} context
     * @param {Object} params
     * @param {number} params.index
     * @param {Object} params.current
     */
    async run(context, { index, current }) {
      const { $variables } = context;
 
      /* -----------------------------
       * 1️⃣ VALIDATE ROW DATA
       * ----------------------------- */
      if (!current || !current.item || !current.item.data) {
        await Actions.fireNotificationEvent(context, {
          summary: 'Delete failed',
          message: 'Row data not available',
          type: 'error',
          displayMode: 'transient'
        });
        return;
      }
 
      const row = current.item.data;
 
      if (!row.worker_allow_id) {
        await Actions.fireNotificationEvent(context, {
          summary: 'Delete failed',
          message: 'Worker Allow ID missing',
          type: 'error',
          displayMode: 'transient'
        });
        return;
      }
 
      /* -----------------------------
       * 2️⃣ DELETE FROM DATABASE
       * ----------------------------- */
      const response = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/deleteCWK_WORKER_ALLOW_GETBYID',
        uriParams: {
          WORKER_ALLOW_ID: row.worker_allow_id
        }
      });
 
      if (!response || response.ok !== true) {
        await Actions.fireNotificationEvent(context, {
          summary: 'Delete failed',
          message: 'Database delete failed',
          type: 'error',
          displayMode: 'transient'
        });
        return;
      }
 
      /* -----------------------------
       * 3️⃣ DELETE FROM UI (ADP)
       * ----------------------------- */
      await Actions.fireDataProviderEvent(context, {
        target: $variables.tableworkeradp,
        remove: {
          indexes: [index]
        }
      });
 
      /* -----------------------------
       * 4️⃣ SUCCESS MESSAGE
       * ----------------------------- */
      await Actions.fireNotificationEvent(context, {
        summary: 'Data Deleted',
        type: 'error',
        displayMode: 'transient',
      });
    }
  }
 
  return ButtonActionChain3;
});
 
 