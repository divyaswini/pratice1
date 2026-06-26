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

  class closedialogboxButtonActionChain extends ActionChain {

    /**
     * @param {Object} context
     * @param {Object} params
     * @param {object} params.event
     * @param {any} params.originalEvent
     */
    async run(context, { event, originalEvent }) {
      const { $page, $flow, $application, $constants, $variables } = context;

      const ojDialog12342715651Close = await Actions.callComponentMethod(context, {
        selector: '#oj-dialog--1234271565-1',
        method: 'close',
      });
    }
  }

  return closedialogboxButtonActionChain;
});
