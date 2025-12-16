import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, MapPin, Users, QrCode } from 'lucide-react';
import PublicNav from '../../components/PublicNav';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { workshops, courses } from '../../../lib/data';

export default function WorkshopDetailPage() {
  const { id } = useParams();
  const workshop = workshops.find(w => w.id === id);
  const course = workshop ? courses.find(c => c.id === workshop.courseId) : null;

  if (!workshop || !course) {
    return (
      <div className="min-h-screen bg-[#F6F7FB]">
        <PublicNav />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-2xl text-[#0B1020] mb-4">Workshop Not Found</h1>
          <Link to="/courses">
            <Button>Browse Courses</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F7FB]">
      <PublicNav />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link to={`/courses/${course.id}`} className="inline-flex items-center gap-2 text-[#0B6EFD] mb-6 hover:underline">
          <ArrowLeft className="h-4 w-4" />
          Back to Course
        </Link>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2 mb-2">
              <Badge>{workshop.status}</Badge>
              <Badge variant="outline">{course.mode}</Badge>
            </div>
            <CardTitle className="text-3xl">{course.title}</CardTitle>
            <CardDescription className="text-lg">{workshop.collegeName}</CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Workshop Info */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-[#0B6EFD]" />
                <div>
                  <div className="text-sm text-[#6B7280]">Date</div>
                  <div>{new Date(workshop.date).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric'
                  })}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-[#0B6EFD]" />
                <div>
                  <div className="text-sm text-[#6B7280]">Time</div>
                  <div>{workshop.time}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-[#0B6EFD]" />
                <div>
                  <div className="text-sm text-[#6B7280]">Venue</div>
                  <div>{workshop.venue}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Users className="h-5 w-5 text-[#0B6EFD]" />
                <div>
                  <div className="text-sm text-[#6B7280]">Capacity</div>
                  <div>{workshop.registeredCount}/{workshop.maxStudents} registered</div>
                </div>
              </div>
            </div>

            {/* Trainer */}
            <div>
              <h3 className="text-lg mb-2">Trainer</h3>
              <p className="text-[#6B7280]">{workshop.trainer}</p>
            </div>

            {/* Course Description */}
            <div>
              <h3 className="text-lg mb-2">About the Course</h3>
              <p className="text-[#6B7280]">{course.description}</p>
            </div>

            {/* QR Instructions */}
            {workshop.status === 'Scheduled' && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <div className="flex items-start gap-4">
                  <QrCode className="h-6 w-6 text-[#0B6EFD] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg mb-2">On-Site Registration</h3>
                    <p className="text-sm text-[#6B7280] mb-3">
                      On the workshop day, scan the QR code displayed at the venue to complete your registration and mark your attendance.
                    </p>
                    <ul className="list-disc list-inside text-sm text-[#6B7280] space-y-1">
                      <li>Bring a valid student ID</li>
                      <li>Arrive 15 minutes early for registration</li>
                      <li>Certificate will be available after workshop completion</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* CTA */}
            <div className="border-t pt-6">
              <Link to={`/courses/${course.id}`}>
                <Button className="w-full" size="lg">
                  View Full Course Details
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
