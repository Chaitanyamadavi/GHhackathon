'use client';

import { Navigation } from '@/components/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Recycle } from 'lucide-react';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function HouseholdDashboard() {
  const router = useRouter();
  const [userName, setUserName] = useState('');
  const [stats, setStats] = useState({
    score: 2847,
    totalWaste: 245,
    carbonSaved: 580,
    pickups: 12,
  });
  const [upcomingPickups, setUpcomingPickups] = useState([
    {
      id: 1,
      collector: 'Marcus Green',
      date: '2024-03-14',
      time: '2:00 PM - 4:00 PM',
      status: 'Scheduled',
      wasteType: 'Mixed Recyclables',
    },
    {
      id: 2,
      collector: 'Sarah Chen',
      date: '2024-03-18',
      time: '3:00 PM - 5:00 PM',
      status: 'Scheduled',
      wasteType: 'Organic Waste',
    },
  ]);

  useEffect(() => {
    const name = localStorage.getItem('userName');
    const role = localStorage.getItem('userRole');
    if (!role || role !== 'household') {
      router.push('/login');
    } else if (name) {
      setUserName(name);
    }
  }, [router]);

  return (
    <main className="min-h-screen bg-neutral-light">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-4xl font-bold text-foreground">Welcome, {userName}!</h1>
            <p className="text-neutral-dark mt-2">Manage your waste pickups and track your impact</p>
          </div>
          <Link href="/verify">
            <Button className="gap-2">
              <Recycle className="w-4 h-4" />
              Schedule Pickup
            </Button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <Card className="p-6 border-none shadow-sm bg-primary/8">
            <p className="text-sm text-neutral-dark font-medium">Pickups Completed</p>
            <p className="text-4xl font-bold text-primary mt-2">{stats.pickups}</p>
            <p className="text-sm text-neutral-dark mt-2">Total waste collected</p>
          </Card>

          <Card className="p-6 border-none shadow-sm bg-primary/8">
            <p className="text-sm text-neutral-dark font-medium">Next Pickup</p>
            <p className="text-2xl font-bold text-primary mt-2">Mar 14 • 2:00 PM</p>
            <p className="text-sm text-neutral-dark mt-2">With Marcus Green</p>
          </Card>
        </div>

        {/* Upcoming Pickups */}
        <Card className="p-8 border-none shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">Upcoming Pickups</h2>
            <Link href="/verify">
              <Button className="gap-2 bg-primary hover:bg-primary/90">
                <Recycle className="w-4 h-4" />
                Schedule Pickup
              </Button>
            </Link>
          </div>

          <div className="space-y-4">
            {upcomingPickups.map((pickup) => (
              <div key={pickup.id} className="border border-primary/20 rounded-lg p-4 hover:shadow-md transition-shadow bg-primary/3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/15 rounded-full flex items-center justify-center">
                      <span className="text-lg text-primary font-semibold">{pickup.collector[0]}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{pickup.collector}</h3>
                      <p className="text-sm text-neutral-dark">{pickup.wasteType}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary">{pickup.date}</p>
                    <p className="text-sm text-neutral-dark font-medium">{pickup.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </main>
  );
}

function Clock(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}
