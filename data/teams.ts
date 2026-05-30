export interface Team {
  id: string;
  name: string;
  abbreviation: string;
  city: string;
  conference: "Eastern" | "Western";
  division: string;
  founded: number;
  championships: number;
  arena: string;
  headCoach: string;
  colors: string[];
}

export const teams: Team[] = [
  {
    id: "1",
    name: "Boston Celtics",
    abbreviation: "BOS",
    city: "Boston",
    conference: "Eastern",
    division: "Atlantic",
    founded: 1946,
    championships: 18,
    arena: "TD Garden",
    headCoach: "Joe Mazzulla",
    colors: ["#007A33", "#BA9C6F"]
  },
  {
    id: "2",
    name: "Los Angeles Lakers",
    abbreviation: "LAL",
    city: "Los Angeles",
    conference: "Western",
    division: "Pacific",
    founded: 1947,
    championships: 17,
    arena: "Crypto.com Arena",
    headCoach: "JJ Redick",
    colors: ["#552583", "#FDB927"]
  },
  {
    id: "3",
    name: "Golden State Warriors",
    abbreviation: "GSW",
    city: "San Francisco",
    conference: "Western",
    division: "Pacific",
    founded: 1946,
    championships: 7,
    arena: "Chase Center",
    headCoach: "Steve Kerr",
    colors: ["#1D428A", "#FDB927"]
  },
  {
    id: "4",
    name: "Chicago Bulls",
    abbreviation: "CHI",
    city: "Chicago",
    conference: "Eastern",
    division: "Central",
    founded: 1966,
    championships: 6,
    arena: "United Center",
    headCoach: "Billy Donovan",
    colors: ["#CE1141", "#000000"]
  },
  {
    id: "5",
    name: "Miami Heat",
    abbreviation: "MIA",
    city: "Miami",
    conference: "Eastern",
    division: "Southeast",
    founded: 1988,
    championships: 3,
    arena: "Kaseya Center",
    headCoach: "Erik Spoelstra",
    colors: ["#98002E", "#F9A01B"]
  },
  {
    id: "6",
    name: "Denver Nuggets",
    abbreviation: "DEN",
    city: "Denver",
    conference: "Western",
    division: "Northwest",
    founded: 1967,
    championships: 1,
    arena: "Ball Arena",
    headCoach: "Michael Malone",
    colors: ["#0E2240", "#FDB927"]
  },
  {
    id: "7",
    name: "Dallas Mavericks",
    abbreviation: "DAL",
    city: "Dallas",
    conference: "Western",
    division: "Southwest",
    founded: 1980,
    championships: 1,
    arena: "American Airlines Center",
    headCoach: "Jason Kidd",
    colors: ["#00538C", "#005BC6"]
  },
  {
    id: "8",
    name: "Milwaukee Bucks",
    abbreviation: "MIL",
    city: "Milwaukee",
    conference: "Eastern",
    division: "Central",
    founded: 1968,
    championships: 2,
    arena: "Fiserv Forum",
    headCoach: "Doc Rivers",
    colors: ["#00471B", "#EEE1C6"]
  }
];
