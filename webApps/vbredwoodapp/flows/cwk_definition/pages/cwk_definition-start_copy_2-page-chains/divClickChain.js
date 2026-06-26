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

  class ButtonActionChain1 extends ActionChain {

    /**
     * @param {Object} context
     * @param {Object} params
     * @param {object} params.event
     * @param {any} params.originalEvent
     */
    async run(context, { event, originalEvent }) {
      const { $page, $flow, $application, $constants, $variables } = context;

      $variables.workerdterp_copy.id = $page.variables.employeeBDP.data.length === 0? 1:Math.max(...$page.variables.employeeBDP.data.map(obj => obj.id)) + 1;

      await Actions.fireDataProviderEvent(context, {
        target: $variables.employeeBDP,
        add: {
          data: $variables.workerdterp_copy,
          keys: $variables.workerdterp_copy.id,
        },
      });
    }
  }

  return ButtonActionChain1;
});
