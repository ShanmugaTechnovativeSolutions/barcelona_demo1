import React, { useState } from "react";
import { Calendar, Trophy, Shield, Clock } from "lucide-react";
import matchData from "../data/matchData";
import eventbanner from "../assets/club/eventbanner.png";

const categories = [
  "All",
  "Group Stage",
  "Round of 32",
  "Round of 16",
  "Quarter-finals",
  "Finals",
];

const MatchSchedule = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredMatches = matchData.filter((match) => {
    if (activeCategory === "All") return true;
    if (activeCategory === "Finals") {
      return ["Semi-finals", "Third place play-off", "Final"].includes(
        match.stage
      );
    }
    return match.stage === activeCategory;
  });

  const textBorderStroke = {
    WebkitTextStroke: "1px #ee3533",
    textStroke: "1px #ee3533",
  };

  return (
    <div className="min-h-screen bg-[#121212] text-white font-ample">
      <div className="">
        {/* Event Banner on Top */}
        <div className="mb-8 sm:mb-10 md:mb-12 relative">
          <img
            src={eventbanner}
            alt="Event Banner"
            className="w-full h-32 md:h-96 rounded-b-[42px] object-cover"
          />
          {/* Black Theme Overlay */}
          <div className="absolute inset-0 bg-black/40  rounded-b-[42px] pointer-events-none"></div>
          {/* Gradient Overlays for depth */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-transparent rounded-t-lg rounded-b-[32px] pointer-events-none"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-black/10 to-transparent rounded-t-lg rounded-b-[32px] pointer-events-none"></div>
        </div>

        {/* Header Block */}
        <div className="text-center mb-12">
          <span className="bg-primary/10 text-primary border border-primary/30 text-[11px] font-black tracking-[0.25em] px-4 py-1.5 rounded-full uppercase mb-4 inline-block">
            Tournament Arena
          </span>
          <h1
            style={textBorderStroke}
            className="text-4xl md:text-6xl font-black tracking-tight uppercase mb-3 text-white drop-shadow-lg"
          >
            MATCH SCHEDULE
          </h1>
          <p className="text-sm text-neutral-400 tracking-widest uppercase max-w-xl mx-auto">
            Live Streaming & Stadium Screenings Schedule
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 border-b border-neutral-800 pb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-xl text-xs uppercase font-bold tracking-wider transition-all duration-300 border ${
                activeCategory === cat
                  ? "bg-primary border-primary text-white shadow-lg shadow-primary/20"
                  : "bg-[#1a1a1a] border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Dynamic Matches Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 px-3">
          {filteredMatches.map((match) => {
            const isTbd = match.team1 === "TBD";
            return (
              <div
                key={match.id}
                className="group relative bg-[#1a1a1a] border border-neutral-800/80 rounded-2xl p-5 hover:border-primary/40 transition-all duration-300 shadow-xl flex flex-col justify-between overflow-hidden"
              >
                {/* Visual Backdrop Highlight Effect */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl pointer-events-none group-hover:bg-primary/10 transition-colors duration-500"></div>

                {/* Card Header Meta */}
                <div className="flex items-center justify-between gap-2 border-b border-neutral-800 pb-3 mb-4 text-xs">
                  <div className="flex items-center gap-1.5 font-medium text-neutral-400">
                    <Calendar className="w-3.5 h-3.5 text-primary" />
                    <span>{match.date}</span>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold tracking-wider uppercase ${
                      match.stage === "Group Stage"
                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                        : "bg-primary/10 text-primary border border-primary/20"
                    }`}
                  >
                    {match.stage === "Group Stage" ? match.group : match.stage}
                  </span>
                </div>

                {/* Teams Showcase Block */}
                <div className="space-y-4 my-2">
                  {/* Home Team */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {match.code1 ? (
                        <img
                          src={`https://flagcdn.com/w40/${match.code1}.png`}
                          alt={`${match.team1} flag`}
                          className="w-8 h-5.5 object-cover rounded shadow-sm border border-neutral-800/60"
                        />
                      ) : (
                        <div className="p-2 rounded-lg bg-neutral-800/40 text-neutral-500">
                          <Shield className="w-5 h-5" />
                        </div>
                      )}
                      <span
                        className={`text-base font-bold tracking-wide ${
                          isTbd ? "text-neutral-500 italic" : "text-neutral-100"
                        }`}
                      >
                        {match.team1}
                      </span>
                    </div>
                    {!isTbd && (
                      <span className="text-xs text-neutral-600 font-black tracking-widest">
                        HOME
                      </span>
                    )}
                  </div>

                  {/* VS Element Line Divider */}
                  <div className="relative flex items-center justify-center my-1">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full h-px bg-neutral-800/50"></div>
                    </div>
                    <span className="relative px-3 bg-[#1a1a1a] text-[10px] font-black text-primary tracking-widest">
                      VS
                    </span>
                  </div>

                  {/* Away Team */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {match.code2 ? (
                        <img
                          src={`https://flagcdn.com/w40/${match.code2}.png`}
                          alt={`${match.team2} flag`}
                          className="w-8 h-5.5 object-cover rounded shadow-sm border border-neutral-800/60"
                        />
                      ) : (
                        <div className="p-2 rounded-lg bg-neutral-800/40 text-neutral-500">
                          <Shield className="w-5 h-5" />
                        </div>
                      )}
                      <span
                        className={`text-base font-bold tracking-wide ${
                          isTbd ? "text-neutral-500 italic" : "text-neutral-100"
                        }`}
                      >
                        {match.team2}
                      </span>
                    </div>
                    {!isTbd && (
                      <span className="text-xs text-neutral-600 font-black tracking-widest">
                        AWAY
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Footer / Kickoff Clock Badge */}
                <div className="mt-4 pt-3 border-t border-neutral-800/60 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-neutral-400">
                    <Clock className="w-3.5 h-3.5 text-neutral-500" />
                    <span className="font-semibold tracking-wider">
                      {match.time}
                    </span>
                  </div>
                  <Trophy className="w-4 h-4 text-neutral-700 group-hover:text-primary transition-colors duration-300" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty Search Fallback State */}
        {filteredMatches.length === 0 && (
          <div className="text-center py-20 bg-[#1a1a1a] rounded-2xl border border-dashed border-neutral-800">
            <p className="text-neutral-400 uppercase tracking-widest text-sm font-medium">
              No matching arena events found for this phase.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MatchSchedule;
