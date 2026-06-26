define([
  'vb/action/actionChain',
  'vb/action/actions'
], (
  ActionChain,
  Actions
) => {
  'use strict';

  class ExportTimesheetToExcel extends ActionChain {

    async run(context) {
      const { $variables } = context;

      const rows = $variables.crewWeeklyTimesheetADP?.data || [];

      if (!rows.length) {
        await Actions.fireNotificationEvent(context, {
          summary: 'INFO',
          message: 'No data to export',
          type: 'info',
          displayMode: 'transient'
        });
        return;
      }

      /* HEADER */
      let csv =
        'Worker Name,Project,Task,Record Type,Mon,Tue,Wed,Thu,Fri,Sat,Sun,Total,Rate,Amount,PO Balance\n';

      /* DATA */
      rows.forEach(r => {
        csv += [
          r.workername ?? '',
          r.project ?? '',
          r.task ?? '',
          r.record_type ?? '',
          r.mon ?? 0,
          r.tue ?? 0,
          r.wed ?? 0,
          r.thu ?? 0,
          r.fri ?? 0,
          r.sat ?? 0,
          r.sun ?? 0,
          r.total ?? 0,
          r.rate ?? 0,
          r.amount ?? 0,
          r.po_balance ?? 0
        ].join(',') + '\n';
      });

      /* DOWNLOAD AS CSV */
      const blob = new Blob([csv], {
        type: 'text/csv;charset=utf-8;'
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;

      // ✅ IMPORTANT FIX
      link.download = 'cwk.csv';

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      await Actions.fireNotificationEvent(context, {
        summary: 'SUCCESS',
        message: 'Timesheet exported successfully',
        type: 'confirmation',
        displayMode: 'transient'
      });
    }
  }

  return ExportTimesheetToExcel;
});
