import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { courses, workshops, students } from '../../../lib/data';

export default function AnalyticsPage() {
  const monthlyData = [
    { month: 'Jul', students: 120, workshops: 4 },
    { month: 'Aug', students: 150, workshops: 5 },
    { month: 'Sep', students: 180, workshops: 6 },
    { month: 'Oct', students: 200, workshops: 7 },
    { month: 'Nov', students: 210, workshops: 6 },
    { month: 'Dec', students: 195, workshops: 5 },
  ];

  const collegeData = [
    { name: 'MIT Pune', students: 85, color: '#0B6EFD' },
    { name: 'Anna Univ', students: 78, color: '#0F9D58' },
    { name: 'IIT Delhi', students: 92, color: '#FFB300' },
    { name: 'VIT', students: 64, color: '#E53935' },
  ];

  return (
    <div className="p-6 md:p-8 space-y-6">
      <h1 className="text-3xl text-[#0B1020]">Analytics & Reports</h1>

      <div className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl">₹12.5L</div>
            <p className="text-xs text-green-600 mt-1">+18% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Avg. Workshop Size</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl">38</div>
            <p className="text-xs text-[#6B7280] mt-1">students per workshop</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Completion Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl">94%</div>
            <p className="text-xs text-green-600 mt-1">+5% improvement</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Monthly Trends</CardTitle>
            <CardDescription>Students and workshops over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="students" stroke="#0B6EFD" strokeWidth={2} />
                <Line type="monotone" dataKey="workshops" stroke="#0F9D58" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Students by College</CardTitle>
            <CardDescription>Distribution across institutions</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={collegeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, students }) => `${name}: ${students}`}
                  outerRadius={100}
                  dataKey="students"
                >
                  {collegeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
