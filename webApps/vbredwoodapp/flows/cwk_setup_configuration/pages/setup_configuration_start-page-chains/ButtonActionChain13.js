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

  class ButtonActionChain13 extends ActionChain {

    /**
     * @param {Object} context
     * @param {Object} params
     * @param {object} params.event
     * @param {any} params.originalEvent
     * @param {number} params.rowId
     */
    async run(context, { event, originalEvent, rowId }) {
      const { $page, $flow, $application, $constants, $variables } = context;
      // Get current rows
      console.log(rowId,"rowId")
  const rows = $variables.createAllowanceInputs || [];
  console.log(rows,"rows")

  // Filter out the selected row
  const updated = rows.filter(r => r.id !== rowId);
  console.log(updated,"updated")

  // Assign back to variable so UI updates
  $variables.createAllowanceInputs = updated;
    }
  }

  return ButtonActionChain13;
});
