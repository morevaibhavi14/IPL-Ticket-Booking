
import { useState } from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import MatchCard from "./MatchCard";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");

  const matches = [
    {
      teams: "CSK vs MI",
      date: "15 April 2026",
      venue: "Chennai"
    },
    {
      teams: "RCB vs KKR",
      date: "18 April 2026",
      venue: "Bengaluru"
    },
    {
      teams: "RR vs DC",
      date: "20 April 2026",
      venue: "Jaipur"
    },
    {
      teams: "SRH vs GT",
      date: "22 April 2026",
      venue: "Hyderabad"
    },
    {
      teams: "PBKS vs LSG",
      date: "25 April 2026",
      venue: "Mohali"
    }
  ];

  return (
    <div>
      <Navbar />

      <Hero />

      <h2 id="matches">IPL Match Schedule</h2>

      <div className="matches">
        {matches.map((match, index) => (
          <MatchCard
            key={index}
            teams={match.teams}
            date={match.date}
            venue={match.venue}
            onBook={() =>
              setMessage(match.teams + " selected!")
            }
          />
        ))}
      </div>

      <h3>{message}</h3>
    </div>
  );
}

export default App;
