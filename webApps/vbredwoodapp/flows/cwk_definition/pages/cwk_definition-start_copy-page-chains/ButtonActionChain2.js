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

  class ButtonActionChain2 extends ActionChain {

    /**
     * @param {Object} context
     * @param {Object} params
     * @param {object} params.event
     * @param {any} params.originalEvent
     */
    async run(context) {
      const { $variables } = context;

      const rows = $variables.employeeBDP.data;

      if (!rows || rows.length === 0) {
        alert('No data to download');
        return;
      }

      // 🟢 Convert JSON → CSV
      const headers = Object.keys(rows[0]);
      const csv = [
        headers.join(','), // header row
        ...rows.map(row =>
          headers.map(field => `"${row[field] ?? ''}"`).join(',')
        )
      ].join('\n');

      // 🟢 Create file blob
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);

      // 🟢 Auto download
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'EmployeeData.csv');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }

  return ButtonActionChain2;
});
