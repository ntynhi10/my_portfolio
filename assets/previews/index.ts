import staffing from "./hr-staffing-screen.webp";
import functions from "./hr-function-structure.webp";
import approval from "./hr-approval-activity.webp";
import success from "./freshlens-success.webp";
import warning from "./freshlens-quality-warning.webp";
import unsupported from "./freshlens-out-of-scope.webp";
import useCases from "./hotel-d2-use-cases.webp";
import dataModel from "./hotel-d2-data-model.webp";
import sequence from "./hotel-d2-booking-sequence.webp";
import inline from "./inline.json";

// The 112px WebP travels with the HTML while the versioned image loads.
function preview(src: string, file: keyof typeof inline) {
  return { src, inlineSrc: `data:image/webp;base64,${inline[file]}` as const };
}

export const previews: Record<string, ReturnType<typeof preview>> = {
  "/images/hr-staffing-screen-detail.webp": preview(staffing.src, "hr-staffing-screen.webp"),
  "/images/hr-function-structure.webp": preview(functions.src, "hr-function-structure.webp"),
  "/images/hr-approval-activity-detail.webp": preview(approval.src, "hr-approval-activity.webp"),
  "/images/freshlens-success-detail.webp": preview(success.src, "freshlens-success.webp"),
  "/images/freshlens-quality-warning-detail.webp": preview(warning.src, "freshlens-quality-warning.webp"),
  "/images/freshlens-out-of-scope-detail.webp": preview(unsupported.src, "freshlens-out-of-scope.webp"),
  "/images/hotel-d2-use-cases.webp": preview(useCases.src, "hotel-d2-use-cases.webp"),
  "/images/hotel-d2-data-model.webp": preview(dataModel.src, "hotel-d2-data-model.webp"),
  "/images/hotel-d2-booking-sequence.webp": preview(sequence.src, "hotel-d2-booking-sequence.webp"),
};
