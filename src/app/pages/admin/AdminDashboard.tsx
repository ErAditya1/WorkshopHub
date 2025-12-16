import { Calendar, Users, Award, TrendingUp, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { workshops, students, certificates, courses } from '../../../lib/data';

export default function AdminDashboard() {
  // Calculate statistics
  const stats = {
    totalWorkshops: workshops.length,
    activeWorkshops: workshops.filter(w => w.status === 'Scheduled' || w.status === 'Ongoing').length,
    totalStudents: students.length,
    certificatesIssued: certificates.length,
    avgAttendance: Math.round((students.filter(s => s.attendance).length / students.length) * 100),
  };

  // Workshops by status for pie chart
  const workshopsByStatus = [
    { name: 'Scheduled', value: workshops.filter(w => w.status === 'Scheduled').length, color: '#0B6EFD' },
    { name: 'Ongoing', value: workshops.filter(w => w.status === 'Ongoing').length, color: '#FFB300' },
    { name: 'Completed', value: workshops.filter(w => w.status === 'Completed').length, color: '#16A34A' },
    { name: 'Cancelled', value: workshops.filter(w => w.status === 'Cancelled').length, color: '#E53935' },
  ];

  // Course popularity
  const coursePopularity = courses.slice(0, 6).map(course => ({
    name: course.title.split(' ').slice(0, 2).join(' '),
    students: workshops.filter(w => w.courseId === course.id).reduce((acc, w) => acc + w.registeredCount, 0)
  }));

  // Recent workshops
  const recentWorkshops = workshops
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  return (
    <div className="p-6 md:p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl text-[#0B1020]">Dashboard</h1>
        <p className="text-[#6B7280]">Overview of your workshop management system</p>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm">Total Workshops</CardTitle>
            <Calendar className="h-4 w-4 text-[#6B7280]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{stats.totalWorkshops}</div>
            <p className="text-xs text-[#6B7280] mt-1">
              {stats.activeWorkshops} active
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm">Total Students</CardTitle>
            <Users className="h-4 w-4 text-[#6B7280]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{stats.totalStudents}</div>
            <p className="text-xs text-[#6B7280] mt-1">
              Registered across all workshops
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm">Certificates Issued</CardTitle>
            <Award className="h-4 w-4 text-[#6B7280]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{stats.certificatesIssued}</div>
            <p className="text-xs text-[#6B7280] mt-1">
              Successfully completed
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm">Avg. Attendance</CardTitle>
            <TrendingUp className="h-4 w-4 text-[#6B7280]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{stats.avgAttendance}%</div>
            <p className="text-xs text-[#6B7280] mt-1">
              Across completed workshops
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Workshops by Status */}
        <Card>
          <CardHeader>
            <CardTitle>Workshops by Status</CardTitle>
            <CardDescription>Distribution of workshop statuses</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={workshopsByStatus}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {workshopsByStatus.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Course Popularity */}
        <Card>
          <CardHeader>
            <CardTitle>Course Popularity</CardTitle>
            <CardDescription>Total students by course</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={coursePopularity}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="students" fill="#0B6EFD" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Workshops */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent Workshops</CardTitle>
            <CardDescription>Latest workshop activities</CardDescription>
          </div>
          <Link to="/admin/workshops">
            <Button variant="outline" size="sm">View All</Button>
          </Link>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentWorkshops.map((workshop) => {
              const Icon = workshop.status === 'Scheduled' ? Clock :
                          workshop.status === 'Ongoing' ? AlertCircle :
                          workshop.status === 'Completed' ? CheckCircle : AlertCircle;
              
              return (
                <div key={workshop.id} className="flex items-center justify-between p-4 border rounded-lg hover:border-[#0B6EFD] transition-colors">
                  <div className="flex items-center gap-4 flex-1">
                    <Icon className={`h-5 w-5 ${
                      workshop.status === 'Scheduled' ? 'text-[#0B6EFD]' :
                      workshop.status === 'Ongoing' ? 'text-[#FFB300]' :
                      workshop.status === 'Completed' ? 'text-[#16A34A]' : 'text-[#E53935]'
                    }`} />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span>{workshop.courseName}</span>
                        <Badge variant="outline" className="text-xs">
                          {workshop.status}
                        </Badge>
                      </div>
                      <div className="text-sm text-[#6B7280]">
                        {workshop.collegeName} • {new Date(workshop.date).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <div className="text-sm text-[#6B7280]">
                    {workshop.registeredCount}/{workshop.maxStudents}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link to="/admin/workshops/new">
              <Button className="w-full" variant="outline">
                <Calendar className="h-4 w-4 mr-2" />
                Create Workshop
              </Button>
            </Link>
            <Link to="/admin/registrations">
              <Button className="w-full" variant="outline">
                <Users className="h-4 w-4 mr-2" />
                View Registrations
              </Button>
            </Link>
            <Link to="/admin/certificates">
              <Button className="w-full" variant="outline">
                <Award className="h-4 w-4 mr-2" />
                Issue Certificate
              </Button>
            </Link>
            <Link to="/admin/analytics">
              <Button className="w-full" variant="outline">
                <TrendingUp className="h-4 w-4 mr-2" />
                View Analytics
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
