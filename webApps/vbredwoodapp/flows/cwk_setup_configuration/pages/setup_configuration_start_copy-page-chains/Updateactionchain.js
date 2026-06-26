define([
  'vb/action/actionChain',
  'vb/action/actions'
], function (
  ActionChain,
  Actions
) {
  'use strict';

  class Updateactionchain extends ActionChain {

    async run(context) {
      const { $variables, $functions } = context;
      debugger;

      /* =====================================================
       * 1️⃣ VALIDATE SELECTED SHIFT
       * ===================================================== */
      let selectedShift = $variables.selectedShiftForSave;

      if (!selectedShift) {
        await Actions.fireNotificationEvent(context, {
          summary: 'Error',
          message: 'No shift selected',
          type: 'error'
        });
        return;
      }

      if (
        !$variables.dynamicAllowanceInputs ||
        $variables.dynamicAllowanceInputs.length === 0
      ) {
        await Actions.fireNotificationEvent(context, {
          summary: 'Validation Error',
          message: 'Please add at least one allowance',
          type: 'warning',
          displayMode: 'persist'
        });
        return;
      }

      /* =====================================================
       * 2️⃣ PREPARE ALLOWANCES PAYLOAD
       * ===================================================== */
      const allowances = $variables.dynamicAllowanceInputs
        .filter(row => row.allowance_id)
        .map(row => ({
          shift_allow_id: row.shift_allow_id || null,
          allowance_id: row.allowance_id,
          amount: row.amount
        }));

      if (allowances.length === 0) {
        await Actions.fireNotificationEvent(context, {
          summary: 'Error',
          message: 'Invalid allowance selection',
          type: 'error'
        });
        return;
      }

      /* =====================================================
       * 3️⃣ FINAL PAYLOAD
       * ===================================================== */
      const payload = {
        p_shift_id: selectedShift.p_shift_id || null,
        p_shift_name: selectedShift.p_shift_name,
        p_shift_code: selectedShift.p_shift_code,
        p_start_time: selectedShift.p_start_time,
        p_end_time: selectedShift.p_end_time,
        p_duration_hours: selectedShift.p_duration_hours,
        p_allowances: allowances
      };

      /* =====================================================
       * 4️⃣ SAVE API
       * ===================================================== */
      const saveResp = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/postCWK_SHIFT_ALLOWANCE',
        body: payload
      });

      if (saveResp?.status !== 200) {
        await Actions.fireNotificationEvent(context, {
          summary: 'Error',
          message: 'Failed to save shift allowances',
          type: 'error'
        });
        return;
      }

      /* =====================================================
       * 🔥 CRITICAL FIX – SET SHIFT ID FROM RESPONSE
       * ===================================================== */
      const newShiftId = saveResp?.body?.p_out_shift_id;

      if (newShiftId) {
        selectedShift = {
          ...selectedShift,
          p_shift_id: newShiftId
        };
        $variables.selectedShiftForSave = selectedShift;
      }

      /* =====================================================
       * 5️⃣ SUCCESS MESSAGE
       * ===================================================== */
      await Actions.fireNotificationEvent(context, {
        summary: 'Success',
        message: 'Shift allowances saved successfully',
        type: 'confirmation',
        displayMode: 'transient'
      });

      /* =====================================================
       * 6️⃣ SHIFT MASTER REFRESH
       * ===================================================== */
      const shiftResp = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getCWK_SHIFT_ALLOWANCE_GETS'
      });

      const saveData = await $functions.getPayload(shiftResp.body.items);
      $variables.shiftDataADP.data = saveData;

      /* =====================================================
       * 7️⃣ DIALOG TABLE REFRESH (NOW WORKS)
       * ===================================================== */
      $variables.shiftDefinitionAllowanceDataList = [];

      const dialogResp = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getCWK_SHIFT_ALLOWANCES_GETJOIN',
        uriParams: {
          P_SHIFT_ID: selectedShift.p_shift_id   // 🔥 NOW NOT NULL
        }
      });

      if (Array.isArray(dialogResp?.body?.items)) {
        dialogResp.body.items.forEach(item => {

          const def = $variables.AllowanceDataList.find(
            a => a.p_allowance_id === item.allowance_id
          );

          $variables.shiftDefinitionAllowanceDataList.push({
            id: item.shift_allow_id,
            isNewRow: false,
            shift_allow_id: item.shift_allow_id,
            allowance_id: item.allowance_id,
            allowance_name: item.allowance_name,
            amount: item.amount,
            shift_name: item.shift_name,
            shift_code: item.shift_code,
            p_type: def ? def.p_type : null
          });
        });
      }

      $variables.shiftDefinitionAllowanceADP.data =
        $variables.shiftDefinitionAllowanceDataList;

      await Actions.fireDataProviderEvent(context, {
        target: $variables.shiftDefinitionAllowanceADP,
        refresh: null
      });

      /* =====================================================
       * 8️⃣ RESET INPUTS
       * ===================================================== */
      $variables.dynamicAllowanceInputs = [
        {
          id: 1,
          allowance_id: null,
          allowanceItem: null,
          amount: null
        }
      ];
    }
  }

  return Updateactionchain;
});
