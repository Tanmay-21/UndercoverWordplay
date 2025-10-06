import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

interface HomeScreenProps {
  onCreateRoom: (playerName: string) => void;
  onJoinRoom: (playerName: string, roomCode: string) => void;
}

export default function HomeScreen({ onCreateRoom, onJoinRoom }: HomeScreenProps) {
  const [playerName, setPlayerName] = useState("");
  const [roomCode, setRoomCode] = useState("");
  const [mode, setMode] = useState<"select" | "create" | "join">("select");

  const handleCreateRoom = () => {
    if (playerName.trim()) {
      onCreateRoom(playerName.trim());
    }
  };

  const handleJoinRoom = () => {
    if (playerName.trim() && roomCode.trim()) {
      onJoinRoom(playerName.trim(), roomCode.trim().toUpperCase());
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-5xl md:text-6xl font-bold font-serif text-primary mb-4">
            Undercover
          </h1>
          <p className="text-lg text-muted-foreground">
            A thrilling social deduction game
          </p>
        </div>

        {mode === "select" && (
          <Card>
            <CardHeader>
              <CardTitle>Get Started</CardTitle>
              <CardDescription>Create a new room or join an existing one</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="player-name">Your Name</Label>
                <Input
                  id="player-name"
                  placeholder="Enter your name"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  className="mt-2"
                  data-testid="input-player-name"
                />
              </div>

              <div className="flex gap-4 pt-4">
                <Button
                  className="flex-1"
                  onClick={() => setMode("create")}
                  disabled={!playerName.trim()}
                  data-testid="button-create-room"
                >
                  Create Room
                </Button>
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setMode("join")}
                  disabled={!playerName.trim()}
                  data-testid="button-join-room"
                >
                  Join Room
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {mode === "create" && (
          <Card>
            <CardHeader>
              <CardTitle>Create New Room</CardTitle>
              <CardDescription>You'll be the host and can start the game</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Playing as: <span className="font-medium text-foreground">{playerName}</span>
              </p>

              <div className="flex gap-4">
                <Button onClick={handleCreateRoom} data-testid="button-confirm-create">
                  Create Room
                </Button>
                <Button variant="outline" onClick={() => setMode("select")} data-testid="button-back">
                  Back
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {mode === "join" && (
          <Card>
            <CardHeader>
              <CardTitle>Join Room</CardTitle>
              <CardDescription>Enter the room code to join</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Playing as: <span className="font-medium text-foreground">{playerName}</span>
              </p>

              <div>
                <Label htmlFor="room-code">Room Code</Label>
                <Input
                  id="room-code"
                  placeholder="Enter room code"
                  value={roomCode}
                  onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                  className="mt-2 font-mono"
                  data-testid="input-room-code"
                />
              </div>

              <div className="flex gap-4">
                <Button
                  onClick={handleJoinRoom}
                  disabled={!roomCode.trim()}
                  data-testid="button-confirm-join"
                >
                  Join Room
                </Button>
                <Button variant="outline" onClick={() => setMode("select")} data-testid="button-back-join">
                  Back
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
