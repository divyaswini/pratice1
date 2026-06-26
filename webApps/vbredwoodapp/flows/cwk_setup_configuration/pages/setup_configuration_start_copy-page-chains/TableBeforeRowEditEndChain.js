define([
  'vb/action/actionChain',
  'vb/action/actions',
], (
  ActionChain,
  Actions
) => {
  'use strict';

  class tableBeforeRowEditEnd extends ActionChain {

    async run(context, { rowIndex }) {
      const { $variables, $page } = context;

      console.log('========== ROW EDIT ENDED ==========');
      console.log('Row index:', rowIndex);
      console.log('Current shift_definition:', $variables.shift_definition);

      // ENSURE HH:MM FORMAT FOR TIMES (Convert from ISO if needed)
      if ($variables.shift_definition_start_time_iso) {
        const startTime = $page.functions.extractTimeHHMM(
          $variables.shift_definition_start_time_iso
        );
        console.log('Extracted start time from ISO:', startTime);
        
        if (startTime) {
          $variables.shift_definition.p_start_time = startTime;
        }
      }

      if ($variables.shift_definition_end_time_iso) {
        const endTime = $page.functions.extractTimeHHMM(
          $variables.shift_definition_end_time_iso
        );
        console.log('Extracted end time from ISO:', endTime);
        
        if (endTime) {
          $variables.shift_definition.p_end_time = endTime;
        }
      }

      // RECALCULATE DURATION ONE LAST TIME (to ensure accuracy)
      if ($variables.shift_definition.p_start_time && $variables.shift_definition.p_end_time) {
        const duration = $page.functions.calculateDuration(
          $variables.shift_definition.p_start_time,
          $variables.shift_definition.p_end_time
        );
        
        console.log('Final duration calculation:', duration);
        
        $variables.shift_definition.p_duration_hours = 
          Number.isFinite(duration) ? duration : 0;
      }

      console.log('Final values to save:', {
        p_shift_name: $variables.shift_definition.p_shift_name,
        p_shift_code: $variables.shift_definition.p_shift_code,
        p_start_time: $variables.shift_definition.p_start_time,
        p_end_time: $variables.shift_definition.p_end_time,
        p_duration_hours: $variables.shift_definition.p_duration_hours
      });

      // UPDATE ARRAY
      $variables.shiftDefinitionDataList[rowIndex] = {
        ...$variables.shift_definition,
        isNewRow: true
      };

      console.log('Updated row in array:', $variables.shiftDefinitionDataList[rowIndex]);

      // REFRESH ADP
      $variables.shiftDataADP.data = $variables.shiftDefinitionDataList;

      console.log('ADP data assigned');

      // FIRE DATA PROVIDER EVENT
      await Actions.fireDataProviderEvent(context, {
        target: $variables.shiftDataADP,
        refresh: null
      });

      console.log('Data provider event fired');

      // CLEAR ISO TEMP VARIABLES
      $variables.shift_definition_start_time_iso = null;
      $variables.shift_definition_end_time_iso = null;

      console.log('ISO temp variables cleared');
      console.log('===================================');
    }
  }

  return tableBeforeRowEditEnd;
});