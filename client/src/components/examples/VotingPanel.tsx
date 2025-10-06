import VotingPanel from "../VotingPanel";

export default function VotingPanelExample() {
  return (
    <div className="p-8 bg-background max-w-md mx-auto space-y-4">
      <VotingPanel
        totalVotes={3}
        totalAlivePlayers={6}
        hasVoted={true}
        canLockVotes={false}
        votesLocked={false}
      />
      <VotingPanel
        totalVotes={6}
        totalAlivePlayers={6}
        hasVoted={true}
        canLockVotes={true}
        votesLocked={false}
        onLockVotes={() => console.log("Lock votes")}
      />
    </div>
  );
}
