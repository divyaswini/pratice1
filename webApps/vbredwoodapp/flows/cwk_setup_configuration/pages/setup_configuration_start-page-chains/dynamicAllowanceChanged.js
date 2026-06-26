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

  class DynamicAllowanceChangedChain extends ActionChain {

    async run(context, params) {
      const { $variables } = context;
      const newValue = params.value;
      const rowIndex = params.current?.index;
      const columnIndex = params.current?.columnIndex;
      
      console.log('📍 Row index:', rowIndex);
      console.log('📍 Column index:', columnIndex);
      console.log('📍 New value:', newValue);
      
      // 2️⃣ Get all columns in the correct order
      const staticBefore = $variables.staticShiftColumnsBefore || [];
      const dynamicCols = $variables.dynamicAllowanceInputs || [];
      const staticAfter = $variables.staticShiftColumnsAfter || [];
      
      // Combine in table order
      const allColumns = [...staticBefore, ...dynamicCols, ...staticAfter];
      
      console.log(' Total columns:', allColumns.length);
      
      // 3️⃣ Get the specific column
      if (columnIndex < 0 || columnIndex >= allColumns.length) {
        console.error('❌ Invalid column index:', columnIndex);
        return;
      }
      
      const column = allColumns[columnIndex];
      
      if (!column || !column.field) {
        console.error('❌ Column not found or missing field at index:', columnIndex);
        return;
      }
      
      const fieldName = column.field;
      
      console.log('📋 Column:', column.headerText);
      console.log('📋 Field name:', fieldName);
      
      // 4️⃣ Update the data array directly (NO data provider events)
      const dataArray = $variables.shiftDataADP.data;
      
      if (!dataArray || rowIndex < 0 || rowIndex >= dataArray.length) {
        console.error('❌ Invalid row index or no data:', rowIndex);
        return;
      }
      
      const row = dataArray[rowIndex];
      
      if (!row) {
        console.error('❌ Row not found at index:', rowIndex);
        return;
      }
      
      //  CRITICAL: Just update the value - DO NOT fire any events
      row[fieldName] = newValue;
      
      console.log('✅ Updated successfully!');
      console.log(`   Row ${rowIndex}, Field "${fieldName}" = ${newValue}`);
      
      // 5️⃣ Also update shift_definition (the editing object)
      if ($variables.shift_definition && $variables.shift_definition.id === row.id) {
        $variables.shift_definition[fieldName] = newValue;
       
      }
      
      //  Log the updated values
      console.log('Current row state:', {
        id: row.id,
        shift_name: row.p_shift_name,
        [fieldName]: row[fieldName]
      });
    }
  }

  return DynamicAllowanceChangedChain;
});