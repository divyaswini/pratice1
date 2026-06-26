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

  class AddButtonActionChain1 extends ActionChain {

    /**
     * @param {Object} context
     * @param {Object} params
     * @param {object} params.event
     * @param {any} params.originalEvent
     */
    async run(context, { event, originalEvent }) {
      const { $page, $flow, $application, $constants, $variables } = context;

      $variables.readonly = false;

  //     await Actions.resetVariables(context, {
  //       variables: [
  //   '$variables.headerinfo.crew_end_date',
  //   '$variables.headerinfo.crew_start_date',
  //   '$variables.headerinfo.crew_name',
  //   '$variables.headerinfo.shift_id',
  // ],
  //     });
    }
  }

  return AddButtonActionChain1;
});
