import { useState } from "react";
import LobbyScreen from "../LobbyScreen";

export default function LobbyScreenExample() {
  const [undercovers, setUndercovers] = useState(1);
  const [mrWhites, setMrWhites] = useState(1);

  const players = [
    { id: "1", name: "Alice", isHost: true },
    { id: "2", name: "Bob", isHost: false },
    { id: "3", name: "Charlie", isHost: false },
    { id: "4", name: "Diana", isHost: false },
  ];

  return (
    <LobbyScreen
      roomCode="GAME123"
      players={players}
      currentPlayerId="1"
      isHost={true}
      undercoversCount={undercovers}
      mrWhitesCount={mrWhites}
      onUndercoversChange={setUndercovers}
      onMrWhitesChange={setMrWhites}
      onStartGame={() => console.log("Start game")}
      onExitRoom={() => console.log("Exit room")}
    />
  );
}
