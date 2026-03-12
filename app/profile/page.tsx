'use client';

import { Navigation } from '@/components/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Leaf, Mail, Phone, MapPin, Star, Award, Edit2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [userRole, setUserRole] = useState('');
  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    joinDate: '2024-01-15',
  });

  useEffect(() => {
    const role = localStorage.getItem('userRole');
    const name = localStorage.getItem('userName');
    const email = localStorage.getItem('userEmail');

    if (!role) {
      router.push('/login');
    } else {
      setUserRole(role);
      setProfileData(prev => ({
        ...prev,
        name: name || 'User',
        email: email || 'user@example.com',
      }));
    }
  }, [router]);

  const handleSave = () => {
    localStorage.setItem('userName', profileData.name);
    localStorage.setItem('userEmail', profileData.email);
    setIsEditing(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfileData(prev => ({ ...prev, [name]: value }));
  };

  const achievements = [
    { icon: '🌱', title: 'Eco Starter', description: 'First waste submission' },
    { icon: '♻️', title: 'Recycling Master', description: '500kg waste sorted' },
    { icon: '🌍', title: 'Planet Protector', description: '1000kg waste processed' },
    { icon: '⭐', title: 'Top Contributor', description: 'In top 100 leaderboard' },
  ];

  return (
    <main className="min-h-screen bg-neutral-light">
      <Navigation />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Profile Header */}
        <Card className="p-8 border-none shadow-md mb-8">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center text-4xl">
                {profileData.name[0]}
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">{profileData.name}</h1>
                <p className="text-neutral-dark capitalize">{userRole} • Member since Jan 15, 2024</p>
              </div>
            </div>
            <Button
              onClick={() => setIsEditing(!isEditing)}
              variant="outline"
              size="sm"
              className="gap-2"
            >
              <Edit2 className="w-4 h-4" />
              {isEditing ? 'Cancel' : 'Edit'}
            </Button>
          </div>

          {/* Contact Info */}
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-neutral-dark font-medium mb-2 block">Email</label>
              {isEditing ? (
                <Input
                  type="email"
                  name="email"
                  value={profileData.email}
                  onChange={handleInputChange}
                />
              ) : (
                <div className="flex items-center gap-2 text-foreground">
                  <Mail className="w-4 h-4 text-neutral-dark" />
                  {profileData.email}
                </div>
              )}
            </div>

            <div>
              <label className="text-sm text-neutral-dark font-medium mb-2 block">Phone</label>
              {isEditing ? (
                <Input
                  type="tel"
                  name="phone"
                  value={profileData.phone}
                  onChange={handleInputChange}
                  placeholder="+1 (555) 000-0000"
                />
              ) : (
                <div className="flex items-center gap-2 text-foreground">
                  <Phone className="w-4 h-4 text-neutral-dark" />
                  {profileData.phone || 'Not provided'}
                </div>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="text-sm text-neutral-dark font-medium mb-2 block">Address</label>
              {isEditing ? (
                <Input
                  type="text"
                  name="address"
                  value={profileData.address}
                  onChange={handleInputChange}
                  placeholder="Your address"
                />
              ) : (
                <div className="flex items-center gap-2 text-foreground">
                  <MapPin className="w-4 h-4 text-neutral-dark" />
                  {profileData.address || 'Not provided'}
                </div>
              )}
            </div>
          </div>

          {isEditing && (
            <div className="mt-6 flex gap-4">
              <Button onClick={handleSave} className="flex-1">
                Save Changes
              </Button>
              <Button
                onClick={() => setIsEditing(false)}
                variant="outline"
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          )}
        </Card>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 border-none shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-neutral-dark font-medium">Your Score</p>
              <Star className="w-5 h-5 text-primary" />
            </div>
            <p className="text-3xl font-bold text-primary">2,847</p>
            <p className="text-xs text-neutral-dark mt-2">Rank: #3 overall</p>
          </Card>

          <Card className="p-6 border-none shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-neutral-dark font-medium">Activity</p>
              <Leaf className="w-5 h-5 text-success" />
            </div>
            <p className="text-3xl font-bold text-success">245 kg</p>
            <p className="text-xs text-neutral-dark mt-2">Waste submitted</p>
          </Card>

          <Card className="p-6 border-none shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-neutral-dark font-medium">Impact</p>
              <Award className="w-5 h-5 text-accent" />
            </div>
            <p className="text-3xl font-bold text-accent">12</p>
            <p className="text-xs text-neutral-dark mt-2">Pickups completed</p>
          </Card>
        </div>

        {/* Achievements */}
        <Card className="p-8 border-none shadow-md">
          <h2 className="text-2xl font-bold text-foreground mb-6">Achievements</h2>

          <div className="grid md:grid-cols-2 gap-6">
            {achievements.map((achievement, i) => (
              <div key={i} className="border border-neutral-medium rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  <span className="text-3xl">{achievement.icon}</span>
                  <div>
                    <h3 className="font-semibold text-foreground">{achievement.title}</h3>
                    <p className="text-sm text-neutral-dark">{achievement.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="mt-8 flex gap-4">
          <Button className="flex-1" onClick={() => router.back()}>
            Back
          </Button>
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => {
              localStorage.clear();
              router.push('/');
            }}
          >
            Logout
          </Button>
        </div>
      </div>
    </main>
  );
}
