import type { AggregatedLog } from "../logs/logMapper";
import { getStartOfWeek } from "../../utils/date";

export function getEventsForWeek(
  logs: AggregatedLog[],
  weekStart: Date
): AggregatedLog[] {
  return logs.filter((log) => {
    const logDate = new Date(log.start);
    return getStartOfWeek(logDate).getTime() === weekStart.getTime();
  });
}