'use client';

import { Navigation } from '@/components/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Leaf, TrendingUp, Award } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function LeaderboardPage() {
  const [view, setView] = useState<'overall' | 'household' | 'collector'>('overall');

  const leaderboardData = {
    overall: [
      { rank: 1, name: 'Sarah Chen', avatar: '👩', score: 2847, type: 'Household', badge: '🥇' },
      { rank: 2, name: 'Marcus Green', score: 2613, type: 'Collector', badge: '🥈' },
      { rank: 3, name: 'Elena Rodriguez', score: 2501, type: 'Household', badge: '🥉' },
      { rank: 4, name: 'James Wilson', score: 2384, type: 'Collector', badge: '🏅' },
      { rank: 5, name: 'Priya Patel', score: 2256, type: 'Household', badge: '⭐' },
      { rank: 6, name: 'David Kim', score: 2145, type: 'Collector', badge: '⭐' },
      { rank: 7, name: 'Lisa Anderson', score: 2034, type: 'Household', badge: '⭐' },
      { rank: 8, name: 'Tom Bradley', score: 1923, type: 'Collector', badge: '✨' },
      { rank: 9, name: 'Sofia Martinez', score: 1812, type: 'Household', badge: '✨' },
      { rank: 10, name: 'Ryan Taylor', score: 1701, type: 'Household', badge: '✨' },
    ],
    household: [
      { rank: 1, name: 'Sarah Chen', avatar: '👩', score: 2847, type: 'Household', badge: '🥇' },
      { rank: 2, name: 'Elena Rodriguez', score: 2501, type: 'Household', badge: '🥈' },
      { rank: 3, name: 'Priya Patel', score: 2256, type: 'Household', badge: '🥉' },
      { rank: 4, name: 'Lisa Anderson', score: 2034, type: 'Household', badge: '🏅' },
      { rank: 5, name: 'Sofia Martinez', score: 1812, type: 'Household', badge: '⭐' },
    ],
    collector: [
      { rank: 1, name: 'Marcus Green', avatar: '👨', score: 2613, type: 'Collector', badge: '🥇' },
      { rank: 2, name: 'James Wilson', score: 2384, type: 'Collector', badge: '🥈' },
      { rank: 3, name: 'David Kim', score: 2145, type: 'Collector', badge: '🥉' },
      { rank: 4, name: 'Tom Bradley', score: 1923, type: 'Collector', badge: '🏅' },
      { rank: 5, name: 'Alex Johnson', score: 1745, type: 'Collector', badge: '⭐' },
    ],
  };

  const currentData = leaderboardData[view];

  return (
    <main className="min-h-screen bg-neutral-light">
      <Navigation />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground text-balance">Global Leaderboard</h1>
          <p className="text-neutral-dark mt-4">
            Top eco-warriors and waste collectors making a real difference
          </p>
        </div>

        {/* View Selector */}
        <div className="flex justify-center gap-3 mb-8">
          {(['overall', 'household', 'collector'] as const).map((v) => (
            <Button
              key={v}
              onClick={() => setView(v)}
              variant={view === v ? 'default' : 'outline'}
              className="capitalize"
            >
              {v === 'overall' ? 'Overall' : v === 'household' ? 'Households' : 'Collectors'}
            </Button>
          ))}
        </div>

        {/* Leaderboard */}
        <Card className="border-none shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-neutral-light border-b border-neutral-medium">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Rank</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Name</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground hidden sm:table-cell">Type</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-medium">
                {currentData.map((entry) => (
                  <tr
                    key={entry.rank}
                    className={`hover:bg-neutral-light/50 transition-colors ${
                      entry.rank === 1 ? 'bg-success/5' : entry.rank === 2 ? 'bg-accent/5' : ''
                    }`}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{entry.badge}</span>
                        <span className="font-bold text-foreground">{entry.rank}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{entry.avatar || '👤'}</span>
                        <p className="font-semibold text-foreground">{entry.name}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 hidden sm:table-cell">
                      <span className="text-sm text-neutral-dark">{entry.type}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-right">
                        <p className="font-bold text-primary text-lg">{entry.score}</p>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Stats Section */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <Card className="p-6 border-none shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-neutral-dark">Total Participants</h3>
              <Award className="w-5 h-5 text-primary" />
            </div>
            <p className="text-3xl font-bold text-primary">2,847</p>
            <p className="text-xs text-neutral-dark mt-2">Active members globally</p>
          </Card>

          <Card className="p-6 border-none shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-neutral-dark">Total Waste Verified</h3>
              <TrendingUp className="w-5 h-5 text-accent" />
            </div>
            <p className="text-3xl font-bold text-accent">584 tons</p>
            <p className="text-xs text-neutral-dark mt-2">This month</p>
          </Card>

          <Card className="p-6 border-none shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-neutral-dark">Combined Impact</h3>
              <Leaf className="w-5 h-5 text-success" />
            </div>
            <p className="text-3xl font-bold text-success">1,204 kg</p>
            <p className="text-xs text-neutral-dark mt-2">CO₂ saved</p>
          </Card>
        </div>

        {/* Footer CTA */}
        <div className="mt-12 text-center">
          <Link href="/signup">
            <Button size="lg">Start Climbing the Leaderboard</Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
