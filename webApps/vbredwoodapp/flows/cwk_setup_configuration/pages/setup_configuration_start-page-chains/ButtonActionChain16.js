define([
  'vb/action/actionChain',
  'vb/action/actions'
], function (
  ActionChain,
  Actions
) {
  'use strict';

  class ButtonActionChain16 extends ActionChain {

    async run(context, { event }) {
      const { $variables } = context;

      debugger;

      /* =====================================================
       * 1️⃣ GET SELECTED SHIFT
       * ===================================================== */
      const clickedRow = $variables.selectedShift;
      if (!clickedRow) {
        return;
      }

      $variables.selectedShiftForSave = clickedRow;

      /* =====================================================
       * 2️⃣ RESET DYNAMIC INPUTS (ADD ROW SECTION)
       * ===================================================== */
      $variables.dynamicAllowanceInputs = [
        {
          id: 1,
          allowance_id: null,
          allowanceItem: null,
          amount: null
        }
      ];

      /* =====================================================
       * 3️⃣ LOAD SHIFT ALLOWANCES FOR SELECTED SHIFT
       * ===================================================== */
      $variables.shiftDefinitionAllowanceDataList = [];

      const shiftId = clickedRow.p_shift_id;

      if (shiftId) {

        const response = await Actions.callRest(context, {
          endpoint: 'CRW_ORDS/getCWK_SHIFT_ALLOWANCES_GETJOIN',
          uriParams: {
            P_SHIFT_ID: shiftId
          }
        });

        if (Array.isArray(response?.body?.items)) {
          let counter = 0;

          response.body.items.forEach(item => {

            // 🔍 FIND TYPE FROM ALLOWANCE DEFINITIONS
            const def = $variables.AllowanceDataList.find(
              a => a.p_allowance_id === item.allowance_id
            );

            $variables.shiftDefinitionAllowanceDataList.push({
              id: counter++,
              isNewRow: false,

              shift_allow_id: item.shift_allow_id,
              allowance_id: item.allowance_id,
              allowance_name: item.allowance_name,

              shift_name: item.shift_name,
              shift_code: item.shift_code,

              amount: item.amount,

              // 🔥 REQUIRED FOR AMOUNT TEMPLATE
              p_type: def ? def.p_type : null
            });
          });
        }
      }

      /* =====================================================
       * 4️⃣ BIND DATA TO DIALOG TABLE ADP
       * ===================================================== */
      $variables.shiftDefinitionAllowanceADP.data =
        $variables.shiftDefinitionAllowanceDataList;

      /* =====================================================
       * 5️⃣ OPEN ALLOWANCE DIALOG
       * ===================================================== */
      await Actions.callComponentMethod(context, {
        selector: '#oj-dialog-1532492421-2',
        method: 'open'
      });
    }
  }

  return ButtonActionChain16;
});
