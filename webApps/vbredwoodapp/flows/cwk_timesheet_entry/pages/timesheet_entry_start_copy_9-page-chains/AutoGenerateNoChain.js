define([
  'vb/action/actionChain',
  'vb/action/actions'
], (
  ActionChain,
  Actions
) => {
  'use strict';

  class AutoGenerateNoChain extends ActionChain {

    async run(context) {

      const ojDialog12658437511Close = await Actions.callComponentMethod(context, {
        selector: '#oj-dialog-1265843751-1',
        method: 'close',
      });
    }
  }

  return AutoGenerateNoChain;
});
