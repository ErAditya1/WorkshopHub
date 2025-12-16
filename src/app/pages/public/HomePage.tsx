import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Users, Award, Calendar, GraduationCap } from 'lucide-react';
import PublicNav from '../../components/PublicNav';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { courses, workshops } from '../../../lib/data';

export default function HomePage() {
  const categories = Array.from(new Set(courses.map(c => c.category)));
  const featuredCourses = courses.slice(0, 6);
  const upcomingWorkshops = workshops.filter(w => w.status === 'Scheduled').slice(0, 3);

  return (
    <div className="min-h-screen bg-[#F6F7FB]">
      <PublicNav />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0B6EFD] to-[#0B1020] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl mb-6">
              Transform Your Skills with Expert-Led Workshops
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200">
              Join thousands of students learning cutting-edge technologies through hands-on training at premier colleges
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/courses">
                <Button size="lg" className="bg-white text-[#0B6EFD] hover:bg-gray-100 w-full sm:w-auto">
                  Explore Courses
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/verify">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 w-full sm:w-auto">
                  Verify Certificate
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <BookOpen className="h-8 w-8 text-[#0B6EFD] mx-auto mb-2" />
              <div className="text-3xl text-[#0B1020] mb-1">{courses.length}+</div>
              <div className="text-[#6B7280]">Courses</div>
            </div>
            <div className="text-center">
              <Users className="h-8 w-8 text-[#0F9D58] mx-auto mb-2" />
              <div className="text-3xl text-[#0B1020] mb-1">5000+</div>
              <div className="text-[#6B7280]">Students</div>
            </div>
            <div className="text-center">
              <Calendar className="h-8 w-8 text-[#FFB300] mx-auto mb-2" />
              <div className="text-3xl text-[#0B1020] mb-1">{workshops.length}+</div>
              <div className="text-[#6B7280]">Workshops</div>
            </div>
            <div className="text-center">
              <Award className="h-8 w-8 text-[#E53935] mx-auto mb-2" />
              <div className="text-3xl text-[#0B1020] mb-1">3500+</div>
              <div className="text-[#6B7280]">Certificates</div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-[#0B1020] mb-8 text-center">Browse by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.map((category) => (
              <Link
                key={category}
                to={`/courses?category=${encodeURIComponent(category)}`}
                className="bg-white rounded-lg p-6 text-center hover:shadow-lg transition-shadow border border-gray-200 hover:border-[#0B6EFD]"
              >
                <div className="text-lg text-[#0B1020]">{category}</div>
                <div className="text-sm text-[#6B7280] mt-1">
                  {courses.filter(c => c.category === category).length} courses
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl text-[#0B1020]">Featured Courses</h2>
            <Link to="/courses">
              <Button variant="ghost">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCourses.map((course) => (
              <Card key={course.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <Badge variant="secondary">{course.category}</Badge>
                    <Badge variant="outline">{course.mode}</Badge>
                  </div>
                  <CardTitle className="text-xl">{course.title}</CardTitle>
                  <CardDescription>{course.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-4 text-sm text-[#6B7280]">
                    <span>⏱️ {course.duration}</span>
                    <span>📊 {course.level}</span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Link to={`/courses/${course.id}`} className="w-full">
                    <Button className="w-full" variant="outline">View Details</Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Workshops */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-[#0B1020] mb-8">Upcoming Workshops</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {upcomingWorkshops.map((workshop) => (
              <Card key={workshop.id}>
                <CardHeader>
                  <Badge className="w-fit mb-2">{workshop.status}</Badge>
                  <CardTitle>{workshop.courseName}</CardTitle>
                  <CardDescription>{workshop.collegeName}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-[#6B7280]">
                    <Calendar className="h-4 w-4" />
                    {new Date(workshop.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })} at {workshop.time}
                  </div>
                  <div className="text-sm text-[#6B7280]">
                    📍 {workshop.venue}
                  </div>
                  <div className="text-sm text-[#6B7280]">
                    {workshop.registeredCount}/{workshop.maxStudents} registered
                  </div>
                </CardContent>
                <CardFooter>
                  <Link to={`/workshops/${workshop.id}`} className="w-full">
                    <Button className="w-full">View Workshop</Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#0B6EFD] to-[#0F9D58] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl mb-4">Ready to Start Learning?</h2>
          <p className="text-xl mb-8">Browse our course catalog and find the perfect workshop for you</p>
          <Link to="/courses">
            <Button size="lg" className="bg-white text-[#0B6EFD] hover:bg-gray-100">
              Explore Courses
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0B1020] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-[#0B6EFD] p-2 rounded-lg">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <span className="text-lg">WorkshopHub</span>
              </div>
              <p className="text-gray-400 text-sm">
                Empowering students with industry-relevant skills through expert-led workshops
              </p>
            </div>
            <div>
              <h3 className="text-lg mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link to="/courses" className="hover:text-white">Courses</Link></li>
                <li><Link to="/verify" className="hover:text-white">Verify Certificate</Link></li>
                <li><Link to="/admin/signin" className="hover:text-white">Admin Login</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg mb-4">Contact</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Email: info@workshophub.com</li>
                <li>Phone: +91 1234567890</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg mb-4">For Colleges</h3>
              <p className="text-gray-400 text-sm mb-4">
                Want to host a workshop at your institution?
              </p>
              <Link to="/courses">
                <Button variant="outline" className="border-white text-white hover:bg-white/10">
                  Get in Touch
                </Button>
              </Link>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            © 2024 WorkshopHub. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
