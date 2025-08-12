"use client";

import { FC, useState } from "react";
import { MdOutlineShoppingCartCheckout } from "react-icons/md";
import { checkoutAllItem } from "@/app/service/basket-service";

const CheckoutBtn: FC = () => {
  const [loading, setLoading] = useState<boolean>(false);

  const handleCheckout = async () => {
    setLoading(true);

    try {
      // sepetteki ürünler için satın alma sayfasının url'ini oluştur
      const res = await checkoutAllItem();
      // kullanıcıyı satın alım sayfasına yönlendir
      window.location.href = res.url;
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleCheckout}
      disabled={loading}
      className="flex items-center cursor-pointer justify-center gap-2 w-full bg-green-600 text-white px-4 h-10 rounded-md hover:bg-green-700 transition disabled:brightness-75 disabled:cursor-not-allowed"
    >
      <MdOutlineShoppingCartCheckout />
      Ödeme Yap
    </button>
  );
};

export default CheckoutBtn;
