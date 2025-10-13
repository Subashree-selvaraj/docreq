import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

const documentTypes = [
  { value: "bonafide", label: "Bonafide Certificate" },
  { value: "transcript", label: "Transcript" },
  { value: "migration", label: "Migration Certificate" },
];

interface RequestFormProps {
  onSubmit?: (data: any) => void;
  onCancel?: () => void;
}

export function RequestForm({ onSubmit, onCancel }: RequestFormProps) {
  const [documentType, setDocumentType] = useState("");
  const [reason, setReason] = useState("");
  const [requiredDate, setRequiredDate] = useState<Date>();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', { documentType, reason, requiredDate });
    onSubmit?.({ documentType, reason, requiredDate });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-display">Request Document</CardTitle>
        <CardDescription>Fill in the details to request a new document</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="document-type">Document Type *</Label>
            <Select value={documentType} onValueChange={setDocumentType}>
              <SelectTrigger id="document-type" data-testid="select-document-type">
                <SelectValue placeholder="Select document type" />
              </SelectTrigger>
              <SelectContent>
                {documentTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="reason">Reason for Request *</Label>
            <Textarea
              id="reason"
              placeholder="Explain why you need this document..."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="resize-none min-h-24"
              data-testid="textarea-reason"
            />
          </div>

          <div className="space-y-2">
            <Label>Required Date *</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !requiredDate && "text-muted-foreground"
                  )}
                  data-testid="button-date-picker"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {requiredDate ? format(requiredDate, "PPP") : "Pick a date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={requiredDate}
                  onSelect={setRequiredDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1" data-testid="button-submit-request">
              Submit Request
            </Button>
            {onCancel && (
              <Button type="button" variant="outline" onClick={onCancel} data-testid="button-cancel">
                Cancel
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
