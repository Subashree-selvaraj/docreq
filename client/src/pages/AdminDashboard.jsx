import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import { apiRequest, uploadFile } from "@/lib/api";
import { queryClient } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { AdminRequestTable } from "@/components/AdminRequestTable";
import { ApproveRejectModal } from "@/components/ApproveRejectModal";
import { RequestDetailsModal } from "@/components/RequestDetailsModal";
import { UploadDocumentModal } from "@/components/UploadDocumentModal";
import { StatsCard } from "@/components/StatsCard";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { GraduationCap, Search, FileText, Clock, CheckCircle, XCircle, LogOut } from "lucide-react";

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const { user, logout, loading: authLoading } = useAuth();
  const { toast } = useToast();
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showActionModal, setShowActionModal] = useState(false);
  const [actionType, setActionType] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showUploadModal, setShowUploadModal] = useState(false);

  // Redirect if not logged in or not admin
  useEffect(() => {
    if (!authLoading && (!user || user.role !== "admin")) {
      setLocation("/");
    }
  }, [user, authLoading, setLocation]);

  // Fetch requests
  const { data: requests = [], isLoading } = useQuery({
    queryKey: ["/api/requests"],
    enabled: !!user,
  });

  // Update request status mutation
  const updateStatusMutation = useMutation({
    mutationFn: ({ requestId, status, remarks }) =>
      apiRequest(`/api/requests/${requestId}/status`, {
        method: "PUT",
        body: JSON.stringify({ status, remarks }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/requests"] });
      toast({
        title: "Request updated",
        description: "The request status has been updated successfully.",
      });
    },
    onError: (error) => {
      toast({
        title: "Update failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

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
    const newStatus = actionType === "approve" ? "Approved" : "Rejected";
    updateStatusMutation.mutate({
      requestId: request.id,
      status: newStatus,
      remarks,
    });
  };

  const handleUploadDocument = async (request, file) => {
    try {
      await uploadFile(`/api/requests/${request.id}/upload`, file);
      queryClient.invalidateQueries({ queryKey: ["/api/requests"] });
      toast({
        title: "Document uploaded",
        description: "The document has been uploaded and marked as completed.",
      });
    } catch (error) {
      toast({
        title: "Upload failed",
        description: error.message,
        variant: "destructive",
      });
      throw error;
    }
  };

  const handleUploadClick = (request) => {
    setSelectedRequest(request);
    setShowUploadModal(true);
  };

  const handleLogout = () => {
    logout();
    setLocation("/");
  };

  if (authLoading || !user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="h-8 w-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // Filter requests
  const filteredRequests = requests.filter(request => {
    const matchesSearch = request.studentName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         request.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || request.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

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

            {isLoading ? (
              <div className="text-center py-12">
                <div className="h-8 w-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-muted-foreground">Loading requests...</p>
              </div>
            ) : filteredRequests.length === 0 ? (
              <div className="text-center py-12 border rounded-md">
                <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No requests found</h3>
                <p className="text-muted-foreground">
                  {searchQuery || statusFilter !== "all" ? "Try adjusting your filters" : "No requests have been submitted yet"}
                </p>
              </div>
            ) : (
              <AdminRequestTable
                requests={filteredRequests.map(req => ({
                  ...req,
                  requestDate: new Date(req.createdAt).toLocaleDateString(),
                }))}
                onView={handleView}
                onApprove={handleApprove}
                onReject={handleReject}
                onUpload={handleUploadClick}
              />
            )}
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

      <UploadDocumentModal
        request={selectedRequest}
        open={showUploadModal}
        onOpenChange={setShowUploadModal}
        onUpload={handleUploadDocument}
      />
    </div>
  );
}
