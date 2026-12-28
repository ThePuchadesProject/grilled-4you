import { z } from "zod";

export const OrderSchema = z.object({
  name: z.string().min(1, "Your name is required"),
  total: z.number().min(1, "There are errors in the order"),
  order: z.array(
    z.object({
      id: z.number(),
      name: z.string(),
      price: z.number(),
      quantity: z.number(),
      subtotal: z.number(),
    }),
  ),
});

export const OrderIdSchema = z.object({
  orderId: z
    .string()
    .transform((value) => parseInt(value))
    .refine((value) => value > 0, { message: "There are errors" }),
});

export const SearchSchema = z.object({
  search: z.string().trim().min(1, { message: "The search cannot be empty" }),
});

export const ProductFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: "The product name cannot be left blank" }),

  price: z.coerce
    .number({
      error: "The price must be a valid number",
    })
    .positive({ message: "Invalid price" }),

  categoryId: z.coerce
    .number({
      error: "The category is mandatory",
    })
    .int({ message: "Invalid category" })
    .min(1, { message: "The category is mandatory" }),
});

export const ProductSchema = ProductFormSchema.extend({
  image: z.string().min(1, { message: "The image is mandatory" }),
});
