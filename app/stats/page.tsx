import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { players } from "@/data/players";
import { BarChart3, TrendingUp } from "lucide-react";

export default function StatsPage() {
  const topScorers = [...players].sort((a, b) => b.points - a.points).slice(0, 5);
  const topRebounders = [...players].sort((a, b) => b.rebounds - a.rebounds).slice(0, 5);
  const topAssists = [...players].sort((a, b) => b.assists - a.assists).slice(0, 5);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 py-12">
        <div className="container">
          <h1 className="text-4xl font-bold mb-8 flex items-center gap-3">
            <BarChart3 className="h-10 w-10 text-blue-600" />
            Player Statistics
          </h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Top Scorers */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-blue-600" />
                  Top Scorers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topScorers.map((player, index) => (
                    <div
                      key={player.id}
                      className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-lg w-6">{index + 1}</span>
                        <div>
                          <p className="font-semibold">{player.name}</p>
                          <p className="text-sm text-muted-foreground">{player.team}</p>
                        </div>
                      </div>
                      <div className={`relative h-12 w-12 rounded-full bg-gradient-to-br ${player.image}`} />
                      <span className="text-2xl font-bold text-blue-600">{player.points}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Top Rebounders */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                  Top Rebounders
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topRebounders.map((player, index) => (
                    <div
                      key={player.id}
                      className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-lg w-6">{index + 1}</span>
                        <div>
                          <p className="font-semibold">{player.name}</p>
                          <p className="text-sm text-muted-foreground">{player.team}</p>
                        </div>
                      </div>
                      <div className={`relative h-12 w-12 rounded-full bg-gradient-to-br ${player.image}`} />
                      <span className="text-2xl font-bold text-green-600">{player.rebounds}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Top Assists */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-purple-600" />
                  Top Assists
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topAssists.map((player, index) => (
                    <div
                      key={player.id}
                      className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-lg w-6">{index + 1}</span>
                        <div>
                          <p className="font-semibold">{player.name}</p>
                          <p className="text-sm text-muted-foreground">{player.team}</p>
                        </div>
                      </div>
                      <div className={`relative h-12 w-12 rounded-full bg-gradient-to-br ${player.image}`} />
                      <span className="text-2xl font-bold text-purple-600">{player.assists}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Full Stats Table */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>League Leaders</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3">Player</th>
                      <th className="text-left p-3">Team</th>
                      <th className="text-center p-3">PTS</th>
                      <th className="text-center p-3">REB</th>
                      <th className="text-center p-3">AST</th>
                      <th className="text-center p-3">STL</th>
                      <th className="text-center p-3">BLK</th>
                      <th className="text-center p-3">FG%</th>
                      <th className="text-center p-3">3P%</th>
                      <th className="text-center p-3">FT%</th>
                    </tr>
                  </thead>
                  <tbody>
                    {players.map((player) => (
                      <tr key={player.id} className="border-b hover:bg-muted/50">
                        <td className="p-3 font-semibold">{player.name}</td>
                        <td className="p-3 text-muted-foreground">{player.team}</td>
                        <td className="p-3 text-center font-bold text-blue-600">{player.points}</td>
                        <td className="p-3 text-center">{player.rebounds}</td>
                        <td className="p-3 text-center">{player.assists}</td>
                        <td className="p-3 text-center">{player.steals}</td>
                        <td className="p-3 text-center">{player.blocks}</td>
                        <td className="p-3 text-center">{player.fieldGoalPercentage}</td>
                        <td className="p-3 text-center">{player.threePointPercentage}</td>
                        <td className="p-3 text-center">{player.freeThrowPercentage}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
