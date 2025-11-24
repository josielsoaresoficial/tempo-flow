import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";

export const Clock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("pt-BR", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <Card className="p-6 text-center bg-gradient-to-br from-card to-card/50">
      <div className="text-5xl md:text-6xl font-bold tabular-nums text-primary mb-2">
        {formatTime(time)}
      </div>
      <div className="text-sm md:text-base text-muted-foreground capitalize">
        {formatDate(time)}
      </div>
    </Card>
  );
};
