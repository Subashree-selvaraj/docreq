import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { AdminRequestTable } from "@/components/AdminRequestTable";
import { ApproveRejectModal } from "@/components/ApproveRejectModal";
import { RequestDetailsModal } from "@/components/RequestDetailsModal";
import { StatsCard } from "@/components/StatsCard";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { GraduationCap, Search, FileText, Clock, CheckCircle, XCircle, LogOut } from "lucide-react";
import { useLocation } from "wouter";

// TODO: remove mock data
const mockAdminRequests = [
  {
    id: "REQ-001",
    studentName: "John Doe",
    documentType: "Bonafide Certificate",
    status: "Pending",
    requestDate: "2025-01-10",
    reason: "Required for bank account opening",
  },
  {
    id: "REQ-002",
    studentName: "Jane Smith",
    documentType: "Transcript",
    status: "Approved",
    requestDate: "2025-01-08",
    reason: "University application abroad",
    remarks: "Approved. Document will be ready in 2 days.",
  },
  {
    id: "REQ-003",
    studentName: "Mike Johnson",
    documentType: "Migration Certificate",
    status: "Completed",
    requestDate: "2025-01-05",
    reason: "Transfer to another university",
    remarks: "Document issued successfully",
    issuedDocLink: "https://example.com/doc.pdf",
  },
  {
    id: "REQ-004",
    studentName: "Sarah Williams",
    documentType: "Bonafide Certificate",
    status: "Pending",
    requestDate: "2025-01-11",
    reason: "Internship application",
  },
  {
    id: "REQ-005",
    studentName: "David Brown",
    documentType: "Transcript",
    status: "Rejected",
    requestDate: "2025-01-09",
    reason: "Job application",
    remarks: "Dues not cleared",
  },
];

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const [requests, setRequests] = useState(mockAdminRequests);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showActionModal, setShowActionModal] = useState(false);
  const [actionType, setActionType] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const handleView = (request) => {
    setSelectedRequest(request);
    setShowDetailsModal(true);
  };

  const handleApprove = (request) => {
    setSelectedRequest(request);
    setActionType("approve");
    setShowActionModal(true);
  };

  const handleReject = (request) => {
    setSelectedRequest(request);
    setActionType("reject");
    setShowActionModal(true);
  };

  const handleConfirmAction = (request, remarks) => {
    console.log(`${actionType} request ${request.id} with remarks:`, remarks);
    // TODO: Update request status in real implementation
    const newStatus = actionType === "approve" ? "Approved" : "Rejected";
    setRequests(prev => 
      prev.map(r => r.id === request.id ? { ...r, status: newStatus, remarks } : r)
    );
  };

  const handleLogout = () => {
    console.log('Logout');
    setLocation("/");
  };

  // Filter requests
  const filteredRequests = requests.filter(request => {
    const matchesSearch = request.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         request.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || request.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Calculate stats
  const stats = {
    total: requests.length,
    pending: requests.filter(r => r.status === "Pending").length,
    approved: requests.filter(r => r.status === "Approved").length,
    rejected: requests.filter(r => r.status === "Rejected").length,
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
                <h1 className="text-xl font-display font-semibold">Admin Dashboard</h1>
                <p className="text-xs text-muted-foreground">Manage all document requests</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Button variant="ghost" size="icon" onClick={handleLogout} data-testid="button-admin-logout">
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          <div className="grid gap-4 md:grid-cols-4">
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
              title="Approved"
              value={stats.approved}
              icon={CheckCircle}
            />
            <StatsCard
              title="Rejected"
              value={stats.rejected}
              icon={XCircle}
            />
          </div>

          <div>
            <h2 className="text-2xl font-display font-semibold mb-4">All Requests</h2>
            
            <div className="flex gap-4 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by student name or request ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                  data-testid="input-search"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-48" data-testid="select-filter">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="Approved">Approved</SelectItem>
                  <SelectItem value="Rejected">Rejected</SelectItem>
                  <SelectItem value="Completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <AdminRequestTable
              requests={filteredRequests}
              onView={handleView}
              onApprove={handleApprove}
              onReject={handleReject}
            />
          </div>
        </div>
      </main>

      <RequestDetailsModal
        request={selectedRequest}
        open={showDetailsModal}
        onOpenChange={setShowDetailsModal}
      />

      <ApproveRejectModal
        request={selectedRequest}
        action={actionType}
        open={showActionModal}
        onOpenChange={setShowActionModal}
        onConfirm={handleConfirmAction}
      />
    </div>
  );
}
