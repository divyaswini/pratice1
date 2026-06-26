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

  class vbNotificationListener extends ActionChain {

    /**
     * @param {Object} context
     * @param {Object} params
     * @param {{summary:string,message:string,displayMode:string,type:string,key:string,target:string}} params.event
     */
      async run(context, { event }) {
      const { $page, $flow, $application, $constants, $variables } = context;
   
      let msg = {
        "id": event.key,
        "severity": event.type,
        "summary": event.summary,
        "detail": "",
        "displayMode": "transient",
        "type": "error",
         "autoTimeout":5000
      };

      await Actions.fireDataProviderEvent(context, {
        add: {
          data: msg,
        },
        target: $variables.messageAdp,
      });

    }
  }

  return vbNotificationListener;
});
