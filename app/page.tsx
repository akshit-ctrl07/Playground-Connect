"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Compass, Sparkles, Users, Trophy, ArrowRight } from "lucide-react";
import { getAppStats, getExploredGames } from "@/lib/storage";
import { getAllGames, getGameById } from "@/lib/data/games";
import type { AppStats } from "@/lib/storage";

const FEATURE_CARDS = [
  {
    href: "/explore",
    icon: Compass,
    title: "Explore Games",
    description: "Discover 15 traditional Indian games",
    gradient: "from-sky-light to-blue-50",
    iconBg: "bg-sky",
    featured: false,
  },
  {
    href: "/ai-generator",
    icon: Sparkles,
    title: "AI Play Generator",
    description: "Get 3 personalised game recommendations",
    gradient: "from-coral-light to-pink-50",
    iconBg: "bg-coral",
    featured: true,
  },
  {
    href: "/play-together",
    icon: Users,
    title: "Play Together",
    description: "Join or organise a supervised session",
    gradient: "from-mint-light to-green-50",
    iconBg: "bg-mint",
    featured: false,
  },
  {
    href: "/achievements",
    icon: Trophy,
    title: "My Achievements",
    description: "Collect badges and track your progress",
    gradient: "from-sun-light to-yellow-50",
    iconBg: "bg-sun",
    featured: false,
  },
];

function getDailyGame() {
  const games = getAllGames();
  const today = new Date();
  const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
  return games[seed % games.length];
}

function StatCard({ value, label, emoji }: { value: number; label: string; emoji: string }) {
  return (
    <div className="bg-white rounded-2xl p-4 text-center shadow-sm border border-slate-100 flex flex-col items-center gap-1">
      <span className="text-2xl">{emoji}</span>
      <span className="font-black text-3xl text-slate-800">{value}</span>
      <span className="text-xs text-slate-500 font-semibold">{label}</span>
    </div>
  );
}

export default function HomePage() {
  const [stats, setStats] = useState<AppStats>({ gamesExplored: 0, sessionsJoined: 0, badgesEarned: 0, plansGenerated: 0 });
  const [exploredIds, setExploredIds] = useState<string[]>([]);
  const dailyGame = getDailyGame();

  useEffect(() => {
    setStats(getAppStats());
    setExploredIds(getExploredGames());
  }, []);

  const recentGames = exploredIds
    .slice(-3)
    .reverse()
    .map((id) => getGameById(id))
    .filter(Boolean);

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-8 animate-fadeIn">
      {/* Hero */}
      <section className="gradient-hero rounded-3xl px-6 py-10 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-4 left-6 text-5xl animate-float">🏏</div>
          <div className="absolute top-8 right-8 text-4xl animate-float" style={{ animationDelay: "0.5s" }}>🪀</div>
          <div className="absolute bottom-6 left-12 text-4xl animate-float" style={{ animationDelay: "1s" }}>🤸</div>
          <div className="absolute bottom-4 right-10 text-5xl animate-float" style={{ animationDelay: "1.5s" }}>🎯</div>
        </div>
        <div className="relative z-10">
          <div className="text-5xl mb-3">🛝</div>
          <h1 className="font-black text-3xl sm:text-4xl mb-2 text-balance">Playground Connect</h1>
          <p className="text-white/90 text-base sm:text-lg font-semibold">
            Step Outside. Play Together. Make Memories.
          </p>
          <p className="text-white/70 text-sm mt-2">Rediscover the joy of traditional Indian games</p>
        </div>
      </section>

      {/* Stats */}
      <section>
        <h2 className="font-black text-slate-700 text-lg mb-3">Your Progress</h2>
        <div className="grid grid-cols-3 gap-3">
          <StatCard value={stats.gamesExplored} label="Games Explored" emoji="🎮" />
          <StatCard value={stats.sessionsJoined} label="Sessions Joined" emoji="🤝" />
          <StatCard value={stats.badgesEarned} label="Badges Earned" emoji="🏅" />
        </div>
      </section>

      {/* Feature Cards */}
      <section>
        <h2 className="font-black text-slate-700 text-lg mb-3">What would you like to do?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {FEATURE_CARDS.map(({ href, icon: Icon, title, description, gradient, iconBg, featured }) => (
            <Link
              key={href}
              href={href}
              className={`bg-gradient-to-br ${gradient} rounded-3xl p-5 card-hover border-2 ${featured ? "border-coral/40 shadow-md" : "border-white"} flex items-start gap-4 group`}
            >
              <div className={`${iconBg} w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm`}>
                <Icon size={22} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <h3 className="font-black text-slate-800 text-base">{title}</h3>
                  {featured && <span className="text-xs bg-coral text-white px-2 py-0.5 rounded-full font-bold">⭐ Featured</span>}
                </div>
                <p className="text-slate-500 text-sm">{description}</p>
              </div>
              <ArrowRight size={18} className="text-slate-400 flex-shrink-0 group-hover:text-slate-600 transition-colors mt-1" />
            </Link>
          ))}
        </div>
      </section>

      {/* Game of the Day */}
      <section>
        <h2 className="font-black text-slate-700 text-lg mb-3">🌟 Game of the Day</h2>
        <Link href="/explore" className="block bg-white rounded-3xl p-5 shadow-sm border border-slate-100 card-hover">
          <div className="flex items-center gap-4">
            <div className="text-5xl">{dailyGame.emoji}</div>
            <div className="flex-1 min-w-0">
              <h3 className="font-black text-slate-800 text-xl">{dailyGame.name}</h3>
              <p className="text-slate-500 text-sm mt-0.5 line-clamp-2">{dailyGame.shortDescription}</p>
              <div className="flex gap-2 mt-2">
                <span className="text-xs bg-sky-light text-sky-dark px-2 py-0.5 rounded-full font-semibold">
                  {dailyGame.minPlayers}–{dailyGame.maxPlayers} players
                </span>
                <span className="text-xs bg-coral-light text-coral-dark px-2 py-0.5 rounded-full font-semibold capitalize">
                  {dailyGame.energyLevel} energy
                </span>
              </div>
            </div>
            <ArrowRight size={20} className="text-slate-400 flex-shrink-0" />
          </div>
        </Link>
      </section>

      {/* Recent Activity */}
      {recentGames.length > 0 && (
        <section>
          <h2 className="font-black text-slate-700 text-lg mb-3">Recently Explored</h2>
          <div className="flex gap-3 overflow-x-auto pb-1">
            {recentGames.map((game) => game && (
              <Link key={game.id} href="/explore"
                className="flex-shrink-0 bg-white rounded-2xl p-3 shadow-sm border border-slate-100 flex items-center gap-2 hover:shadow-md transition-shadow">
                <span className="text-2xl">{game.emoji}</span>
                <span className="font-bold text-sm text-slate-700 whitespace-nowrap">{game.name}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="text-center text-slate-400 text-sm pb-4">
        Made with ❤️ for Indian Playgrounds
      </footer>
    </div>
  );
}
