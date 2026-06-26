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

  class Global_Action_Chain extends ActionChain {

    /**
     * @param {Object} context
     * @param {Object} params
     *  params.pageName
     *  params.buttonName
     *  params.isValid
     */
    async run(context, params) {
      const { $flow, $application, $constants, $variables } = context;

      try {
        /* 🔹 Example validation */
        if (!params || !params.isValid) {
          throw new Error('Validation failed. Please check your input.');
        }

        /* 🔹 Your actual button logic goes here */
        // await Actions.callRest(context, { ... });

      } catch (error) {

        /* 1️⃣ Show alert popup (VBCS native notification) */
        await Actions.fireNotificationEvent(context, {
          summary: 'Action Error',
          message: error.message,
          severity: 'error'
        });

        /* 2️⃣ Store error in DB (Business Object / REST) */
        const response = await Actions.callRest(context, {
          endpoint: 'businessObjects/create_ErrorLog',
          headers: $variables.errorlogs,
          uriParams: {
            fields: $variables.errorlogs,
          },
          body: $variables.errorlogs,
        });

        /* 🔹 Stop further execution */
        return;
      }
    }
  }

  return Global_Action_Chain;
});
