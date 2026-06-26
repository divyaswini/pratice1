define([
  'vb/action/actionChain'
], (ActionChain) => {
  'use strict';

  class UpdateButtonActionChain extends ActionChain {

    async run(context) {
      const { $variables } = context;

        /* Enable editing again */
      $variables.isTableReadonly = false;

      /* Enable save */
      $variables.isSaveEnabled = true;

      /* Hide update button */
      $variables.showUpdateButton = false;
    }
  }

  return UpdateButtonActionChain;
});
