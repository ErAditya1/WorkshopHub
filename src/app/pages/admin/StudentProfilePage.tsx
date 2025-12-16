import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, School, Calendar, Award } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { students, certificates } from '../../../lib/data';

export default function StudentProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const student = students.find(s => s.id === id);
  const studentCertificate = certificates.find(c => c.studentId === id);

  if (!student) {
    return <div className="p-8">Student not found</div>;
  }

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto space-y-6">
      <Button variant="ghost" onClick={() => navigate('/admin/registrations')}>
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Registrations
      </Button>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">{student.name}</CardTitle>
              <CardDescription>{student.email}</CardDescription>
            </div>
            <Badge>{student.attendance ? 'Attended' : 'Registered'}</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-[#6B7280]" />
              <div>
                <div className="text-sm text-[#6B7280]">Email</div>
                <div>{student.email}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-[#6B7280]" />
              <div>
                <div className="text-sm text-[#6B7280]">Phone</div>
                <div>{student.phone}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <School className="h-5 w-5 text-[#6B7280]" />
              <div>
                <div className="text-sm text-[#6B7280]">College</div>
                <div>{student.collegeName}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="h-5 w-5 text-[#6B7280]" />
              <div>
                <div className="text-sm text-[#6B7280]">Registered On</div>
                <div>{new Date(student.registrationDate).toLocaleDateString()}</div>
              </div>
            </div>
          </div>

          {studentCertificate && (
            <div className="border-t pt-6">
              <h3 className="text-lg mb-4 flex items-center gap-2">
                <Award className="h-5 w-5 text-[#0B6EFD]" />
                Certificate
              </h3>
              <div className="bg-green-50 p-4 rounded-lg">
                <p className="text-sm">Certificate issued for {studentCertificate.courseName}</p>
                <p className="text-xs text-[#6B7280] mt-1">ID: {studentCertificate.id}</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
