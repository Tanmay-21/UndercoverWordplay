import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

interface MrWhiteGuessModalProps {
  open: boolean;
  onGuess: (guess: string) => void;
}

export default function MrWhiteGuessModal({
  open,
  onGuess,
}: MrWhiteGuessModalProps) {
  const [guess, setGuess] = useState("");

  const handleSubmit = () => {
    if (guess.trim()) {
      onGuess(guess.trim());
      setGuess("");
    }
  };

  return (
    <Dialog open={open}>
      <DialogContent data-testid="modal-mrwhite-guess">
        <DialogHeader>
          <DialogTitle className="text-warning">Mr. White's Final Chance</DialogTitle>
          <DialogDescription>
            Guess the civilian word correctly to win the game!
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 pt-4">
          <div>
            <Label htmlFor="guess">Your Guess</Label>
            <Input
              id="guess"
              placeholder="Enter the civilian word..."
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              className="mt-2"
              data-testid="input-mrwhite-guess"
            />
          </div>
          <Button
            className="w-full"
            onClick={handleSubmit}
            disabled={!guess.trim()}
            data-testid="button-submit-guess"
          >
            Submit Guess
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
