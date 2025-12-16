import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import { ArrowLeft, Copy, Download } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { toast } from 'sonner';
import QRCode from 'qrcode';
import { workshops } from '../../../lib/data';

export default function QRGeneratorPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const workshop = workshops.find(w => w.id === id);

  useEffect(() => {
    if (workshop && canvasRef.current) {
      const registrationUrl = `${window.location.origin}/register?token=${workshop.qrToken}`;
      QRCode.toCanvas(canvasRef.current, registrationUrl, {
        width: 400,
        margin: 2
      });
    }
  }, [workshop]);

  const handleCopyLink = () => {
    if (workshop) {
      navigator.clipboard.writeText(`${window.location.origin}/register?token=${workshop.qrToken}`);
      toast.success('Link copied to clipboard!');
    }
  };

  const handleDownload = () => {
    toast.success('QR Code downloaded');
  };

  if (!workshop) {
    return <div className="p-8">Workshop not found</div>;
  }

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto space-y-6">
      <Button variant="ghost" onClick={() => navigate('/admin/workshops')}>
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Workshops
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>QR Code Generator</CardTitle>
          <CardDescription>{workshop.courseName} at {workshop.collegeName}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex justify-center">
            <div className="bg-white p-8 rounded-lg border-2 border-dashed">
              <canvas ref={canvasRef}></canvas>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="text-sm mb-2">Registration Link</h3>
              <div className="flex gap-2">
                <input
                  type="text"
                  readOnly
                  value={`${window.location.origin}/register?token=${workshop.qrToken}`}
                  className="flex-1 px-3 py-2 border rounded text-sm bg-gray-50"
                />
                <Button onClick={handleCopyLink} variant="outline">
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="flex gap-4 justify-center">
              <Button onClick={handleDownload}>
                <Download className="h-4 w-4 mr-2" />
                Download QR Code
              </Button>
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg text-sm">
            <strong className="text-[#0B6EFD]">Instructions:</strong>
            <ul className="mt-2 space-y-1 text-[#6B7280]">
              <li>• Display this QR code at the workshop venue</li>
              <li>• Students can scan to register on-site</li>
              <li>• QR expires on {new Date(workshop.qrExpiry).toLocaleDateString()}</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
