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

  class SelectValueItemChangeChain1 extends ActionChain {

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
     * @param {number} params.index
     * @param {any} params.current
     */
    async run(context, { event, previousValue, value, updatedFrom, key, data, metadata, valueItem, index, current }) {
      const { $page, $flow, $application, $constants, $variables, $functions } = context;


 debugger;

    
      $variables.projectID = data.ProjectId;

      const response3 = await Actions.callRest(context, {
        endpoint: 'FSCM/getFscmRestApiResourcesLatestProjectsProjectIdChildTasks2',
        uriParams: {
          ProjectId: $variables.projectID,
        },
      });

      $variables.taskadpf.data = response3.body.items;

      $variables.workerdterp.task_number = response3.body.items[0].TaskNumber ;

      //  $variables.workerdterp.task_number

      const response = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getCWK_ERP_PROJECT_NUMBER_CONDITION',
        uriParams: {
          'P_PROJECT_NUMBER': data.project_number,
        },
      });

      const removeDuplicates2 = await $functions.removeDuplicates2(response.body.items);

      $variables.taskadp.data = removeDuplicates2;

      $variables.workerdterp.supplier = response.body.items[0].vendor_name;
      $variables.workerdterp.supplier_site = response.body.items[0].supplier_site_name;
      $variables.workerdterp.po_line_id = response.body.items[0].po_line_num;
      // $variables.workerdterp.task_number = response.body.items[0].task_number;
      // $variables.workerdterp.po_number = response.body.items[0].po_number;
      
      $variables.workerdterp.po_header_id = response.body.items[0].po_header_id;


      if (!$variables.workerdterp.po_number) {
      $variables.workerdterp.po_number = response.body.items[0].po_number;
       }
       if (!$variables.workerdterp.task_number) {
      $variables.workerdterp.task_number = response.body.items[0].task_number;
      }

      const response2 = await Actions.callRest(context, {
        endpoint: 'CRW_ORDS/getCWK_ERP_PROJECT_NUMBER_CONDITION',
        uriParams: {
          'P_PROJECT_NUMBER': $variables.workerdterp.project_number,
        },
      });

      const removeDuplicates3 = await $functions.removeDuplicates3(response2.body.items);

      $variables.ponumadp.data = removeDuplicates3;

    }
  }

  return SelectValueItemChangeChain1;
});
