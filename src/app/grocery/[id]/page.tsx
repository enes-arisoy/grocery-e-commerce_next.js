import ProductDetails from "@/app/components/detail/product-details";
import ProductInfo from "@/app/components/detail/product-info";
import { getProductById } from "@/app/service/product-service";
import Link from "next/link";
import React, { FC } from "react";
import { FaArrowLeft } from "react-icons/fa";

interface Props {
  params: Promise<{ id: string }>;
}

const GroceryPage: FC<Props> = async ({ params }: Props) => {
  const { id } = await params;

  const {grocery} = await getProductById(id);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-green-600 hover:underline"
        >
          <FaArrowLeft />
          Ana Sayfa Dön
        </Link>
      </div>
      <div>
        <ProductDetails grocery={grocery} />
        <ProductInfo grocery={grocery} />
      </div>
    </div>
  );
};

export default GroceryPage;
