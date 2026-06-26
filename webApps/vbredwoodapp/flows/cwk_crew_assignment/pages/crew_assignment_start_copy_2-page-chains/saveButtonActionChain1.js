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

  class saveButtonActionChain1 extends ActionChain {

    async run(context, { event }) {
      const { $variables, $functions } = context;

      $variables.buttonhide = true;

      try {
        /* =====================================================
         * 1️⃣ Build Crew Payload
         * ===================================================== */
        const payloadfields = await $functions.getpayloadfields(
          $variables.headerinfo.crew_start_date,
          $variables.headerinfo.crew_name,
          $variables.headerinfo.shift_id,
          $variables.headerinfo.crew_end_date,
          $variables.headerinfo.timesheet_frequency,
          $variables.headerinfo.weekstartday,
          $variables.headerinfo.weekendday,
          $variables.headerinfo.work_hours,
          $variables.headerinfo.worklogin_type,
          $variables.headerinfo.timesheet_submission_method,
          $variables.headerinfo.timesheet_approval_method,
          $variables.crewid
        );

        /* =====================================================
         * 2️⃣ Save Crew (UPSERT)
         * ===================================================== */
        const saveCrewResponse = await Actions.callRest(context, {
          endpoint: 'CRW_ORDS/postCWK_CREW_MASTER_UPSERT',
          body: payloadfields,
        });

        if (!saveCrewResponse.ok) {
          throw new Error('Crew save failed');
        }

        /* =====================================================
         * 3️⃣ Get Crew ID
         * ===================================================== */
        const crewResponse = await Actions.callRest(context, {
          endpoint: 'CRW_ORDS/getCWK_CREW_MASTER_UPSERT',
          uriParams: {
            crew_name: $variables.headerinfo.crew_name,
          },
        });

        const crewId = crewResponse.body?.items?.[0]?.crew_id;

        $variables.crewid = crewId;  

        if (!crewId) {
          throw new Error('Crew ID not found');
        }

        /* =====================================================
         * 4️⃣ Get Shift Allowances
         * ===================================================== */
        const allowanceResponse = await Actions.callRest(context, {
          endpoint: 'CRW_ORDS/getCREW_SHIFT_ALLOWANCES',
        });

        const allAllowances = allowanceResponse.body?.items || [];

        /* =====================================================
         * 5️⃣ Filter Allowances by Selected Shift
         * (Multiple rows per shift are VALID)
         * ===================================================== */
        const selectedShiftId = $variables.headerinfo.shift_id;

        const filteredAllowances = allAllowances.filter(
          item => item.shift_id === selectedShiftId
        );

        if (filteredAllowances.length === 0) {
         
        }

        /* =====================================================
         * 6️⃣ Build Crew Allowance Payload (ARRAY)
         * ===================================================== */
        const crewAllowancePayload = filteredAllowances.map(item => ({
          p_crew_id: crewId,
         p_allowance_id: item.allowance_id,
          p_amount: item.allowance_amount ?? 0,
        }));

        /* =====================================================
         * 7️⃣ Post Crew Allowances (ONE OBJECT AT A TIME)
         * ===================================================== */
        for (const allowance of crewAllowancePayload) {
          const resp = await Actions.callRest(context, {
            endpoint: 'CRW_ORDS/postCREW_ALLOWANCE',
            body: allowance,
          });

          if (!resp.ok) {
            throw new Error('Failed to save crew allowance');
          }
        }

        /* =====================================================
         * 8️⃣ Success Notification
         * ===================================================== */
        await Actions.fireNotificationEvent(context, {
          summary: 'Data saved successfully',
          displayMode: 'transient',
          type: 'confirmation',
        });

      window.scrollTo({ top: 0, behavior: 'smooth' });

      } catch (error) {
        

        await Actions.fireNotificationEvent(context, {
          summary: 'Save Failed',
          message: error.message,
          displayMode: 'transient',
          type: 'error',
        });
      }
    }
  }

  return saveButtonActionChain1;
});
