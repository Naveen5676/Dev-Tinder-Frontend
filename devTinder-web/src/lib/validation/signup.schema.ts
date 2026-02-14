import { z } from "zod";

export const signupSchema = z
  .object({
    firstName: z
      .string()
      .min(3, "First name must be at least 3 characters long"),
    lastName: z.string().min(3, "Last name must be at least 3 characters long"),
    email: z.string().email("Invalid email address"),
    password: z
      .string()
      .min(8, { message: "Password should have minimum length of 8" })
      .max(15, "Password is too long")
      .regex(/^(?=.*[A-Z]).{8,}$/, {
        message:
          "Should Contain at least one uppercase letter and have a minimum length of 8 characters.",
      }),
    confirmPassword: z
      .string()
      .min(8, { message: "Password should have minimum length of 8" })
      .max(15, "Password is too long")
      .regex(/^(?=.*[A-Z]).{8,}$/, {
        message:
          "Should Contain at least one uppercase letter and have a minimum length of 8 characters.",
      }),
  })
  .refine(
    (data) => {
      return data.password === data.confirmPassword;
    },
    {
      message: "Passwords do not match",
      path: ["confirmPassword"],
    },
  );

export type signupSchema = z.infer<typeof signupSchema>;
