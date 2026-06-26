define([
  'vb/action/actionChain',
  'vb/action/actions',
  'vb/action/actionUtils'
], (
  ActionChain,
  Actions,
  ActionUtils
) => {
  'use strict';

  class ButtonActionChain9 extends ActionChain {

    async run(context) {
      const { $variables } = context;

      // Ensure array exists
      if (!$variables.createAllowanceInputs) {
        $variables.createAllowanceInputs = [];
      }

      const list = $variables.createAllowanceInputs;
      console.log(list,"list")

      // Calculate next unique numeric ID
      const ids = list.map(row => row.id);
      console.log(ids,"ids");
      const nextId = ids.length ? Math.max(...ids) + 1 : 1;
      console.log(nextId,"nextId")

      // Add new row with empty fields
      $variables.createAllowanceInputs = [
        ...list,
        {
          id: nextId,
          p_allowance_code: "",
          p_allowance_name: ""
        }
      ];
    }
  }

  return ButtonActionChain9;
});
