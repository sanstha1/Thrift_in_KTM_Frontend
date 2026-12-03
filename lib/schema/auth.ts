import z from "zod";

const nepalPhoneRegex = /^9[78]\d{8}$/;

export const registerFormSchema = z
  .object({
    name:z
      .string()
      .trim()
      .min(3,"Name must be at least 3 characters")
      .max(20, "Name must be at most 20 characters"),

    email:z
      .string()
      .trim()
      .email("Enter a valid email address")
      .max(30),

    phone:z
      .string()
      .trim()
      .regex(nepalPhoneRegex, "Enter a valid Nepali mobile number (98XXXXXXXX")
      .or(z.literal("")),

    password:z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(30, "Password must be atmost 30 characters")
      .regex(/[a-z]/, "Password needs a lowercase letter")
      .regex(/[A-Z]/, "Password needs an uppercase letter")
      .regex(/[0-9]/,"Password needs a number"),

    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword,{
    message:"Passwords do not match",
    path:["confirmPassword"],
});

export const loginFormSchema = z.object({
    email:z.string().trim().email("Enter a valid email address"),
    password:z.string().min(1,"Password is required"),
})

export type RegisterFormValues = z.infer<typeof registerFormSchema>;
export type LoginFormValues = z.infer<typeof loginFormSchema>;