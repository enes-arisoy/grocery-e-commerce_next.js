"use client";
import { clearCart } from "@/app/service/basket-service";
import { useRouter } from "next/navigation";

import React, { useState } from "react";

const ClearBtn = () => {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleClearCart = async () => {
    setLoading(true);
    try {
      await clearCart();
      router.refresh();
    } catch (error) {
      console.error("Error clearing cart:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleClearCart}
      disabled={loading}
      className="bg-red-500 text-white rounded-md p-2 hover:bg-red-600 transition cursor-pointer disabled:cursor-not-allowed disabled:text-gray-500"
    >
      Sepeti Temizle
    </button>
  );
};

export default ClearBtn;
