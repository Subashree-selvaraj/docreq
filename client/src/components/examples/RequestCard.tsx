import { RequestCard } from "../RequestCard";

export default function RequestCardExample() {
  return (
    <div className="grid gap-4 p-4 md:grid-cols-2 lg:grid-cols-3 max-w-6xl">
      <RequestCard
        id="REQ-001"
        documentType="Bonafide Certificate"
        status="Pending"
        requestDate="2025-01-10"
        reason="Required for bank account opening"
        onClick={() => console.log('Card clicked')}
      />
      <RequestCard
        id="REQ-002"
        documentType="Transcript"
        status="Approved"
        requestDate="2025-01-08"
        reason="University application abroad"
        remarks="Approved. Document will be ready in 2 days."
        onClick={() => console.log('Card clicked')}
      />
      <RequestCard
        id="REQ-003"
        documentType="Migration Certificate"
        status="Completed"
        requestDate="2025-01-05"
        reason="Transfer to another university"
        remarks="Document issued successfully"
        issuedDocLink="https://example.com/doc.pdf"
        onClick={() => console.log('Card clicked')}
      />
    </div>
  );
}
