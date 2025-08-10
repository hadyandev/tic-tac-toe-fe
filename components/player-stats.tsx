"use client";

import { useStacks } from "@/hooks/use-stacks";

// Example data structure
interface PlayerStats {
  gamesPlayed: number;
  wins: number;
  losses: number;
  winPercentage: number;
}


export function PlayerStats({ gamesPlayed, wins, losses, winPercentage }: PlayerStats) {
  const { userData } = useStacks();
  // localStorage key example
// const STATS_KEY = `tic-tac-toe-stats-${userAddress}`;
  if (!userData) return null;

  return (
    <>
      <h2 className="text-lg font-bold">Player Statistics</h2>
      <p>
        <span className="font-semibold">Games Played:</span> {gamesPlayed}
      </p>
      <p>
        <span className="font-semibold">Wins:</span> {wins}
      </p>
      <p>
        <span className="font-semibold">Losses:</span> {losses}
      </p>
      <p>
        <span className="font-semibold">Win Percentage:</span> {winPercentage}%
      </p>
    </>
  );
}