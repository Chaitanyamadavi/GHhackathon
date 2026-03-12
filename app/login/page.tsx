'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Leaf, User, Truck } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [userType, setUserType] = useState<'household' | 'collector' | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      if (email && password) {
        const userId = `user_${Date.now()}`;
        const userName = email.split('@')[0]; // Extract name from email
        localStorage.setItem('userRole', userType === 'household' ? 'household' : 'collector');
        localStorage.setItem('userId', userId);
        localStorage.setItem('userEmail', email);
        localStorage.setItem('userName', userName);

        router.push(userType === 'household' ? '/household' : '/collector');
      }
      setIsLoading(false);
    }, 800);
  };

  if (!userType) {
    return (
      <main className="min-h-screen bg-neutral-light flex items-center justify-center px-4">
        <div className="w-full max-w-2xl">
          <div className="text-center mb-12">
            <Link href="/" className="inline-flex items-center gap-2 font-bold text-2xl text-primary mb-8">
              <Leaf className="w-6 h-6" />
              GreenCycle
            </Link>
            <h1 className="text-4xl font-bold text-foreground text-balance">Welcome Back</h1>
            <p className="text-neutral-dark mt-4">Choose your role to continue</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card
              onClick={() => setUserType('household')}
              className="p-8 cursor-pointer border-2 border-transparent hover:border-primary transition-all hover:shadow-lg"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <User className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Household</h2>
              <p className="text-neutral-dark mb-6">
                I want to dispose waste responsibly and earn rewards
              </p>
              <Button className="w-full">Continue</Button>
            </Card>

            <Card
              onClick={() => setUserType('collector')}
              className="p-8 cursor-pointer border-2 border-transparent hover:border-primary transition-all hover:shadow-lg"
            >
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <Truck className="w-6 h-6 text-accent" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Garbage Collector</h2>
              <p className="text-neutral-dark mb-6">
                I collect waste and verify recycling categories
              </p>
              <Button className="w-full">Continue</Button>
            </Card>
          </div>

          <p className="text-center text-neutral-dark mt-8">
            Don't have an account? <Link href="/signup" className="text-primary font-semibold hover:underline">Sign up</Link>
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-neutral-light flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 font-bold text-2xl text-primary mb-4">
            <Leaf className="w-6 h-6" />
            GreenCycle
          </Link>
          <h1 className="text-3xl font-bold text-foreground">Login</h1>
          <p className="text-neutral-dark mt-2">
            {userType === 'household' ? 'Household Member' : 'Garbage Collector'}
          </p>
        </div>

        <Card className="p-8 border-none shadow-md">
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Email Address
              </label>
              <Input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Password
              </label>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? 'Logging in...' : 'Login'}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-neutral-medium text-center">
            <p className="text-neutral-dark text-sm">
              Don't have an account? <Link href="/signup" className="text-primary font-semibold hover:underline">Sign up</Link>
            </p>
          </div>
        </Card>

        <Button
          variant="ghost"
          onClick={() => setUserType(null)}
          className="w-full mt-4"
        >
          Back
        </Button>
      </div>
    </main>
  );
}
