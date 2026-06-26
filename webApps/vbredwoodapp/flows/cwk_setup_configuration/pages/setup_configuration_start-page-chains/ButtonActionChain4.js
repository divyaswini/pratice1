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

  class ButtonActionChain4 extends ActionChain {

    async run(context, { event, originalEvent }) {

      const { $variables } = context;

      const payload = { ...$variables.integration_endpoint };
      const response = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/POSTCwk_int_endpoint',
        body: payload
      });

      if (response.status === 200) {
        await Actions.fireNotificationEvent(context, {
          summary: 'Success',
          message: 'API Endpoint Created Successfully.',
          displayMode: 'transient',
          type: 'confirmation',
        });

      } else {
        await Actions.fireNotificationEvent(context, {
          summary: 'Failed',
          message: 'Failed to create API Endpoint.',
          displayMode: 'transient',
          type: 'error',
        });
      }
    }
  }

  return ButtonActionChain4;
});
