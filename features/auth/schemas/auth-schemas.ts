import z from "zod";

export const signUpFormSchema = z.object({
  name: z.string("Name is required").min(1, "Name is required"),
  lastname: z.string("Lastname is required").min(1, "Lastname is required"),
  email: z.email("Invalid email").min(1, "Email is required"),
  username: z.string().min(1, "Username is required"),
  image: z.url("Invalid image URL").optional(),
  phone: z.string().optional().nullable(),
  password: z.string().min(8, "Password must be at least 8 characters"),
});
