import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Lock, Mail } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../components/ui/card';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '../../components/ui/input-otp';
import { toast } from 'sonner';

export default function AdminSignInPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<'credentials' | 'otp'>('credentials');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');

  const handleCredentialsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mock validation
    if (email && password) {
      toast.success('OTP sent to your email');
      setStep('otp');
    }
  };

  const handleOTPSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mock validation
    if (otp.length === 6) {
      toast.success('Login successful!');
      navigate('/admin');
    } else {
      toast.error('Invalid OTP');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B6EFD] to-[#0B1020] flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#0B6EFD] rounded-full mx-auto mb-4">
            <GraduationCap className="h-8 w-8 text-white" />
          </div>
          <CardTitle className="text-2xl">Admin Portal</CardTitle>
          <CardDescription>
            {step === 'credentials' ? 'Sign in to access the dashboard' : 'Enter the OTP sent to your email'}
          </CardDescription>
        </CardHeader>

        {step === 'credentials' ? (
          <form onSubmit={handleCredentialsSubmit}>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6B7280]" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="admin@workshophub.com"
                    className="pl-10"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6B7280]" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    className="pl-10"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>
            </CardContent>

            <CardFooter className="flex flex-col gap-4">
              <Button type="submit" className="w-full" size="lg">
                Continue
              </Button>
              <p className="text-sm text-center text-[#6B7280]">
                Demo: Use any email and password
              </p>
            </CardFooter>
          </form>
        ) : (
          <form onSubmit={handleOTPSubmit}>
            <CardContent className="space-y-6">
              <div className="flex flex-col items-center gap-4">
                <Label htmlFor="otp">Enter 6-Digit OTP</Label>
                <InputOTP maxLength={6} value={otp} onChange={setOtp}>
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
              </div>

              <div className="text-center">
                <Button variant="link" size="sm" onClick={() => toast.success('OTP resent!')}>
                  Resend OTP
                </Button>
              </div>
            </CardContent>

            <CardFooter className="flex flex-col gap-4">
              <Button type="submit" className="w-full" size="lg">
                Verify & Sign In
              </Button>
              <Button variant="outline" onClick={() => setStep('credentials')} className="w-full">
                Back
              </Button>
              <p className="text-sm text-center text-[#6B7280]">
                Demo: Enter any 6 digits
              </p>
            </CardFooter>
          </form>
        )}
      </Card>
    </div>
  );
}
