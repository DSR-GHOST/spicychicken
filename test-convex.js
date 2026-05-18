import { ConvexHttpClient } from "convex/browser";
const client = new ConvexHttpClient("https://3210-itcavtv7wro1rz9dolv9z.app.cto.new");

async function main() {
  try {
    const res = await client.mutation("orders:create", {
      customerName: "Test User",
      tableNumber: "5",
      items: [
        { name: "Appetizer Platter", quantity: 1, price: "12,000 IQD" }
      ],
      totalPrice: 12000,
      note: null
    });
    console.log("Success!", res);
  } catch (err) {
    console.error("Error:", err);
  }
}
main();
