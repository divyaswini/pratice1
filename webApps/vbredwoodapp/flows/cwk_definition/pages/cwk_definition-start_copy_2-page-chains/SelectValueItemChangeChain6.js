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


      // const selectedRow = value.data;

      // if (selectedRow) {

        
      //   $variables.workerdterp.task_number = selectedRow.task_number;

      // }

      

    }
  }

  return SelectValueItemChangeChain6;
});