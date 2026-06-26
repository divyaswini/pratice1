define([
  'vb/action/actionChain'
], (
  ActionChain
) => {
  'use strict';

  class SelectCrewChangedChain extends ActionChain {

    async run(context, { valueItem }) {
      const { $variables } = context;

      if (!valueItem || !valueItem.data) return;

      // ✅ USE data (NOT valueItem directly)
      $variables.selectedCrewId = valueItem.data.crew_id;
      $variables.selectedCrewName = valueItem.data.crew_name;
      $variables.selectedCrewItem = valueItem;

      console.log('Crew ID:', valueItem.data.crew_id);
      console.log('Crew Name:', valueItem.data.crew_name);
    }
  }

  return SelectCrewChangedChain;
});
