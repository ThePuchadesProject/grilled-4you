"use server";

import {
  deleteImageFromCloudinary,
  uploadImageToCloudinary,
} from "@/src/lib/cloudinary";
import { prisma } from "@/src/lib/prisma";
import { ProductFormSchema } from "@/src/schema";
import { revalidatePath } from "next/cache";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB

export async function updateProduct(formData: FormData, id: number) {
  if (!Number.isInteger(id) || id <= 0) {
    return {
      errors: [{ message: "Invalid product ID." }],
    };
  }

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

  const existingProduct = await prisma.product.findUnique({
    where: { id },
  });

  if (!existingProduct) {
    return {
      errors: [{ message: "Product not found." }],
    };
  }

  const imageFile = formData.get("imageFile");
  const hasNewImage = imageFile instanceof File && imageFile.size > 0;

  if (hasNewImage) {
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
  }

  let uploadedImageUrl = "";

  try {
    let finalImage = existingProduct.image;

    if (hasNewImage) {
      uploadedImageUrl = await uploadImageToCloudinary(imageFile);
      finalImage = uploadedImageUrl;
    }

    await prisma.product.update({
      where: { id },
      data: {
        ...result.data,
        image: finalImage,
      },
    });

    // Borramos la imagen antigua de Cloudinary solo tras guardar correctamente
    if (
      hasNewImage &&
      existingProduct.image &&
      existingProduct.image !== finalImage
    ) {
      await deleteImageFromCloudinary(existingProduct.image);
    }

    // Revalidamos catálogo admin y menú del kiosco
    revalidatePath("/admin/products");
    revalidatePath("/order", "layout");
  } catch (error) {
    if (uploadedImageUrl) {
      await deleteImageFromCloudinary(uploadedImageUrl);
    }
    console.log(error);
    return {
      errors: [{ message: "Error updating the product. Please try again." }],
    };
  }
}
