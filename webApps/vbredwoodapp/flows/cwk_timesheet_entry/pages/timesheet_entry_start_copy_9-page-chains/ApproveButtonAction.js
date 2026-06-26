define([
  'vb/action/actionChain',
  'vb/action/actions',
], (
  ActionChain,
  Actions
) => {
  'use strict';

  class ApproveButtonAction extends ActionChain {

    async run(context) {
      const { $variables } = context;

      const ojDialog1331449971Open = await Actions.callComponentMethod(context, {
        selector: '#oj-dialog--133144997-1',
        method: 'open',
      });
    }
  }

  return ApproveButtonAction;
});