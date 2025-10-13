import { RequestForm } from "../RequestForm";

export default function RequestFormExample() {
  return (
    <div className="max-w-2xl p-4">
      <RequestForm 
        onSubmit={(data) => console.log('Request submitted:', data)}
        onCancel={() => console.log('Cancelled')}
      />
    </div>
  );
}
