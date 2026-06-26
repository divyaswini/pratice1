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

      const results = await ActionUtils.forEach($page.variables.tableBDP.instance, async (item, index) => {


        const newrecord = await $functions.getnewrecord(item);

        changeRecords.push(newrecord);

      }, { mode: 'serial' });

     

      let hasError = false;

      /* =====================================================
         1️⃣ UPSERT CREW MASTER (TABLE ROWS)
      ===================================================== */
      await ActionUtils.forEach(
        changeRecords,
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
         2️⃣ GET CREW WORKERS (DB DATA)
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

      /* =====================================================
         3️⃣ EXTRACT WORKER IDS + CREW ID
      ===================================================== */
      const workerIds = [
        ...new Set(
          response4.body.items
            .map(item => item.cwk_worker_id)
            .filter(id => id !== null)
        )
      ];

      const crewId = response4.body.items[0].crew_id;

      /* =====================================================
         4️⃣ GET CREW ALLOWANCES (OPTIONAL)
      ===================================================== */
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
          amount: item.amount
        }));
      }
      // else → NO allowances yet (valid case)

      /* =====================================================
         5️⃣ POST WORKER ALLOWANCES (ONLY IF EXISTS)
      ===================================================== */
      const today = new Date().toISOString().split('T')[0];

      if (allowances.length) {
        await ActionUtils.forEach(
          workerIds,
          async (workerId) => {

            await ActionUtils.forEach(
              allowances,
              async (allowance) => {
                if (allowances.isnew === 'Y') {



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
              },
              { mode: 'serial' }
            );
          },
          { mode: 'serial' }
        );
      }

      if (hasError) {
        await Actions.fireNotificationEvent(context, {
          summary: 'Worker Allowance Save Failed',
          type: 'error',
          displayMode: 'transient',
        });
        return;
      }

      //     await Actions.resetVariables(context, {
      //       variables: [
      //   '$variables.tableadp',
      // ],
      //     });


      /* =====================================================
         6️⃣ REFRESH TABLE FROM DB (KEY STEP FOR + ICON)
      ===================================================== */
      const refreshResp = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getCWK_CREW_MASTER_UPSERT',
        uriParams: {
          crew_name: $variables.headerinfo.crew_name,
        },
      });



if (!changeRecords || changedRecords.length === 0){
     
        /* =====================================================
           7️⃣ FINAL SUCCESS MESSAGE
        ===================================================== */
        await Actions.fireNotificationEvent(context, {
          summary: 'Please fill all mandatory fields before saving.',
          type: 'error',
          displayMode: 'transient',
        });
        return;
      }else{
        await Actions.fireNotificationEvent(context, {
          summary: 'Data Saved Successfully',
          type: 'confirmation',
          displayMode: 'transient',
        });
      }

            if (refreshResp.ok && refreshResp.body?.items) {
        $variables.tableadp.data = refreshResp.body.items;

        await Actions.fireDataProviderEvent(context, {
          target: $variables.tableadp,
          refresh: null,
        });
      }

      await Actions.resetVariables(context, {
        variables: [
          '$variables.headerinfo',
        ],
      });

      const resetAllUnsubmittedItems = await $page.variables.tableBDP.instance.resetAllUnsubmittedItems()

      await Actions.callChain(context, {
        chain: 'searchButtonActionChain1',
      });
      // window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  return saveButtonActionChain;
});
