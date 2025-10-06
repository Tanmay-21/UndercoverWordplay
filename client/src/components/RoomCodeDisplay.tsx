import { Copy, Check } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface RoomCodeDisplayProps {
  roomCode: string;
}

export default function RoomCodeDisplay({ roomCode }: RoomCodeDisplayProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(roomCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card className="p-4 flex items-center justify-between gap-4">
      <div>
        <p className="text-sm text-muted-foreground mb-1">Room Code</p>
        <p className="text-2xl font-mono font-bold tracking-wider" data-testid="text-room-code">
          {roomCode}
        </p>
      </div>
      <Button
        variant="outline"
        size="icon"
        onClick={handleCopy}
        data-testid="button-copy-code"
      >
        {copied ? (
          <Check className="w-4 h-4 text-success" />
        ) : (
          <Copy className="w-4 h-4" />
        )}
      </Button>
    </Card>
  );
}
