define([
  'vb/action/actionChain'
], (
  ActionChain
) => {
  'use strict';

  class ButtonActionChain11 extends ActionChain {

    /**
     * @param {Object} context
     * @param {Object} params
     * @param {number} params.id   // ID sent from delete button
     */
    async run(context, params) {
      const { $variables } = context;

      // Ensure array exists
      if (!$variables.createAllowanceInputs) {
        $variables.createAllowanceInputs = [];
      }

      // Remove the row with given ID
      $variables.createAllowanceInputs = 
        $variables.createAllowanceInputs.filter(item => item.id !== params.id);
    }
  }

  return ButtonActionChain11;
});
