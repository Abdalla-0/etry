import z from "zod";

export const reviewSchema = z.object({
  rating: z.number().min(1, "forms.validations.rating.required").max(5),
  comment: z.string().min(10, "forms.validations.comment.min").max(1000, "forms.validations.comment.max").optional(),
});

export type TReview = z.infer<typeof reviewSchema>;
