define([
  'vb/action/actionChain',
  'vb/action/actions',
], (
  ActionChain,
  Actions
) => {
  'use strict';

  class removeAllowanceRow extends ActionChain {

    async run(context, { event }) {
      const { $variables } = context;

      const rowId = parseInt(event.currentTarget.getAttribute('data-row-id'));

      console.log('Removing row with ID:', rowId);

      // Filter out the row
      $variables.dynamicAllowanceInputs = 
        $variables.dynamicAllowanceInputs.filter(row => row.id !== rowId);

      console.log('Remaining rows:', $variables.dynamicAllowanceInputs.length);
    }
  }

  return removeAllowanceRow;
});