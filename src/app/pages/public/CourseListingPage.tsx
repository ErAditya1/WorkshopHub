import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Filter, X } from 'lucide-react';
import PublicNav from '../../components/PublicNav';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Checkbox } from '../../components/ui/checkbox';
import { Label } from '../../components/ui/label';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '../../components/ui/sheet';
import { courses } from '../../../lib/data';

export default function CourseListingPage() {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    searchParams.get('category') ? [searchParams.get('category')!] : []
  );
  const [selectedModes, setSelectedModes] = useState<string[]>([]);
  const [selectedLevels, setSelectedLevels] = useState<string[]>([]);

  const categories = useMemo(() => Array.from(new Set(courses.map(c => c.category))), []);
  const modes = useMemo(() => Array.from(new Set(courses.map(c => c.mode))), []);
  const levels = useMemo(() => Array.from(new Set(courses.map(c => c.level))), []);

  const filteredCourses = useMemo(() => {
    return courses.filter(course => {
      const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           course.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(course.category);
      const matchesMode = selectedModes.length === 0 || selectedModes.includes(course.mode);
      const matchesLevel = selectedLevels.length === 0 || selectedLevels.includes(course.level);

      return matchesSearch && matchesCategory && matchesMode && matchesLevel;
    });
  }, [searchQuery, selectedCategories, selectedModes, selectedLevels]);

  const toggleFilter = (value: string, setState: React.Dispatch<React.SetStateAction<string[]>>) => {
    setState(prev =>
      prev.includes(value) ? prev.filter(v => v !== value) : [...prev, value]
    );
  };

  const clearAllFilters = () => {
    setSelectedCategories([]);
    setSelectedModes([]);
    setSelectedLevels([]);
    setSearchQuery('');
  };

  const hasActiveFilters = selectedCategories.length > 0 || selectedModes.length > 0 || selectedLevels.length > 0;

  const FilterSection = () => (
    <div className="space-y-6">
      {/* Category Filter */}
      <div>
        <h3 className="text-lg mb-3 text-[#0B1020]">Category</h3>
        <div className="space-y-2">
          {categories.map(category => (
            <div key={category} className="flex items-center gap-2">
              <Checkbox
                id={`cat-${category}`}
                checked={selectedCategories.includes(category)}
                onCheckedChange={() => toggleFilter(category, setSelectedCategories)}
              />
              <Label htmlFor={`cat-${category}`} className="cursor-pointer text-sm">
                {category}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Mode Filter */}
      <div>
        <h3 className="text-lg mb-3 text-[#0B1020]">Mode</h3>
        <div className="space-y-2">
          {modes.map(mode => (
            <div key={mode} className="flex items-center gap-2">
              <Checkbox
                id={`mode-${mode}`}
                checked={selectedModes.includes(mode)}
                onCheckedChange={() => toggleFilter(mode, setSelectedModes)}
              />
              <Label htmlFor={`mode-${mode}`} className="cursor-pointer text-sm">
                {mode}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Level Filter */}
      <div>
        <h3 className="text-lg mb-3 text-[#0B1020]">Level</h3>
        <div className="space-y-2">
          {levels.map(level => (
            <div key={level} className="flex items-center gap-2">
              <Checkbox
                id={`level-${level}`}
                checked={selectedLevels.includes(level)}
                onCheckedChange={() => toggleFilter(level, setSelectedLevels)}
              />
              <Label htmlFor={`level-${level}`} className="cursor-pointer text-sm">
                {level}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {hasActiveFilters && (
        <Button variant="outline" onClick={clearAllFilters} className="w-full">
          <X className="h-4 w-4 mr-2" />
          Clear All Filters
        </Button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F6F7FB]">
      <PublicNav />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl text-[#0B1020] mb-2">All Courses</h1>
          <p className="text-[#6B7280]">Explore our comprehensive catalog of training programs</p>
        </div>

        {/* Search and Filter Bar */}
        <div className="flex gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#6B7280]" />
            <Input
              type="text"
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Mobile Filter Trigger */}
          <Sheet>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Filters
                {hasActiveFilters && (
                  <Badge variant="secondary" className="ml-2">
                    {selectedCategories.length + selectedModes.length + selectedLevels.length}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Filters</SheetTitle>
              </SheetHeader>
              <div className="mt-6">
                <FilterSection />
              </div>
            </SheetContent>
          </Sheet>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Desktop Filters */}
          <aside className="hidden lg:block">
            <div className="bg-white rounded-lg p-6 border sticky top-24">
              <h2 className="text-xl text-[#0B1020] mb-6">Filters</h2>
              <FilterSection />
            </div>
          </aside>

          {/* Course Grid */}
          <div className="lg:col-span-3">
            <div className="flex justify-between items-center mb-4">
              <p className="text-[#6B7280]">
                {filteredCourses.length} {filteredCourses.length === 1 ? 'course' : 'courses'} found
              </p>
            </div>

            {filteredCourses.length === 0 ? (
              <Card className="p-12 text-center">
                <p className="text-[#6B7280] text-lg">No courses found matching your criteria</p>
                <Button variant="outline" onClick={clearAllFilters} className="mt-4">
                  Clear Filters
                </Button>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredCourses.map((course) => (
                  <Card key={course.id} className="hover:shadow-lg transition-shadow flex flex-col">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-2 gap-2">
                        <Badge variant="secondary" className="text-xs">
                          {course.category}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {course.mode}
                        </Badge>
                      </div>
                      <CardTitle className="text-lg line-clamp-2">{course.title}</CardTitle>
                      <CardDescription className="line-clamp-2">
                        {course.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1">
                      <div className="space-y-2 text-sm text-[#6B7280]">
                        <div className="flex items-center gap-2">
                          <span>⏱️</span>
                          <span>{course.duration}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span>📊</span>
                          <span>{course.level}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span>👨‍🏫</span>
                          <span className="line-clamp-1">{course.trainers.join(', ')}</span>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Link to={`/courses/${course.id}`} className="w-full">
                        <Button className="w-full">View Details</Button>
                      </Link>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
