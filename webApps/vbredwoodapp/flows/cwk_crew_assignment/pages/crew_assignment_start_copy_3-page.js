define([], () => {
  'use strict';

  class PageModule {
    getpayload(data, headerdata) {

      debugger;
      //  if(data.isnew==='Y'){
      let payload = {
        "p_crew_name": data.crew_name,
        "p_cwk_number": data.cwk_number,
        "p_worker_name": data.worker_name,
        "p_shift_name": data.shift_name,
        "p_from_date": data.from_date,
        "p_to_date": data.to_date,
        "p_project_number": data.project_number,
        "p_task_number": data.task_number,
        "p_po_number": data.po_number,
        "p_po_line": data.po_line,
        "p_unit_rate": data.unit_rate,
        "p_cwk_worker_id": data.cwk_worker_id,
        "p_assign_crew_id": data.assign_crew_id,
        "p_shift_id": data.shift_id,
        "p_crew_member_id": data.crew_member_id,
        "p_crew_start_date": data.crew_start_date,
        "p_crew_end_date": data.crew_end_date,
        "p_default_shift_id": data.default_shift_id,
        "p_weekstartday": headerdata.weekstartday,
        "p_weekendday": headerdata.weekendday,
        "p_timesheet_frequency": headerdata.timesheet_frequency,
        "p_work_hours": headerdata.work_hours,
        "p_worklogin_type": headerdata.worklogin_type,
        "p_timesheet_submission_method": headerdata.timesheet_submission_method,
        "p_timesheet_approval_method": headerdata.timesheet_approval_method,
        "p_percentage_of_allowcation": data.percentage_of_allowcation



      };

      return payload;
      // }
    }

    removeDuplicates4(values) {

      const seen = new Set();

      for (let i = values.length - 1; i >= 0; i--) {
        if (seen.has(values[i].worker_name)) {
          values.splice(i, 1);
        } else {
          seen.add(values[i].worker_name);
        }
      }

      return values;
    }




    removeDuplicates1(values) {

      const seen = new Set();

      for (let i = values.length - 1; i >= 0; i--) {
        if (seen.has(values[i].project_number)) {
          values.splice(i, 1);
        } else {
          seen.add(values[i].project_number);
        }
      }

      return values;
    }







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


    getAllowancePayload22(data, id) {
      debugger;

      let payload = {
        "p_allowance_id": data.allowance_id,
        "p_amount": data.allowance_amount,
        "p_crew_id": id

      };
      return payload;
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

    formatDate2ToDDMMMYYYY(dateVal) {
      if (!dateVal) return '';

      const d = new Date(dateVal);
      if (isNaN(d)) return dateVal;

      const day = String(d.getDate()).padStart(2, '0');
      const monthNames = [
        'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
        'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
      ];
      const month = monthNames[d.getMonth()];
      const year = d.getFullYear();

      return `${day}-${month}-${year}`;
    }

    getpayloadfields(startdate, name, shift, enddate, timesheet, weekstartdate, weekenddate, workhours, login, submission, approval,) {

      debugger;
      let payload = {
        "p_crew_name": name,
        "p_default_shift_id": shift,
        "p_crew_start_date": startdate,
        "p_crew_end_date": enddate,
        "p_timesheet_frequency": timesheet,
        "p_weekstartday": weekstartdate,
        "p_weekendday": weekenddate,
        "p_work_hours": workhours,
        "p_worklogin_type": login,
        "p_timesheet_submission_method": submission,
        "p_timesheet_approval_method": approval,
        // "p_crew_id":id

      };

      return payload;
    }


    getnewrecord(data) {
      if (data) {
        data.forEach((itm) => {
          if (itm.isnew === 'Y') {
            return itm;
          }
        });
      }
    };





    getAllowancePayload(crewid, data, crewAllowId) {
      debugger;

      let payload = {
        p_crew_allow_id: crewAllowId || null,   // 👈 from filtered GET call

        p_crew_id: crewid,
        p_allowance_id: data.allowance_id,
        p_allowance_name: data.allowance_name,
        p_amount: data.amount,

        // Dates (keep static or make dynamic later)
        p_effective_start: "2025-12-04",
        p_effective_end: "2025-12-31",

        // Audit fields
        p_created_by: "PAVAN",
        p_creation_date: "2025-12-04",
        p_last_updated_by: "PAVAN",
        p_last_update_date: "2025-12-04"
      };

      return payload;
    }










    getWorkeridPayload(data, tableData) {
      debugger;
      let payload = {};
      let workerid;
      if (data && tableData) {
        let isExist = false;
        tableData.forEach((itm) => {
          if (data.allowance_name === itm.allowance_name) {
            isExist = true;
            workerid = itm.worker_allow_id;
          }

        });
        if (isExist) {
          payload = {
            "p_worker_allow_id": workerid,
            "p_cwk_worker_id": data.cwk_worker_id,
            "p_allowance_id": data.allowance_id,
            "p_amount": data.amount,
            "p_type": data.type,
            "p_unit": data.unit,
            "p_effective_start": "2025-12-04",
            "p_effective_end": "2025-12-31",
            "p_created_by": "DIVYA",
            "p_last_updated_by": "DIVYA"
          };
        }
        else {
          payload = {
            "p_worker_allow_id": null,
            "p_cwk_worker_id": data.cwk_worker_id,
            "p_allowance_id": data.allowance_id,
            "p_amount": data.amount,
            "p_type": data.type,
            "p_unit": data.unit,
            "p_effective_start": "2025-12-04",
            "p_effective_end": "2025-12-31",
            "p_created_by": "DIVYA",
            "p_last_updated_by": "DIVYA"
          };

        }
      }
      else if (data) {
        payload = {
          "p_worker_allow_id": null,
          "p_cwk_worker_id": data.cwk_worker_id,
          "p_allowance_id": data.allowance_id,
          "p_amount": data.amount,
          "p_type": data.type,
          "p_unit": data.unit,
          "p_effective_start": "2025-12-04",
          "p_effective_end": "2025-12-31",
          "p_created_by": "DIVYA",
          "p_last_updated_by": "DIVYA"
        };
      }

      return payload;
    };












    removeDuplicates(values) {
      // debugger;
      const seen = new Set();
      return values.filter(item => {
        if (seen.has(item.allowance_name)) {
          return false;
        } else {
          seen.add(item.allowance_name);
          return true;
        }
      });
    }

    removeDuplicatesshift(values) {
      const seen = new Set();
      return values.filter(item => {
        if (seen.has(item.shift_name)) {
          return false;
        } else {
          seen.add(item.shift_name);
          return true;
        }
      });
    }

    removeDuplicatesworker(values) {

      const seen = new Set();
      debugger;


      return values.filter(item => {
        if (seen.has(item.worker_name)) {
          return false;
        } else {
          seen.add(item.worker_name);
          return true;
        }
      });
    }

  };
  PageModule.prototype.getCrewName = function (data, cname) {
    if (data) {
      let crewData = [];
      data.forEach(item => {
        if (item.crew_name === cname) {
          crewData.push(item);
        }
      });
      return crewData;

    }
  };


  PageModule.prototype.getworkername = function (data, wname) {
    debugger;

    if (data) {
      let workername = [];
      data.forEach(item => {
        if (item.worker_name === wname) {
          workername.push(item);
        }
      });
      return workername;
    }
  };





  return PageModule;
});
