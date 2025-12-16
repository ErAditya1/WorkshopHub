import { useParams } from 'react-router-dom';
import { Award, Download, Share2, CheckCircle } from 'lucide-react';
import { useEffect, useRef } from 'react';
import PublicNav from '../../components/PublicNav';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { certificates, courses } from '../../../lib/data';
import { toast } from 'sonner';
import QRCode from 'qrcode';

export default function CertificatePage() {
  const { id } = useParams();
  const certificate = certificates.find(c => c.id === id);
  const course = certificate ? courses.find(c => c.id === certificate.courseId) : null;
  const qrCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (certificate && qrCanvasRef.current) {
      const verificationUrl = `${window.location.origin}/verify?id=${certificate.verificationHash}`;
      QRCode.toCanvas(qrCanvasRef.current, verificationUrl, {
        width: 120,
        margin: 1
      });
    }
  }, [certificate]);

  if (!certificate || !course) {
    return (
      <div className="min-h-screen bg-[#F6F7FB]">
        <PublicNav />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-2xl text-[#0B1020] mb-4">Certificate Not Found</h1>
        </div>
      </div>
    );
  }

  const handleDownload = () => {
    toast.success('Certificate download started');
    // In real app, would generate and download PDF
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'My Certificate',
        text: `I completed ${course.title}!`,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F7FB]">
      <PublicNav />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Actions */}
        <div className="flex flex-wrap gap-3 mb-6 justify-center">
          <Button onClick={handleDownload} size="lg">
            <Download className="h-4 w-4 mr-2" />
            Download PDF
          </Button>
          <Button onClick={handleShare} variant="outline" size="lg">
            <Share2 className="h-4 w-4 mr-2" />
            Share
          </Button>
        </div>

        {/* Certificate Preview */}
        <Card className="p-8 md:p-16 bg-gradient-to-br from-white to-gray-50">
          <div className="border-8 border-double border-[#0B6EFD] p-8 md:p-12">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-[#0B6EFD] rounded-full mb-4">
                <Award className="h-10 w-10 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl text-[#0B1020] mb-2">Certificate of Completion</h1>
              <div className="w-32 h-1 bg-gradient-to-r from-[#0B6EFD] to-[#0F9D58] mx-auto"></div>
            </div>

            {/* Content */}
            <div className="text-center space-y-6 mb-8">
              <p className="text-lg text-[#6B7280]">This is to certify that</p>
              
              <h2 className="text-3xl md:text-4xl text-[#0B1020]">{certificate.studentName}</h2>
              
              <p className="text-lg text-[#6B7280]">has successfully completed the workshop</p>
              
              <h3 className="text-2xl md:text-3xl text-[#0B6EFD]">{course.title}</h3>
              
              <div className="flex justify-center items-center gap-2 text-[#6B7280]">
                <CheckCircle className="h-5 w-5 text-[#16A34A]" />
                <span>Conducted on {new Date(certificate.issueDate).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric'
                })}</span>
              </div>

              <p className="text-sm text-[#6B7280] max-w-2xl mx-auto">
                This certificate recognizes successful participation and completion of the {course.duration} training program
                covering comprehensive concepts in {course.category}.
              </p>
            </div>

            {/* Footer */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-8 mt-12 pt-8 border-t border-gray-200">
              <div className="text-center">
                <div className="w-48 h-px bg-[#0B1020] mb-2"></div>
                <p className="text-sm">Director Signature</p>
              </div>
              
              <div className="text-center">
                <canvas ref={qrCanvasRef} className="mx-auto mb-2"></canvas>
                <p className="text-xs text-[#6B7280]">Scan to verify</p>
              </div>
              
              <div className="text-center">
                <p className="text-sm mb-2">Certificate ID</p>
                <p className="text-xs text-[#6B7280] font-mono">{certificate.verificationHash}</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Verification Info */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mt-6 text-center">
          <p className="text-[#0B6EFD] mb-2">
            <strong>Verify this certificate</strong>
          </p>
          <p className="text-sm text-[#6B7280]">
            This certificate can be verified at{' '}
            <a href="/verify" className="text-[#0B6EFD] hover:underline">workshophub.com/verify</a>
            {' '}using the QR code or certificate ID
          </p>
        </div>
      </div>
    </div>
  );
}
