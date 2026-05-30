import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { games } from "@/data/games";
import { Calendar, Clock } from "lucide-react";

export default function ScoresPage() {
  const finalGames = games.filter((game) => game.status === "final");
  const liveGames = games.filter((game) => game.status === "live");
  const upcomingGames = games.filter((game) => game.status === "upcoming");

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 py-12 px-4">
        <div className="container mx-auto">
          <h1 className="text-3xl font-bold mb-8">NBA Scores</h1>
          
          {/* Live Games */}
          {liveGames.length > 0 && (
            <section className="mb-12">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <div className="relative">
                  <span className="absolute inline-flex h-2 w-2 rounded-full bg-red-500 animate-ping" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
                </div>
                Live Now
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {liveGames.map((game) => (
                  <Card key={game.id} className="border-red-500/50">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between mb-3">
                        <Badge className="bg-red-600 animate-pulse">LIVE</Badge>
                        <span className="text-xs text-muted-foreground">
                          {game.quarter}
                        </span>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">{game.awayTeam}</span>
                          <span className="text-xl font-bold text-muted-foreground">-</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">{game.homeTeam}</span>
                          <span className="text-xl font-bold text-muted-foreground">-</span>
                        </div>
                      </div>
                      {game.time && (
                        <div className="mt-3 text-xs text-muted-foreground flex items-center gap-2">
                          <Clock className="h-3 w-3" />
                          {game.time}
                        </div>
                      )}
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </section>
          )}

          {/* Final Games */}
          <section className="mb-12">
            <h2 className="text-xl font-semibold mb-6">Final Games</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {finalGames.map((game) => (
                <Card key={game.id}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between mb-3">
                      <Badge variant="secondary">Final</Badge>
                      <span className="text-xs text-muted-foreground">
                        {new Date(game.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{game.awayTeam}</span>
                        <span className="text-xl font-bold">{game.awayScore}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{game.homeTeam}</span>
                        <span className="text-xl font-bold text-blue-500">{game.homeScore}</span>
                      </div>
                    </div>
                    {game.quarter && (
                      <div className="mt-3 text-xs text-muted-foreground">
                        {game.quarter}
                      </div>
                    )}
                  </CardHeader>
                </Card>
              ))}
            </div>
          </section>

          {/* Upcoming Games */}
          <section>
            <h2 className="text-xl font-semibold mb-6">Upcoming Games</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {upcomingGames.map((game) => (
                <Card key={game.id}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between mb-3">
                      <Badge className="bg-blue-600">Upcoming</Badge>
                      <span className="text-xs text-muted-foreground">
                        {new Date(game.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{game.awayTeam}</span>
                        <span className="text-xl font-bold text-muted-foreground">-</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{game.homeTeam}</span>
                        <span className="text-xl font-bold text-muted-foreground">-</span>
                      </div>
                    </div>
                    {game.time && (
                      <div className="mt-3 text-xs text-muted-foreground flex items-center gap-2">
                        <Clock className="h-3 w-3" />
                        {game.time}
                      </div>
                    )}
                  </CardHeader>
                </Card>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
