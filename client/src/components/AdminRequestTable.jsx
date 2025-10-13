import { useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "./StatusBadge";
import { Eye, Check, X, Upload } from "lucide-react";

export function AdminRequestTable({ requests, onView, onApprove, onReject, onUpload }) {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Request ID</TableHead>
            <TableHead>Student</TableHead>
            <TableHead>Document Type</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Request Date</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {requests.map((request) => (
            <TableRow key={request.id} className="hover-elevate" data-testid={`row-request-${request.id}`}>
              <TableCell className="font-mono text-xs">{request.id}</TableCell>
              <TableCell>{request.studentName}</TableCell>
              <TableCell>{request.documentType}</TableCell>
              <TableCell>
                <StatusBadge status={request.status} />
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">{request.requestDate}</TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onView && onView(request)}
                    data-testid={`button-view-${request.id}`}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                  {request.status === "Pending" && (
                    <>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onApprove && onApprove(request)}
                        data-testid={`button-approve-${request.id}`}
                      >
                        <Check className="h-4 w-4 text-green-600" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onReject && onReject(request)}
                        data-testid={`button-reject-${request.id}`}
                      >
                        <X className="h-4 w-4 text-red-600" />
                      </Button>
                    </>
                  )}
                  {request.status === "Approved" && !request.issuedDocLink && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onUpload && onUpload(request)}
                      data-testid={`button-upload-${request.id}`}
                    >
                      <Upload className="h-4 w-4 text-blue-600" />
                    </Button>
                  )}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
