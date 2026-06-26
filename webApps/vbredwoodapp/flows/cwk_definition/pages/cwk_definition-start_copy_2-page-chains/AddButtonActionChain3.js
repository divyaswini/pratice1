define([
  'vb/action/actionChain',
  'vb/action/actions'
], (
  ActionChain,
  Actions
) => {
  'use strict';

  class AddButtonActionChain3 extends ActionChain {

    /**
     * @param {Object} context
     * @param {Object} params
     * @param {any} params.event
     * @param {any} params.originalEvent
     * @param {any} params.data
     */
    async run(context, { event, originalEvent, data }) {
      const { $page, $variables, $application } = context;

      /* --------------------------------
       * 1️⃣ CREATE NEW ROW OBJECT
       * -------------------------------- */
      const newRow = {
        ...$variables.workerdterp_copy,
        id: $variables.employeeADP.data.length === 0
          ? 1
          : Math.max(...$variables.employeeADP.data.map(r => r.id || 0)) + 1,
        isnew: 'Y'   // optional flag
      };

      /* --------------------------------
       * 2️⃣ ADD ROW AT TOP
       * -------------------------------- */
      $variables.employeeADP.data = [
        newRow,
        ...$variables.employeeADP.data
      ];

      /* --------------------------------
       * 3️⃣ REFRESH TABLE
       * -------------------------------- */
      await Actions.fireDataProviderEvent(context, {
        target: $variables.employeeADP,
        refresh: true
      });

  const response = await Actions.callRest(context, {
    endpoint: 'CRW_ORDS/getERP_WORKER',
  });

if ( $application.variables.masterscreen.length === 0) {

  if (response.ok) {
  $application.variables.masterscreen = response.body.items;
  } 

}

       const response1 = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getCWK_ERP_PROJECT_NUMBER_CONDITION',
        uriParams: {
          'P_PROJECT_NUMBER': data.project_number,
        },
      });

      // $variables.projectarray = response1.body.items;

    }
  }

  return AddButtonActionChain3;
});
