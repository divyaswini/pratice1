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

  class PageVbEnterChain extends ActionChain {

    async run(context, { event }) {

      const { $variables, $functions } = context;

      debugger;

      // ---- CALL BOTH APIs ----
      const res1 = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getERP_WORKER',
      });

      // const res2 = await Actions.callRest(context, {
      //   endpoint: 'CRW_ORDS/getCWK_CREW_MASTER_UPSERT',
      // });

      if (!res1.ok ) {
        console.error("Both API calls failed");
        return;
      }

      // ---- NORMALIZE BOTH API RESPONSES ----
      const api1Normalized = $functions.getUnifiedWorkerData(
        res1.body?.items || [],
        "API1"
      );

      // const api2Normalized = $functions.getUnifiedWorkerData(
      //   res2.body?.items || [],
      //   "API2"
      // );

      // ---- MERGE ----
      const merged = [...api1Normalized];

      // ---- USE YOUR EXISTING UNIQUE FUNCTIONS ----
      const uniqPerson = await $functions.getUniquePerson_number(merged);
      const uniqDisplay = await $functions.getUniquedisplayname(merged);
      const uniqStatus = await $functions.getUniquestatus(merged);

      // ---- ASSIGN TO ADPs ----
      $variables.PersonnumberADP.data = uniqPerson;
      $variables.diaplaynameADP.data = uniqDisplay;
    //  $variables.statusADP.data = uniqStatus;

      // IMPORTANT: store full merged list for search
      $variables.fullMergedList = merged;

     
    }
  }

  return PageVbEnterChain;
});
