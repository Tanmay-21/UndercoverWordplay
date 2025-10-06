import HomeScreen from "../HomeScreen";

export default function HomeScreenExample() {
  return (
    <HomeScreen
      onCreateRoom={(name) => console.log("Create room:", name)}
      onJoinRoom={(name, code) => console.log("Join room:", name, code)}
    />
  );
}
