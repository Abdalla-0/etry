"use client";

import { FormField, FormMessage } from "@/components/ui/form";
import { CameraIcon } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Control, FieldValues, Path } from "react-hook-form";

type UploadImageProps<T extends FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  label?: string;
  showImage?: boolean;
  currentImage?: string | null;
};

const UploadImage = <T extends FieldValues>({
  control,
  name,
  currentImage,
}: UploadImageProps<T>) => {
  const [filePreview, setFilePreview] = useState<string | null>(
    currentImage ?? null,
  );

  return (
    <div className="group mx-auto md:mx-0 relative size-50 overflow-hidden rounded-full element-center">
      {filePreview && (
        <Image
          src={filePreview}
          alt="Profile Image"
          width={100}
          height={100}
          className="object-cover size-50"
        />
      )}
      <div className="absolute inset-0 bg-gray-50/20 hover:bg-gray-200/10 element-center">
        <FormField
          control={control}
          name={name}
          render={({ field: { onChange } }) => (
            <div className="element-center flex-col gap-2">
              <label
                htmlFor={`${name}-upload`}
                className="border rounded-full size-50 element-center cursor-pointer"
              >
                <CameraIcon className="size-10 text-gray-400 group-hover:text-gray-500" />
              </label>
              <input
                type="file"
                accept="image/*"
                id={`${name}-upload`}
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;

                  onChange(file);
                  setFilePreview(URL.createObjectURL(file));
                }}
              />
              <FormMessage className="bg-black/85 p-2 text-center absolute bottom-4 w-full left-1/2 -translate-x-1/2 -translate-y-1/2" />
            </div>
          )}
        />
      </div>
    </div>
  );
};

export default UploadImage;
