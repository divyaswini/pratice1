define([
  'vb/action/actionChain',
  'vb/action/actions',
], (
  ActionChain,
  Actions
) => {
  'use strict';

  class InputDateTimeValueChangeChain1 extends ActionChain {

    async run(context, params) {
      const { $variables, $page } = context;

      console.log('========== END TIME CHANGED ==========');
      console.log('Params.value:', params.value);

      // If value is empty/null, clear and return
      if (!params.value) {
        console.log('Empty value received');
        $variables.shift_definition.p_end_time = '';
        $variables.shift_definition_end_time_iso = null;
        $variables.shift_definition.p_duration_hours = 0;
        return;
      }

      // Store ISO format for input component
      $variables.shift_definition_end_time_iso = params.value;

      // Convert to HH:mm
      const timeStr = $page.functions.extractTimeHHMM(params.value);
      
      console.log('Normalized time:', timeStr);

      if (!timeStr) {
        console.error('Failed to normalize time!');
        return;
      }

      // Store as HH:mm format
      $variables.shift_definition.p_end_time = timeStr;

      console.log('✅ Stored end time:', $variables.shift_definition.p_end_time);

      // Calculate duration if start time exists
      const startTime = $variables.shift_definition.p_start_time;
      console.log('Start time value:', startTime);

      if (startTime) {
        const duration = $page.functions.calculateDuration(startTime, timeStr);

        console.log('Calculated duration:', duration);

        $variables.shift_definition.p_duration_hours = 
          Number.isFinite(duration) ? duration : 0;

        console.log('✅ Updated duration hours:', $variables.shift_definition.p_duration_hours);
      } else {
        console.log(' No start time yet, skipping duration calculation');
      }

      console.log('======================================');
    }
  }

  return InputDateTimeValueChangeChain1;
});