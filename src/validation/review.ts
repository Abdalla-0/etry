import z from "zod";

export const reviewSchema = z.object({
  rating: z.number().min(1, "forms.validations.rating.required").max(5),
  comment: z.string().optional(),
});

export type TReview = z.infer<typeof reviewSchema>;
