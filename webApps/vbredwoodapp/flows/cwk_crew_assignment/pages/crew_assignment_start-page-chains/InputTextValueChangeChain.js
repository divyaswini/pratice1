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

  class InputTextValueChangeChain extends ActionChain {

    /**
     * @param {Object} context
     * @param {Object} params
     * @param {object} params.event
     * @param {any} params.previousValue
     * @param {any} params.value
     * @param {string} params.updatedFrom
     * @param {any} params.key
     * @param {number} params.index
     * @param {any} params.current
     * @param {any} params.data
     */
    async run(context, { event, previousValue, value, updatedFrom, key, index, current, data }) {
      const { $page, $flow, $application, $constants, $variables } = context;
           $variables.workerid = data.cwk_worker_id;
    }
  }

  return InputTextValueChangeChain;
});
