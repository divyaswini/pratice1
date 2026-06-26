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

  class SelectValueItemChangeChain6 extends ActionChain {

    async run(context, { value }) {

      const { $variables } = context;

      debugger;

      // value contains selected PO record
      const selectedRow = value.data;

      if (selectedRow) {

        // assign task based on selected PO
        $variables.workerdterp.task_number = selectedRow.task_number;

      }

    }
  }

  return SelectValueItemChangeChain6;
});