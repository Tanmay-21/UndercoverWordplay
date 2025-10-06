import { Trophy, Users, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface PlayerResult {
  id: string;
  name: string;
  role: "Civilian" | "Undercover" | "Mr. White";
  score: number;
  isWinner: boolean;
}

interface GameEndScreenProps {
  winnerTeam: "Civilians" | "Undercovers" | "Mr. White";
  players: PlayerResult[];
  onPlayAgain: () => void;
  onExitRoom: () => void;
}

export default function GameEndScreen({
  winnerTeam,
  players,
  onPlayAgain,
  onExitRoom,
}: GameEndScreenProps) {
  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);

  const getRoleBadgeVariant = (role: string) => {
    if (role === "Civilian") return "default";
    if (role === "Undercover") return "destructive";
    return "secondary";
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-3xl">
        <div className="text-center mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex justify-center mb-4">
            <Trophy className="w-20 h-20 text-warning animate-pulse" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold font-serif text-primary mb-4">
            {winnerTeam} Win!
          </h1>
          <p className="text-lg text-muted-foreground">
            Game Over
          </p>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Final Leaderboard
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {sortedPlayers.map((player, index) => (
                <div
                  key={player.id}
                  className={`flex items-center justify-between p-4 rounded-md ${
                    player.isWinner
                      ? "bg-success/10 border-2 border-success/50"
                      : "bg-muted/50"
                  }`}
                  data-testid={`leaderboard-player-${player.id}`}
                >
                  <div className="flex items-center gap-3">
                    {index === 0 && (
                      <Crown className="w-5 h-5 text-warning" />
                    )}
                    {index > 0 && (
                      <span className="w-5 text-center text-muted-foreground font-medium">
                        {index + 1}
                      </span>
                    )}
                    <div>
                      <p className="font-medium">{player.name}</p>
                      <Badge
                        variant={getRoleBadgeVariant(player.role)}
                        className="mt-1"
                      >
                        {player.role}
                      </Badge>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary">
                      {player.score}
                    </p>
                    <p className="text-xs text-muted-foreground">points</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-4 justify-center">
          <Button onClick={onPlayAgain} size="lg" data-testid="button-play-again">
            Play Again
          </Button>
          <Button
            variant="outline"
            onClick={onExitRoom}
            size="lg"
            data-testid="button-exit-game"
          >
            Exit Room
          </Button>
        </div>
      </div>
    </div>
  );
}
