import type {
  PublicInquiryInput,
  InquiryReceipt,
} from "@/types/backend/inquiry";

export type InquiryClientResult =
  | {
      success: true;
      receipt: InquiryReceipt;
    }
  | {
      success: false;
      unavailable: boolean;
      message: string;
    };

export async function submitWebsiteInquiry(
  input: PublicInquiryInput
): Promise<InquiryClientResult> {
  try {
    const response = await fetch(
      "/api/v1/inquiries",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(input),
        cache: "no-store",
        signal: AbortSignal.timeout(20000),
      }
    );

    if (response.status === 503) {
      return {
        success: false,
        unavailable: true,
        message:
          "Online submission is unavailable. Please use the direct contact options.",
      };
    }

    if (!response.ok) {
      return {
        success: false,
        unavailable: false,
        message:
          "Your submission could not be confirmed. Please try again.",
      };
    }

    const result = await response.json();

    if (
      result.success !== true ||
      result.data?.status !== "RECEIVED" ||
      result.data?.reference !== input.requestId ||
      typeof result.data?.receivedAt !== "string" ||
      !Number.isFinite(Date.parse(result.data.receivedAt))
    ) {
      return {
        success: false,
        unavailable: false,
        message: "Inquiry receipt could not be verified.",
      };
    }

    return {
      success: true,
      receipt: {
        reference: result.data.reference,
        receivedAt: result.data.receivedAt,
        status: "RECEIVED",
      },
    };
  } catch {
    return {
      success: false,
      unavailable: false,
      message:
        "Submission could not be confirmed. Retry using the same submission reference.",
    };
  }
}