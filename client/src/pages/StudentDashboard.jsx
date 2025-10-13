import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import { apiRequest } from "@/lib/api";
import { queryClient } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { RequestCard } from "@/components/RequestCard";
import { RequestForm } from "@/components/RequestForm";
import { RequestDetailsModal } from "@/components/RequestDetailsModal";
import { StatsCard } from "@/components/StatsCard";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { GraduationCap, Plus, FileText, Clock, CheckCircle, LogOut } from "lucide-react";

export default function StudentDashboard() {
  const [, setLocation] = useLocation();
  const { user, logout, loading: authLoading } = useAuth();
  const { toast } = useToast();
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  // Redirect if not logged in or not a student
  useEffect(() => {
    if (!authLoading && (!user || user.role !== "student")) {
      setLocation("/");
    }
  }, [user, authLoading, setLocation]);

  // Fetch requests
  const { data: requests = [], isLoading } = useQuery({
    queryKey: ["/api/requests"],
    enabled: !!user,
  });

  // Create request mutation
  const createRequestMutation = useMutation({
    mutationFn: (data) =>
      apiRequest("/api/requests", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/requests"] });
      setShowRequestForm(false);
      toast({
        title: "Request submitted",
        description: "Your document request has been submitted successfully.",
      });
    },
    onError: (error) => {
      toast({
        title: "Request failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleRequestClick = (request) => {
    setSelectedRequest(request);
    setShowDetailsModal(true);
  };

  const handleNewRequest = (data) => {
    createRequestMutation.mutate({
      documentType: data.documentType,
      reason: data.reason,
      requiredDate: data.requiredDate ? data.requiredDate.toISOString().split('T')[0] : null,
    });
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
                <p className="text-xs text-muted-foreground">Welcome back, {user.name}</p>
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

          {isLoading ? (
            <div className="text-center py-12">
              <div className="h-8 w-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading requests...</p>
            </div>
          ) : requests.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No requests yet</h3>
              <p className="text-muted-foreground mb-4">Create your first document request to get started</p>
              <Button onClick={() => setShowRequestForm(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Create Request
              </Button>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {requests.map((request) => (
                <RequestCard
                  key={request.id}
                  {...request}
                  requestDate={new Date(request.createdAt).toLocaleDateString()}
                  onClick={() => handleRequestClick(request)}
                />
              ))}
            </div>
          )}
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
