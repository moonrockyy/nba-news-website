export interface Game {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  date: string;
  status: "final" | "live" | "upcoming";
  quarter?: string;
  time?: string;
}

// Today's date: May 30, 2026
export const games: Game[] = [
  {
    id: "1",
    homeTeam: "Los Angeles Lakers",
    awayTeam: "Golden State Warriors",
    homeScore: 124,
    awayScore: 119,
    date: "2026-05-30",
    status: "final",
    quarter: "4"
  },
  {
    id: "2",
    homeTeam: "Boston Celtics",
    awayTeam: "Miami Heat",
    homeScore: 112,
    awayScore: 107,
    date: "2026-05-30",
    status: "final",
    quarter: "4"
  },
  {
    id: "3",
    homeTeam: "Denver Nuggets",
    awayTeam: "Minnesota Timberwolves",
    homeScore: 118,
    awayScore: 115,
    date: "2026-05-30",
    status: "final",
    quarter: "OT"
  },
  {
    id: "4",
    homeTeam: "Phoenix Suns",
    awayTeam: "Dallas Mavericks",
    homeScore: 0,
    awayScore: 0,
    date: "2026-05-30",
    status: "live",
    quarter: "Q2",
    time: "8:45 PM ET"
  },
  {
    id: "5",
    homeTeam: "Milwaukee Bucks",
    awayTeam: "Philadelphia 76ers",
    homeScore: 0,
    awayScore: 0,
    date: "2026-05-31",
    status: "upcoming",
    time: "7:00 PM ET"
  },
  {
    id: "6",
    homeTeam: "Cleveland Cavaliers",
    awayTeam: "New York Knicks",
    homeScore: 0,
    awayScore: 0,
    date: "2026-05-31",
    status: "upcoming",
    time: "7:30 PM ET"
  },
  {
    id: "7",
    homeTeam: "Los Angeles Clippers",
    awayTeam: "Sacramento Kings",
    homeScore: 0,
    awayScore: 0,
    date: "2026-05-31",
    status: "upcoming",
    time: "10:00 PM ET"
  }
];
