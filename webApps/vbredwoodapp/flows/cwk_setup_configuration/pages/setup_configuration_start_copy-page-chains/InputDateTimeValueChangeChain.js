define([
  'vb/action/actionChain',
  'vb/action/actions',
], (
  ActionChain,
  Actions
) => {
  'use strict';

  class InputDateTimeValueChangeChain extends ActionChain {

    async run(context, params) {
      const { $variables, $page } = context;

      console.log('========== START TIME CHANGED ==========');
      console.log('Value:', params.value);

      if (!params.value) {
        $variables.shift_definition.p_start_time = '';
        $variables.shift_definition_start_time_iso = null;
        $variables.shift_definition.p_duration_hours = 0;
        return;
      }

      // Store ISO format for input component
      $variables.shift_definition_start_time_iso = params.value;

      // Extract HH:mm format for storage
      const timeStr = $page.functions.extractTimeHHMM(params.value);
      console.log('Extracted HH:mm:', timeStr);

      if (!timeStr) return;

      // Store HH:mm format
      $variables.shift_definition.p_start_time = timeStr;

      console.log('Stored:', {
        hhMm: $variables.shift_definition.p_start_time,
        iso: $variables.shift_definition_start_time_iso
      });

      // Calculate duration
      if ($variables.shift_definition.p_end_time) {
        const duration = $page.functions.calculateDuration(
          timeStr,
          $variables.shift_definition.p_end_time
        );

        $variables.shift_definition.p_duration_hours = 
          Number.isFinite(duration) ? duration : 0;

        console.log('Duration:', $variables.shift_definition.p_duration_hours);
      }

      console.log('========================================');
    }
  }

  return InputDateTimeValueChangeChain;
});