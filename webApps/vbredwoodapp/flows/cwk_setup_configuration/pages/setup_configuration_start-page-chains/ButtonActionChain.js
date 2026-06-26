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

  class ButtonActionChain extends ActionChain {

    async run(context) {
      const { $variables } = context;

     const nextId =
        $variables.shiftDefinitionDataList.length === 0
          ? 1
          : Math.max(...$variables.shiftDefinitionDataList.map(r => r.id)) + 1;

      const newRow = {
        id: nextId,
        isNewRow: true,
        p_shift_id: null,
         p_shift_name: "",
            p_start_time:"",
            p_end_time: "",
            p_duration_hours: null,
      };

      // ✅ SOURCE OF TRUTH
      $variables.shiftDefinitionDataList = [
        newRow,
        ...$variables.shiftDefinitionDataList
      ];

      // ✅ REFRESH ADP FROM ARRAY
      $variables.shiftDataADP.data =
        $variables.shiftDefinitionDataList;
    }
  }

  return ButtonActionChain;
});