import { Building2, DollarSign, Handshake, Plus, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const CommercializationSection = () => {
  const commercializations = [
    {
      id: 1,
      technology: "IoT Agricultural Monitoring Node",
      linkedPatent: "IN202311002343",
      licensee: "AgroTech Solutions Pvt Ltd",
      yearOfLicensing: 2024,
      revenueGenerated: 200000,
      type: "Licensing",
      status: "Active",
    },
    {
      id: 2,
      technology: "Smart Grid Communication Protocol",
      linkedPatent: "US17/892,456",
      licensee: "GridNet Technologies Inc.",
      yearOfLicensing: 2023,
      revenueGenerated: 450000,
      type: "Joint Venture",
      status: "Active",
    },
    {
      id: 3,
      technology: "Blockchain Security Framework",
      linkedPatent: null,
      licensee: "SecureChain Corp",
      yearOfLicensing: 2023,
      revenueGenerated: 120000,
      type: "Direct Sale",
      status: "Completed",
    },
  ];

  const totalRevenue = commercializations.reduce((sum, item) => sum + item.revenueGenerated, 0);

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Licensing": return "primary";
      case "Joint Venture": return "accent";
      case "Direct Sale": return "success";
      default: return "secondary";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active": return "success";
      case "Completed": return "secondary";
      case "Pending": return "warning";
      default: return "secondary";
    }
  };

  return (
    <section id="commercialization" className="py-16">
      <div className="container">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold mb-2">Commercialization & Tech Transfer</h2>
            <p className="text-muted-foreground">Track technology licensing, transfers, and revenue generation</p>
          </div>
          <Button variant="success" className="gap-2 mt-4 sm:mt-0">
            <Plus className="h-4 w-4" />
            Add Commercialization
          </Button>
        </div>

        {/* Revenue Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Revenue</p>
                  <p className="text-2xl font-bold text-success">₹{(totalRevenue / 100000).toFixed(1)}L</p>
                </div>
                <DollarSign className="h-8 w-8 text-success" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Active Deals</p>
                  <p className="text-3xl font-bold text-primary">
                    {commercializations.filter(c => c.status === "Active").length}
                  </p>
                </div>
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Partners</p>
                  <p className="text-3xl font-bold text-accent">
                    {new Set(commercializations.map(c => c.licensee)).size}
                  </p>
                </div>
                <Handshake className="h-8 w-8 text-accent" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">This Year</p>
                  <p className="text-3xl font-bold text-warning">
                    {commercializations.filter(c => c.yearOfLicensing === 2024).length}
                  </p>
                </div>
                <Building2 className="h-8 w-8 text-warning" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Commercialization Table */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Technology Commercialization Portfolio</span>
              <Badge variant="success" className="text-sm">
                Total Revenue: ₹{(totalRevenue / 100000).toFixed(1)}L
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Technology</TableHead>
                    <TableHead>Licensee/Partner</TableHead>
                    <TableHead>Year & Type</TableHead>
                    <TableHead>Revenue</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {commercializations.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <div className="space-y-1">
                          <p className="font-medium text-sm leading-tight">{item.technology}</p>
                          {item.linkedPatent && (
                            <p className="text-xs text-muted-foreground">
                              Linked Patent: {item.linkedPatent}
                            </p>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Building2 className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">{item.licensee}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-2">
                          <Badge variant="outline">{item.yearOfLicensing}</Badge>
                          <Badge variant={getTypeColor(item.type) as any} className="block w-fit">
                            {item.type}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-right">
                          <div className="text-lg font-bold text-success">
                            ₹{(item.revenueGenerated / 100000).toFixed(1)}L
                          </div>
                          <div className="text-xs text-muted-foreground">
                            ({item.revenueGenerated.toLocaleString()})
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getStatusColor(item.status) as any}>
                          {item.status}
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

export default CommercializationSection;