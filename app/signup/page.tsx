'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Leaf, User, Truck, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
  const [userType, setUserType] = useState<'household' | 'collector' | null>(null);
  const [step, setStep] = useState<'type' | 'form'>('type');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    address: '',
    area: '',
    vehicleType: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      const userId = `user_${Date.now()}`;
      localStorage.setItem('userRole', userType === 'household' ? 'household' : 'collector');
      localStorage.setItem('userId', userId);
      localStorage.setItem('userName', formData.name);
      localStorage.setItem('userEmail', formData.email);
      localStorage.setItem('userPhone', formData.phone);
      localStorage.setItem('userAddress', formData.address);
      if (userType === 'household') {
        localStorage.setItem('userArea', formData.area);
      }
      if (userType === 'collector') {
        localStorage.setItem('vehicleType', formData.vehicleType);
      }

      router.push(userType === 'household' ? '/household' : '/collector');
      setIsLoading(false);
    }, 800);
  };

  if (step === 'type' || !userType) {
    return (
      <main className="min-h-screen bg-neutral-light flex items-center justify-center px-4">
        <div className="w-full max-w-2xl">
          <div className="text-center mb-12">
            <Link href="/" className="inline-flex items-center gap-2 font-bold text-2xl text-primary mb-8">
              <Leaf className="w-6 h-6" />
              GreenCycle
            </Link>
            <h1 className="text-4xl font-bold text-foreground text-balance">Create Account</h1>
            <p className="text-neutral-dark mt-4">Choose your role to get started</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card
              onClick={() => {
                setUserType('household');
                setStep('form');
              }}
              className="p-8 cursor-pointer border-2 border-transparent hover:border-primary transition-all hover:shadow-lg"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <User className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Household</h2>
              <p className="text-neutral-dark mb-6">
                Dispose waste responsibly and earn rewards for every pickup
              </p>
              <Button className="w-full">Get Started <ArrowRight className="w-4 h-4 ml-2" /></Button>
            </Card>

            <Card
              onClick={() => {
                setUserType('collector');
                setStep('form');
              }}
              className="p-8 cursor-pointer border-2 border-transparent hover:border-primary transition-all hover:shadow-lg"
            >
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <Truck className="w-6 h-6 text-accent" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Garbage Collector</h2>
              <p className="text-neutral-dark mb-6">
                Verify waste with AI and build your reputation and income
              </p>
              <Button className="w-full">Get Started <ArrowRight className="w-4 h-4 ml-2" /></Button>
            </Card>
          </div>

          <p className="text-center text-neutral-dark mt-8">
            Already have an account? <Link href="/login" className="text-primary font-semibold hover:underline">Login</Link>
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-neutral-light flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 font-bold text-2xl text-primary mb-4">
            <Leaf className="w-6 h-6" />
            GreenCycle
          </Link>
          <h1 className="text-3xl font-bold text-foreground">Create Account</h1>
          <p className="text-neutral-dark mt-2">
            {userType === 'household' ? 'Household Member' : 'Garbage Collector'}
          </p>
        </div>

        <Card className="p-8 border-none shadow-md">
          <form onSubmit={handleSignup} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Full Name
              </label>
              <Input
                type="text"
                name="name"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Email Address
              </label>
              <Input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Phone Number
              </label>
              <Input
                type="tel"
                name="phone"
                placeholder="+1 (555) 000-0000"
                value={formData.phone}
                onChange={handleInputChange}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Address
              </label>
              <Input
                type="text"
                name="address"
                placeholder="123 Main St, City, State"
                value={formData.address}
                onChange={handleInputChange}
                required
              />
            </div>

            {userType === 'household' && (
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Service Area
                </label>
                <select
                  name="area"
                  value={formData.area}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-neutral-medium rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                >
                  <option value="">Select your area</option>
                  <option value="downtown">Downtown</option>
                  <option value="midtown">Midtown</option>
                  <option value="uptown">Uptown</option>
                  <option value="suburbs">Suburbs</option>
                </select>
              </div>
            )}

            {userType === 'collector' && (
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Vehicle Type
                </label>
                <select
                  name="vehicleType"
                  value={formData.vehicleType}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-neutral-medium rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                >
                  <option value="">Select vehicle type</option>
                  <option value="truck">Garbage Truck</option>
                  <option value="van">Cargo Van</option>
                  <option value="bike">Motorcycle</option>
                </select>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Password
              </label>
              <Input
                type="password"
                name="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleInputChange}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Confirm Password
              </label>
              <Input
                type="password"
                name="confirmPassword"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                required
              />
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? 'Creating account...' : 'Create Account'}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-neutral-medium text-center">
            <p className="text-neutral-dark text-sm">
              Already have an account? <Link href="/login" className="text-primary font-semibold hover:underline">Login</Link>
            </p>
          </div>
        </Card>

        <Button
          variant="ghost"
          onClick={() => {
            setUserType(null);
            setStep('type');
          }}
          className="w-full mt-4"
        >
          Back
        </Button>
      </div>
    </main>
  );
}
