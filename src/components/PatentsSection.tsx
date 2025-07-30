import { Award, Building, Calendar, Plus, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const PatentsSection = () => {
  const patents = [
    {
      id: 1,
      title: "Smart Energy Monitoring System for IoT Devices",
      inventors: ["Dr. Sarah Johnson", "Dr. R. Verma", "Dr. M. Singh"],
      type: "Indian",
      applicationNumber: "IN202311002343",
      status: "Granted",
      filedDate: "2023-08-15",
      grantDate: "2024-07-10",
      applicant: "NIT Andhra Pradesh",
      collaborator: "TechGrid Pvt Ltd",
      techTransferred: true,
    },
    {
      id: 2,
      title: "Blockchain-based Authentication Protocol",
      inventors: ["Dr. Sarah Johnson", "Dr. A. Kumar"],
      type: "US",
      applicationNumber: "US17/892,456",
      status: "Published",
      filedDate: "2023-03-22",
      grantDate: null,
      applicant: "University Tech Transfer Office",
      collaborator: null,
      techTransferred: false,
    },
    {
      id: 3,
      title: "AI-driven Network Optimization Framework",
      inventors: ["Dr. Sarah Johnson", "Dr. P. Sharma", "Dr. L. Chen"],
      type: "PCT",
      applicationNumber: "PCT/IN2023/050891",
      status: "Filed",
      filedDate: "2023-11-05",
      grantDate: null,
      applicant: "NIT Andhra Pradesh",
      collaborator: "NetCore Systems",
      techTransferred: false,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Granted": return "success";
      case "Published": return "warning";
      case "Filed": return "secondary";
      default: return "secondary";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Indian": return "bg-orange-500";
      case "US": return "bg-blue-500";
      case "PCT": return "bg-purple-500";
      default: return "bg-gray-500";
    }
  };

  return (
    <section id="patents" className="py-16 bg-gradient-subtle">
      <div className="container">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold mb-2">Patents & IPR</h2>
            <p className="text-muted-foreground">Track your intellectual property portfolio and patent applications</p>
          </div>
          <Button variant="academic" className="gap-2 mt-4 sm:mt-0">
            <Plus className="h-4 w-4" />
            Add Patent
          </Button>
        </div>

        {/* Patent Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Patents</p>
                  <p className="text-3xl font-bold text-primary">{patents.length}</p>
                </div>
                <Shield className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Granted</p>
                  <p className="text-3xl font-bold text-success">
                    {patents.filter(p => p.status === "Granted").length}
                  </p>
                </div>
                <Award className="h-8 w-8 text-success" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Tech Transferred</p>
                  <p className="text-3xl font-bold text-accent">
                    {patents.filter(p => p.techTransferred).length}
                  </p>
                </div>
                <Building className="h-8 w-8 text-accent" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">This Year</p>
                  <p className="text-3xl font-bold text-warning">
                    {patents.filter(p => new Date(p.filedDate).getFullYear() === 2023).length}
                  </p>
                </div>
                <Calendar className="h-8 w-8 text-warning" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Patents Table */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Patent Portfolio</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Patent Details</TableHead>
                    <TableHead>Type & Status</TableHead>
                    <TableHead>Dates</TableHead>
                    <TableHead>Collaboration</TableHead>
                    <TableHead>Tech Transfer</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {patents.map((patent) => (
                    <TableRow key={patent.id}>
                      <TableCell>
                        <div className="space-y-2">
                          <p className="font-medium text-sm leading-tight">{patent.title}</p>
                          <div className="text-xs text-muted-foreground">
                            <p>{patent.applicationNumber}</p>
                            <p>Inventors: {patent.inventors.join(", ")}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-2">
                          <Badge className={`${getTypeColor(patent.type)} text-white`}>
                            {patent.type}
                          </Badge>
                          <Badge variant={getStatusColor(patent.status) as any}>
                            {patent.status}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm space-y-1">
                          <p><span className="text-muted-foreground">Filed:</span> {patent.filedDate}</p>
                          {patent.grantDate && (
                            <p><span className="text-muted-foreground">Granted:</span> {patent.grantDate}</p>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm space-y-1">
                          <p className="font-medium">{patent.applicant}</p>
                          {patent.collaborator && (
                            <p className="text-muted-foreground">with {patent.collaborator}</p>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={patent.techTransferred ? "success" : "secondary"}>
                          {patent.techTransferred ? "Yes" : "No"}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default PatentsSection;