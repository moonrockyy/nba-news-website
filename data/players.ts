export interface Player {
  id: string;
  name: string;
  team: string;
  position: string;
  points: number;
  rebounds: number;
  assists: number;
  steals: number;
  blocks: number;
  fieldGoalPercentage: string;
  threePointPercentage: string;
  freeThrowPercentage: string;
  image: string;
}

export const players: Player[] = [
  {
    id: "1",
    name: "LeBron James",
    team: "Los Angeles Lakers",
    position: "SF",
    points: 27.4,
    rebounds: 7.4,
    assists: 8.2,
    steals: 1.3,
    blocks: 0.5,
    fieldGoalPercentage: "54.0%",
    threePointPercentage: "40.8%",
    freeThrowPercentage: "73.4%",
    image: "from-purple-600 to-blue-600"
  },
  {
    id: "2",
    name: "Nikola Jokić",
    team: "Denver Nuggets",
    position: "C",
    points: 26.4,
    rebounds: 12.4,
    assists: 9.0,
    steals: 1.2,
    blocks: 0.7,
    fieldGoalPercentage: "58.3%",
    threePointPercentage: "34.8%",
    freeThrowPercentage: "81.7%",
    image: "from-blue-600 to-cyan-600"
  },
  {
    id: "3",
    name: "Giannis Antetokounmpo",
    team: "Milwaukee Bucks",
    position: "PF",
    points: 30.4,
    rebounds: 11.5,
    assists: 6.2,
    steals: 1.2,
    blocks: 0.8,
    fieldGoalPercentage: "61.1%",
    threePointPercentage: "27.4%",
    freeThrowPercentage: "64.5%",
    image: "from-green-600 to-emerald-600"
  },
  {
    id: "4",
    name: "Luka Dončić",
    team: "Dallas Mavericks",
    position: "PG",
    points: 33.9,
    rebounds: 9.2,
    assists: 9.8,
    steals: 1.5,
    blocks: 0.5,
    fieldGoalPercentage: "48.7%",
    threePointPercentage: "38.2%",
    freeThrowPercentage: "78.6%",
    image: "from-blue-600 to-indigo-600"
  },
  {
    id: "5",
    name: "Joel Embiid",
    team: "Philadelphia 76ers",
    position: "C",
    points: 34.7,
    rebounds: 11.0,
    assists: 4.2,
    steals: 1.2,
    blocks: 1.7,
    fieldGoalPercentage: "52.9%",
    threePointPercentage: "33.0%",
    freeThrowPercentage: "83.4%",
    image: "from-red-600 to-orange-600"
  },
  {
    id: "6",
    name: "Jayson Tatum",
    team: "Boston Celtics",
    position: "SF",
    points: 27.3,
    rebounds: 8.1,
    assists: 4.4,
    steals: 1.0,
    blocks: 0.6,
    fieldGoalPercentage: "47.1%",
    threePointPercentage: "37.6%",
    freeThrowPercentage: "83.4%",
    image: "from-green-600 to-teal-600"
  },
  {
    id: "7",
    name: "Stephen Curry",
    team: "Golden State Warriors",
    position: "PG",
    points: 26.4,
    rebounds: 4.5,
    assists: 5.1,
    steals: 0.7,
    blocks: 0.4,
    fieldGoalPercentage: "45.0%",
    threePointPercentage: "42.7%",
    freeThrowPercentage: "92.3%",
    image: "from-yellow-600 to-amber-600"
  },
  {
    id: "8",
    name: "Kevin Durant",
    team: "Phoenix Suns",
    position: "SF",
    points: 27.1,
    rebounds: 6.6,
    assists: 5.0,
    steals: 0.8,
    blocks: 1.2,
    fieldGoalPercentage: "52.3%",
    threePointPercentage: "41.3%",
    freeThrowPercentage: "85.9%",
    image: "from-orange-600 to-red-600"
  }
];
