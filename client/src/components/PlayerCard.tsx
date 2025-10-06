import { User, Vote, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";

interface PlayerCardProps {
  playerId: string;
  playerName: string;
  isCurrentPlayer?: boolean;
  isCurrentTurn?: boolean;
  isEliminated?: boolean;
  eliminatedRole?: "Civilian" | "Undercover" | "Mr. White";
  word?: string;
  canFlip?: boolean;
  isFlipped?: boolean;
  onFlip?: () => void;
  votedFor?: boolean;
  voteCount?: number;
  showVoting?: boolean;
  onVote?: () => void;
}

export default function PlayerCard({
  playerId,
  playerName,
  isCurrentPlayer = false,
  isCurrentTurn = false,
  isEliminated = false,
  eliminatedRole,
  word,
  canFlip = false,
  isFlipped = false,
  onFlip,
  votedFor = false,
  voteCount = 0,
  showVoting = false,
  onVote,
}: PlayerCardProps) {
  const [localFlipped, setLocalFlipped] = useState(false);
  const flipped = isFlipped || localFlipped;

  const handleClick = () => {
    if (canFlip && onFlip) {
      onFlip();
    } else if (canFlip) {
      setLocalFlipped(!localFlipped);
    }
  };

  return (
    <div className="relative">
      <div
        className={`relative transition-all duration-300 ${
          isCurrentTurn ? "scale-105" : ""
        }`}
        style={{ perspective: "1000px" }}
      >
        <div
          className={`relative w-32 md:w-40 h-48 md:h-60 transition-transform duration-600 cursor-pointer ${
            isEliminated ? "opacity-40 grayscale" : ""
          }`}
          style={{
            transformStyle: "preserve-3d",
            transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          }}
          onClick={handleClick}
          data-testid={`card-player-${playerId}`}
        >
          <Card
            className={`absolute inset-0 flex flex-col items-center justify-center p-4 ${
              isCurrentTurn
                ? "ring-4 ring-primary shadow-lg shadow-primary/50"
                : ""
            }`}
            style={{
              backfaceVisibility: "hidden",
              background: "linear-gradient(135deg, hsl(var(--card)) 0%, hsl(var(--card-border)) 100%)",
            }}
          >
            <User className="w-16 h-16 md:w-20 md:h-20 text-muted-foreground mb-2" />
            <p className="text-sm md:text-base font-medium text-center mt-2">
              {playerName}
            </p>
            {isCurrentPlayer && (
              <Badge variant="secondary" className="mt-2 text-xs">
                You
              </Badge>
            )}
          </Card>

          <Card
            className="absolute inset-0 flex flex-col items-center justify-center p-4"
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
              background: word
                ? "linear-gradient(135deg, hsl(var(--primary) / 0.1) 0%, hsl(var(--card)) 100%)"
                : "linear-gradient(135deg, hsl(var(--card)) 0%, hsl(var(--card-border)) 100%)",
            }}
          >
            {word ? (
              <p className="text-xl md:text-2xl font-semibold text-center text-primary">
                {word}
              </p>
            ) : (
              <p className="text-lg md:text-xl font-medium text-center text-muted-foreground">
                No Word
              </p>
            )}
          </Card>
        </div>
      </div>

      {isEliminated && eliminatedRole && (
        <Badge
          variant="destructive"
          className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-xs"
          data-testid={`badge-eliminated-${playerId}`}
        >
          {eliminatedRole}
        </Badge>
      )}

      {showVoting && !isEliminated && (
        <div className="mt-2 flex items-center justify-center gap-2">
          <Checkbox
            checked={votedFor}
            onCheckedChange={onVote}
            className={`h-5 w-5 ${votedFor ? "border-accent" : ""}`}
            data-testid={`checkbox-vote-${playerId}`}
          />
          {voteCount > 0 && (
            <Badge variant="outline" className="text-xs">
              {voteCount}
            </Badge>
          )}
        </div>
      )}
    </div>
  );
}
