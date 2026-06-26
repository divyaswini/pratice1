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

  class savesaveButtonActionChain extends ActionChain {

    async run(context) {

      const { $variables, $functions, $page } = context;

      debugger;

      /* ===================================================== */
      /* 🔒 PREVENT DOUBLE CLICK */
      let changeRecords = [];

      const changedRecords = await $page.variables.employeeBDP.instance.getSubmittableItems();

      changedRecords.forEach((itm) => {
        changeRecords.push(itm.item.data);
      });




      const results = await ActionUtils.forEach($page.variables.employeeBDP.instance, async (item, index) => {


        const newrecord = await $functions.getnewrecord(item);

        changeRecords.push(newrecord);

      }, { mode: 'serial' });

      /* ===================================================== */
      if ($variables.isSaveInProgress) {
        return;
      }
      $variables.isSaveInProgress = true;

      try {

        const data = changeRecords;
        /* ===================================================== */
        if (!data || data.length === 0) {
          await Actions.fireNotificationEvent(context, {
            summary: 'Please fill all mandatory fields before saving.',
            message: 'No records available to save.',
            type: 'warning',
            displayMode: 'transient',
          });
          return;
        }
        /* ===================================================== */
        let hasValidationError = false;

        data.forEach((row) => {

          if (
            !row.po_number ||
            !row.po_line_id ||
            !row.task_number ||
            !row.status ||
            !row.quantity ||
            !row.start_date ||
            !row.end_date
          ) {
            hasValidationError = true;
          }

        });

        if (hasValidationError) {
          await Actions.fireNotificationEvent(context, {
            summary: 'Please fill all mandatory fields before saving.',
            type: 'error',
            displayMode: 'transient',
            message: 'Please fill all mandatory fields before saving.',
          });
          return;
        }

        let successCount = 0;
        let hasError = false;

        await ActionUtils.forEach(
          data,
          async (item) => {

            const payload = await $functions.getpayload(item);

            const response = await Actions.callRest(context, {
              endpoint: 'CRW_ORDS/postCWK_MASTER_UPSERT',
              body: payload
            });

            if (response.ok) {

              successCount++;

              /* ✅ VERY IMPORTANT
                 If NEW record → assign assignment_id from DB
              */
              // if (!item.assignment_id) {

              //   item.assignment_id =
              //     response.body?.assignment_id ||
              //     response.body?.items?.[0]?.assignment_id ||
              //     item.assignment_id;

              // }

            } else {
              hasError = true;
            }

          },
          { mode: 'serial' }
        );

        /* ===================================================== */
        /* 4️⃣ NOTIFICATIONS */
        /* ===================================================== */

        if (hasError) {

          await Actions.fireNotificationEvent(context, {
            summary: 'Error',
            message: 'Some records failed to save.',
            type: 'error',
            displayMode: 'transient'
          });

        } else if (successCount > 0) {

          await Actions.fireNotificationEvent(context, {
            summary: 'Data saved successfully.',
            type: 'confirmation',
            displayMode: 'transient',
          });

          $variables.isSaveAction = true;


          await Actions.callChain(context, {
            chain: 'searchButtonActionChain',
          });

          $variables.isSaveAction = false;

          const resetAllUnsubmittedItems = await $page.variables.employeeBDP.instance.resetAllUnsubmittedItems();

        }

      } catch (error) {

        await Actions.fireNotificationEvent(context, {
          summary: 'Unexpected Error',
          message: 'Something went wrong while saving.',
          type: 'error',
          displayMode: 'transient'
        });

      } finally {

        $variables.isSaveInProgress = false;

      }

    }
  }

  return savesaveButtonActionChain;
});
