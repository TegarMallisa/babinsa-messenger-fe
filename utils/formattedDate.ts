import { format } from "date-fns";
export default function (date: Array<any>) {
  try {
    if (date && date.length === 2) {
      const startDate = format(date[0], 'yyyy-MM-dd');
      const endDate = format(date[1], 'yyyy-MM-dd');
      if (startDate == endDate) {
        return [startDate, ""]
      }
      return [startDate, endDate];
    } else {
      return ["", ""]
    }
  } catch (error) {
    return [format(date[0], 'yyyy-MM-dd'), ""]
  }

}