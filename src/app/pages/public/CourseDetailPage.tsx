import { useParams, Link } from 'react-router-dom';
import { Calendar, Clock, MapPin, Users, Award, ArrowLeft } from 'lucide-react';
import PublicNav from '../../components/PublicNav';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../components/ui/accordion';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { courses, workshops } from '../../../lib/data';
import { toast } from 'sonner';

export default function CourseDetailPage() {
  const { id } = useParams();
  const course = courses.find(c => c.id === id);
  const courseWorkshops = workshops.filter(w => w.courseId === id && w.status !== 'Cancelled');

  if (!course) {
    return (
      <div className="min-h-screen bg-[#F6F7FB]">
        <PublicNav />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-2xl text-[#0B1020] mb-4">Course Not Found</h1>
          <Link to="/courses">
            <Button>Browse Courses</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleEnquirySubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast.success('Enquiry submitted successfully! We will contact you soon.');
  };

  return (
    <div className="min-h-screen bg-[#F6F7FB]">
      <PublicNav />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Link */}
        <Link to="/courses" className="inline-flex items-center gap-2 text-[#0B6EFD] mb-6 hover:underline">
          <ArrowLeft className="h-4 w-4" />
          Back to Courses
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Course Header */}
            <div>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="secondary">{course.category}</Badge>
                <Badge variant="outline">{course.mode}</Badge>
                <Badge>{course.level}</Badge>
              </div>
              <h1 className="text-4xl text-[#0B1020] mb-4">{course.title}</h1>
              <p className="text-xl text-[#6B7280]">{course.description}</p>
            </div>

            {/* Course Info */}
            <Card>
              <CardHeader>
                <CardTitle>Course Information</CardTitle>
              </CardHeader>
              <CardContent className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-[#0B6EFD]" />
                  <div>
                    <div className="text-sm text-[#6B7280]">Duration</div>
                    <div>{course.duration}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-[#0B6EFD]" />
                  <div>
                    <div className="text-sm text-[#6B7280]">Mode</div>
                    <div>{course.mode}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Award className="h-5 w-5 text-[#0B6EFD]" />
                  <div>
                    <div className="text-sm text-[#6B7280]">Level</div>
                    <div>{course.level}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-[#0B6EFD]" />
                  <div>
                    <div className="text-sm text-[#6B7280]">Trainers</div>
                    <div className="line-clamp-1">{course.trainers.join(', ')}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Learning Outcomes */}
            <Card>
              <CardHeader>
                <CardTitle>What You'll Learn</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {course.outcomes.map((outcome, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="bg-[#16A34A]/10 p-1 rounded-full mt-0.5">
                        <svg className="h-4 w-4 text-[#16A34A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Syllabus */}
            <Card>
              <CardHeader>
                <CardTitle>Course Syllabus</CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {course.syllabus.map((topic, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                      <AccordionTrigger>
                        <div className="flex items-center gap-3">
                          <span className="text-[#0B6EFD]">Module {index + 1}</span>
                          <span>{topic}</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent>
                        <p className="text-[#6B7280]">
                          Comprehensive coverage of {topic} including hands-on exercises and real-world examples.
                        </p>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>

            {/* Upcoming Workshops */}
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Workshops</CardTitle>
                <CardDescription>Join an upcoming session at a college near you</CardDescription>
              </CardHeader>
              <CardContent>
                {courseWorkshops.length === 0 ? (
                  <p className="text-[#6B7280] text-center py-8">
                    No upcoming workshops scheduled. Submit an enquiry to get notified.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {courseWorkshops.map((workshop) => (
                      <div key={workshop.id} className="border rounded-lg p-4 hover:border-[#0B6EFD] transition-colors">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="text-lg text-[#0B1020]">{workshop.collegeName}</h3>
                            <Badge className="mt-1">{workshop.status}</Badge>
                          </div>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-3 text-sm text-[#6B7280] mb-3">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            {new Date(workshop.date).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            {workshop.time}
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            {workshop.venue}
                          </div>
                          <div className="flex items-center gap-2">
                            <Users className="h-4 w-4" />
                            {workshop.registeredCount}/{workshop.maxStudents} registered
                          </div>
                        </div>
                        <Link to={`/workshops/${workshop.id}`}>
                          <Button variant="outline" size="sm" className="w-full">
                            View Workshop Details
                          </Button>
                        </Link>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Interested in this course?</CardTitle>
                <CardDescription>
                  Submit an enquiry and we'll help you get started
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="w-full" size="lg">
                      Submit Enquiry
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>Course Enquiry</DialogTitle>
                      <DialogDescription>
                        Fill out the form below and we'll get back to you shortly
                      </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleEnquirySubmit} className="space-y-4">
                      <div>
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" required placeholder="Enter your name" />
                      </div>
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" required placeholder="your@email.com" />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input id="phone" type="tel" required placeholder="+91 XXXXXXXXXX" />
                      </div>
                      <div>
                        <Label htmlFor="college">College Name</Label>
                        <Input id="college" required placeholder="Your college" />
                      </div>
                      <div>
                        <Label htmlFor="message">Message (Optional)</Label>
                        <Textarea
                          id="message"
                          placeholder="Tell us more about your requirements..."
                          rows={3}
                        />
                      </div>
                      <Button type="submit" className="w-full">
                        Submit Enquiry
                      </Button>
                    </form>
                  </DialogContent>
                </Dialog>
              </CardContent>
              <CardFooter className="flex flex-col gap-2">
                <p className="text-sm text-[#6B7280] text-center">
                  Or contact us directly
                </p>
                <p className="text-sm text-[#0B6EFD]">
                  📧 info@workshophub.com
                </p>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
