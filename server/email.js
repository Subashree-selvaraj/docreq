// Email notification service
// TODO: Set up email integration (SendGrid, Resend, or Gmail) using Replit connectors

export async function sendRequestCreatedEmail(user, request) {
  console.log(`[EMAIL] Request Created - To: ${user.email}`);
  console.log(`Subject: Document Request Submitted - ${request.id}`);
  console.log(`Body: Your request for ${request.documentType} has been submitted successfully.`);
  // TODO: Implement actual email sending when integration is set up
}

export async function sendRequestStatusEmail(user, request) {
  console.log(`[EMAIL] Request Status Update - To: ${user.email}`);
  console.log(`Subject: Document Request ${request.status} - ${request.id}`);
  
  let message = "";
  if (request.status === "Approved") {
    message = `Your request for ${request.documentType} has been approved. ${request.remarks || ''}`;
  } else if (request.status === "Rejected") {
    message = `Your request for ${request.documentType} has been rejected. Reason: ${request.remarks || 'Not specified'}`;
  } else if (request.status === "Completed") {
    message = `Your document is ready! You can download it from your dashboard.`;
  }
  
  console.log(`Body: ${message}`);
  // TODO: Implement actual email sending when integration is set up
}

export async function sendAdminNotificationEmail(request, student) {
  console.log(`[EMAIL] New Request - To: admin@college.edu`);
  console.log(`Subject: New Document Request - ${request.id}`);
  console.log(`Body: ${student.name} (${student.email}) has requested a ${request.documentType}.`);
  // TODO: Implement actual email sending when integration is set up
}
