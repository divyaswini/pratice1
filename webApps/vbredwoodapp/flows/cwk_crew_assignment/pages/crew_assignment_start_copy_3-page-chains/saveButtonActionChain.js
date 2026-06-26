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

  class saveButtonActionChain extends ActionChain {

    async run(context, { event, originalEvent }) {

      const { $variables, $functions, $page } = context;

      debugger;

      let changeRecords = [];

      const changedRecords = await $page.variables.tableBDP.instance.getSubmittableItems();

      changedRecords.forEach((itm) => {
        changeRecords.push(itm.item.data);
      });

      await ActionUtils.forEach($page.variables.tableBDP.instance, async (item) => {

        const newrecord = await $functions.getnewrecord(item);

        if (newrecord) {
          changeRecords.push(newrecord);
        }

      }, { mode: 'serial' });

      let hasError = false;
      let validRecords = [];

      for (let item of changeRecords) {

        const isEmptyRow =
          !item.worker_name &&
          !item.cwk_worker_number &&
          !item.shift_name &&
          !item.from_date &&
          !item.to_date &&
          !item.project_number &&
          !item.task_number &&
          !item.po_number &&
          !item.po_line &&
          !item.qty &&
          !item.percentage_of_allowcation &&
          !item.unit_rate;

        if (isEmptyRow) {
          continue;
        }

        const requiredFields = [
          item.worker_name,
          item.cwk_worker_number,
          item.shift_name,
          item.from_date,
          item.to_date,
          item.project_number,
          item.task_number,
          item.po_number,
          item.po_line,
          item.qty,
          item.percentage_of_allowcation,
          item.unit_rate
        ];

        const hasEmpty = requiredFields.some(val =>
          val === null || val === undefined || val === ''
        );

        if (hasEmpty) {
          await Actions.fireNotificationEvent(context, {
            summary: 'Please fill all fields before saving',
            type: 'error',
            displayMode: 'transient',
          });
          return;
        }

        validRecords.push(item);
      }

      if (validRecords.length === 0) {
        await Actions.fireNotificationEvent(context, {
          summary: 'Enter all worker details and save',
          type: 'error',
          displayMode: 'transient',
        });
        return;
      }

      /* =====================================================
         🚫 FINAL DUPLICATE CHECK (EXISTING + NEW + INTERNAL)
      ===================================================== */

      const uniqueSet = new Set();

      // 👉 1. Existing table data (already loaded from DB)
      const existingData = $variables.tableadp.data || [];

      existingData.forEach(item => {
        const key = `${item.project_number}|${item.task_number}|${item.po_number}`;
        uniqueSet.add(key);
      });

      // 👉 2. Now check new/edited records
      for (let item of validRecords) {

        const key = `${item.project_number}|${item.task_number}|${item.po_number}`;

        if (uniqueSet.has(key)) {

          await Actions.fireNotificationEvent(context, {
            summary: 'Duplicate data not allowed, please enter unique row',
            type: 'error',
            displayMode: 'transient',
          });

          return; // 🚫 STOP SAVE
        }

        uniqueSet.add(key);
      }

      /* =====================================================
         API CALL (UNCHANGED)
      ===================================================== */

      await ActionUtils.forEach(
        validRecords,
        async (item) => {

          const payload = await $functions.getpayload(
            item,
            $variables.headerinfo
          );

          if (payload) {
            const response = await Actions.callRest(context, {
              endpoint: 'CRW_ORDS/postCWK_CREW_MASTER_UPSERT',
              body: payload,
            });

            if (!response.ok) {
              hasError = true;
            }
          }
        },
        { mode: 'serial' }
      );

      if (hasError) {
        await Actions.fireNotificationEvent(context, {
          summary: 'Crew Master Save Failed',
          type: 'error',
          displayMode: 'transient',
        });
        return;
      }

      /* =====================================================
         REMAINING CODE (UNCHANGED)
      ===================================================== */

      const response4 = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getCWK_CREW_MASTER_UPSERT',
        uriParams: {
          crew_name: $variables.headerinfo.crew_name,
        },
      });

      if (!response4.ok || !response4.body?.items?.length) {
        await Actions.fireNotificationEvent(context, {
          summary: 'No Worker Data Found',
          type: 'error',
          displayMode: 'transient',
        });
        return;
      }

      const workerIds = [
        ...new Set(
          response4.body.items
            .map(item => item.cwk_worker_id)
            .filter(id => id !== null)
        )
      ];

      const crewId = response4.body.items[0].crew_id;

      const response3 = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getCREW_ALLOWANCE',
        uriParams: {
          crew_id: crewId,
        },
      });

      let allowances = [];

      if (response3.ok && response3.body?.items?.length) {
        allowances = response3.body.items.map(item => ({
          allowanceId: item.allowance_id,
          amount: item.amount,
          isnew: item.isnew
        }));
      }

      const today = new Date().toISOString().split('T')[0];

      if (allowances.length) {
        await ActionUtils.forEach(workerIds, async (workerId) => {

          await ActionUtils.forEach(allowances, async (allowance) => {

            if (allowance.isnew === 'Y') {

              const payload = {
                p_worker_allow_id: null,
                p_cwk_worker_id: workerId,
                p_allowance_id: allowance.allowanceId,
                p_amount: allowance.amount,
                p_effective_start: $variables.headerinfo.effective_start,
                p_effective_end: $variables.headerinfo.effective_end,
                p_created_by: $variables.headerinfo.created_by,
                p_creation_date: today,
                p_last_update_date: today,
                p_last_updated_by: $variables.headerinfo.last_updated_by
              };

              const response2 = await Actions.callRest(context, {
                endpoint: 'CRW_ORDS/postCWK_WORKER_ALLOWANCE',
                body: payload,
              });

              if (!response2.ok) {
                hasError = true;
              }
            }

          }, { mode: 'serial' });

        }, { mode: 'serial' });
      }

      if (hasError) {
        await Actions.fireNotificationEvent(context, {
          summary: 'Worker Allowance Save Failed',
          type: 'error',
          displayMode: 'transient',
        });
        return;
      }

      const refreshResp = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getCWK_CREW_MASTER_UPSERT',
        uriParams: {
          crew_name: $variables.headerinfo.crew_name,
        },
      });

      await Actions.fireNotificationEvent(context, {
        summary: 'Data Saved Successfully',
        type: 'confirmation',
        displayMode: 'transient',
      });

      if (refreshResp.ok && refreshResp.body?.items) {

        /* ✅ FIX: Flush ADP to empty first, then repopulate
           Forces table to fully re-render each row including
           the Action column + icon — without resetting the page */
        $variables.tableadp.data = [];

        await Actions.fireDataProviderEvent(context, {
          target: $variables.tableadp,
          refresh: null,
        });

        $variables.tableadp.data = refreshResp.body.items;

        await Actions.fireDataProviderEvent(context, {
          target: $variables.tableadp,
          refresh: null,
        });

      }

    }
  }

  return saveButtonActionChain;
});