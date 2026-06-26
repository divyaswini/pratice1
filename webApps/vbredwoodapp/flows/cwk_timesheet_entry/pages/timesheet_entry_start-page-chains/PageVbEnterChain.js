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

  class PageVbEnterChain extends ActionChain {

    /**
     * @param {Object} context
     * @param {Object} params
     * @param {object} params.event
     */
    async run(context, { event }) {
      const { $page, $flow, $application, $constants, $variables } = context;
$variables.showSaveButton = true;
$variables.showSubmitButton = false;
$variables.showUpdateButton = false;        
$variables.showApproveRejectButtons = false;

const today = new Date();
  const day = today.getDay(); // 0=Sun,1=Mon,...

  // Calculate Monday of current week
  const diff = (day === 0 ? -6 : 1) - day;
  const monday = new Date(today);
  monday.setDate(today.getDate() + diff);

  // IMPORTANT: oj-input-date needs ISO string
  $variables.weekStartDate = monday.toISOString();
}

  }

  return PageVbEnterChain;
});
