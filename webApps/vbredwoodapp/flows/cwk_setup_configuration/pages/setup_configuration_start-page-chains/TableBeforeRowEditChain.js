define([
  'vb/action/actionChain',
  'vb/action/actions',
], (
  ActionChain,
  Actions
) => {
  'use strict';

  class tableBeforeRowEdit extends ActionChain {

    async run(context, { rowData }) {
      const { $variables, $page } = context;

      console.log('========== ROW EDIT STARTED ==========');
      console.log('Row data:', rowData);

      // Copy row data
      $variables.shift_definition = { ...rowData };

      // Convert HH:mm to ISO for oj-input-time
      if (rowData.p_start_time) {
        $variables.shift_definition_start_time_iso = 
          $page.functions.timeToISO(rowData.p_start_time);
      } else {
        $variables.shift_definition_start_time_iso = null;
      }

      if (rowData.p_end_time) {
        $variables.shift_definition_end_time_iso = 
          $page.functions.timeToISO(rowData.p_end_time);
      } else {
        $variables.shift_definition_end_time_iso = null;
      }

      console.log('ISO times:', {
        start: $variables.shift_definition_start_time_iso,
        end: $variables.shift_definition_end_time_iso
      });
      console.log('=====================================');
    }
  }

  return tableBeforeRowEdit;
});