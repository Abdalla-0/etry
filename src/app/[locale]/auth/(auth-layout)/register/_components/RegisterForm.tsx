"use client";
import { InputComponent } from "@/components/shared/Form";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { Routes } from "@/constants/enums";
import { useRouter } from "@/i18n/navigation";
import { actionRegister } from "@/server/auth";
import { registerSchema, TRegisterSchema } from "@/validation/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import SocialProviders from "../../_components/SocialProviders";

const RegisterForm = () => {
  const t = useTranslations("auth");
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const form = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = (data: TRegisterSchema) => {
    startTransition(async () => {
      const res = await actionRegister(data);
      if (res.success) {
        toast.success(t(res.message));
        form.reset();
      } else {
        toast.error(t(res.message));
      }
    });

    router.push(Routes.LOGIN);
  };

  return (
    <Form {...form}>
      <form className="grid gap-6" onSubmit={form.handleSubmit(onSubmit)}>
        <InputComponent
          control={form.control}
          name="name"
          label={t("fields.name.label")}
        />
        <InputComponent
          control={form.control}
          name="email"
          label={t("fields.email.label")}
          type="email"
        />
        <InputComponent
          control={form.control}
          name="phone"
          label={t("fields.phone.label")}
          type="tel"
        />
        <InputComponent
          control={form.control}
          name="password"
          label={t("fields.password.label")}
          type="password"
        />
        <InputComponent
          control={form.control}
          name="confirmPassword"
          label={t("fields.confirmPassword.label")}
          type="password"
        />
        <Button
          size={"lg"}
          type="submit"
          className="mt-6 text-xl font-medium"
          disabled={isPending}
        >
          {isPending ? t("messages.loading") : t("registerPage.submit")}
        </Button>
        <SocialProviders />
      </form>
    </Form>
  );
};

export default RegisterForm;
