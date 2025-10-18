class TimeService {
  formatHumanize(dateString) {
    
    if (this.isToday(dateString)) {
      return this.extractTime(dateString);
    }
    
    if (this.isYesterday(dateString)) {
      return "Yesterday";
    }
    
    const date = new Date(dateString);
    // Format as M/D/YYYY
    return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
  }

  extractDayHumanized(dateString) {
    if (this.isToday(dateString)) {
      return 'Today';
    }
    
    if (this.isYesterday(dateString)) {
      return 'Yesterday';
    }
    
    const date = new Date(dateString);
    // Format as M/D/YYYY
    return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
  }

  isToday(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    return this.isSameDay(date, now);
  }

  isYesterday(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const yesterday = new Date(now);
    yesterday.setDate(now.getDate() - 1);
    return this.isSameDay(date, yesterday);
  }

  isSameDay(date1, date2) {
    return date1.getFullYear() === date2.getFullYear() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getDate() === date2.getDate();
  }

  extractTime(dateString) {
    const date = new Date(dateString);
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  }
}

export default new TimeService();