import { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { QrCode, CheckCircle2 } from 'lucide-react';
import PublicNav from '../../components/PublicNav';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { toast } from 'sonner';
import { workshops } from '../../../lib/data';

export default function QRRegistrationPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get('token');
  
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    college: '',
    studentId: ''
  });

  // Find workshop by token
  const workshop = workshops.find(w => w.qrToken === token);

  if (!token || !workshop) {
    return (
      <div className="min-h-screen bg-[#F6F7FB]">
        <PublicNav />
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <Card className="text-center">
            <CardHeader>
              <QrCode className="h-16 w-16 text-[#E53935] mx-auto mb-4" />
              <CardTitle className="text-2xl">Invalid QR Code</CardTitle>
              <CardDescription>
                The QR code you scanned is invalid or has expired
              </CardDescription>
            </CardHeader>
            <CardFooter className="justify-center">
              <Button onClick={() => navigate('/')}>Go to Homepage</Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate registration
    toast.success('Registration successful! You will receive a confirmation email shortly.');
    setSubmitted(true);
    
    // In real app, would send data to backend
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.id]: e.target.value
    }));
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#F6F7FB]">
        <PublicNav />
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <Card className="text-center">
            <CardHeader>
              <CheckCircle2 className="h-20 w-20 text-[#16A34A] mx-auto mb-4" />
              <CardTitle className="text-3xl">Registration Successful!</CardTitle>
              <CardDescription className="text-lg mt-2">
                You have successfully registered for the workshop
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-[#F6F7FB] rounded-lg p-6 text-left">
                <h3 className="text-lg mb-4">Workshop Details</h3>
                <div className="space-y-2 text-sm">
                  <p><strong>Course:</strong> {workshop.courseName}</p>
                  <p><strong>College:</strong> {workshop.collegeName}</p>
                  <p><strong>Date:</strong> {new Date(workshop.date).toLocaleDateString()}</p>
                  <p><strong>Time:</strong> {workshop.time}</p>
                  <p><strong>Venue:</strong> {workshop.venue}</p>
                </div>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-left">
                <p className="text-[#0B6EFD]">
                  <strong>Next Steps:</strong>
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-[#6B7280]">
                  <li>Check your email for confirmation</li>
                  <li>Attend the workshop on the scheduled date</li>
                  <li>Certificate will be available after workshop completion</li>
                </ul>
              </div>
            </CardContent>
            <CardFooter className="flex gap-3 justify-center">
              <Button onClick={() => navigate('/')}>Go to Homepage</Button>
              <Button variant="outline" onClick={() => navigate('/courses')}>
                Browse More Courses
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F7FB]">
      <PublicNav />
      
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <QrCode className="h-8 w-8 text-[#0B6EFD]" />
              <div>
                <CardTitle className="text-2xl">Workshop Registration</CardTitle>
                <CardDescription>Complete your registration for the workshop</CardDescription>
              </div>
            </div>
          </CardHeader>
          
          <CardContent>
            {/* Workshop Info */}
            <div className="bg-gradient-to-r from-[#0B6EFD]/10 to-[#0F9D58]/10 rounded-lg p-6 mb-6">
              <h3 className="text-lg mb-3">Workshop Details</h3>
              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-[#6B7280]">Course:</span>
                  <p>{workshop.courseName}</p>
                </div>
                <div>
                  <span className="text-[#6B7280]">College:</span>
                  <p>{workshop.collegeName}</p>
                </div>
                <div>
                  <span className="text-[#6B7280]">Date & Time:</span>
                  <p>{new Date(workshop.date).toLocaleDateString()} at {workshop.time}</p>
                </div>
                <div>
                  <span className="text-[#6B7280]">Venue:</span>
                  <p>{workshop.venue}</p>
                </div>
              </div>
            </div>

            {/* Registration Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  required
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div>
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div>
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  type="tel"
                  required
                  placeholder="+91 XXXXXXXXXX"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div>
                <Label htmlFor="college">College Name *</Label>
                <Input
                  id="college"
                  required
                  placeholder="Your college name"
                  value={formData.college}
                  onChange={handleChange}
                />
              </div>

              <div>
                <Label htmlFor="studentId">Student ID *</Label>
                <Input
                  id="studentId"
                  required
                  placeholder="Your student ID"
                  value={formData.studentId}
                  onChange={handleChange}
                />
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-sm">
                <p className="text-[#FFB300]">
                  <strong>Important:</strong> Please ensure all information is accurate. You will receive a confirmation email at the provided address.
                </p>
              </div>

              <Button type="submit" className="w-full" size="lg">
                Complete Registration
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
