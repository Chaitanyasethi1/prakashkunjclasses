import { z } from "zod";

export function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
}

const indianMobileSchema = z
  .string()
  .trim()
  .transform(normalizeIndianPhone)
  .refine((d) => /^[6-9]\d{9}$/.test(d), {
    message: "Please enter a valid 10-digit Indian mobile number.",
  });

const optionalEmailSchema = z
  .string()
  .trim()
  .max(120, "Email is too long.")
  .refine((val) => val === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), {
    message: "Please enter a valid email address.",
  });

export const writeToUsSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(80, "Name cannot exceed 80 characters."),
  phone: indianMobileSchema,
  email: optionalEmailSchema,
  className: z.string().trim().min(1, "Please select a class.").max(40),
  subject: z
    .string()
    .trim()
    .min(2, "Please pick or type what your query is about.")
    .max(80, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(8, "Please write at least a short message (8+ characters).")
    .max(1500, "Message cannot exceed 1500 characters."),
  consent: z.boolean().refine((v) => v === true, {
    message: "Please confirm we may contact you regarding this query.",
  }),
  // Hidden honeypot — real users leave this empty
  website: z.string().max(0).optional(),
});

export type WriteToUsInput = z.input<typeof writeToUsSchema>;
export type WriteToUsData = z.output<typeof writeToUsSchema>;

export const registrationStep1Schema = z.object({
  studentName: z
    .string()
    .trim()
    .min(2, "Please enter the student's full name.")
    .max(80, "Name cannot exceed 80 characters."),
  dob: z
    .string()
    .trim()
    .min(1, "Please select the student's date of birth.")
    .refine(
      (val) => {
        const d = new Date(val);
        if (Number.isNaN(d.getTime())) return false;
        const year = d.getFullYear();
        return year >= 1995 && year <= new Date().getFullYear() - 5;
      },
      { message: "Please enter a valid date of birth." }
    ),
  className: z.string().trim().min(1, "Please select the student's class."),
  subjects: z
    .array(z.string().trim().min(1))
    .min(1, "Please choose at least one subject."),
  school: z
    .string()
    .trim()
    .min(2, "Please enter the school name.")
    .max(120, "School name is too long."),
  mode: z.enum(["online", "offline"], {
    message: "Please choose online or offline mode.",
  }),
});

export const registrationStep2Schema = z.object({
  parentName: z
    .string()
    .trim()
    .min(2, "Please enter parent / guardian name.")
    .max(80, "Name cannot exceed 80 characters."),
  parentPhone: indianMobileSchema,
  parentEmail: optionalEmailSchema,
  address: z
    .string()
    .trim()
    .min(6, "Please enter your locality / address.")
    .max(240, "Address cannot exceed 240 characters."),
});

export const registrationFullSchema = registrationStep1Schema
  .merge(registrationStep2Schema)
  .extend({
    parentalConsent: z.boolean().refine((v) => v === true, {
      message: "Parental / guardian consent is required to register.",
    }),
    website: z.string().max(0).optional(),
  });

export type RegistrationInput = z.input<typeof registrationFullSchema>;
export type RegistrationData = z.output<typeof registrationFullSchema>;

export const ADMISSION_TEST_CLASS_GROUPS = [
  "VI–VIII",
  "IX–X",
  "XI–XII Science",
  "XI–XII Commerce",
] as const;

export const admissionTestSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter the student's full name (at least 2 characters).")
    .max(80, "Name cannot exceed 80 characters."),
  phone: indianMobileSchema,
  classGroup: z.enum(ADMISSION_TEST_CLASS_GROUPS, {
    message: "Please select a class group.",
  }),
  mode: z.enum(["Online", "Offline"], {
    message: "Please choose Online or Offline mode.",
  }),
  pincode: z
    .string()
    .trim()
    .regex(/^[1-9]\d{5}$/, "Please enter a valid 6-digit Indian pincode."),
  testDate: z.string().trim().max(80).optional(),
  consent: z.boolean().refine((v) => v === true, {
    message: "Parent / guardian consent is required to book the test.",
  }),
  // Hidden honeypot — real users leave this empty
  website: z.string().max(0).optional(),
});

export type AdmissionTestInput = z.input<typeof admissionTestSchema>;
export type AdmissionTestData = z.output<typeof admissionTestSchema>;
