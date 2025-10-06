import { Crown, Users, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import RoomCodeDisplay from "./RoomCodeDisplay";

interface Player {
  id: string;
  name: string;
  isHost: boolean;
}

interface LobbyScreenProps {
  roomCode: string;
  players: Player[];
  currentPlayerId: string;
  isHost: boolean;
  undercoversCount: number;
  mrWhitesCount: number;
  onUndercoversChange: (value: number) => void;
  onMrWhitesChange: (value: number) => void;
  onStartGame: () => void;
  onExitRoom: () => void;
}

export default function LobbyScreen({
  roomCode,
  players,
  currentPlayerId,
  isHost,
  undercoversCount,
  mrWhitesCount,
  onUndercoversChange,
  onMrWhitesChange,
  onStartGame,
  onExitRoom,
}: LobbyScreenProps) {
  const maxPlayers = 16;
  const minPlayers = 3;
  const canStart = players.length >= minPlayers && isHost;

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl md:text-4xl font-bold font-serif text-primary">
            Game Lobby
          </h1>
          <Button
            variant="outline"
            size="icon"
            onClick={onExitRoom}
            data-testid="button-exit-room"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-6">
            <RoomCodeDisplay roomCode={roomCode} />

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Players ({players.length}/{maxPlayers})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {players.map((player) => (
                    <div
                      key={player.id}
                      className="flex items-center justify-between p-3 rounded-md bg-muted/50"
                      data-testid={`player-item-${player.id}`}
                    >
                      <span className="font-medium">{player.name}</span>
                      <div className="flex items-center gap-2">
                        {player.id === currentPlayerId && (
                          <Badge variant="secondary" className="text-xs">
                            You
                          </Badge>
                        )}
                        {player.isHost && (
                          <Crown className="w-4 h-4 text-warning" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            {isHost && (
              <Card>
                <CardHeader>
                  <CardTitle>Game Settings</CardTitle>
                  <CardDescription>Configure the game before starting</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="undercovers">Number of Undercovers</Label>
                    <Input
                      id="undercovers"
                      type="number"
                      min={1}
                      max={Math.floor(players.length / 2)}
                      value={undercoversCount}
                      onChange={(e) =>
                        onUndercoversChange(parseInt(e.target.value) || 1)
                      }
                      className="mt-2"
                      data-testid="input-undercovers"
                    />
                  </div>

                  <div>
                    <Label htmlFor="mrwhites">Number of Mr. Whites</Label>
                    <Input
                      id="mrwhites"
                      type="number"
                      min={0}
                      max={2}
                      value={mrWhitesCount}
                      onChange={(e) =>
                        onMrWhitesChange(parseInt(e.target.value) || 0)
                      }
                      className="mt-2"
                      data-testid="input-mrwhites"
                    />
                  </div>

                  <Button
                    className="w-full"
                    onClick={onStartGame}
                    disabled={!canStart}
                    data-testid="button-start-game"
                  >
                    Start Game
                  </Button>

                  {players.length < minPlayers && (
                    <p className="text-sm text-muted-foreground text-center">
                      Need at least {minPlayers} players to start
                    </p>
                  )}
                </CardContent>
              </Card>
            )}

            {!isHost && (
              <Card>
                <CardHeader>
                  <CardTitle>Waiting for Host</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    The host will start the game when ready.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
