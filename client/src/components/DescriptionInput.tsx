import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface DescriptionInputProps {
  currentPlayerName: string;
  onSubmit: (description: string) => void;
}

export default function DescriptionInput({
  currentPlayerName,
  onSubmit,
}: DescriptionInputProps) {
  const [description, setDescription] = useState("");

  const handleSubmit = () => {
    if (description.trim()) {
      onSubmit(description.trim());
      setDescription("");
    }
  };

  return (
    <Card className="border-primary/50 bg-primary/5">
      <CardHeader>
        <CardTitle className="text-center">
          {currentPlayerName}'s Turn
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Input
            placeholder="Enter one descriptive word..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            className="text-lg"
            data-testid="input-description"
          />
        </div>
        <Button
          className="w-full"
          onClick={handleSubmit}
          disabled={!description.trim()}
          data-testid="button-mark-done"
        >
          Mark Turn Done
        </Button>
      </CardContent>
    </Card>
  );
}
