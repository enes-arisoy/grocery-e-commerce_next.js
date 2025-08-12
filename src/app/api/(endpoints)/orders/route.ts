import { NextResponse } from "next/server";
import Order from "../../models/Order";
import connectMongo from "../../utils/connectMongo";

export async function GET(req: Request) {
  try {
    await connectMongo();

    // URL'den query parametrelerini al
    const { searchParams } = new URL(req.url);
    const customer_id = searchParams.get("customer_id");

    let orders;

    // Eğer customer_id verilmişse sadece o kullanıcının siparişlerini getir
    if (customer_id) {
      orders = await Order.find({ customer_id }).populate("product");
    } else {
      // customer_id verilmemişse tüm siparişleri getir
      orders = await Order.find().populate("product");
    }

    return NextResponse.json({ orders });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { message: "Siparişler alınamadı" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    await connectMongo();

    const orderData = await req.json();

    // Sipariş oluştur
    const newOrder = await Order.create(orderData);

    return NextResponse.json({
      message: "Sipariş başarıyla oluşturuldu",
      order: newOrder,
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { message: "Sipariş oluşturulamadı" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    await connectMongo();

    // URL'den query parametrelerini al
    const { searchParams } = new URL(req.url);
    const customer_id = searchParams.get("customer_id");
    const clear_all = searchParams.get("clear_all");

    let result;

    if (clear_all === "true") {
      // Tüm orders'ları temizle
      result = await Order.deleteMany({});
    } else if (customer_id) {
      // Belirli bir kullanıcının orders'larını temizle
      result = await Order.deleteMany({ customer_id });
    } else {
      return NextResponse.json(
        { message: "clear_all=true veya customer_id parametresi gerekli" },
        { status: 400 }
      );
    }

    return NextResponse.json({
      message: `${result.deletedCount} sipariş başarıyla silindi`,
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { message: "Siparişler silinemedi" },
      { status: 500 }
    );
  }
}
