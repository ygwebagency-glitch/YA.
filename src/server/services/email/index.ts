import "server-only";

export { deliverEmail } from "./resend.adapter";

export {
  createInquiryConfirmation,
  createClientReply,
} from "./email.templates";

export type {
  EmailDeliveryInput,
  EmailDeliveryResult,
} from "./email.types";