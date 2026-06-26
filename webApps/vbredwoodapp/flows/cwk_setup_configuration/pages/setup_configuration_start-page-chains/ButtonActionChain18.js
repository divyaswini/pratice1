define(['vb/action/actionChain'], function (ActionChain) {
  'use strict';

  class ButtonActionChain18 extends ActionChain {

  async run(context) {
      const { $variables } = context;

      const nextId =
        $variables.AllowanceDataList.length === 0
          ? 1
          : Math.max(...$variables.AllowanceDataList.map(r => r.id)) + 1;

      const newRow = {
        id: nextId,
        isedit: true,
        isNewRow: true,
        p_allowance_id: null,
        p_allowance_code: '',
        p_allowance_name: ''
      };

      // ✅ SOURCE OF TRUTH
      $variables.AllowanceDataList = [
        newRow,
        ...$variables.AllowanceDataList
      ];

      // ✅ REFRESH ADP FROM ARRAY
      $variables.AllowanceDefinitionADP.data =
        $variables.AllowanceDataList;
    }
  }


  return ButtonActionChain18;
});
