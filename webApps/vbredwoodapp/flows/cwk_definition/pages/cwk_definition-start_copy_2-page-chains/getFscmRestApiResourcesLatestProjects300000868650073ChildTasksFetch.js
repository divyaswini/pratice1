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

  class getFscmRestApiResourcesLatestProjects300000868650073ChildTasksFetch extends ActionChain {

    /**
     * @param {Object} context
     * @param {Object} params
     * @param {{hookHandler:'vb/RestHookHandler'}} params.configuration
     */
    async run(context, { configuration }) {
      const { $page, $flow, $application, $constants, $variables } = context;

      const callRestEndpoint1 = await Actions.callRest(context, {
        endpoint: 'FSCM/getFscmRestApiResourcesLatestProjects300000868650073ChildTasks',
        responseType: 'getFscmRestApiResourcesLatestProjects300000868650073ChildTasksResponse',
        hookHandler: configuration.hookHandler,
        requestType: 'json',
      });

      return callRestEndpoint1;
    }
  }

  return getFscmRestApiResourcesLatestProjects300000868650073ChildTasksFetch;
});
