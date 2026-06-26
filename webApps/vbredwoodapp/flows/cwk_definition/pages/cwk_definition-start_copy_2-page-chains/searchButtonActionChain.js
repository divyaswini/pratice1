define([
  'vb/action/actionChain',
  'vb/action/actions'
], function (
  ActionChain,
  Actions
) {
  'use strict';

  class searchButtonActionChain7 extends ActionChain {

    async run(context) {
      const { $variables } = context;
      debugger;

      /* =================================================
       * 1️⃣ READ SEARCH VALUES
       * ================================================= */
      const workerNumber = $variables.searchObj.person_number;
      const workerName   = $variables.searchObj.display_name;

      console.log('Search:', workerNumber, workerName);

      /* =================================================
       * 2️⃣ CALL API
       * ================================================= */
      const response = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getCWK_MASTER_GETALL2',
        uriParams: {
          p_worker_name: workerName || null
        }
      });

     if (
  !response?.ok ||
  !Array.isArray(response?.body?.items) ||
  response.body.items.length === 0
) {

  // clear table
  $variables.employeeADP.data = [];

  // show notification only when search button clicked
  if (!$variables.isSaveAction) {

    await Actions.fireNotificationEvent(context, {
      summary: 'No Data Found',
      message: 'Data not found click Add and Create the data.',
      type: 'warning',
      displayMode: 'transient'
    });

  }

  return;
}

      const items = response.body.items;
      console.log('Assignments returned:', items.length);

      /* =================================================
       * 4️⃣ MAP API DATA → TABLE STRUCTURE
       * ================================================= */
      const tableData = items.map((row, index) => ({
        id: index,

        // Worker
        display_name: row.worker_name,
        person_number: row.cwk_worker_number,
        email_address: row.worker_email,

        // Assignment
        assignment_id: row.cwk_assignment_id,
        status: row.worker_status,

        // Project / Task
        project_number: row.project_number,
        task_number: row.task_number,

        // Supplier / PO
        supplier: row.supplier,
        supplier_site: row.supplier_site,
        po_number: row.po_number,
        po_line_id: row.po_line,
        po_header_id: row.po_header_id || null,

        // Financials
        rate: row.rate,
        price_type: row.price_type,
        amount: row.amount,
        quantity: row.qty,
        allocation: row.percentage_of_allowcation,

        // Dates
        start_date: row.assignment_start_date,
        end_date: row.assignment_end_date,

        isnew: 'N'
      }));

      /* =================================================
       * 5️⃣ SET TABLE DATA
       * ================================================= */
      $variables.employeeADP.data = tableData;
    }
  }

  return searchButtonActionChain7;
});
