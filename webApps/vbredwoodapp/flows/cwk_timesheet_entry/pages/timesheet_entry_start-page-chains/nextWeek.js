define([
  'vb/action/actionChain'
], function (ActionChain) {
  'use strict';

  class nextWeek extends ActionChain {
    async run(context) {
      const { $variables } = context;

      if (!$variables.weekStartDate) return;

      // Convert ISO string to Date
      const date = new Date($variables.weekStartDate);

      // Get Monday of current week
      const day = date.getDay();
      const diff = day === 0 ? -6 : 1 - day;
      date.setDate(date.getDate() + diff);

      // Go to next week
      date.setDate(date.getDate() + 7);

      // Set back as ISO string
      $variables.weekStartDate = date.toISOString();
    }
  }

  return nextWeek;
});
