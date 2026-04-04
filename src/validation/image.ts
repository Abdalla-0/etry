import { ACCEPTED_IMAGE_TYPES, MAX_IMAGE_SIZE } from "@/constants/variables";
import z from "zod";

export const imageSchema = (isRequired: boolean = false) => {
  return z
    .union([z.string(), z.instanceof(File), z.null()])
    .refine(
      (val) => {
        if (isRequired && (val === null || val === undefined)) return false;
        return true;
      },
      { message: "forms.validations.image.required" },
    )
    .refine(
      (file) => {
        if (!file || typeof file === "string") return true;
        return file.size <= MAX_IMAGE_SIZE;
      },
      { message: "forms.validations.image.maxSize" },
    )
    .refine(
      (file) => {
        if (!file || typeof file === "string") return true;
        return ACCEPTED_IMAGE_TYPES.includes(file.type);
      },
      { message: "forms.validations.image.invalidType" },
    );
};


export type TImageSchema = z.infer<typeof imageSchema>;