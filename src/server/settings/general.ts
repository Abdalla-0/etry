"use server";

import { Routes } from "@/constants/enums";
import prisma from "@/lib/prisma";
import {
  generalSettingsSchema,
  TGeneralSettingsSchema,
} from "@/validation/settings";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "../server-utils";
import { uploadImage } from "@/lib/uploadImage";

export async function actionUpdateGeneralSettings(formData: FormData) {
  try {
    await requireAdmin();

    const locale = formData.get("locale") as string;
    const contactEmail = formData.get("contactEmail") as string;
    const contactPhone = formData.get("contactPhone") as string;
    const isMaintenanceMode = formData.get("isMaintenanceMode") === "true";
    const logoFile = formData.get("logoUrl") as File | null;
    const faviconFile = formData.get("faviconUrl") as File | null;
    const translations = formData.get("translations") as string;

    const rawData = {
      contactEmail,
      contactPhone,
      logoUrl: logoFile,
      faviconUrl: faviconFile,
      isMaintenanceMode,
      translations: JSON.parse(translations),
    };

    // 1. Validation of the data
    const validatedData = generalSettingsSchema.safeParse(rawData);
    if (!validatedData.success) {
      return { success: false, message: validatedData.error.issues[0].message };
    }

    let logoUrl: string | undefined;
    let faviconUrl: string | undefined;

    if (logoFile && logoFile.size > 0) {
      logoUrl = await uploadImage({
        file: logoFile,
        folder: "logos",
        publicId: "logo",
      });
    }

    if (faviconFile && faviconFile.size > 0) {
      faviconUrl = await uploadImage({
        file: faviconFile,
        folder: "logos",
        publicId: "favicon",
      });
    }

    // 2. Using Upsert: Update record number 1 or create it for the first time
    await prisma.siteSettings.upsert({
      where: { id: 1 },
      update: {
        contactEmail: validatedData.data.contactEmail,
        contactPhone: validatedData.data.contactPhone,
        isMaintenanceMode: validatedData.data.isMaintenanceMode,
        ...(logoUrl && { logoUrl }),
        ...(faviconUrl && { faviconUrl }),
        settingTranslations: {
          deleteMany: {
            language: locale,
          },
          create: validatedData.data.translations.map((tr) => ({
            language: locale,
            siteName: tr.siteName,
            siteDescription: tr.siteDescription,
          })),
        },
      },
      create: {
        id: 1,
        contactEmail: validatedData.data.contactEmail,
        contactPhone: validatedData.data.contactPhone,
        isMaintenanceMode: validatedData.data.isMaintenanceMode,
        logoUrl: logoUrl || "",
        faviconUrl: faviconUrl || "",
        settingTranslations: {
          create: validatedData.data.translations.map((tr) => ({
            language: locale,
            siteName: tr.siteName,
            siteDescription: tr.siteDescription,
          })),
        },
      },
    });

    revalidatePath(Routes.ADMIN_SETTINGS);
    return { success: true, message: "shared.messages.generalSettingsUpdated" };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "shared.messages.error",
    };
  }
}

export async function actionGetGeneralSettings(locale: string) {
  try {
    await requireAdmin();
    const settings = await prisma.siteSettings.findFirst({
      include: {
        settingTranslations: {
          where: { language: locale },
        },
      },
    });

    if (!settings) return { success: true, data: undefined };
    const formattedData: TGeneralSettingsSchema = {
      contactEmail: settings.contactEmail,
      contactPhone: settings.contactPhone,
      isMaintenanceMode: settings.isMaintenanceMode,
      logoUrl: settings.logoUrl || undefined,
      faviconUrl: settings.faviconUrl || undefined,
      translations: [
        {
          language: locale,
          siteName: settings.settingTranslations[0]?.siteName || "",
          siteDescription:
            settings.settingTranslations[0]?.siteDescription || "",
        },
      ],
    };
    return { success: true, data: formattedData };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "",
    };
  }
}
