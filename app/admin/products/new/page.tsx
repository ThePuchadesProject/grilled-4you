import type { Metadata } from "next";
import AddProductForm from "@/components/products/AddProductForm";
import ProductForm from "@/components/products/ProductForm";
import Heading from "@/components/ui/Heading";

export const metadata: Metadata = {
  title: "New Product",
};

export default function CreateProductPage() {
  return (
    <>
      <Heading>New Product</Heading>

      <AddProductForm>
        <ProductForm />
      </AddProductForm>
    </>
  );
}
