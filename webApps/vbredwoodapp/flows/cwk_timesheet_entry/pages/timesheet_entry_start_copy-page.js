define([], () => {
  'use strict';

  class PageModule {
    constructor() {
      // String properties
      this.selectedCrewName = "";
      this.weekEndingDate = "";
      this.period = "";
      this.status = "";

      // Object property
      this.crew = {};

      // Array properties
      this.Crew_NameADP = [];
      this.statusList = [
        { label: "Pending", value: "PENDING" },
        { label: "Approved", value: "APPROVED" },
        { label: "Rejected", value: "REJECTED" }
      ];

      // SDP type property (VBCS data source)
      this.getCWKCREWMASTERUPSERTListSDP = null; 
    }

    // Example method to reset page variables
    resetPageVariables() {
      this.selectedCrewName = "";
      this.weekEndingDate = "";
      this.period = "";
      this.status = "";
      this.crew = {};
      this.Crew_NameADP = [];
      this.getCWKCREWMASTERUPSERTListSDP = null;
    }

    // Example method to set crew data
    setCrewData(crewObj) {
      if (crewObj && typeof crewObj === 'object') {
        this.crew = crewObj;
      }
    }

    // Example method to set selected crew name
    setSelectedCrewName(name) {
      if (typeof name === 'string') {
        this.selectedCrewName = name;
      }
    }
  }

  return PageModule;
});
