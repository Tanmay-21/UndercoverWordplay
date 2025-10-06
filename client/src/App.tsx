import { useState } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import HomeScreen from "@/components/HomeScreen";
import LobbyScreen from "@/components/LobbyScreen";
import GameBoard from "@/components/GameBoard";
import GameEndScreen from "@/components/GameEndScreen";
import MrWhiteGuessModal from "@/components/MrWhiteGuessModal";

type GamePhase = "home" | "lobby" | "game" | "mrwhite-guess" | "end";
type GameState = "description" | "voting";

interface Player {
  id: string;
  name: string;
  isHost: boolean;
  isEliminated: boolean;
  eliminatedRole?: "Civilian" | "Undercover" | "Mr. White";
  word?: string;
  role?: "Civilian" | "Undercover" | "Mr. White";
  score: number;
}

function App() {
  const [phase, setPhase] = useState<GamePhase>("home");
  const [gameState, setGameState] = useState<GameState>("description");
  const [roomCode, setRoomCode] = useState("");
  const [players, setPlayers] = useState<Player[]>([]);
  const [currentPlayerId, setCurrentPlayerId] = useState("");
  const [currentTurnPlayerId, setCurrentTurnPlayerId] = useState("");
  const [undercoversCount, setUndercoversCount] = useState(1);
  const [mrWhitesCount, setMrWhitesCount] = useState(1);
  const [votedPlayerId, setVotedPlayerId] = useState<string>();
  const [votes, setVotes] = useState<Record<string, number>>({});
  const [winnerTeam, setWinnerTeam] = useState<"Civilians" | "Undercovers" | "Mr. White">("Civilians");

  const handleCreateRoom = (playerName: string) => {
    const playerId = "player-1";
    const code = `GAME${Math.floor(Math.random() * 1000).toString().padStart(3, "0")}`;
    
    setRoomCode(code);
    setCurrentPlayerId(playerId);
    setPlayers([
      { id: playerId, name: playerName, isHost: true, isEliminated: false, score: 0 },
    ]);
    setPhase("lobby");
  };

  const handleJoinRoom = (playerName: string, code: string) => {
    const playerId = `player-${players.length + 1}`;
    
    setRoomCode(code);
    setCurrentPlayerId(playerId);
    setPlayers([
      ...players,
      { id: playerId, name: playerName, isHost: false, isEliminated: false, score: 0 },
    ]);
    setPhase("lobby");
  };

  const handleStartGame = () => {
    const civilianWord = "Apple";
    const undercoverWord = "Orange";
    
    const updatedPlayers = players.map((player, index) => {
      let role: "Civilian" | "Undercover" | "Mr. White";
      let word: string | undefined;
      
      if (index < undercoversCount) {
        role = "Undercover";
        word = undercoverWord;
      } else if (index < undercoversCount + mrWhitesCount) {
        role = "Mr. White";
        word = undefined;
      } else {
        role = "Civilian";
        word = civilianWord;
      }
      
      return { ...player, role, word };
    });
    
    setPlayers(updatedPlayers);
    setCurrentTurnPlayerId(updatedPlayers[0].id);
    setGameState("description");
    setPhase("game");
  };

  const handleSubmitDescription = (description: string) => {
    console.log("Description submitted:", description);
    
    const currentIndex = players.findIndex(p => p.id === currentTurnPlayerId);
    const alivePlayers = players.filter(p => !p.isEliminated);
    const nextIndex = (currentIndex + 1) % alivePlayers.length;
    
    const roundComplete = nextIndex === 0;
    
    if (roundComplete) {
      setGameState("voting");
      setVotedPlayerId(undefined);
      setVotes({});
    } else {
      setCurrentTurnPlayerId(alivePlayers[nextIndex].id);
    }
  };

  const handleVote = (playerId: string) => {
    if (votedPlayerId === playerId) {
      setVotedPlayerId(undefined);
      setVotes(prev => {
        const newVotes = { ...prev };
        newVotes[playerId] = Math.max(0, (newVotes[playerId] || 0) - 1);
        return newVotes;
      });
    } else {
      if (votedPlayerId) {
        setVotes(prev => {
          const newVotes = { ...prev };
          newVotes[votedPlayerId] = Math.max(0, (newVotes[votedPlayerId] || 0) - 1);
          return newVotes;
        });
      }
      setVotedPlayerId(playerId);
      setVotes(prev => ({
        ...prev,
        [playerId]: (prev[playerId] || 0) + 1,
      }));
    }
  };

  const handleMrWhiteGuess = (guess: string) => {
    console.log("Mr. White guess:", guess);
    const correctGuess = guess.toLowerCase() === "apple";
    
    if (correctGuess) {
      setWinnerTeam("Mr. White");
      const updatedPlayers = players.map(p => ({
        ...p,
        score: p.role === "Mr. White" ? p.score + 6 : p.score,
        isWinner: p.role === "Mr. White",
      }));
      setPlayers(updatedPlayers);
    } else {
      setWinnerTeam("Civilians");
      const updatedPlayers = players.map(p => ({
        ...p,
        score: p.role === "Civilian" ? p.score + 2 : p.score,
        isWinner: p.role === "Civilian",
      }));
      setPlayers(updatedPlayers);
    }
    
    setPhase("end");
  };

  const handlePlayAgain = () => {
    setPhase("lobby");
    setGameState("description");
    setVotedPlayerId(undefined);
    setVotes({});
    setPlayers(players.map(p => ({
      ...p,
      isEliminated: false,
      eliminatedRole: undefined,
      word: undefined,
      role: undefined,
    })));
  };

  const handleExitRoom = () => {
    setPhase("home");
    setPlayers([]);
    setRoomCode("");
    setCurrentPlayerId("");
    setGameState("description");
    setVotedPlayerId(undefined);
    setVotes({});
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        {phase === "home" && (
          <HomeScreen
            onCreateRoom={handleCreateRoom}
            onJoinRoom={handleJoinRoom}
          />
        )}

        {phase === "lobby" && (
          <LobbyScreen
            roomCode={roomCode}
            players={players}
            currentPlayerId={currentPlayerId}
            isHost={players.find(p => p.id === currentPlayerId)?.isHost || false}
            undercoversCount={undercoversCount}
            mrWhitesCount={mrWhitesCount}
            onUndercoversChange={setUndercoversCount}
            onMrWhitesChange={setMrWhitesCount}
            onStartGame={handleStartGame}
            onExitRoom={handleExitRoom}
          />
        )}

        {phase === "game" && (
          <GameBoard
            roomCode={roomCode}
            players={players}
            currentPlayerId={currentPlayerId}
            currentTurnPlayerId={currentTurnPlayerId}
            phase={gameState}
            votedPlayerId={votedPlayerId}
            votes={votes}
            onVote={handleVote}
            onSubmitDescription={handleSubmitDescription}
            onExitRoom={handleExitRoom}
          />
        )}

        {phase === "mrwhite-guess" && (
          <MrWhiteGuessModal
            open={true}
            onGuess={handleMrWhiteGuess}
          />
        )}

        {phase === "end" && (
          <GameEndScreen
            winnerTeam={winnerTeam}
            players={players.map(p => ({
              id: p.id,
              name: p.name,
              role: p.role || "Civilian",
              score: p.score,
              isWinner: p.role === winnerTeam || (winnerTeam === "Civilians" && p.role === "Civilian"),
            }))}
            onPlayAgain={handlePlayAgain}
            onExitRoom={handleExitRoom}
          />
        )}

        <MrWhiteGuessModal
          open={phase === "mrwhite-guess"}
          onGuess={handleMrWhiteGuess}
        />

        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
