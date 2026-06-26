define([
  'vb/action/actionChain',
  'vb/action/actions',
  'vb/action/actionUtils'
], (
  ActionChain,
  Actions,
  ActionUtils
) => {
  'use strict';

  class ButtonActionChain10 extends ActionChain {

    async run(context) {
      const { $variables } = context;

      console.log("Current rows:", $variables.createAllowanceInputs);

      // 1️⃣ Stop if no rows
      if (
        !$variables.createAllowanceInputs ||
        $variables.createAllowanceInputs.length === 0
      ) {
        console.warn("No rows to save.");
        return;
      }

      // 2️⃣ POST each row (serial)
      await ActionUtils.forEach(
        $variables.createAllowanceInputs,
        async (row) => {
          await Actions.callRest(context, {
            endpoint: 'CRW_ORDS/postCWK_ALLOWANCES_TYPE',
            body: {
              p_allowance_code: row.p_allowance_code,
              p_allowance_name: row.p_allowance_name
            }
          });
        },
        { mode: 'serial' }
      );

      // 3️⃣ GET updated allowance list
      const responseGet = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getCWK_ALLOWANCES_TYPE2'
      });

      // Update SDP data
      if (responseGet && responseGet.body && responseGet.body.items) {
        $variables.getCWKALLOWANCESTYPE2ListSDP.data =
          responseGet.body.items;
      }

      // 4️⃣ FIRE REFRESH EVENT → Updates table LIVE
      await Actions.fireDataProviderEvent(context, {
        target: $variables.getCWKALLOWANCESTYPE2ListSDP,
        eventName: 'refresh',
        refresh: null,
      });

      // 5️⃣ Clear dynamic rows
      $variables.createAllowanceInputs = [];
    }
  }

  return ButtonActionChain10;
});
