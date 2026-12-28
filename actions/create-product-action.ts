"use server";

import { prisma } from "@/src/lib/prisma";
import { ProductSchema } from "@/src/schema";
import { revalidatePath } from "next/cache";

export async function createProduct(data: unknown) {
  const result = ProductSchema.safeParse(data);
  if (!result.success) {
    return {
      errors: result.error.issues,
    };
  }

  try {
    await prisma.product.create({
      data: result.data,
    });

    revalidatePath("/admin/products");
    revalidatePath("/order", "layout");
  } catch (error) {
    console.log(error);
    return {
      errors: [{ message: "Error creating the product. Please try again." }],
    };
  }
}
