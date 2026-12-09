"use client";

import React from "react";
import Snowfall from "react-snowfall";

export default function SnowEffect() {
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
