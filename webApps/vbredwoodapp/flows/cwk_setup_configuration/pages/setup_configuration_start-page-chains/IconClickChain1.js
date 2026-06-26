define([
  'vb/action/actionChain'
], (
  ActionChain
) => {
  'use strict';

  class IconClick2 extends ActionChain {

    async run(context, { current }) {
      const { $variables } = context;
      debugger;

      if (!current || !current.row) return;

      const row = current.row;

      // Force re-render
      $variables.dynamicAllowanceInputs = [];
      await Promise.resolve();

      // Assign directly from row
      $variables.dynamicAllowanceInputs = [{
        id: Date.now(),
        allowance_id: row.allowance_id, // 🔥 MUST exist
        amount: row.amount,
        shift_allow_id:row.shift_allow_id
      }];
    }
  }

  return IconClick2;
});
