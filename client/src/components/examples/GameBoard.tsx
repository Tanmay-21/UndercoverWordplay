import { useState } from "react";
import GameBoard from "../GameBoard";

export default function GameBoardExample() {
  const [votedPlayer, setVotedPlayer] = useState<string | undefined>();
  const [votes, setVotes] = useState<Record<string, number>>({ "2": 1, "3": 2 });

  const players = [
    { id: "1", name: "Alice", isEliminated: false, word: "Apple" },
    { id: "2", name: "Bob", isEliminated: false },
    { id: "3", name: "Charlie", isEliminated: false },
    { id: "4", name: "Diana", isEliminated: true, eliminatedRole: "Undercover" as const },
    { id: "5", name: "Eve", isEliminated: false },
    { id: "6", name: "Frank", isEliminated: false },
  ];

  return (
    <GameBoard
      roomCode="GAME123"
      players={players}
      currentPlayerId="1"
      currentTurnPlayerId="2"
      phase="voting"
      votedPlayerId={votedPlayer}
      votes={votes}
      onVote={(id) => setVotedPlayer(id)}
      onSubmitDescription={(desc) => console.log("Description:", desc)}
      onExitRoom={() => console.log("Exit")}
    />
  );
}
