define([], function () {
  'use strict';

  class PageModule {

    /**
     * Convert HH:mm to ISO datetime string for oj-input-time
     */
    timeToISO(timeStr) {
      if (!timeStr) return null;

      try {
        // If already ISO, return as is
        if (typeof timeStr === 'string' && timeStr.includes('T')) {
          return timeStr;
        }

        // Convert HH:mm to ISO
        if (/^\d{1,2}:\d{2}$/.test(timeStr)) {
          const [hours, minutes] = timeStr.split(':').map(Number);
          const today = new Date();
          today.setHours(hours, minutes, 0, 0);
          return today.toISOString();
        }

        return null;
      } catch (e) {
        console.error('Time to ISO error:', e);
        return null;
      }
    }

    /**
     * Extract HH:mm from any time format
     */
    extractTimeHHMM(value) {
      if (!value) return '';

      try {
        // Already HH:mm
        if (/^\d{1,2}:\d{2}$/.test(value)) {
          const [h, m] = value.split(':');
          return `${h.padStart(2, '0')}:${m}`;
        }

        // ISO with T prefix: "T22:00:00+05:30"
        if (typeof value === 'string' && value.startsWith('T')) {
          const match = value.match(/T(\d{2}):(\d{2})/);
          if (match) return `${match[1]}:${match[2]}`;
        }

        // Full ISO: "2025-12-16T09:00:00+05:30"
        if (typeof value === 'string' && value.includes('T')) {
          const date = new Date(value);
          if (!isNaN(date.getTime())) {
            const h = date.getHours().toString().padStart(2, '0');
            const m = date.getMinutes().toString().padStart(2, '0');
            return `${h}:${m}`;
          }
        }

        return '';
      } catch (e) {
        console.error('Extract time error:', e);
        return '';
      }
    }
    

    /**
     * Calculate duration in hours
     */
    calculateDuration(startTime, endTime) {
      const start = this.extractTimeHHMM(startTime);
      const end = this.extractTimeHHMM(endTime);

      console.log('Duration calc:', { start, end });

      if (!start || !end) return 0;

      const [sh, sm] = start.split(':').map(Number);
      const [eh, em] = end.split(':').map(Number);

      let diffMinutes = (eh * 60 + em) - (sh * 60 + sm);

      // Overnight shift
      if (diffMinutes < 0) diffMinutes += 1440;

      return Math.round((diffMinutes / 60) * 100) / 100;
    }
 getPayload(data){
    if(data){
      let resData=[];
      data.forEach((item,index)=> {
        resData.push({
            id: index+1,
            isNewRow: false,
            p_shift_id: item.shift_id,
            p_shift_name: item.shift_name,
            p_shift_code: item.shift_code,
            p_start_time: item.start_time,
            p_end_time: item.end_time,
            p_duration_hours: item.duration_hours
          });
        
      });
      return resData;
    }
  }



  }
 

  return PageModule;
});