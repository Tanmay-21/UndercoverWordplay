import GameEndScreen from "../GameEndScreen";

export default function GameEndScreenExample() {
  const players = [
    { id: "1", name: "Alice", role: "Civilian" as const, score: 12, isWinner: true },
    { id: "2", name: "Bob", role: "Civilian" as const, score: 10, isWinner: true },
    { id: "3", name: "Charlie", role: "Undercover" as const, score: 8, isWinner: false },
    { id: "4", name: "Diana", role: "Civilian" as const, score: 6, isWinner: true },
    { id: "5", name: "Eve", role: "Mr. White" as const, score: 4, isWinner: false },
  ];

  return (
    <GameEndScreen
      winnerTeam="Civilians"
      players={players}
      onPlayAgain={() => console.log("Play again")}
      onExitRoom={() => console.log("Exit room")}
    />
  );
}
