import { useAppDispatch } from "../../app/hooks";
import { prevWeek, nextWeek } from "../../modules/event/eventSlice";

export default function CalendarHeader() {
  const dispatch = useAppDispatch();

  return (
    <div className="calendar-header">
      <button onClick={() => dispatch(prevWeek())}>
        ← Semaine -1
      </button>

      <button onClick={() => dispatch(nextWeek())}>
        Semaine +1 →
      </button>
    </div>
  );
}