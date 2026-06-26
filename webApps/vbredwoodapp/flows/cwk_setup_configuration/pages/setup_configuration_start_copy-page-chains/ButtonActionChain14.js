define([
  'vb/action/actionChain',
  'vb/action/actions'
], (
  ActionChain,
  Actions
) => {
  'use strict';

  class ButtonActionChain14 extends ActionChain {

    async run(context) {
      const { $variables } = context;

     console.log('=== SAVE SHIFT TO API ===');

      // 1️⃣ Get the selected shift
      const selectedShift = $variables.selectedShiftForSave;
      
      if (!selectedShift || !selectedShift.id) {
        await Actions.fireNotificationEvent(context, {
          message: 'Please edit a shift row first before saving',
          summary: 'No Shift Selected',
          type: 'error',
          displayMode: 'transient'
        });
        return;
      }

      console.log('📋 Selected shift:', JSON.parse(JSON.stringify(selectedShift)));
      console.log('📋 Number of fields:', Object.keys(selectedShift).length);

      // 2️⃣ Validate required fields
      if (!selectedShift.p_shift_name || !selectedShift.p_shift_name.trim()) {
        await Actions.fireNotificationEvent(context, {
          message: 'Shift name is required',
          summary: 'Validation Error',
          type: 'error',
          displayMode: 'transient'
        });
        return;
      }

      if (!selectedShift.p_start_time || !selectedShift.p_end_time) {
        await Actions.fireNotificationEvent(context, {
          message: 'Start time and end time are required',
          summary: 'Validation Error',
          type: 'error',
          displayMode: 'transient'
        });
        return;
      }

      // 3️⃣ Get the allowance field map
      const fieldMap = $variables.allowanceFieldMap || {};
      
      console.log('📋 Allowance field map:', fieldMap);

      // 4️⃣ Build p_allowances array
      const allowances = [];
      
      for (const [fieldName, allowanceId] of Object.entries(fieldMap)) {
        const amount = selectedShift[fieldName];
        
        // Only include allowances with amounts
        if (amount != null && amount !== "" && amount !== 0) {
          allowances.push({
            shift_allow_id: null,
            allowance_id: Number(allowanceId),
            amount: Number(amount)
          });
          
          console.log(`✅ Added allowance: ${fieldName} → ID ${allowanceId} = ${amount}`);
        }
      }

      console.log('📋 Total allowances:', allowances.length);

      // 5️⃣ Build the final payload
      const payload = {
        p_shift_id: null, // null for new shift, or use selectedShift.shift_id if editing
        p_shift_name: selectedShift.p_shift_name,
        p_start_time: selectedShift.p_start_time,
        p_end_time: selectedShift.p_end_time,
        p_duration_hours: Number(selectedShift.p_duration_hours || 0),
        p_allowances: allowances
      };

      console.log('📤 Final API Payload:', JSON.stringify(payload, null, 2));

      // 6️⃣ Call POST API
      try {
        const callRestResult = await Actions.callRest(context, {
          endpoint: 'CRW_ORDS/postCWK_SHIFT_ALLOWANCE',
          body:payload
        });

        if (callRestResult.ok) {
          console.log('✅ API Response:', callRestResult.body);
          
          await Actions.fireNotificationEvent(context, {
            message: `Shift "${payload.p_shift_name}" saved successfully`,
            summary: 'Success',
            type: 'confirmation',
            displayMode: 'transient'
          });

          // 7️⃣ Refresh the table to show saved data
          await Actions.fireDataProviderEvent(context, {
            target: $variables.shiftDataADP,
            refresh: null
          });

          // 8️⃣ Clear selected shift
          $variables.selectedShiftForSave = {};

        } else {
          console.error('❌ API Error:', callRestResult);
          
          await Actions.fireNotificationEvent(context, {
            message: callRestResult.error?.detail || 'Failed to save shift',
            summary: 'API Error',
            type: 'error',
            displayMode: 'persist'
          });
        }

      } catch (error) {
        console.error('❌ Exception:', error);
        
        await Actions.fireNotificationEvent(context, {
          message: error.message || 'An error occurred while saving',
          summary: 'Error',
          type: 'error',
          displayMode: 'persist'
        });
      }
    }
  }

  return ButtonActionChain14;
});
