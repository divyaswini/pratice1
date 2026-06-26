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

  class ButtonActionChain12 extends ActionChain {

    async run(context) {
      const { $variables } = context;
      const tableRows = $variables.getCWKALLOWANCESTYPE2ListSDP?.data || [];
      
      if (tableRows.length === 0) {
        await Actions.fireNotificationEvent(context, {
          message: 'No allowances found to add',
          summary: 'Warning',
          type: 'warning',
          displayMode: 'transient'
        });
        return;
      }

      // 2️⃣ Sanitizer function
      const sanitize = name =>
        name.toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, '');

      // 3️⃣ Build field map (field_name → allowance_id)
      const fieldMap = {};
      tableRows.forEach(row => {
        const field = sanitize(row.allowance_name);
        fieldMap[field] = row.allowance_id;
      });

      // Store the mapping
      $variables.allowanceFieldMap = fieldMap;
      console.log('✅ Allowance field map created:', fieldMap);

      // 4️⃣ Build dynamic columns
      const dynamicColumns = tableRows.map(row => {
        const field = sanitize(row.allowance_name);
        return {
          headerText: row.allowance_name,
          field: field,
          template: "DynamicAllowance",
          editable: true,
          headerStyle: "background-color:#413D3B; color:#FFFFFF;border-bottom:2px solid #d0d0d0;"
        };
      });

      $variables.dynamicAllowanceInputs = dynamicColumns;
      console.log('Dynamic columns created:', dynamicColumns.length);
      
      // 5️⃣ Apply dynamic fields to existing shift rows
      const shiftRows = $variables.shiftDataADP.data || [];

      for (let i = 0; i < shiftRows.length; i++) {
        const shiftRow = shiftRows[i];
        
        // Add each dynamic allowance field
        for (let j = 0; j < dynamicColumns.length; j++) {
          const col = dynamicColumns[j];
          const fieldName = col.field;
          
          // Initialize if doesn't exist
          if (!(fieldName in shiftRow)) {
            shiftRow[fieldName] = null;
          }
        }
      }

      console.log('✅ Applied fields to', shiftRows.length, 'existing rows');

      // 6️⃣ Refresh table
      await Actions.fireDataProviderEvent(context, {
        target: $variables.shiftDataADP,
        refresh: null,
      });

      // 7️⃣ Success notification
      await Actions.fireNotificationEvent(context, {
        message: `${dynamicColumns.length} allowance columns added successfully`,
        summary: 'Success',
        type: 'confirmation',
        displayMode: 'transient'
      });

      // 8️⃣ Close dialog
      await Actions.callComponentMethod(context, {
        selector: '#oj-dialog-1532492421-1',
        method: 'close'
      });
    }
  }

  return ButtonActionChain12;
});