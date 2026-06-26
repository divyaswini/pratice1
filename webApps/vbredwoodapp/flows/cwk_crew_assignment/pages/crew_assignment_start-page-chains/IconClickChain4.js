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

  class IconClickChain4 extends ActionChain {

    /**
     * @param {Object} context
     * @param {Object} params
     * @param {object} params.event
     * @param {any} params.key
     * @param {number} params.index
     * @param {any} params.current
     */
    async run(context, { event, key, index, current }) {
      const { $page, $flow, $application, $constants, $variables } = context;
            $variables.shiftallowance.allowance_name = current.item.data.allowance_name;
      $variables.shiftallowance.amount = current.item.data.amount;
          $variables.shiftallowance.cwk_worker_id= current.item.data.cwk_worker_id;
          $variables.shiftallowance.worker_allow_id= current.item.data.worker_allow_id;
    }
  }

  return IconClickChain4;
});
