import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { toast } from 'sonner';
import { courses, colleges } from '../../../lib/data';

export default function WorkshopFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(isEditing ? 'Workshop updated!' : 'Workshop created!');
    navigate('/admin/workshops');
  };

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto space-y-6">
      <Button variant="ghost" onClick={() => navigate('/admin/workshops')}>
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Workshops
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>{isEditing ? 'Edit Workshop' : 'Create New Workshop'}</CardTitle>
          <CardDescription>Fill in the details below</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="course">Course *</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select course" />
                  </SelectTrigger>
                  <SelectContent>
                    {courses.map(course => (
                      <SelectItem key={course.id} value={course.id}>{course.title}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="college">College *</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select college" />
                  </SelectTrigger>
                  <SelectContent>
                    {colleges.map(college => (
                      <SelectItem key={college.id} value={college.id}>{college.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="date">Date *</Label>
                <Input id="date" type="date" required />
              </div>

              <div>
                <Label htmlFor="time">Time *</Label>
                <Input id="time" type="time" required />
              </div>

              <div>
                <Label htmlFor="venue">Venue *</Label>
                <Input id="venue" placeholder="Enter venue" required />
              </div>

              <div>
                <Label htmlFor="maxStudents">Max Students *</Label>
                <Input id="maxStudents" type="number" placeholder="50" required />
              </div>
            </div>

            <div className="flex gap-4 justify-end">
              <Button type="button" variant="outline" onClick={() => navigate('/admin/workshops')}>
                Cancel
              </Button>
              <Button type="submit">
                {isEditing ? 'Update Workshop' : 'Create Workshop'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
