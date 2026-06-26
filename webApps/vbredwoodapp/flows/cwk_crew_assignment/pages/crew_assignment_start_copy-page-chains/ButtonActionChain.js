define([
  'vb/action/actionChain',
  'vb/action/actions',
  'vb/action/actionUtils'
], function (ActionChain, Actions, ActionUtils) {

  'use strict';

  class saveAllowanceActionChain extends ActionChain {

    async run(context) {
      const { $variables, $functions } = context;

      debugger;

      /* ---------------------------------------------------
       * STEP 1: Get existing crew allowances
       * --------------------------------------------------- */
      const response3 = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getCREW_ALLOWANCE',
        uriParams: {
          crew_id: $variables.crewid,
        },
      });

      /* ---------------------------------------------------
       * STEP 2: Filter by allowance_id to get crew_allow_id
       * --------------------------------------------------- */
      let crewAllowId = null;

      if (response3.body && response3.body.items && response3.body.items.length > 0) {
        const matchedItem = response3.body.items.find(
          item => item.allowance_id === $variables.getallowance.allowance_id
        );

        if (matchedItem) {
          crewAllowId = matchedItem.crew_allow_id;
        }
      }

      /* ---------------------------------------------------
       * STEP 3: Build payload (Insert / Update)
       * --------------------------------------------------- */
      let payload = await $functions.getAllowancePayload(
        $variables.crewid,
        $variables.getallowance,
        crewAllowId
      );

      /* ---------------------------------------------------
       * STEP 4: Save allowance
       * --------------------------------------------------- */
      const response = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/postCREW_ALLOWANCE',
        body: payload,
      });

      if (response.ok) {
        await Actions.fireNotificationEvent(context, {
          summary: 'Allowance saved successfully',
          displayMode: 'transient',
          type: 'confirmation',
        });
      }

      /* ---------------------------------------------------
       * STEP 5: Refresh allowance table
       * --------------------------------------------------- */
      const response2 = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getCREW_ALLOWANCE',
        uriParams: {
          crew_id: $variables.crewid,
        },
      });

      $variables.crewAllowanceadp.data = response2.body.items;
    }
  }

  return saveAllowanceActionChain;
});
