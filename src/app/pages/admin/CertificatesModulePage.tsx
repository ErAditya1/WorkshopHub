import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Download, Send } from 'lucide-react';
import { certificates } from '../../../lib/data';
import { toast } from 'sonner';

export default function CertificatesModulePage() {
  return (
    <div className="p-6 md:p-8 space-y-6">
      <div>
        <h1 className="text-3xl text-[#0B1020]">Certificates</h1>
        <p className="text-[#6B7280]">Manage and issue certificates</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Issued Certificates</CardTitle>
          <CardDescription>All certificates issued to students</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Course</TableHead>
                  <TableHead>Issue Date</TableHead>
                  <TableHead>Certificate ID</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {certificates.slice(0, 20).map((cert) => (
                  <TableRow key={cert.id}>
                    <TableCell>{cert.studentName}</TableCell>
                    <TableCell className="text-sm">{cert.courseName}</TableCell>
                    <TableCell className="text-sm">{new Date(cert.issueDate).toLocaleDateString()}</TableCell>
                    <TableCell className="text-sm font-mono">{cert.id}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => toast.success('Certificate downloaded')}
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => toast.success('Certificate sent!')}
                        >
                          <Send className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
