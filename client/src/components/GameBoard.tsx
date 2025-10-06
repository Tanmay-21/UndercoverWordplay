import { useState } from "react";
import { X, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import PlayerCard from "./PlayerCard";
import DescriptionInput from "./DescriptionInput";
import VotingPanel from "./VotingPanel";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface Player {
  id: string;
  name: string;
  isEliminated: boolean;
  eliminatedRole?: "Civilian" | "Undercover" | "Mr. White";
  word?: string;
}

interface GameBoardProps {
  roomCode: string;
  players: Player[];
  currentPlayerId: string;
  currentTurnPlayerId: string;
  phase: "description" | "voting";
  votedPlayerId?: string;
  votes: Record<string, number>;
  onVote: (playerId: string) => void;
  onSubmitDescription: (description: string) => void;
  onExitRoom: () => void;
}

export default function GameBoard({
  roomCode,
  players,
  currentPlayerId,
  currentTurnPlayerId,
  phase,
  votedPlayerId,
  votes,
  onVote,
  onSubmitDescription,
  onExitRoom,
}: GameBoardProps) {
  const [flippedCards, setFlippedCards] = useState<Set<string>>(new Set());

  const currentPlayer = players.find((p) => p.id === currentPlayerId);
  const currentTurnPlayer = players.find((p) => p.id === currentTurnPlayerId);
  const alivePlayers = players.filter((p) => !p.isEliminated);

  const handleFlipCard = (playerId: string) => {
    setFlippedCards((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(playerId)) {
        newSet.delete(playerId);
      } else {
        newSet.add(playerId);
      }
      return newSet;
    });
  };

  const totalVotes = Object.values(votes).reduce((sum, count) => sum + count, 0);
  const hasVoted = !!votedPlayerId;
  const canLockVotes = totalVotes === alivePlayers.length && phase === "voting";

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl md:text-3xl font-bold font-serif text-primary">
              Undercover
            </h1>
            <Badge variant="outline" className="font-mono">
              {roomCode}
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" size="icon" data-testid="button-info">
                  <Info className="w-4 h-4" />
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>How to Play</DialogTitle>
                  <DialogDescription className="space-y-2 pt-4">
                    <p><strong>Civilians:</strong> Same word, eliminate undercovers</p>
                    <p><strong>Undercovers:</strong> Different word, blend in</p>
                    <p><strong>Mr. White:</strong> No word, guess to win!</p>
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
            <Button variant="outline" size="icon" onClick={onExitRoom} data-testid="button-exit">
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            <div className="mb-4">
              <Badge variant="secondary" className="text-sm">
                {phase === "description" ? "Description Phase" : "Voting Phase"}
              </Badge>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 justify-items-center">
              {players.map((player) => (
                <PlayerCard
                  key={player.id}
                  playerId={player.id}
                  playerName={player.name}
                  isCurrentPlayer={player.id === currentPlayerId}
                  isCurrentTurn={player.id === currentTurnPlayerId}
                  isEliminated={player.isEliminated}
                  eliminatedRole={player.eliminatedRole}
                  word={player.id === currentPlayerId ? player.word : undefined}
                  canFlip={player.id === currentPlayerId}
                  isFlipped={flippedCards.has(player.id)}
                  onFlip={() => handleFlipCard(player.id)}
                  showVoting={phase === "voting" && !player.isEliminated}
                  votedFor={votedPlayerId === player.id}
                  voteCount={votes[player.id] || 0}
                  onVote={() => onVote(player.id)}
                />
              ))}
            </div>
          </div>

          <div className="lg:col-span-1 space-y-4">
            {phase === "description" && currentTurnPlayerId === currentPlayerId && (
              <DescriptionInput
                currentPlayerName={currentPlayer?.name || "You"}
                onSubmit={onSubmitDescription}
              />
            )}

            {phase === "description" && currentTurnPlayerId !== currentPlayerId && (
              <div className="p-4 rounded-md bg-muted/50 text-center">
                <p className="text-sm text-muted-foreground">
                  Waiting for {currentTurnPlayer?.name || "player"} to describe...
                </p>
              </div>
            )}

            {phase === "voting" && (
              <VotingPanel
                totalVotes={totalVotes}
                totalAlivePlayers={alivePlayers.length}
                hasVoted={hasVoted}
                canLockVotes={canLockVotes}
                votesLocked={false}
                onLockVotes={() => console.log("Lock votes")}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
