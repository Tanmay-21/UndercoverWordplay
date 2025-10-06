import MrWhiteGuessModal from "../MrWhiteGuessModal";

export default function MrWhiteGuessModalExample() {
  return (
    <div className="p-8 bg-background">
      <MrWhiteGuessModal
        open={true}
        onGuess={(guess) => console.log("Guess:", guess)}
      />
    </div>
  );
}
