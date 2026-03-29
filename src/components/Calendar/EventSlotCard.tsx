import type { AggregatedLog } from "../../modules/logs/logMapper";

export default function EventSlotCard({ event }: { event: AggregatedLog }) {
  return (
    <div className={`event-card tier-${event.tier}`}>
      
      <div className="event-top">
        <div className="event-player">{event.player}</div>
        <div className="event-type">{event.type}</div>
      </div>

      <div className="event-item">
        {event.itemName} (T{event.tier})
      </div>

      <div className="event-qty">
        x{event.quantity}
      </div>

    </div>
  );
}