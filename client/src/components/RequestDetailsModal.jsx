import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { StatusBadge } from "./StatusBadge";
import { Button } from "@/components/ui/button";
import { Download, Calendar, FileText } from "lucide-react";

export function RequestDetailsModal({ request, open, onOpenChange }) {
  if (!request) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <DialogTitle className="text-2xl font-display">{request.documentType}</DialogTitle>
              <DialogDescription className="text-xs font-mono mt-1">
                Request ID: {request.id}
              </DialogDescription>
            </div>
            <StatusBadge status={request.status} />
          </div>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <div className="flex items-center text-sm text-muted-foreground">
                <Calendar className="mr-2 h-4 w-4" />
                Request Date
              </div>
              <p className="text-sm font-medium">{request.requestDate}</p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center text-sm text-muted-foreground">
                <FileText className="mr-2 h-4 w-4" />
                Required Date
              </div>
              <p className="text-sm font-medium">{request.requiredDate || "Not specified"}</p>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-medium">Reason for Request</h4>
            <p className="text-sm text-muted-foreground">{request.reason}</p>
          </div>

          {request.remarks && (
            <div className="space-y-2 p-4 bg-muted/50 rounded-md">
              <h4 className="text-sm font-medium">Admin Remarks</h4>
              <p className="text-sm text-muted-foreground">{request.remarks}</p>
            </div>
          )}

          {request.issuedDocLink && request.status === "Completed" && (
            <Button 
              className="w-full" 
              onClick={() => console.log('Download:', request.issuedDocLink)}
              data-testid="button-download-modal"
            >
              <Download className="mr-2 h-4 w-4" />
              Download Document
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
