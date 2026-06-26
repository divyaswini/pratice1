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

  class closenotification extends ActionChain {

    /**
     * @param {Object} context
     */
      async run(context, { eventMessage = {} }) {
      const { $page, $flow, $application, $constants, $variables } = context;

      await Actions.fireDataProviderEvent(context, {
        target: $variables.messageAdp,
        remove: {
          keys: [
      eventMessage.id,
    ],
        },
      });
     
    }
  }

  return closenotification;
});
