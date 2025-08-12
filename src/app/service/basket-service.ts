import {
  CheckoutSingleItemResponse,
  GetCartResponse,
  GetOrdersResponse,
  Product,
} from "@/app/types";

// temel api adresi
const BASE_URL = process.env.NEXT_PUBLIC_API_URL;
const userId = process.env.NEXT_PUBLIC_USER_ID;

// sepete ürün ekle

const addToBasket = async (groceryId: string, quantity: number) => {
  const response = await fetch(`${BASE_URL}/api/cart`, {
    method: "POST",
    body: JSON.stringify({ userId, groceryId, quantity }),
    headers: {
      "Content-Type": "application/json",
    },
  });

  return response.json();
};

// sepetteki ürünleri getir
const getCart = async (): GetCartResponse => {
  const res = await fetch(`${BASE_URL}/api/cart?userId=${userId}`);
  return res.json();
};

// bir ürün için satın alma url'i oluştur
const checkoutSingleItem = async (
  grocery: Product,
  quantity: number
): CheckoutSingleItemResponse => {
  const body = {
    grocery: {
      _id: grocery._id,
      name: grocery.name,
      price: grocery.price,
      description: grocery.description,
    },
    quantity,
    customerInfo: {
      userId,
      name: "Enes Arisoy",
      phone: "555 666 77 88",
      deliveryAddress: "istanbul 123 sok. 456 apt. 789",
      isDelivery: true,
    },
  };

  const res = await fetch(`${BASE_URL}/api/checkout`, {
    method: "POST",
    body: JSON.stringify(body),
    headers: {
      "Content-Type": "application/json",
    },
  });

  return res.json();
};

// sepetteki bütün ürenler için satın alma url'i oluştur
const checkoutAllItem = async (): CheckoutSingleItemResponse => {
  const body = {
    userId,
    customerInfo: {
      userId,
      name: "Enes Arisoy",
      phone: "555 666 77 88",
      deliveryAddress: "istanbul 123 sok. 456 apt. 789",
      isDelivery: true,
    },
  };

  const res = await fetch(`${BASE_URL}/api/checkout`, {
    method: "POST",
    body: JSON.stringify(body),
    headers: {
      "Content-Type": "application/json",
    },
  });

  return res.json();
};

// ürünün miktarını arttır / azalt
const updateCartItem = async (groceryId: string, quantity: number) => {
  const res = await fetch(`${BASE_URL}/api/cart/item`, {
    method: "PUT",
    body: JSON.stringify({ userId, groceryId, quantity }),
    headers: { "Content-Type": "application/json" },
  });
  return res.json();
};

// ürünü sepetten sil
const deleteCartItem = async (groceryId: string) => {
  const res = await fetch(
    `${BASE_URL}/api/cart/item?userId=${userId}&groceryId=${groceryId}`,
    {
      method: "DELETE",
    }
  );
  return res.json();
};

// sepeti temizle

const clearCart = async () => {
  const res = await fetch(`${BASE_URL}/api/cart?userId=${userId}`, {
    method: "DELETE",
  });
  return res.json();
};

// siparişleri getir
const getOrders = async (): GetOrdersResponse => {
  const res = await fetch(`${BASE_URL}/api/orders?customerId=${userId}`);
  return res.json();
};

export {
  checkoutSingleItem,
  addToBasket,
  getCart,
  updateCartItem,
  deleteCartItem,
  clearCart,
  checkoutAllItem,
  getOrders,
};
