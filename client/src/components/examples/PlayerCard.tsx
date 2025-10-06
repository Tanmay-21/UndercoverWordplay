import PlayerCard from "../PlayerCard";

export default function PlayerCardExample() {
  return (
    <div className="flex gap-4 flex-wrap p-8 bg-background">
      <PlayerCard
        playerId="1"
        playerName="Alice"
        isCurrentPlayer={true}
        word="Apple"
        canFlip={true}
      />
      <PlayerCard
        playerId="2"
        playerName="Bob"
        isCurrentTurn={true}
        word="Orange"
        canFlip={false}
      />
      <PlayerCard
        playerId="3"
        playerName="Charlie"
        isEliminated={true}
        eliminatedRole="Undercover"
      />
      <PlayerCard
        playerId="4"
        playerName="Diana"
        showVoting={true}
        votedFor={true}
        voteCount={2}
      />
    </div>
  );
}
