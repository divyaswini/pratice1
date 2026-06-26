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

      /* ===================================================== */
      /* 🔒 PREVENT DOUBLE CLICK */
      /* ===================================================== */
      if ($variables.isSaveInProgress) {
        return;
      }
      $variables.isSaveInProgress = true;

      /* ✅ Track if save succeeded to suppress false error notification */
      let saveCompleted = false;

      try {

        /* ===================================================== */
        /* 1️⃣ COLLECT CHANGED RECORDS */
        /* ===================================================== */
        let changeRecords = [];

        const changedRecords = await $page.variables.employeeBDP.instance.getSubmittableItems();

        changedRecords.forEach((itm) => {
          changeRecords.push(itm.item.data);
        });

        const data = changeRecords;

        /* ===================================================== */
        /* 2️⃣ CHECK IF DATA EXISTS */
        /* ===================================================== */
        if (!data || data.length === 0) {
          await Actions.fireNotificationEvent(context, {
            summary: 'Enter all Worker details and save',
            message: 'No records available to save.',
            type: 'warning',
            displayMode: 'transient',
          });
          return;
        }

        /* ===================================================== */
        /* 3️⃣ VALIDATION */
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
            summary: 'Please fill all fields before saving.',
            type: 'error',
            displayMode: 'transient',
            message: 'Please fill all fields before saving.',
          });
          return;
        }

        /* ===================================================== */
        /* 4️⃣ SAVE RECORDS VIA REST */
        /* ===================================================== */
        let successCount = 0;
        let hasError = false;

        await ActionUtils.forEach(
          data,
          async (item) => {
            try {

              const payload = await $functions.getpayload(item);

              const response = await Actions.callRest(context, {
                endpoint: 'CRW_ORDS/postCWK_MASTER_UPSERT',
                body: payload
              });

              if (response.ok) {
                successCount++;
              } else {
                hasError = true;
                console.error('REST call failed for item:', JSON.stringify(item));
                console.error('Response status:', response.status);
                console.error('Response body:', JSON.stringify(response.body));
              }

            } catch (itemError) {
              hasError = true;
              console.error('Error processing item:', JSON.stringify(item), itemError);
            }

          },
          { mode: 'serial' }
        );

        /* ===================================================== */
        /* 5️⃣ NOTIFICATIONS + REFRESH */
        /* ===================================================== */
        if (hasError) {

          await Actions.fireNotificationEvent(context, {
            summary: 'Error',
            message: 'Some records failed to save.',
            type: 'error',
            displayMode: 'transient'
          });

        } else if (successCount > 0) {

          /* ✅ Mark save as completed BEFORE refresh
             so outer catch won't show error notification */
          saveCompleted = true;

          await Actions.fireNotificationEvent(context, {
            summary: 'Data saved successfully.',
            type: 'confirmation',
            displayMode: 'transient',
          });

          try {
            await $page.variables.employeeBDP.instance.refresh();
          } catch (refreshError) {
            console.warn('BDP refresh failed (non-critical):', refreshError);
          }

        }

      } catch (error) {

        console.error('Save action failed:', error);
        console.error('Error message:', error?.message);
        console.error('Error stack:', error?.stack);

        /* ✅ Only show error notification if save did NOT complete.
           If saveCompleted = true, data was saved fine —
           the error is non-critical (e.g. refresh or post-save step) */
        if (!saveCompleted) {
          await Actions.fireNotificationEvent(context, {
            summary: 'Unexpected Error',
            message: error?.message || 'Something went wrong while saving.',
            type: 'error',
            displayMode: 'transient'
          });
        }

      } finally {

        $variables.isSaveInProgress = false;

      }

    }
  }

  return savesaveButtonActionChain;
});