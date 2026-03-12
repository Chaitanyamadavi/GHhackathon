'use client';

import { Navigation } from '@/components/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Leaf, MapPin, Truck, Star } from 'lucide-react';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function CollectorDashboard() {
  const router = useRouter();
  const [userName, setUserName] = useState('');
  const [vehicleType, setVehicleType] = useState('');
  const [stats, setStats] = useState({
    weeklyEarnings: 420,
    totalEarnings: 2890,
    rating: 4.8,
    collections: 24,
    verified: 1250,
  });
  const [availablePickups, setAvailablePickups] = useState([
    {
      id: 1,
      household: 'Sarah Chen',
      location: '123 Oak St, Downtown',
      wasteType: 'Mixed Recyclables',
      weight: '45 kg',
      reward: '$12',
      distance: '2.3 km',
      rating: 4.9,
    },
    {
      id: 2,
      household: 'John Smith',
      location: '456 Elm Ave, Midtown',
      wasteType: 'Organic Waste',
      weight: '38 kg',
      reward: '$9',
      distance: '3.1 km',
      rating: 4.7,
    },
    {
      id: 3,
      household: 'Maria Garcia',
      location: '789 Pine Rd, Uptown',
      wasteType: 'Mixed Recyclables',
      weight: '52 kg',
      reward: '$15',
      distance: '4.2 km',
      rating: 4.6,
    },
  ]);

  useEffect(() => {
    const name = localStorage.getItem('userName');
    const role = localStorage.getItem('userRole');
    const vehicle = localStorage.getItem('vehicleType');
    if (!role || role !== 'collector') {
      router.push('/login');
    } else {
      if (name) setUserName(name);
      if (vehicle) setVehicleType(vehicle);
    }
  }, [router]);

  const handleAcceptPickup = (pickupId: number) => {
    setAvailablePickups(prev => prev.filter(p => p.id !== pickupId));
    alert('Pickup accepted! Navigate to the location to start verification.');
  };

  return (
    <main className="min-h-screen bg-neutral-light">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-4xl font-bold text-foreground">Welcome, {userName}!</h1>
            <p className="text-neutral-dark mt-2">Manage collections and verify waste with AI</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-neutral-dark">Vehicle Type</p>
            <p className="text-lg font-semibold text-primary capitalize">{vehicleType}</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <Card className="p-6 border-none shadow-sm bg-primary/8">
            <p className="text-sm text-neutral-dark font-medium">Available Pickups</p>
            <p className="text-4xl font-bold text-primary mt-2">{availablePickups.length}</p>
            <p className="text-sm text-neutral-dark mt-2">In your area</p>
          </Card>

          <Card className="p-6 border-none shadow-sm bg-primary/8">
            <p className="text-sm text-neutral-dark font-medium">Rating</p>
            <p className="text-4xl font-bold text-primary mt-2">{stats.rating} ⭐</p>
            <p className="text-sm text-neutral-dark mt-2">{stats.collections} collections completed</p>
          </Card>
        </div>

        {/* Available Pickups */}
        <Card className="p-8 border-none shadow-sm">
          <h2 className="text-2xl font-bold text-foreground mb-6">Available Pickups</h2>

          <div className="space-y-4">
            {availablePickups.length > 0 ? (
              availablePickups.map((pickup) => (
                <div key={pickup.id} className="border border-primary/20 rounded-lg p-4 hover:shadow-md transition-shadow bg-primary/3">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-foreground">{pickup.household}</h3>
                      <p className="text-sm text-neutral-dark flex items-center gap-1 mt-1">
                        <MapPin className="w-4 h-4" />
                        {pickup.location}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-neutral-dark">{pickup.distance}</p>
                      <p className="font-bold text-primary text-lg">{pickup.reward}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4 pt-3 border-t border-primary/20">
                    <div>
                      <p className="text-xs text-neutral-dark">Waste Type</p>
                      <p className="text-sm font-semibold text-foreground">{pickup.wasteType}</p>
                    </div>
                    <div>
                      <p className="text-xs text-neutral-dark">Weight</p>
                      <p className="text-sm font-semibold text-foreground">{pickup.weight}</p>
                    </div>
                  </div>

                  <Button
                    onClick={() => handleAcceptPickup(pickup.id)}
                    className="w-full bg-primary hover:bg-primary/90"
                    size="sm"
                  >
                    Accept Pickup
                  </Button>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <Truck className="w-12 h-12 text-neutral-medium mx-auto mb-3" />
                <p className="text-neutral-dark">No available pickups in your area</p>
              </div>
            )}
          </div>
        </Card>
      </div>
    </main>
  );
}
