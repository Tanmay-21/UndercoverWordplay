import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface VotingPanelProps {
  totalVotes: number;
  totalAlivePlayers: number;
  hasVoted: boolean;
  canLockVotes: boolean;
  votesLocked: boolean;
  onLockVotes?: () => void;
}

export default function VotingPanel({
  totalVotes,
  totalAlivePlayers,
  hasVoted,
  canLockVotes,
  votesLocked,
  onLockVotes,
}: VotingPanelProps) {
  return (
    <Card className="border-accent/50 bg-accent/5">
      <CardHeader>
        <CardTitle className="text-center">Voting Phase</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-2">Votes Cast</p>
          <div className="flex items-center justify-center gap-2">
            <Badge variant="outline" className="text-lg px-4 py-1">
              {totalVotes} / {totalAlivePlayers}
            </Badge>
          </div>
        </div>

        {!hasVoted && !votesLocked && (
          <p className="text-sm text-muted-foreground text-center">
            Select a player to vote for elimination
          </p>
        )}

        {hasVoted && !votesLocked && (
          <p className="text-sm text-success text-center font-medium">
            Vote recorded! You can change it until all votes are in.
          </p>
        )}

        {canLockVotes && !votesLocked && (
          <Button
            className="w-full"
            variant="default"
            onClick={onLockVotes}
            data-testid="button-lock-votes"
          >
            Lock Votes (All Players Voted)
          </Button>
        )}

        {votesLocked && (
          <Badge variant="destructive" className="w-full justify-center py-2">
            Votes Locked
          </Badge>
        )}
      </CardContent>
    </Card>
  );
}
