import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  orders: defineTable({
    customerName: v.string(),
    tableNumber: v.string(),
    items: v.array(
      v.object({
        name: v.string(),
        quantity: v.number(),
        price: v.string(),
        addedAt: v.optional(v.number()),
      }),
    ),
    totalPrice: v.number(),
    note: v.union(v.string(), v.null()),
    orderDate: v.string(),
    status: v.union(
      v.literal("pending"),
      v.literal("confirmed"),
      v.literal("archived"),
    ),
    estimatedTime: v.optional(v.string()),
  })
    .index("by_status", ["status"])
    .index("by_order_date_and_status", ["orderDate", "status"])
    .index("by_table_number_and_status", ["tableNumber", "status"])
    .index("by_customer_name_and_table_number_and_status", [
      "customerName",
      "tableNumber",
      "status",
    ]),
});
