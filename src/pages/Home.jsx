import React from "react";
import { Link } from "react-router-dom";

const periods = ["1st", "2nd", "4th", "5th", "7th", "8th"];

export default function Home() {
  return (
    <div className="container">
      <h1>Pick a Class Period</h1>
      <div className="grid">
        {periods.map((period) => (
          <Link key={period} to={`/class/${period}`} className="period-btn">
            {period} Period
          </Link>
        ))}
      </div>
    </div>
  );
}
