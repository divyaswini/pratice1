define([
  'vb/action/actionChain',
  'vb/action/actions'
], function (
  ActionChain,
  Actions
) {
  'use strict';

  class vbEnterListener extends ActionChain {

   async run(context) {
      const { $variables } = context;

      /* =====================================================
       * 1️⃣ LOAD ALLOWANCE DEFINITIONS
       * ===================================================== */

      $variables.AllowanceDataList = [];

      const allowanceResp = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getCWK_ALLOWANCES_TYPE2'
      });

      if (allowanceResp?.body?.items) {
        let allowanceCounter = 0;

        allowanceResp.body.items.forEach(item => {
          $variables.AllowanceDataList.push({
            id: allowanceCounter++,
            isNewRow: false,
            isedit: false,
            p_allowance_id: item.allowance_id,
            p_allowance_code: item.allowance_code,
            p_allowance_name: item.allowance_name,
            p_unit: item.unit,
            p_type: item.type
          });
        });
      }

      // Refresh Allowance table
      $variables.AllowanceDefinitionADP.data =
        $variables.AllowanceDataList;

      /* =====================================================
       * 2️⃣ LOAD SHIFT DEFINITIONS WITH ALLOWANCES
       * ===================================================== */

      $variables.shiftDefinitionDataList = [];

      const shiftResp = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getCWK_SHIFT_ALLOWANCE_GETS',
      });

      if (shiftResp?.body?.items) {
        let shiftCounter = 0;

        shiftResp.body.items.forEach(item => {
          $variables.shiftDefinitionDataList.push({
            id: shiftCounter++,
            isNewRow: false,
            p_shift_id: item.shift_id,
            p_shift_name: item.shift_name,
            p_shift_code:item.shift_code,
            p_start_time: item.start_time,
            p_end_time: item.end_time,
            p_duration_hours: item.duration_hours,
            
          });
        });
      }

      // Refresh Shift table
      $variables.shiftDataADP.data =
        $variables.shiftDefinitionDataList;
        /* =====================================================
       * 2️⃣ LOAD integration endpoints
       * ===================================================== */

      $variables.integrationEndpointDataList = [];

      const integrationResp = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getCwk_int_endpoint2',
      });
      if (integrationResp?.body?.items) {
        let integrationCounter = 0;

        integrationResp.body.items.forEach(item => {
          $variables.integrationEndpointDataList.push({
            id: integrationCounter++,
            isNewRow: false,
            p_module: item.module,
            p_int_endpoint_id:item.int_endpoint_id,
            p_api_endpoint: item.api_endpoint,
            p_last_sync: item.last_sync,
            p_status: item.status,
                      });
        });
      }

      // Refresh integration table
      $variables.integrationEndpointADP.data =
        $variables.integrationEndpointDataList;
    }
  }
  return vbEnterListener;
});
