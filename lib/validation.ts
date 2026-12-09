import { z } from "zod";

const phoneField = z
  .string()
  .trim()
  .max(40)
  .refine((value) => value.replace(/\D/g, "").length >= 10, "Enter a 10-digit phone number");

export const AUDIT_TRADES = ["Roofing", "HVAC", "Plumbing", "Junk removal", "Other"] as const;

export const auditClaimSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(120),
  business: z.string().trim().min(1, "Business name is required").max(160),
  phone: phoneField,
  email: z.email("Enter a valid email address").max(160),
  listing: z.string().trim().max(500).optional(),
  trade: z.enum(AUDIT_TRADES),
  smsService: z.boolean().optional().default(false),
  smsMarketing: z.boolean().optional().default(false),
  page: z.string().trim().max(160).regex(/^\/(?!\/)/).optional().default("/book"),
  website: z.string().max(500).optional().default(""),
});

export type AuditClaim = z.infer<typeof auditClaimSchema>;

const bellaAnswer = z.string().trim().max(500);
export const bellaRequestSchema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("ask"),
    message: z.string().trim().min(1).max(600),
    page: z.string().max(160).regex(/^\/(?!\/)/).optional().default("/"),
  }),
  z.object({
    action: z.literal("audit"),
    page: z.string().max(160).regex(/^\/(?!\/)/).optional().default("/"),
    sessionId: z.uuid(),
    answers: z.object({
      businessType: bellaAnswer.optional(),
      timeSink: bellaAnswer.optional(),
      leadHandling: bellaAnswer.optional(),
      currentTools: bellaAnswer.optional(),
    }),
  }),
]);

export type BellaRequest = z.infer<typeof bellaRequestSchema>;

/** Validation result types */
type ValidationSuccess<T> = {
  success: true;
  data: T;
};

type ValidationError = {
  success: false;
  errors: Array<{ field: string; message: string }>;
};

type ValidationResult<T> = ValidationSuccess<T> | ValidationError;

/**
 * Validate request data against a Zod schema.
 * Returns typed data on success or structured errors on failure.
 */
export function validateRequest<T>(
  schema: z.ZodType<T>,
  data: unknown
): ValidationResult<T> {
  const result = schema.safeParse(data);

  if (result.success) {
    return { success: true, data: result.data };
  }

  const errors = result.error.issues.map((issue) => ({
    field: issue.path.join(".") || "root",
    message: issue.message,
  }));

  return { success: false, errors };
}

export const callbackSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(120),
  phone: phoneField,
  bestTime: z.enum(["Anytime", "Morning", "Afternoon", "Evening"]).optional().default("Anytime"),
  smsService: z.boolean().optional().default(false),
  smsMarketing: z.boolean().optional().default(false),
  website: z.string().max(500).optional().default(""),
});

export type CallbackRequest = z.infer<typeof callbackSchema>;
