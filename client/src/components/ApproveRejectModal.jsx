import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export function ApproveRejectModal({ request, action, open, onOpenChange, onConfirm }) {
  const [remarks, setRemarks] = useState("");

  const handleConfirm = () => {
    console.log(`${action} request with remarks:`, remarks);
    if (onConfirm) {
      onConfirm(request, remarks);
    }
    setRemarks("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="font-display">
            {action === "approve" ? "Approve" : "Reject"} Request
          </DialogTitle>
          <DialogDescription>
            {request && `${request.documentType} - ${request.id}`}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="remarks">Remarks</Label>
            <Textarea
              id="remarks"
              placeholder={`Add remarks for ${action === "approve" ? "approval" : "rejection"}...`}
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              className="resize-none min-h-24"
              data-testid="textarea-remarks"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} data-testid="button-cancel-modal">
            Cancel
          </Button>
          <Button
            onClick={handleConfirm}
            variant={action === "approve" ? "default" : "destructive"}
            data-testid={`button-confirm-${action}`}
          >
            {action === "approve" ? "Approve" : "Reject"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
