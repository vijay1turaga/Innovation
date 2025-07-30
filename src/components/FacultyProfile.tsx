import { Award, BookOpen, Building, Mail, User } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const FacultyProfile = () => {
  const facultyData = {
    name: "Dr. Sarah Johnson",
    employeeId: "FAC001",
    department: "Computer Science & Engineering",
    email: "sarah.johnson@university.edu",
    googleScholar: "https://scholar.google.com/citations?user=example",
    totalCitations: 2847,
    hIndex: 23,
    totalPublications: 47,
    totalPatents: 12,
    totalCommercializations: 5
  };

  const profileStats = [
    { label: "Publications", value: facultyData.totalPublications, icon: BookOpen, color: "bg-primary" },
    { label: "Citations (5yr)", value: facultyData.totalCitations, icon: Award, color: "bg-accent" },
    { label: "h-index", value: facultyData.hIndex, icon: Award, color: "bg-success" },
    { label: "Patents", value: facultyData.totalPatents, icon: Award, color: "bg-warning" },
  ];

  return (
    <section id="dashboard" className="py-16 bg-gradient-subtle">
      <div className="container">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Faculty Dashboard</h2>
          <p className="text-muted-foreground">Welcome back, Dr. Johnson. Here's your research portfolio overview.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <Card className="lg:col-span-1 shadow-card">
            <CardHeader className="text-center pb-4">
              <div className="w-24 h-24 bg-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                <User className="h-12 w-12 text-primary-foreground" />
              </div>
              <CardTitle className="text-xl">{facultyData.name}</CardTitle>
              <Badge variant="secondary" className="mx-auto">
                ID: {facultyData.employeeId}
              </Badge>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2 text-sm">
                <Building className="h-4 w-4 text-muted-foreground" />
                <span>{facultyData.department}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span>{facultyData.email}</span>
              </div>
              <Button variant="outline" size="sm" className="w-full">
                View Google Scholar Profile
              </Button>
            </CardContent>
          </Card>

          {/* Stats Grid */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
            {profileStats.map((stat, index) => (
              <Card key={index} className="shadow-card hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                      <p className="text-3xl font-bold">{stat.value.toLocaleString()}</p>
                    </div>
                    <div className={`p-3 rounded-full ${stat.color}`}>
                      <stat.icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Button variant="premium" className="h-auto flex-col gap-2 p-6">
            <BookOpen className="h-6 w-6" />
            <span>Add Publication</span>
          </Button>
          <Button variant="academic" className="h-auto flex-col gap-2 p-6">
            <Award className="h-6 w-6" />
            <span>Add Patent</span>
          </Button>
          <Button variant="success" className="h-auto flex-col gap-2 p-6">
            <Building className="h-6 w-6" />
            <span>Add Commercialization</span>
          </Button>
          <Button variant="outline" className="h-auto flex-col gap-2 p-6">
            <Award className="h-6 w-6" />
            <span>Generate Report</span>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FacultyProfile;