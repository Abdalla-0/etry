"use server";
import prisma from "@/lib/prisma";
import { uploadImage } from "@/lib/uploadImage";
import { updateInfoSchema } from "@/validation/profile";

const actionUpdateInfo = async (formData: FormData, userId: string) => {
  try {
    const validation = updateInfoSchema.safeParse(
      Object.fromEntries(formData.entries()),
    );

    if (!validation.success) {
      return { success: false, message: validation.error.issues[0].message };
    }

    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) return { success: false, message: "messages.userNotFound" };

    const imageFile = formData.get("image") as File | null;

    let imageUrl;

    if (imageFile && imageFile.size > 0) {
      imageUrl = await uploadImage({
        file: imageFile as File,
        folder: "users",
        publicId: userId,
      });
    }

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        name: validation.data.name,
        phone: validation.data.phone,
        ...(imageUrl && { image: imageUrl }),
      },
    });
    return {
      success: true,
      message: "messages.successUpdateProfile",
      user: {
        name: updatedUser.name,
        phone: updatedUser.phone,
        image: updatedUser.image,
      },
    };
  } catch (error) {
    console.log(error);
    return { success: false, message: "messages.error" };
  }
};

export default actionUpdateInfo;
