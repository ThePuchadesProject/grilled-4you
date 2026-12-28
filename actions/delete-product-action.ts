"use server";

import { deleteImageFromCloudinary } from "@/src/lib/cloudinary";
import { prisma } from "@/src/lib/prisma";
import { revalidatePath } from "next/cache";

export async function deleteProduct(id: number) {
  if (!Number.isInteger(id) || id <= 0) {
    return {
      error: "Invalid product ID.",
    };
  }

  const existingProduct = await prisma.product.findUnique({
    where: { id },
  });

  if (!existingProduct) {
    return {
      error: "Product not found.",
    };
  }

  try {
    await prisma.product.delete({
      where: { id },
    });

    // Borramos su imagen de Cloudinary solo después de eliminar el producto
    if (existingProduct.image) {
      await deleteImageFromCloudinary(existingProduct.image);
    }

    revalidatePath("/admin/products");
    revalidatePath("/order", "layout");
  } catch (error: unknown) {
    const prismaError = error as { code?: string };
    if (prismaError?.code === "P2003") {
      return {
        error:
          "Cannot delete this product because it is part of existing orders.",
      };
    }

    console.log(error);
    return {
      error: "Error deleting the product. Please try again.",
    };
  }
}
