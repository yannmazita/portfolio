// src/features/home/components/Uptime.tsx
import { useState, useEffect } from "react";

// Helper to format seconds into HH:MM:SS
const formatTime = (totalSeconds: number) => {
  const hours = Math.floor(totalSeconds / 3600)
    .toString()
    .padStart(2, "0");
  const minutes = Math.floor((totalSeconds % 3600) / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (totalSeconds % 60).toString().padStart(2, "0");
  return `${hours}:${minutes}:${seconds}`;
};

export const Uptime: React.FC = () => {
  // Start uptime from a random-ish high number to look "authentic"
  const [uptime, setUptime] = useState(3 * 24 * 3600 + 14 * 3600 + 25 * 60); // 3d 14h 25m

  useEffect(() => {
    const timer = setInterval(() => {
      setUptime((prevUptime) => prevUptime + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <p className="text-sm">
      Uptime: <span className="text-sea">{formatTime(uptime)}</span>
    </p>
  );
};
