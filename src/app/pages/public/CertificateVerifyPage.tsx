import { useState } from 'react';
import { Search, CheckCircle2, XCircle, Scan } from 'lucide-react';
import PublicNav from '../../components/PublicNav';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Label } from '../../components/ui/label';
import { certificates } from '../../../lib/data';

export default function CertificateVerifyPage() {
  const [certificateId, setCertificateId] = useState('');
  const [verificationResult, setVerificationResult] = useState<'idle' | 'valid' | 'invalid'>('idle');
  const [certificate, setCertificate] = useState<typeof certificates[0] | null>(null);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    
    const found = certificates.find(c => 
      c.id.toLowerCase() === certificateId.toLowerCase() ||
      c.verificationHash.toLowerCase() === certificateId.toLowerCase()
    );

    if (found) {
      setCertificate(found);
      setVerificationResult('valid');
    } else {
      setCertificate(null);
      setVerificationResult('invalid');
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F7FB]">
      <PublicNav />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Card>
          <CardHeader className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#0B6EFD]/10 rounded-full mx-auto mb-4">
              <Scan className="h-8 w-8 text-[#0B6EFD]" />
            </div>
            <CardTitle className="text-3xl">Verify Certificate</CardTitle>
            <CardDescription className="text-lg">
              Enter the certificate ID or scan the QR code to verify authenticity
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Verification Form */}
            <form onSubmit={handleVerify} className="space-y-4">
              <div>
                <Label htmlFor="certificateId">Certificate ID or Verification Hash</Label>
                <div className="flex gap-2 mt-1">
                  <Input
                    id="certificateId"
                    placeholder="Enter certificate ID (e.g., cert-1 or VERIFY-...)"
                    value={certificateId}
                    onChange={(e) => setCertificateId(e.target.value)}
                    className="flex-1"
                  />
                  <Button type="submit">
                    <Search className="h-4 w-4 mr-2" />
                    Verify
                  </Button>
                </div>
              </div>
            </form>

            {/* Results */}
            {verificationResult === 'valid' && certificate && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="h-8 w-8 text-[#16A34A] flex-shrink-0" />
                  <div className="flex-1">
                    <h3 className="text-lg text-[#16A34A] mb-3">Certificate Verified ✓</h3>
                    <div className="space-y-2 text-sm">
                      <div className="grid grid-cols-[120px,1fr] gap-2">
                        <span className="text-[#6B7280]">Student Name:</span>
                        <span>{certificate.studentName}</span>
                      </div>
                      <div className="grid grid-cols-[120px,1fr] gap-2">
                        <span className="text-[#6B7280]">Course:</span>
                        <span>{certificate.courseName}</span>
                      </div>
                      <div className="grid grid-cols-[120px,1fr] gap-2">
                        <span className="text-[#6B7280]">Issue Date:</span>
                        <span>{new Date(certificate.issueDate).toLocaleDateString('en-US', {
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric'
                        })}</span>
                      </div>
                      <div className="grid grid-cols-[120px,1fr] gap-2">
                        <span className="text-[#6B7280]">Certificate ID:</span>
                        <span className="font-mono text-xs">{certificate.id}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {verificationResult === 'invalid' && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                <div className="flex items-start gap-4">
                  <XCircle className="h-8 w-8 text-[#E53935] flex-shrink-0" />
                  <div>
                    <h3 className="text-lg text-[#E53935] mb-2">Certificate Not Found</h3>
                    <p className="text-sm text-[#6B7280]">
                      The certificate ID or verification hash you entered is invalid or does not exist in our system.
                      Please check the ID and try again.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Instructions */}
            <div className="border-t pt-6">
              <h3 className="text-lg mb-3">How to Verify</h3>
              <ul className="space-y-2 text-sm text-[#6B7280]">
                <li className="flex gap-2">
                  <span>1.</span>
                  <span>Enter the certificate ID shown on the certificate</span>
                </li>
                <li className="flex gap-2">
                  <span>2.</span>
                  <span>Or scan the QR code on the certificate using your phone camera</span>
                </li>
                <li className="flex gap-2">
                  <span>3.</span>
                  <span>The system will verify the certificate's authenticity instantly</span>
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
