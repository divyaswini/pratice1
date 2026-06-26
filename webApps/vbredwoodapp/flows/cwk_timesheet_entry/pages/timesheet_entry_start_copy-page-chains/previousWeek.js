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

  
   class previousWeek extends ActionChain {
    async run(context) {
      const { $variables } = context;

      if (!$variables.weekStartDate) return;

      // Convert ISO string to Date
      const date = new Date($variables.weekStartDate);

      // Get Monday of current week
      const day = date.getDay(); // Sun=0, Mon=1
      const diff = day === 0 ? -6 : 1 - day;
      date.setDate(date.getDate() + diff);

      // Go to previous week
      date.setDate(date.getDate() - 7);

      // Set back as ISO string
      $variables.weekStartDate = date.toISOString();
    }
  }

  return previousWeek;
});

 
