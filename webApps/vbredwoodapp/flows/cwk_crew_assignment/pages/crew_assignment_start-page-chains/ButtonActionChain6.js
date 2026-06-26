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

  class ButtonActionChain6 extends ActionChain {

    /**
     * @param {Object} context
     * @param {Object} params
     * @param {object} params.event
     * @param {any} params.originalEvent
     */
    async run(context, { event, originalEvent }) {
      const { $page, $flow, $application, $constants, $variables, $functions } = context;
      debugger;

      const workeridPayload = await $functions.getWorkeridPayload($variables.shiftallowance, $variables.tableworkeradp.data);

      const response = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/postCWK_WORKER_ALLOWANCE',
        body: workeridPayload,
      });
                  if (response.ok) {
        await Actions.fireNotificationEvent(context, {
          summary: 'Allowance saved successfully',
          displayMode: 'transient',
          type: 'confirmation',
        });
      }

      const response2 = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getCWK_WORKER_ALLOW_GETBYID',
        uriParams: {
          'worker_id': $variables.shiftallowance.cwk_worker_id,
        },
      });

      $variables.tableworkeradp.data = response2.body.items;
    }
  }

  return ButtonActionChain6;
});
