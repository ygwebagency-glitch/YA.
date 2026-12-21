import "server-only";

export function createInquiryConfirmation(
  name: string,
  reference: string
) {
  return {
    subject: "Your inquiry has been received | YA. Studio",
    text: [
      `Hello ${name},`,
      "",
      "Thank you for getting in touch.",
      "",
      "Your inquiry has been received successfully.",
      "I will review your requirements and get back to you.",
      "",
      `Inquiry reference: ${reference}`,
      "",
      "Kind regards,",
      "Yousaf Abbas",
      "YA. Studio",
    ].join("\n"),
  };
}

export function createClientReply(
  subject: string,
  message: string
) {
  return {
    subject: `Re: ${subject}`
      .replace(/[\r\n]/g, " ")
      .slice(0, 200),
    text: [
      message,
      "",
      "Kind regards,",
      "Yousaf Abbas",
      "YA. Studio",
    ].join("\n"),
  };
}