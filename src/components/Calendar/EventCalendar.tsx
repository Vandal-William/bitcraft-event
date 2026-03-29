import { useState } from "react";
import { useAppSelector } from "../../app/hooks";
import { getEventsForWeek } from "../../modules/event/eventService";
import { getStartOfWeek, addDays } from "../../utils/date";
import EventSlotCard from "./EventSlotCard";

const DAYS = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];

export default function EventCalendar() {
  const logs = useAppSelector((s) => s.logs.data);
  const currentWeek = useAppSelector((s) => s.event.currentWeek);

  const [dayIndex, setDayIndex] = useState(0);

  // 🔥 filtres
  const [filters, setFilters] = useState({
    product: "",
    type: "",
    tier: "",
  });

  // 🔥 tri
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  const weekStart = getStartOfWeek(new Date(currentWeek));
  const events = getEventsForWeek(logs, weekStart);

  // 🔥 options dynamiques
  const products = [...new Set(events.map((e) => e.itemName))];
  const types = [...new Set(events.map((e) => e.type))];
  const tiers = [...new Set(events.map((e) => e.tier))];

  // 🔥 filtrage global
  const filteredEvents = events.filter((e) => {
    if (filters.product && e.itemName !== filters.product) return false;
    if (filters.type && e.type !== filters.type) return false;
    if (filters.tier && e.tier !== Number(filters.tier)) return false;
    return true;
  });

  const date = addDays(weekStart, dayIndex);
  const day = DAYS[dayIndex];

  // 🔥 events du jour
  const dayEvents = filteredEvents.filter((e) => {
    const d = new Date(e.start);
    const index = (d.getDay() + 6) % 7;
    return index === dayIndex;
  });

  // 🔥 fonction de tri
  const sortFn = (a: any, b: any) => {
    return sortOrder === "asc"
      ? a.quantity - b.quantity
      : b.quantity - a.quantity;
  };

  // 🔥 séparation + tri (IMPORTANT)
  const morningEvents = dayEvents
    .filter((e) => e.slot === "morning")
    .sort(sortFn);

  const eveningEvents = dayEvents
    .filter((e) => e.slot === "evening")
    .sort(sortFn);

  return (
    <div className="calendar-single">

      {/* 🔥 FILTRES */}
      <div className="filters">
        <select onChange={(e) => setFilters(f => ({ ...f, product: e.target.value }))}>
          <option value="">Tous les produits</option>
          {products.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>

        <select onChange={(e) => setFilters(f => ({ ...f, type: e.target.value }))}>
          <option value="">Toutes actions</option>
          {types.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>

        <select onChange={(e) => setFilters(f => ({ ...f, tier: e.target.value }))}>
          <option value="">Tous tiers</option>
          {tiers.map((t) => (
            <option key={t} value={t}>Tier {t}</option>
          ))}
        </select>

        {/* 🔥 TRI */}
        <select onChange={(e) => setSortOrder(e.target.value as "asc" | "desc")}>
          <option value="desc">Top donneurs ↓</option>
          <option value="asc">Moins actifs ↑</option>
        </select>
      </div>

      {/* 🔥 NAVIGATION JOUR */}
      <div className="day-nav">
        <button onClick={() => setDayIndex((i) => Math.max(0, i - 1))}>
          ←
        </button>

        <div className="day-label">
          {day} <br />
          <span>{date.toLocaleDateString()}</span>
        </div>

        <button onClick={() => setDayIndex((i) => Math.min(6, i + 1))}>
          →
        </button>
      </div>

      {/* 🔥 CARD JOUR */}
      <div className="day-card">

        {/* MATIN */}
        <div>
          <div className="slot-title slot-morning">
            ☀ Matin ({sortOrder === "desc" ? "Top" : "Moins"})
          </div>

          {morningEvents.map((e, i) => (
            <EventSlotCard key={i} event={e} />
          ))}
        </div>

        {/* SOIR */}
        <div>
          <div className="slot-title slot-evening">
            🌙 Soir ({sortOrder === "desc" ? "Top" : "Moins"})
          </div>

          {eveningEvents.map((e, i) => (
            <EventSlotCard key={i} event={e} />
          ))}
        </div>

      </div>
    </div>
  );
}