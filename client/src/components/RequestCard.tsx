import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "./StatusBadge";
import { Button } from "@/components/ui/button";
import { Download, Eye } from "lucide-react";
import { cn } from "@/lib/utils";

type Status = "Pending" | "Approved" | "Rejected" | "Completed";

interface RequestCardProps {
  id: string;
  documentType: string;
  status: Status;
  requestDate: string;
  reason: string;
  remarks?: string;
  issuedDocLink?: string;
  onClick?: () => void;
}

export function RequestCard({
  id,
  documentType,
  status,
  requestDate,
  reason,
  remarks,
  issuedDocLink,
  onClick,
}: RequestCardProps) {
  return (
    <Card className={cn("hover-elevate cursor-pointer transition-all duration-200")} onClick={onClick} data-testid={`card-request-${id}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <CardTitle className="text-lg font-semibold">{documentType}</CardTitle>
            <CardDescription className="text-xs font-mono mt-1">ID: {id}</CardDescription>
          </div>
          <StatusBadge status={status} />
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div>
          <p className="text-xs text-muted-foreground mb-1">Reason</p>
          <p className="text-sm">{reason}</p>
        </div>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Requested: {requestDate}</span>
        </div>
        {remarks && (
          <div className="pt-2 border-t">
            <p className="text-xs text-muted-foreground mb-1">Admin Remarks</p>
            <p className="text-sm">{remarks}</p>
          </div>
        )}
        {issuedDocLink && status === "Completed" && (
          <Button 
            size="sm" 
            className="w-full mt-2" 
            onClick={(e) => {
              e.stopPropagation();
              console.log('Download document:', issuedDocLink);
            }}
            data-testid={`button-download-${id}`}
          >
            <Download className="w-4 h-4 mr-2" />
            Download Document
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
