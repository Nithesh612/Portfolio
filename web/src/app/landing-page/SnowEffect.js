"use client";

import React, { useEffect, useState } from "react";
import Snowfall from "react-snowfall";
import { SakuraRain } from "sakura-rain/react";
import { isSakuraSeason } from "sakura-rain";

function getSeasonalMode(now = new Date()) {
  const month = now.getMonth(); // 0-indexed: 2 = March, 3 = April, 11 = December
  const day = now.getDate();

  // Snow from Dec 1 until Christmas (Dec 26 inclusive)
  if (month === 11 && day <= 26) {
    return "snow";
  }

  // Cherry blossom petals during Sakura season (March & April)
  if (isSakuraSeason(now)) {
    return "sakura";
  }

  return "none";
}

export default function SnowEffect() {
  const [season, setSeason] = useState("none");

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setSeason(getSeasonalMode(new Date()));
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  if (season === "snow") {
    return (
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 50,
        }}
      >
        <Snowfall
          snowflakeCount={80}
          color="#ffffff"
          radius={[0.8, 2.8]}
          speed={[0.5, 2.0]}
          wind={[-0.3, 0.8]}
        />
      </div>
    );
  }

  if (season === "sakura") {
    return <SakuraRain count={50} speed={0.85} zIndex={50} interactive={false} />;
  }

  return null;
}
