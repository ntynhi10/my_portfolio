import staffing from "./hr-staffing-screen.webp";
import functions from "./hr-function-structure.webp";
import approval from "./hr-approval-activity.webp";
import success from "./freshlens-success.webp";
import warning from "./freshlens-quality-warning.webp";
import unsupported from "./freshlens-out-of-scope.webp";
import useCases from "./hotel-d2-use-cases.webp";
import dataModel from "./hotel-d2-data-model.webp";
import sequence from "./hotel-d2-booking-sequence.webp";

// Static imports give each preview a versioned URL that browsers can cache.
export const previews: Record<string, string> = {
  "/images/hr-staffing-screen-detail.webp": staffing.src,
  "/images/hr-function-structure.webp": functions.src,
  "/images/hr-approval-activity-detail.webp": approval.src,
  "/images/freshlens-success-detail.webp": success.src,
  "/images/freshlens-quality-warning-detail.webp": warning.src,
  "/images/freshlens-out-of-scope-detail.webp": unsupported.src,
  "/images/hotel-d2-use-cases.webp": useCases.src,
  "/images/hotel-d2-data-model.webp": dataModel.src,
  "/images/hotel-d2-booking-sequence.webp": sequence.src,
};
