'use client';
import CameraCapture from '@/components/cameracapture';
import { Navigation } from '@/components/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Leaf, Upload, CheckCircle, AlertCircle, Camera, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

export default function VerifyPage() {
  const [step, setStep] = useState<'select' | 'capture' | 'verify' | 'result'>('select');
  const [wasteType, setWasteType] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<{
    status: 'success' | 'warning' | 'error';
    message: string;
    confidence: number;
    details: string[];
  } | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);

  const wasteTypes = [
    { id: 'recyclables', label: 'Mixed Recyclables', icon: '♻️' },
    { id: 'organic', label: 'Organic Waste', icon: '🍃' },
    { id: 'plastic', label: 'Plastic Only', icon: '🔵' },
    { id: 'paper', label: 'Paper & Cardboard', icon: '📄' },
    { id: 'metal', label: 'Metal & Aluminum', icon: '⚙️' },
    { id: 'glass', label: 'Glass Containers', icon: '🔷' },
  ];

  const handleWasteTypeSelect = (typeId: string) => {
    setWasteType(typeId);
    setStep('capture');
  };

  const handleImageCapture = () => {
    // Simulate image capture
    const dummyImage = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%2381C784" width="400" height="300"/%3E%3Ctext x="50%25" y="50%25" font-size="24" fill="white" text-anchor="middle" dy=".3em"%3EWaste Sample Captured%3C/text%3E%3C/svg%3E';
    setCapturedImage(dummyImage);
    setStep('verify');
  };

  const handleVerify = async () => {
    setIsVerifying(true);

    // Simulate AI verification API call
    setTimeout(() => {
      const results = [
        {
          status: 'success' as const,
          message: 'Waste type correctly classified!',
          confidence: 94,
          details: [
            'Detected recyclable materials',
            'No contamination found',
            'Ready for processing',
          ],
        },
        {
          status: 'warning' as const,
          message: 'Partial match - minor issues detected',
          confidence: 78,
          details: [
            'Mostly recyclables detected',
            'Small amount of contamination',
            'May need manual sorting',
          ],
        },
        {
          status: 'error' as const,
          message: 'Waste type mismatch detected',
          confidence: 45,
          details: [
            'Different waste type than declared',
            'May contain hazardous materials',
            'Needs manual inspection',
          ],
        },
      ];

      const randomResult = results[Math.floor(Math.random() * results.length)];
      setVerificationResult(randomResult);
      setIsVerifying(false);
      setStep('result');
    }, 2000);
  };

  const handleReset = () => {
    setStep('select');
    setWasteType('');
    setCapturedImage(null);
    setVerificationResult(null);
  };

  return (
    <main className="min-h-screen bg-neutral-light">
      <Navigation />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground text-balance">AI Waste Verification</h1>
          <p className="text-neutral-dark mt-4">
            Submit your waste for AI verification to earn rewards and ensure proper recycling
          </p>
        </div>

        {/* Step 1: Select Waste Type */}
        {step === 'select' && (
          <Card className="p-8 border-none shadow-md">
            <h2 className="text-2xl font-bold text-foreground mb-6">What type of waste are you submitting?</h2>

            <div className="grid grid-cols-2 gap-4">
              {wasteTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => handleWasteTypeSelect(type.id)}
                  className="p-4 border-2 border-neutral-medium rounded-lg hover:border-primary hover:shadow-md transition-all"
                >
                  <div className="text-3xl mb-2">{type.icon}</div>
                  <p className="font-semibold text-foreground text-sm">{type.label}</p>
                </button>
              ))}
            </div>
          </Card>
        )}

        {/* Step 2: Capture Image */}
        {step === 'capture' && (
          <Card className="p-8 border-none shadow-md">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              Capture waste image
            </h2>
            <p className="text-neutral-dark mb-6">
              Selected: <span className="font-semibold text-foreground">
                {wasteTypes.find(w => w.id === wasteType)?.label}
              </span>
            </p>

            <div className="bg-neutral-medium rounded-lg p-12 text-center mb-6">
              <Camera className="w-16 h-16 text-neutral-dark mx-auto mb-4 opacity-50" />
              <p className="text-neutral-dark mb-4">
                Position your waste for clear visibility
              </p>
              <Button
                onClick={handleImageCapture}
                className="gap-2"
              >
                <Upload className="w-4 h-4" />
                Capture Image
              </Button>
            </div>

            <div className="flex gap-4">
              <Button
                variant="outline"
                onClick={() => setStep('select')}
                className="flex-1"
              >
                Back
              </Button>
            </div>
          </Card>
        )}

        {/* Step 3: Review & Verify */}
        {step === 'verify' && capturedImage && (
          <Card className="p-8 border-none shadow-md">
            <h2 className="text-2xl font-bold text-foreground mb-6">Review & Verify</h2>

            <div className="mb-6">
              <img
                src={capturedImage}
                alt="Captured waste"
                className="w-full h-64 object-cover rounded-lg mb-4"
              />
              <div className="bg-neutral-light p-4 rounded-lg">
                <p className="text-sm text-neutral-dark mb-2">Waste Type</p>
                <p className="font-semibold text-foreground">
                  {wasteTypes.find(w => w.id === wasteType)?.label}
                </p>
              </div>
            </div>

            <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mb-6">
              <p className="text-sm text-neutral-dark">
                Our AI will analyze your waste submission. This helps ensure proper categorization and maximizes your rewards.
              </p>
            </div>

            <div className="flex gap-4">
              <Button
                variant="outline"
                onClick={() => {
                  setStep('capture');
                  setCapturedImage(null);
                }}
                className="flex-1"
              >
                Retake
              </Button>
              <Button
                onClick={handleVerify}
                disabled={isVerifying}
                className="flex-1"
              >
                {isVerifying ? 'Verifying...' : 'Verify with AI'}
              </Button>
            </div>
          </Card>
        )}

        {/* Step 4: Verification Result */}
        {step === 'result' && verificationResult && (
          <div className="space-y-6">
            <Card
              className={`p-8 border-none shadow-md ${
                verificationResult.status === 'success'
                  ? 'bg-success/5 border-l-4 border-success'
                  : verificationResult.status === 'warning'
                  ? 'bg-warning/5 border-l-4 border-warning'
                  : 'bg-destructive/5 border-l-4 border-destructive'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  {verificationResult.status === 'success' ? (
                    <CheckCircle className="w-8 h-8 text-success" />
                  ) : (
                    <AlertCircle
                      className={`w-8 h-8 ${
                        verificationResult.status === 'warning' ? 'text-warning' : 'text-destructive'
                      }`}
                    />
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {verificationResult.message}
                  </h3>
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-foreground">
                        Confidence Level
                      </span>
                      <span className="font-bold text-primary">
                        {verificationResult.confidence}%
                      </span>
                    </div>
                    <div className="w-full bg-neutral-medium rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          verificationResult.status === 'success'
                            ? 'bg-success'
                            : verificationResult.status === 'warning'
                            ? 'bg-warning'
                            : 'bg-destructive'
                        }`}
                        style={{ width: `${verificationResult.confidence}%` }}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    {verificationResult.details.map((detail, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-foreground">
                        <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />
                        {detail}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            {verificationResult.status === 'success' && (
              <Card className="p-6 border-none shadow-md bg-success/5 border-l-4 border-success">
                <p className="font-semibold text-foreground mb-2">Reward Earned</p>
                <p className="text-3xl font-bold text-success">+45 Points</p>
                <p className="text-sm text-neutral-dark mt-2">
                  You earned 45 points for this verified waste submission!
                </p>
              </Card>
            )}

            <div className="flex gap-4">
              <Link href="/household" className="flex-1">
                <Button variant="outline" className="w-full">
                  View Dashboard
                </Button>
              </Link>
              <Button
                onClick={handleReset}
                className="flex-1 gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                Submit Another
              </Button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
