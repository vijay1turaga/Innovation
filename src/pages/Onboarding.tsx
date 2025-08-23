import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";

interface Patent {
  patentNumber: string;
  title: string;
  inventors: string;
  assignees: string;
  filingDate?: string;
  priorityDate?: string;
  publicationDate?: string;
  grantDate?: string;
  abstract?: string;
  applicationNumber: string;
  status?: string;
  link: string;
}

const Onboarding = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    googleScholarLink: "",
    patents: [] as Patent[],
    commercialization: false,
    commercializationAmount: ""
  });

  const [newPatent, setNewPatent] = useState<Patent>({
    patentNumber: "",
    title: "",
    inventors: "",
    assignees: "",
    filingDate: "",
    priorityDate: "",
    publicationDate: "",
    grantDate: "",
    abstract: "",
    applicationNumber: "",
    status: "",
    link: ""
  });

  useEffect(() => {
    // Check if onboarding is already completed
    const onboardingComplete = localStorage.getItem("onboardingComplete");
    if (onboardingComplete) {
      navigate("/");
    }
  }, [navigate]);

const handleNextStep = async () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      // Save onboarding data
      const { dataService } = await import('@/services/dataService');
      
      // Save patents
      formData.patents.forEach(patent => {
        dataService.addPatent({
          title: patent.title,
          inventors: patent.inventors.split(',').map(i => i.trim()),
          type: 'Indian', // Default type
          applicationNumber: patent.applicationNumber,
          status: patent.status || 'Filed',
          filedDate: patent.filingDate || new Date().toISOString().split('T')[0],
          grantDate: patent.grantDate,
          applicant: patent.assignees,
          collaborator: '',
          techTransferred: false
        });
      });

      // Save commercialization data
      if (formData.commercialization && formData.commercializationAmount) {
        dataService.addCommercialization({
          technology: 'Research Commercialization',
          licensee: 'University Tech Transfer',
          yearOfLicensing: new Date().getFullYear(),
          revenueGenerated: parseInt(formData.commercializationAmount),
          type: 'Licensing',
          status: 'Active'
        });
      }

      // Complete onboarding
      localStorage.setItem("onboardingComplete", "true");
      window.location.href = "/";
    }
  };

  const handleAddPatent = () => {
    // Validate required fields
    if (
      !newPatent.patentNumber ||
      !newPatent.title ||
      !newPatent.inventors ||
      !newPatent.assignees ||
      !newPatent.applicationNumber ||
      !newPatent.link
    ) {
      toast({
        title: "Error",
        description: "Please fill all required patent fields",
        variant: "destructive"
      });
      return;
    }

    setFormData({
      ...formData,
      patents: [...formData.patents, newPatent]
    });
    setNewPatent({
      patentNumber: "",
      title: "",
      inventors: "",
      assignees: "",
      filingDate: "",
      priorityDate: "",
      publicationDate: "",
      grantDate: "",
      abstract: "",
      applicationNumber: "",
      status: "",
      link: ""
    });
  };

  const handleRemovePatent = (index: number) => {
    setFormData({
      ...formData,
      patents: formData.patents.filter((_, i) => i !== index)
    });
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="google-scholar">Google Scholar Link</Label>
              <Input
                id="google-scholar"
                type="url"
                placeholder="https://scholar.google.com/citations?user=..."
                value={formData.googleScholarLink}
                onChange={(e) => setFormData({...formData, googleScholarLink: e.target.value})}
                required
              />
            </div>
            <Button onClick={handleNextStep} className="w-full">Continue</Button>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Add Your Patents</Label>
              <div className="space-y-2">
                <div>
                  <Label htmlFor="patentNumber">Patent Number</Label>
                  <Input
                    id="patentNumber"
                    type="text"
                    placeholder="Enter patent number"
                    value={newPatent.patentNumber}
                    onChange={(e) => setNewPatent({...newPatent, patentNumber: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    type="text"
                    placeholder="Enter title"
                    value={newPatent.title}
                    onChange={(e) => setNewPatent({...newPatent, title: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="inventors">Inventor(s)</Label>
                  <Input
                    id="inventors"
                    type="text"
                    placeholder="Enter inventor(s)"
                    value={newPatent.inventors}
                    onChange={(e) => setNewPatent({...newPatent, inventors: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="assignees">Assignee(s)</Label>
                  <Input
                    id="assignees"
                    type="text"
                    placeholder="Enter assignee(s)"
                    value={newPatent.assignees}
                    onChange={(e) => setNewPatent({...newPatent, assignees: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="filingDate">Filing Date</Label>
                  <Input
                    id="filingDate"
                    type="date"
                    value={newPatent.filingDate}
                    onChange={(e) => setNewPatent({...newPatent, filingDate: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="priorityDate">Priority Date</Label>
                  <Input
                    id="priorityDate"
                    type="date"
                    value={newPatent.priorityDate}
                    onChange={(e) => setNewPatent({...newPatent, priorityDate: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="publicationDate">Publication Date</Label>
                  <Input
                    id="publicationDate"
                    type="date"
                    value={newPatent.publicationDate}
                    onChange={(e) => setNewPatent({...newPatent, publicationDate: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="grantDate">Grant Date</Label>
                  <Input
                    id="grantDate"
                    type="date"
                    value={newPatent.grantDate}
                    onChange={(e) => setNewPatent({...newPatent, grantDate: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="abstract">Abstract</Label>
                  <Textarea
                    id="abstract"
                    placeholder="Enter abstract"
                    value={newPatent.abstract}
                    onChange={(e) => setNewPatent({...newPatent, abstract: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="applicationNumber">Application/PCT Number</Label>
                  <Input
                    id="applicationNumber"
                    type="text"
                    placeholder="Enter application/PCT number"
                    value={newPatent.applicationNumber}
                    onChange={(e) => setNewPatent({...newPatent, applicationNumber: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="status">Status</Label>
                  <Input
                    id="status"
                    type="text"
                    placeholder="Enter status"
                    value={newPatent.status}
                    onChange={(e) => setNewPatent({...newPatent, status: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="link">Link</Label>
                  <Input
                    id="link"
                    type="url"
                    placeholder="Enter link"
                    value={newPatent.link}
                    onChange={(e) => setNewPatent({...newPatent, link: e.target.value})}
                    required
                  />
                </div>
                <Button onClick={handleAddPatent} type="button" className="mt-2">Add Patent</Button>
              </div>
            </div>
            
            {formData.patents.length > 0 && (
              <div className="space-y-2">
                <Label>Your Patents:</Label>
                <ul className="space-y-1">
                  {formData.patents.map((patent, index) => (
                    <li key={index} className="flex flex-col p-2 bg-muted rounded space-y-1">
                      <div><strong>Patent Number:</strong> {patent.patentNumber}</div>
                      <div><strong>Title:</strong> {patent.title}</div>
                      <div><strong>Inventor(s):</strong> {patent.inventors}</div>
                      <div><strong>Assignee(s):</strong> {patent.assignees}</div>
                      <div><strong>Filing Date:</strong> {patent.filingDate || "N/A"}</div>
                      <div><strong>Priority Date:</strong> {patent.priorityDate || "N/A"}</div>
                      <div><strong>Publication Date:</strong> {patent.publicationDate || "N/A"}</div>
                      <div><strong>Grant Date:</strong> {patent.grantDate || "N/A"}</div>
                      <div><strong>Abstract:</strong> {patent.abstract || "N/A"}</div>
                      <div><strong>Application/PCT Number:</strong> {patent.applicationNumber}</div>
                      <div><strong>Status:</strong> {patent.status || "N/A"}</div>
                      <div><strong>Link:</strong> <a href={patent.link} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">{patent.link}</a></div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemovePatent(index)}
                      >
                        Remove
                      </Button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            <Button onClick={handleNextStep} className="w-full">Continue</Button>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Commercialization</Label>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="commercialization"
                  checked={formData.commercialization}
                  onCheckedChange={(checked) => setFormData({...formData, commercialization: checked as boolean})}
                />
                <Label htmlFor="commercialization">Do you have commercialization?</Label>
              </div>
            </div>
            
            {formData.commercialization && (
              <div className="space-y-2">
                <Label htmlFor="amount">Commercialization Amount ($)</Label>
                <Input
                  id="amount"
                  type="number"
                  placeholder="Enter amount"
                  value={formData.commercializationAmount}
                  onChange={(e) => setFormData({...formData, commercializationAmount: e.target.value})}
                  required
                />
              </div>
            )}
            
            <Button onClick={handleNextStep} className="w-full">
              {formData.commercialization ? "Continue" : "Continue"}
            </Button>
          </div>
        );

      case 4:
        return (
          <div className="space-y-4">
            <div className="text-center">
              <h3 className="text-lg font-semibold mb-2">Setup Complete!</h3>
              <p className="text-muted-foreground mb-4">
                Your profile has been configured successfully.
              </p>
            </div>
            
            <Button onClick={handleNextStep} className="w-full">
              Go to Dashboard
            </Button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Complete Your Profile</CardTitle>
          <CardDescription>Step {currentStep} of 4</CardDescription>
        </CardHeader>
        <CardContent>
          {renderStep()}
        </CardContent>
      </Card>
    </div>
  );
};

export default Onboarding;
