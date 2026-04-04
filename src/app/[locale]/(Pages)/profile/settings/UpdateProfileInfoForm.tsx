"use client";
import { InputComponent } from "@/components/shared/Form";
import UploadImage from "@/components/shared/Form/UploadImage";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { actionUpdateInfo } from "@/server/profile";
import { TUpdateInfoSchema, updateInfoSchema } from "@/validation/profile";
import { zodResolver } from "@hookform/resolvers/zod";
import { Session } from "next-auth";
import { useSession } from "next-auth/react";
import { useTranslations } from "next-intl";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const UpdateProfileInfoForm = ({ user }: { user: Session["user"] }) => {
  const t = useTranslations("forms");
  const [isPending, startTransition] = useTransition();
  const { update } = useSession();

  const form = useForm({
    resolver: zodResolver(updateInfoSchema),
    defaultValues: {
      image: user.image ?? null,
      name: user.name ?? "",
      phone: user.phone ?? "",
    },
  });

  const onSubmit = (data: TUpdateInfoSchema) => {
    startTransition(async () => {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        if (value !== undefined && value !== null && key !== "image") {
          formData.append(key, String(value));
        } else {
          if (data.image instanceof File) {
            formData.append("image", data.image);
          }
        }
      });
      const res = await actionUpdateInfo(formData, user.id);
      if (res.success) {
        toast.success(t(res.message));
        await update({
          user: {
            name: res.user?.name,
            phone: res.user?.phone,
            image: res.user?.image,
          },
        });
      } else {
        toast.error(t(res.message));
      }
    });
  };
  return (
    <Form {...form}>
      <form className="grid gap-6" onSubmit={form.handleSubmit(onSubmit)}>
        <UploadImage
          control={form.control}
          name="image"
          label="Upload Image"
          userImage={user.image}
        />
        <InputComponent
          control={form.control}
          name="name"
          label={t("labels.name")}
        />
        <InputComponent
          control={form.control}
          name="phone"
          label={t("labels.phone")}
          type="tel"
        />
        <Button
          size={"lg"}
          type="submit"
          className="mt-6 text-xl font-medium"
          disabled={isPending}
        >
          {t(isPending ? "messages.loading" : "actions.save")}
        </Button>
      </form>
    </Form>
  );
};

export default UpdateProfileInfoForm;
