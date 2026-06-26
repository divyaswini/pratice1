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

  class SelectValueItemChangeChain extends ActionChain {

    /**
     * @param {Object} context
     * @param {Object} params
     * @param {object} params.event
     * @param {any} params.previousValue
     * @param {any} params.value
     * @param {string} params.updatedFrom
     * @param {any} params.key
     * @param {any} params.data
     * @param {any} params.metadata
     * @param {any} params.valueItem
     */
    async run(context, { event, previousValue, value, updatedFrom, key, data, metadata, valueItem }) {
      const { $page, $flow, $application, $constants, $variables } = context;

      debugger;

      if (data && $variables.searchObj) {
        // Safely update the worker_Name property
        $variables.searchObj.display_name = data.display_name ?? '';
        $variables.searchObj.status = data.status ?? '';
        console.log("✔ searchObj.worker_Name updated:", $variables.searchObj.display_name, $variables.searchObj.status);
      } else {
        console.warn("⚠ data or $variables.searchObj is undefined");
      }
    }
  }

  return SelectValueItemChangeChain;
});
