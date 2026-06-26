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

  class TableFirstSelectedRowChangeChain extends ActionChain {

    /**
     * @param {Object} context
     * @param {Object} params
     * @param {object} params.event
     * @param {object} params.previousValue
     * @param {object} params.value
     * @param {string} params.updatedFrom
     * @param {any} params.rowKey
     * @param {any} params.rowData
     * @param {any} params.firstSelectedRow
     * @param {any} params.data
     * @param {any} params.current
     */
    async run(context, { event, previousValue, value, updatedFrom, rowKey, rowData, firstSelectedRow, data, current }) {
      const { $page, $flow, $application, $constants, $variables, $current } = context;

     $variables.workerid = data.cwk_worker_id;

    }
  }

  return TableFirstSelectedRowChangeChain;
});
