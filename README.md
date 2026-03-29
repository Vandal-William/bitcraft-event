src/
├── app/                    # configuration globale (store, providers)
│   ├── store.ts
│   └── hooks.ts

├── types/                  # uniquement des types TS (0 logique)
│   ├── Log.ts
│   ├── Event.ts
│   ├── Player.ts
│   └── Item.ts

├── services/               # accès API (aucune logique métier)
│   ├── bitjita/
│   │   ├── bitjitaClient.ts
│   │   ├── logsApi.ts
│   │   ├── itemsApi.ts
│   │   └── claimsApi.ts

├── modules/                # logique métier par domaine
│   ├── logs/
│   │   ├── logFilter.ts
│   │   ├── logMapper.ts
│   │   ├── logService.ts
│   │   └── logsSlice.ts
│
│   ├── items/
│   │   ├── itemMapper.ts
│   │   ├── itemService.ts
│   │   └── itemsSlice.ts
│
│   ├── event/
│   │   ├── eventGenerator.ts
│   │   ├── eventService.ts
│   │   └── eventSlice.ts
│
│   ├── leaderboard/
│   │   ├── leaderboardService.ts
│   │   ├── leaderboardSelector.ts
│   │   └── leaderboardSlice.ts
│
│   ├── treasury/
│   │   ├── treasuryService.ts
│   │   └── treasurySlice.ts
│
│   ├── settings/
│   │   ├── settingsSlice.ts
│   │   └── settingsSelectors.ts

├── components/             # UI PURE (aucune logique métier)
│   ├── Calendar/
│   │   ├── EventCalendar.tsx
│   │   ├── EventSlotCard.tsx
│   │   └── CalendarHeader.tsx
│
│   ├── Leaderboard/
│   │   ├── LeaderboardTable.tsx
│   │   └── LeaderboardRow.tsx
│
│   ├── Filters/
│   │   ├── WeekSelector.tsx
│   │   ├── ResourceToggle.tsx
│   │   └── TierFilter.tsx
│
│   ├── Logs/
│   │   ├── LogsTable.tsx
│   │   └── LogRow.tsx
│
│   └── Treasury/
│       └── TreasuryDisplay.tsx

├── pages/                  # pages complètes
│   └── EventPage.tsx

├── utils/                  # helpers génériques
│   ├── date.ts
│   ├── format.ts
│   └── constants.ts

├── styles/                 # styles globaux
└── main.tsx