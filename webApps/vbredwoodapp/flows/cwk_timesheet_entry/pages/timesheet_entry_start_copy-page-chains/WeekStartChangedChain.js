define([
  'vb/action/actionChain'
], (
  ActionChain
) => {
  'use strict';

  class WeekStartChangedChain extends ActionChain {

    async run(context, { value }) {
      const { $variables } = context;
      if (!value) return;

      // value is already ISO string: yyyy-MM-dd
      const inputDate = new Date(value);

      // Calculate Monday
      const day = inputDate.getDay(); // 0=Sun
      const diffToMonday = (day === 0 ? -6 : 1) - day;
      const weekStart = new Date(inputDate);
      weekStart.setDate(inputDate.getDate() + diffToMonday);

      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekStart.getDate() + 6);

      // ---------- ISO FORMAT (for oj-input-date) ----------
      const toISO = d =>
        d.toISOString().split('T')[0]; // yyyy-MM-dd

      // ---------- BACKEND FORMAT (dd-MM-yyyy) ----------
      const toBackend = d =>
        `${String(d.getDate()).padStart(2, '0')}-${String(d.getMonth() + 1).padStart(2, '0')}-${d.getFullYear()}`;

      // ✅ oj-input-date MUST get ISO
      $variables.weekStartDate = toISO(weekStart);

      // ✅ backend dates
      $variables.start_date = toBackend(weekStart);
      console.log($variables.start_date,"$variables.start_date");
      $variables.end_date = toBackend(weekEnd);
    }
  }

  return WeekStartChangedChain;
});
