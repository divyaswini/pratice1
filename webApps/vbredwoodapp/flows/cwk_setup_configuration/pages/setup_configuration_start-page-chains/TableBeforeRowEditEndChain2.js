define([
  'vb/action/actionChain'
], function (ActionChain) {
  'use strict';

  class TableBeforeRowEditEndChain2 extends ActionChain {

    async run(context, { accept, rowIndex }) {
      const { $variables } = context;

      

      // ✅ UPDATE ARRAY
      $variables.AllowanceDataList[rowIndex] = {
        ...$variables.newAllowanceRow,
        isNewRow: true
      };

      // ✅ REFRESH ADP
      $variables.AllowanceDefinitionADP.data =
        $variables.AllowanceDataList;

    
    }
  }

  return TableBeforeRowEditEndChain2;
});
