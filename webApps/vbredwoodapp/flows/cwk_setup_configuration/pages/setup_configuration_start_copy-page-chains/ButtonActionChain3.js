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

  class ButtonActionChain3 extends ActionChain {

    /**
     * @param {Object} context
     * @param {Object} params
     * @param {object} params.event
     * @param {any} params.originalEvent
     */
    async run(context, { event, originalEvent }) {
      const { $variables, $actions } = context;
      $variables.savePayload.system_config = $variables.shift_config;
      $variables.savePayload.shift_definitions = $variables.shiftDataADP.data;
      $variables.savePayload.integration_endpoints = $variables.integrationEndpointADP.data;

      const response = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/CWK_SHIFT_INDPOINT_UPSERT',
         body: $variables.savePayload
      });

      if (response.status === 200) {
 await Actions.fireNotificationEvent(context, {
        summary: 'Success',
        message: 'Configuration saved successfully',
        displayMode: 'transient',
        type: 'confirmation',
      });

      }
      else{
         await Actions.fireNotificationEvent(context, {
           summary: 'failure',
           message: 'Configuration failed to saved ',
           displayMode: 'transient',
           type: 'error',
         });

      }

     
     

      return response;
    }
  }

  return ButtonActionChain3;
});
