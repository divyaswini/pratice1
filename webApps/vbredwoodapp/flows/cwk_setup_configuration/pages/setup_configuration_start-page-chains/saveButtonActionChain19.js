define([
  'vb/action/actionChain',
  'vb/action/actions',
  'vb/action/actionUtils'
], function (
  ActionChain,
  Actions,
  ActionUtils
) {
  'use strict';

  class saveButtonActionChain19 extends ActionChain {

      async run(context) {
      const { $variables } = context;

      

      /* -----------------------------------
       * STEP 1: Build payload
       * ----------------------------------- */
      const payload = $variables.AllowanceDataList
        .filter(r => r.isNewRow || r.isedit)
        .map(r => ({
          p_allowance_id: r.p_allowance_id ?? null,
          p_allowance_code: r.p_allowance_code,
          p_allowance_name: r.p_allowance_name,
          p_unit: r.p_unit,
          p_type: r.p_type,

        }));

      if (!payload.length) {
        await Actions.fireNotificationEvent(context, {
          summary: 'Info',
          message: 'No allowance data to save',
          type: 'info'
        });
        return;
      }

      /* -----------------------------------
       * STEP 2: Call POST API
       * ----------------------------------- */
      await ActionUtils.forEach(payload, async (item) => {
        await Actions.callRest(context, {
          endpoint: 'CRW_ORDS/postCWK_ALLOWANCES_TYPE',
          body: item
        });
      }, { mode: 'serial' });

      /* -----------------------------------
       * STEP 3: Reset flags in ARRAY
       * ----------------------------------- */
      $variables.AllowanceDataList.forEach(row => {
        row.isNewRow = false;
      });

      /* -----------------------------------
       * STEP 5: Success message
       * ----------------------------------- */

      const response = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getCWK_ALLOWANCES_TYPE2',
      });
      await Actions.fireDataProviderEvent(context, {
        target: $variables.AllowanceDefinitionADP,
        refresh: null,
      });

      await Actions.fireNotificationEvent(context, {
        summary: 'Data saved successfully',
        type: 'confirmation',
        displayMode: 'transient',
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }



  return saveButtonActionChain19;
});
