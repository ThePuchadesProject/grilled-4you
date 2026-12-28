"use server";

import {
  deleteImageFromCloudinary,
  uploadImageToCloudinary,
} from "@/src/lib/cloudinary";
import { prisma } from "@/src/lib/prisma";
import { ProductFormSchema } from "@/src/schema";
import { revalidatePath } from "next/cache";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB

export async function createProduct(formData: FormData) {
  const data = {
    name: formData.get("name"),
    price: formData.get("price"),
    categoryId: formData.get("categoryId"),
  };

  const result = ProductFormSchema.safeParse(data);
  if (!result.success) {
    return {
      errors: result.error.issues,
    };
  }

  const imageFile = formData.get("imageFile");
  if (!(imageFile instanceof File) || imageFile.size === 0) {
    return {
      errors: [{ message: "The image is mandatory" }],
    };
  }

  if (!imageFile.type.startsWith("image/")) {
    return {
      errors: [{ message: "The selected file must be an image" }],
    };
  }

  if (imageFile.size > MAX_IMAGE_SIZE) {
    return {
      errors: [{ message: "The image must be smaller than 5MB" }],
    };
  }

  let uploadedImageUrl = "";

  try {
    uploadedImageUrl = await uploadImageToCloudinary(imageFile);

    await prisma.product.create({
      data: {
        ...result.data,
        image: uploadedImageUrl,
      },
    });

    // Revalidamos catálogo admin y menú del kiosco
    revalidatePath("/admin/products");
    revalidatePath("/order", "layout");
  } catch (error) {
    // Si falla la BD tras subir la foto, la borramos para no dejar huérfanas
    if (uploadedImageUrl) {
      await deleteImageFromCloudinary(uploadedImageUrl);
    }
    console.log(error);
    return {
      errors: [{ message: "Error creating the product. Please try again." }],
    };
  }
}
