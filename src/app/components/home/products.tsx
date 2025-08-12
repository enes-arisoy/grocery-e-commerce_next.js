import {getAllProducts} from "@/app/service/product-service";
import { Product } from "@/app/types";
import React, { FC } from "react";
import Card from './card';

const Products: FC = async () => {
  const { groceries } = await getAllProducts();
 

  // elimizdeki karışık veriyi category değerlerine göre grupla
  const groupedProducts = groceries.reduce(
    (obj: Record<string, Product[]>, product: Product) => {
      //ürünün kategorisini al
      const category = product.category;

      // nesnenin içerisinde ilgili kategorinin alanı yoksa oluştur
      if (!obj[category]) {
        obj[category] = [];
      }

      // ürünü ilgili kategoriye ekle
      obj[category].push(product);

      return obj;
    },
    {} as Record<string, Product[]>
  );
  

  return (
    <div className="flex flex-col gap-10">
      {(Object.entries(groupedProducts) as [string, Product[]][]).map(([category, products]) => (
        <div key={category}>
          <h3 className="text-2xl font-bold my-3">{category}</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {products.map((product) => (
              <Card key={product._id} product={product} />
            ))}
          </div>
        </div>
      ))}

      <div>{groceries.length} products found</div>
    </div>
  );
};

export default Products;
