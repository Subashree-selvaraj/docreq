import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { RequestCard } from "@/components/RequestCard";
import { RequestForm } from "@/components/RequestForm";
import { RequestDetailsModal } from "@/components/RequestDetailsModal";
import { StatsCard } from "@/components/StatsCard";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { GraduationCap, Plus, FileText, Clock, CheckCircle, LogOut } from "lucide-react";
import { useLocation } from "wouter";

// TODO: remove mock data
const mockRequests = [
  {
    id: "REQ-001",
    documentType: "Bonafide Certificate",
    status: "Pending",
    requestDate: "2025-01-10",
    requiredDate: "2025-01-20",
    reason: "Required for bank account opening",
  },
  {
    id: "REQ-002",
    documentType: "Transcript",
    status: "Approved",
    requestDate: "2025-01-08",
    requiredDate: "2025-01-25",
    reason: "University application abroad",
    remarks: "Approved. Document will be ready in 2 days.",
  },
  {
    id: "REQ-003",
    documentType: "Migration Certificate",
    status: "Completed",
    requestDate: "2025-01-05",
    requiredDate: "2025-01-15",
    reason: "Transfer to another university",
    remarks: "Document issued successfully",
    issuedDocLink: "https://example.com/doc.pdf",
  },
  {
    id: "REQ-004",
    documentType: "Bonafide Certificate",
    status: "Rejected",
    requestDate: "2025-01-03",
    requiredDate: "2025-01-10",
    reason: "Internship application",
    remarks: "Dues not cleared. Please clear your dues and reapply.",
  },
];

export default function StudentDashboard() {
  const [, setLocation] = useLocation();
  const [requests] = useState(mockRequests);
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  const handleRequestClick = (request) => {
    setSelectedRequest(request);
    setShowDetailsModal(true);
  };

  const handleNewRequest = (data) => {
    console.log('New request submitted:', data);
    setShowRequestForm(false);
  };

  const handleLogout = () => {
    console.log('Logout');
    setLocation("/");
  };

  // Calculate stats
  const stats = {
    total: requests.length,
    pending: requests.filter(r => r.status === "Pending").length,
    completed: requests.filter(r => r.status === "Completed").length,
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b sticky top-0 bg-background z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-md bg-primary flex items-center justify-center">
                <GraduationCap className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-display font-semibold">Student Dashboard</h1>
                <p className="text-xs text-muted-foreground">Welcome back, John Doe</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Button variant="ghost" size="icon" onClick={handleLogout} data-testid="button-logout">
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          <div className="grid gap-4 md:grid-cols-3">
            <StatsCard
              title="Total Requests"
              value={stats.total}
              icon={FileText}
            />
            <StatsCard
              title="Pending"
              value={stats.pending}
              icon={Clock}
            />
            <StatsCard
              title="Completed"
              value={stats.completed}
              icon={CheckCircle}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-display font-semibold">My Requests</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Track all your document requests
              </p>
            </div>
            <Button onClick={() => setShowRequestForm(true)} data-testid="button-new-request">
              <Plus className="mr-2 h-4 w-4" />
              New Request
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {requests.map((request) => (
              <RequestCard
                key={request.id}
                {...request}
                onClick={() => handleRequestClick(request)}
              />
            ))}
          </div>
        </div>
      </main>

      <Dialog open={showRequestForm} onOpenChange={setShowRequestForm}>
        <DialogContent className="max-w-2xl">
          <RequestForm
            onSubmit={handleNewRequest}
            onCancel={() => setShowRequestForm(false)}
          />
        </DialogContent>
      </Dialog>

      <RequestDetailsModal
        request={selectedRequest}
        open={showDetailsModal}
        onOpenChange={setShowDetailsModal}
      />
    </div>
  );
}
