define([
  'vb/action/actionChain',
  'vb/action/actions'
], (
  ActionChain,
  Actions
) => {
  'use strict';

  class ButtonAction8Chain extends ActionChain {

    async run(context) {
      const { $variables } = context;

      try {

        // 🟢 Reload original data from REST
        await Actions.refreshDataProvider(context, {
          target: $variables.employeeBDP
        });

        // 🟢 Notify user
        await Actions.fireNotificationEvent(context, {
          summary: 'Changes discarded',
          displayMode: 'transient',
          type: 'info',
        });

      } catch (error) {
        console.error(error);

        await Actions.fireNotificationEvent(context, {
          summary: 'Unable to cancel changes',
          displayMode: 'transient',
          type: 'error',
        });
      }
    }
  }

  return ButtonAction8Chain;
});
