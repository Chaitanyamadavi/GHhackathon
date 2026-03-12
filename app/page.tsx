'use client';

import { Navigation } from '@/components/navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, Recycle, Leaf, Calendar, MapPin } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="flex justify-center">
            <div className="bg-primary/15 rounded-full p-4">
              <Leaf className="w-8 h-8 text-primary" />
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-primary text-balance">
            Smart Waste Management
          </h1>
          <p className="text-xl text-neutral-dark text-pretty">
            Schedule eco-friendly waste pickups with verified collectors in your area. Simple, transparent, and rewarding.
          </p>
          <Link href="/signup">
            <Button size="lg" className="gap-2 bg-primary hover:bg-primary/90">
              Get Started <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-primary/8 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-primary mb-12 text-balance">How It Works</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 border-none shadow-sm bg-white hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/15 rounded-lg flex items-center justify-center mb-4">
                <span className="text-primary font-bold text-lg">1</span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Sign Up</h3>
              <p className="text-neutral-dark text-sm">
                Create your account as a household or collector.
              </p>
            </Card>

            <Card className="p-6 border-none shadow-sm bg-white hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/15 rounded-lg flex items-center justify-center mb-4">
                <span className="text-primary font-bold text-lg">2</span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Schedule Pickup</h3>
              <p className="text-neutral-dark text-sm">
                Select your preferred date and time for waste collection.
              </p>
            </Card>

            <Card className="p-6 border-none shadow-sm bg-white hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/15 rounded-lg flex items-center justify-center mb-4">
                <span className="text-primary font-bold text-lg">3</span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Complete Pickup</h3>
              <p className="text-neutral-dark text-sm">
                Collector arrives at scheduled time. AI verifies waste categories.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-primary mb-12 text-balance">Why Choose GreenCycle</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8 border-none shadow-sm bg-white">
              <Calendar className="w-6 h-6 text-primary mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-3">Flexible Scheduling</h3>
              <p className="text-neutral-dark">
                Choose pickups that fit your schedule. Get real-time notifications for upcoming collections.
              </p>
            </Card>

            <Card className="p-8 border-none shadow-sm bg-white">
              <Leaf className="w-6 h-6 text-primary mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-3">Verified Collectors</h3>
              <p className="text-neutral-dark">
                All collectors are background-checked and rated by our community for reliability and professionalism.
              </p>
            </Card>

            <Card className="p-8 border-none shadow-sm bg-white">
              <Recycle className="w-6 h-6 text-primary mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-3">AI Waste Verification</h3>
              <p className="text-neutral-dark">
                Our AI system verifies waste categories to ensure proper recycling and environmental impact tracking.
              </p>
            </Card>

            <Card className="p-8 border-none shadow-sm bg-white">
              <MapPin className="w-6 h-6 text-primary mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-3">Location-Based Service</h3>
              <p className="text-neutral-dark">
                Find collectors near you instantly. Track pickups in real-time with live location updates.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-dark text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 font-bold text-lg mb-4">
            <Leaf className="w-5 h-5" />
            GreenCycle
          </div>
          <p className="text-gray-400 text-sm">Making waste management sustainable and efficient.</p>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>© 2024 GreenCycle. Building a sustainable future together.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
