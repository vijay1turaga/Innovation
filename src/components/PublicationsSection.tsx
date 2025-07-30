import { ExternalLink, Filter, Plus, Search } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const PublicationsSection = () => {
  const publications = [
    {
      id: 1,
      title: "Energy-Efficient Routing in IoT Networks using Machine Learning",
      journal: "IEEE Internet of Things Journal",
      year: 2024,
      sciIndexed: true,
      scopusIndexed: true,
      impactFactor: 10.23,
      volume: "Vol. 9, Issue 4",
      pages: "pp. 213–222",
      doi: "https://doi.org/10.1109/JIOT.2022.123456",
      citations: 24,
    },
    {
      id: 2,
      title: "Blockchain-based Security Framework for Smart Cities",
      journal: "IEEE Transactions on Smart Grid",
      year: 2023,
      sciIndexed: true,
      scopusIndexed: true,
      impactFactor: 8.96,
      volume: "Vol. 14, Issue 2",
      pages: "pp. 1245–1258",
      doi: "https://doi.org/10.1109/TSG.2023.789012",
      citations: 18,
    },
    {
      id: 3,
      title: "Quantum Computing Applications in Cryptography",
      journal: "Nature Communications",
      year: 2023,
      sciIndexed: true,
      scopusIndexed: true,
      impactFactor: 17.69,
      volume: "Vol. 14",
      pages: "Article 2567",
      doi: "https://doi.org/10.1038/s41467-023-38324-4",
      citations: 42,
    },
  ];

  return (
    <section id="publications" className="py-16">
      <div className="container">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold mb-2">Publications</h2>
            <p className="text-muted-foreground">Manage your research publications and track their impact</p>
          </div>
          <Button variant="premium" className="gap-2 mt-4 sm:mt-0">
            <Plus className="h-4 w-4" />
            Add Publication
          </Button>
        </div>

        {/* Filters and Search */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search publications..." className="pl-10" />
              </div>
              <Button variant="outline" className="gap-2">
                <Filter className="h-4 w-4" />
                Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Publications Table */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Recent Publications ({publications.length})</span>
              <div className="flex gap-2">
                <Badge variant="secondary">Total Citations: {publications.reduce((sum, pub) => sum + pub.citations, 0)}</Badge>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title & Journal</TableHead>
                    <TableHead>Year</TableHead>
                    <TableHead>Indexing</TableHead>
                    <TableHead>Impact</TableHead>
                    <TableHead>Citations</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {publications.map((pub) => (
                    <TableRow key={pub.id}>
                      <TableCell>
                        <div className="space-y-1">
                          <p className="font-medium text-sm leading-tight">{pub.title}</p>
                          <p className="text-sm text-muted-foreground">{pub.journal}</p>
                          <p className="text-xs text-muted-foreground">{pub.volume}, {pub.pages}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{pub.year}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col gap-1">
                          {pub.sciIndexed && <Badge variant="default" className="text-xs">SCI</Badge>}
                          {pub.scopusIndexed && <Badge variant="secondary" className="text-xs">Scopus</Badge>}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="success" className="text-xs">
                          IF: {pub.impactFactor}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="text-center">
                          <div className="text-lg font-bold text-primary">{pub.citations}</div>
                          <div className="text-xs text-muted-foreground">citations</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm" asChild>
                            <a href={pub.doi} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          </Button>
                        </div>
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

export default PublicationsSection;