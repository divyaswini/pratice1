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

  class TableBeforeRowEditEndChain extends ActionChain {

    /**
     * @param {Object} context
     * @param {Object} params
     * @param {object} params.event
     * @param {any} params.accept
     * @param {any} params.setUpdatedItem
     * @param {object} params.rowContext
     * @param {any} params.cancelEdit
     * @param {any} params.rowKey
     * @param {number} params.rowIndex
     * @param {any} params.rowData
     * @param {getCWK_CREW_MASTER_UPSERT} params.changedRow
     */
    async run(context, { event, accept, setUpdatedItem, rowContext, cancelEdit, rowKey, rowIndex, rowData, changedRow }) {
      const { $page, $flow, $application, $constants, $variables } = context;
      debugger;

      // await Actions.fireDataProviderEvent(context, {
      //   target: $variables.tableadp,
      //   update: {
      //     data: $variables.tablevariable,
      //     indexes: rowIndex,
      //     keys: rowKey,
      //   },
      // });


            const updateItem = await $page.variables.tableBDP.instance.updateItem({metadata:{key:rowKey,},
data:changedRow});

            await Actions.resetVariables(context, {
        variables: [
    '$variables.tablevariable',
  ],
      });
    }
  }

  return TableBeforeRowEditEndChain;
});
