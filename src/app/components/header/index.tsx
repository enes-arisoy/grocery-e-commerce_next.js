import Link from "next/link";
import React, { FC } from "react";
import { MdOutlineLocalGroceryStore } from "react-icons/md";
import { FaShoppingCart } from "react-icons/fa";
import { RiFileList3Line } from "react-icons/ri";
import SearchForm from "./search-form";
import { getCart } from "@/app/service/basket-service";

const Header: FC = async () => {
  const { cart } = await getCart();
  const totalAmount = cart.items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="sticky top-0 z-10 bg-white flex items-center justify-between py-5 px-7 lg:py-6 xl:py-10 shadow-sm">
      <Link
        href="/"
        className="text-green-600 font-bold text-2xl lg:text-3xl flex items-center"
      >
        <MdOutlineLocalGroceryStore className="text-3xl" /> <span>GROCERY</span>
      </Link>
      <SearchForm />
      <div className="flex items-center gap-5">
        <Link
          href="/orders"
          className="text-lg relative text-gray-700 hover:text-green-600 transition flex items-center gap-2"
        >
          <RiFileList3Line className="text-2xl" />
          <span className="max-md:hidden">Orders</span>
        </Link>

        <Link
          href="/cart"
          className="text-lg  text-gray-700 hover:text-green-600 transition flex items-center gap-2"
        >
          <div className="relative">
            <FaShoppingCart className=" text-2xl" />
            <span className="bg-green-600 rounded-full size-5 p-1 absolute -top-3 left-3 z-10 text-white text-sm font-bold grid place-content-center">
              {totalAmount}
            </span>
          </div>
          <span className="max-md:hidden">Cart</span>
        </Link>
      </div>
    </div>
  );
};

export default Header;
