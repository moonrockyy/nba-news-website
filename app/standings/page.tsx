import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function StandingsPage() {
  const easternConference = [
    { rank: 1, team: "Boston Celtics", wins: 64, losses: 18, streak: "W3" },
    { rank: 2, team: "Milwaukee Bucks", wins: 58, losses: 24, streak: "W2" },
    { rank: 3, team: "Philadelphia 76ers", wins: 54, losses: 28, streak: "L1" },
    { rank: 4, team: "Cleveland Cavaliers", wins: 51, losses: 31, streak: "W4" },
    { rank: 5, team: "New York Knicks", wins: 50, losses: 32, streak: "W1" },
    { rank: 6, team: "Miami Heat", wins: 47, losses: 35, streak: "L2" },
    { rank: 7, team: "Indiana Pacers", wins: 45, losses: 37, streak: "W2" },
    { rank: 8, team: "Orlando Magic", wins: 44, losses: 38, streak: "L1" },
  ];

  const westernConference = [
    { rank: 1, team: "Denver Nuggets", wins: 57, losses: 25, streak: "W3" },
    { rank: 2, team: "Oklahoma City Thunder", wins: 56, losses: 26, streak: "W1" },
    { rank: 3, team: "Minnesota Timberwolves", wins: 54, losses: 28, streak: "L1" },
    { rank: 4, team: "Los Angeles Clippers", wins: 52, losses: 30, streak: "W2" },
    { rank: 5, team: "Dallas Mavericks", wins: 50, losses: 32, streak: "W4" },
    { rank: 6, team: "Phoenix Suns", wins: 48, losses: 34, streak: "L2" },
    { rank: 7, team: "New Orleans Pelicans", wins: 47, losses: 35, streak: "W1" },
    { rank: 8, team: "Los Angeles Lakers", wins: 46, losses: 36, streak: "L1" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 py-12">
        <div className="container">
          <h1 className="text-4xl font-bold mb-8">NBA Standings</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Eastern Conference */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🏀</span>
                  Eastern Conference
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {easternConference.map((team) => (
                    <div
                      key={team.rank}
                      className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <span className="font-bold text-lg w-8">{team.rank}</span>
                        <span className="font-medium">{team.team}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-sm text-muted-foreground">
                          {team.wins}-{team.losses}
                        </span>
                        <Badge
                          variant={team.streak.startsWith("W") ? "default" : "secondary"}
                          className={team.streak.startsWith("W") ? "bg-green-600" : ""}
                        >
                          {team.streak}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Western Conference */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🏀</span>
                  Western Conference
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {westernConference.map((team) => (
                    <div
                      key={team.rank}
                      className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <span className="font-bold text-lg w-8">{team.rank}</span>
                        <span className="font-medium">{team.team}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-sm text-muted-foreground">
                          {team.wins}-{team.losses}
                        </span>
                        <Badge
                          variant={team.streak.startsWith("W") ? "default" : "secondary"}
                          className={team.streak.startsWith("W") ? "bg-green-600" : ""}
                        >
                          {team.streak}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-8 p-6 bg-muted/50 rounded-lg">
            <h3 className="font-semibold mb-2">Standings Updated</h3>
            <p className="text-sm text-muted-foreground">
              Last updated: May 30, 2024. Standings are updated daily following the conclusion of all games.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
