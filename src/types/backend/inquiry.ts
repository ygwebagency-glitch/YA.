export interface InquiryIdentity {
  name: string;
  email: string;
  company?: string;
}

export interface QuickInquiryInput
  extends InquiryIdentity {
  kind: "message";
  requestId: string;
  message: string;
}

export interface ProjectInquiryInput
  extends InquiryIdentity {
  kind: "project";
  requestId: string;
  service: string;
  budget: string;
  timeline: string;
  requirements: string;
  website?: string;
}

export type PublicInquiryInput =
  | QuickInquiryInput
  | ProjectInquiryInput;

export interface InquiryReceipt {
  reference: string;
  receivedAt: string;
  status: "RECEIVED";
}

export type InquirySubmissionState =
  | "idle"
  | "submitting"
  | "received"
  | "unavailable"
  | "error";