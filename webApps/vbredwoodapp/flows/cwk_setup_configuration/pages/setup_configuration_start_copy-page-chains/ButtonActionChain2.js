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

  class ButtonActionChain2 extends ActionChain {

    /**
     * @param {Object} context
     * @param {Object} params
     * @param {object} params.event
     * @param {any} params.originalEvent
     */
    async run(context, { event, originalEvent }) {
      const { $page, $flow, $application, $constants, $variables } = context;


      const nextId =
        $variables.integrationEndpointDataList.length === 0
          ? 1
          : Math.max(...$variables.integrationEndpointDataList.map(r => r.id)) + 1;



      const newRow = {
        id: nextId,
        isNewRow: true,
        p_api_endpoint: "",
        p_last_sync: "",
        p_module: "",
        p_status: ""
      };

      // ✅ SOURCE OF TRUTH
      $variables.integrationEndpointDataList = [
        newRow,
        ...$variables.integrationEndpointDataList
      ];

      // ✅ REFRESH ADP FROM ARRAY
      $variables.integrationEndpointADP.data =
        $variables.integrationEndpointDataList;
    }
  }

  return ButtonActionChain2;
});
