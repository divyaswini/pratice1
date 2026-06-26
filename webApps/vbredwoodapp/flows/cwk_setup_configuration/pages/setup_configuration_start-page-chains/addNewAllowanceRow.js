define([
  'vb/action/actionChain',
  'vb/action/actions',
], (
  ActionChain,
  Actions
) => {
  'use strict';

  class addNewAllowanceRow extends ActionChain {

    async run(context) {
      const { $variables } = context;

      // Calculate next ID
      const nextId = $variables.dynamicAllowanceInputs.length === 0
        ? 1
        : Math.max(...$variables.dynamicAllowanceInputs.map(r => r.id)) + 1;

      console.log('Adding new row with ID:', nextId);

      // Add new empty row
      $variables.dynamicAllowanceInputs = [
        ...$variables.dynamicAllowanceInputs,
        {
          id: nextId,
          allowance_id: null,
          allowanceItem: null,
          amount: null
        }
      ];

      console.log('Total rows now:', $variables.dynamicAllowanceInputs.length);
      console.log('All rows:', $variables.dynamicAllowanceInputs);
    }
  }

  return addNewAllowanceRow;
});