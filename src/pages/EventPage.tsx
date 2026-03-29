import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchLogs } from "../modules/logs/logsSlice";
import { fetchBuildingName } from "../modules/logs/buildingSlice";

import CalendarHeader from "../components/Calendar/CalendarHeader";
import EventCalendar from "../components/Calendar/EventCalendar";

const BUILDING_ID = "648518346369563399";

export default function EventPage() {
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((s) => s.logs);
  const buildingName = useAppSelector((s) => s.building.name);
  
  useEffect(() => {
    dispatch(fetchLogs(BUILDING_ID));
    dispatch(fetchBuildingName(BUILDING_ID));
  }, [dispatch]);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1 className="main-title">{buildingName}</h1>

      <CalendarHeader />
      <EventCalendar />
    </div>
  );
}