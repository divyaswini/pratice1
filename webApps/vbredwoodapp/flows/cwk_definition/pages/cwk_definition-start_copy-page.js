define([
  "ojs/ojpagingdataproviderview",
  "ojs/ojarraydataprovider"
], (PagingDataProviderView, ArrayDataProvider) => {
  'use strict';

  class PageModule {

    /* ===============================
     * DATE FORMAT (YYYY-MM-DD)
     * =============================== */
    formatDate(dateVal) {
      if (!dateVal) return null;

      const d = new Date(dateVal);
      if (isNaN(d)) return dateVal;

      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');

      return `${year}-${month}-${day}`;
    }

    /* ===============================
     * DATE FORMAT (DD-MMM-YYYY)
     * =============================== */
    formatDateToDDMMMYYYY(isoDateString) {
      if (!isoDateString) return null;

      const date = new Date(isoDateString);
      if (isNaN(date)) return isoDateString;

      const day = String(date.getDate()).padStart(2, '0');
      const monthNames = [
        'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
        'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
      ];
      const month = monthNames[date.getMonth()];
      const year = date.getFullYear();

      return `${day}-${month}-${year}`;
    }



    getcrewData(data) {
      if (data) {
        let crewData = [];
        data.forEach((itm, index) => {
          itm.id = index + 1;
          itm.isnew = "N";
          crewData.push(itm);
        });
        return crewData;
      }
    }

    /* ===============================
     * PAYLOAD BUILDER
     * =============================== */
    getpayload(data) {
  if (!data) return {};

  const formatDate = (value) => {
    if (!value) return null;
    return value.split('T')[0]; // removes time part
  };
  

  return {

    p_assignment_id: data.assignment_id
      ? Number(data.assignment_id)
      : null,

    p_worker_name: data.display_name,

    p_cwk_worker_number: data.person_number
      ? Number(data.person_number)
      : null,

    p_worker_email: data.email_address,
    p_worker_status: data.status,

    p_worker_start_date: formatDate(data.worker_start_date),
    p_worker_end_date: formatDate(data.worker_end_date),

    p_active_flag: data.active_flag,

    p_project_number: data.project_number,
    p_task_number: data.task_number,
    p_supplier: data.supplier,
    p_supplier_site: data.supplier_site,
    p_po_number: data.po_number,

    p_po_line: data.po_line_id
      ? Number(data.po_line_id)
      : null,

    p_price_type: data.price_type,

    p_rate: data.rate
      ? Number(data.rate)
      : null,

    p_startdate: formatDate(data.start_date),
    p_end_date: formatDate(data.end_date),

    p_po_price: data.po_price
      ? Number(data.po_price)
      : null,

    p_qty: data.quantity
      ? Number(data.quantity)
      : null,

    p_amount: data.amount
      ? Number(data.amount)
      : null,

    p_percentage_of_allowcation: data.allocation
      ? Number(data.allocation)
      : null
  };
}
getnewrecord(data){
  if(data){
    data.forEach((itm)=>{
      if(itm.isnew ==='Y'){
        return itm;
      }
    });
  }
};



removeDuplicates2(values) {

  const seen = new Set();

  for (let i = values.length - 1; i >= 0; i--) {
    if (seen.has(values[i].task_number)) {
      values.splice(i, 1);   
    } else {
      seen.add(values[i].task_number);
    }
  }

  return values;
}


removeDuplicates3(values) {

  const seen = new Set();

  for (let i = values.length - 1; i >= 0; i--) {
    if (seen.has(values[i].po_number)) {
      values.splice(i, 1);   
    } else {
      seen.add(values[i].po_number);
    }
  }

  return values;
}





    /* ===============================
     * UNIFIED WORKER DATA
     * =============================== */
    getUnifiedWorkerData(items, source) {
      if (!Array.isArray(items)) return [];

      return items.map(item => {
        if (source === "API1") {
          return {
            person_number: item.person_number,
            display_name: item.display_name,
            status: item.status,
            original: item
          };
        }

        if (source === "API2") {
          return {
            person_number: item.person_number,
            display_name: item.worker_name,
            status: item.status,
            original: item
          };
        }

        return item;
      });
    }

    /* ===============================
     * FILTER METHODS
     * =============================== */
    getCWKWorkerNumber(data, personNumber) {
      if (!Array.isArray(data) || !personNumber) return [];
      return data.filter(itm => itm.person_number === personNumber);
    }

    getCWKWorkerinfo(data, personNumber, displayName) {
      if (!Array.isArray(data) || !personNumber || !displayName) return [];

      return data.filter(itm =>
        itm.person_number === personNumber &&
        itm.display_name === displayName
      );
    }

    /* ===============================
     * UNIQUE VALUE METHODS
     * =============================== */
    getUniquestatus(data) {
      if (!Array.isArray(data)) return [];

      const seen = new Set();
      return data.filter(item => {
        if (seen.has(item.status)) return false;
        seen.add(item.status);
        return true;
      });
    }

    getUniquePerson_number(data) {
      if (!Array.isArray(data)) return [];

      const seen = new Set();
      return data.filter(item => {
        if (seen.has(item.person_number)) return false;
        seen.add(item.person_number);
        return true;
      });
    }

    getUniquedisplayname(data) {
      if (!Array.isArray(data)) return [];

      const seen = new Set();
      return data.filter(item => {
        if (seen.has(item.display_name)) return false;
        seen.add(item.display_name);
        return true;
      });
    }

    getAllByPersonAndDisplayName(data, personNumber, displayName) {
      if (!Array.isArray(data) || !personNumber || !displayName) return [];

      return data.filter(itm =>
        itm.person_number === personNumber &&
        itm.display_name === displayName
      );
    }

    getAllByPersonAndDisplayName2(data, displayName) {
      if (!Array.isArray(data) || !displayName) return [];

      return data.filter(itm =>
        itm.display_name === displayName
      );
    }


    formatDate2ToDDMMMYYYY(dateVal) {
  if (!dateVal) return '';

  const d = new Date(dateVal);
  if (isNaN(d)) return dateVal;

  const day = String(d.getDate()).padStart(2, '0');
  const monthNames = [
    'Jan','Feb','Mar','Apr','May','Jun',
    'Jul','Aug','Sep','Oct','Nov','Dec'
  ];
  const month = monthNames[d.getMonth()];
  const year = d.getFullYear();

  return `${day}-${month}-${year}`;
}


    /* ===============================
     * PAGINATION
     * =============================== */
    paginationGenerator(data) {
      if (!Array.isArray(data)) return null;

      return new PagingDataProviderView(
        new ArrayDataProvider(data, { idAttribute: "id" })
      );
    }
  }

  return PageModule;
});
