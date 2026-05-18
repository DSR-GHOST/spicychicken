import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

const ADMIN_PASSWORD = "SPICYCHICKEN2024";

const orderItemValidator = v.object({
  name: v.string(),
  quantity: v.number(),
  price: v.string(),
  addedAt: v.optional(v.number()),
});

const orderStatusValidator = v.union(
  v.literal("pending"),
  v.literal("confirmed"),
  v.literal("archived"),
);

const orderValidator = v.object({
  _id: v.id("orders"),
  _creationTime: v.number(),
  customerName: v.string(),
  tableNumber: v.string(),
  items: v.array(orderItemValidator),
  totalPrice: v.number(),
  note: v.union(v.string(), v.null()),
  orderDate: v.string(),
  status: orderStatusValidator,
  estimatedTime: v.optional(v.string()),
});

function getOrderDateKey() {
  return new Date().toISOString().slice(0, 10);
}

function mergeNotes(existingNote: string | null, incomingNote: string | null) {
  if (!existingNote && !incomingNote) return null;
  if (!existingNote && incomingNote) return incomingNote;
  if (existingNote && !incomingNote) return existingNote;
  return `${existingNote}\n— Reorder note —\n${incomingNote}`;
}

export const create = mutation({
  args: {
    customerName: v.string(),
    tableNumber: v.string(),
    items: v.array(orderItemValidator),
    totalPrice: v.number(),
    note: v.union(v.string(), v.null()),
  },
  returns: v.id("orders"),
  handler: async (ctx, args) => {
    if (args.customerName.length > 50) {
      throw new Error("Customer name is too long.");
    }
    if (args.note && args.note.length > 500) {
      throw new Error("Note is too long.");
    }
    if (args.items.length === 0) {
      throw new Error("Cannot place an empty order.");
    }
    if (args.items.length > 50) {
      throw new Error("Too many items in a single order.");
    }

    const itemsWithTime = args.items.map((i) => ({ ...i, addedAt: Date.now() }));

    const existingPending = await ctx.db
      .query("orders")
      .withIndex("by_table_number_and_status", (q) =>
        q
          .eq("tableNumber", args.tableNumber)
          .eq("status", "pending"),
      )
      .order("desc")
      .take(1);

    if (existingPending.length > 0) {
      const currentOrder = existingPending[0];
      
      // If the customer name matches exactly (case-insensitive for safety), combine the orders
      if (currentOrder.customerName.trim().toLowerCase() === args.customerName.trim().toLowerCase()) {
        const mergedItems = [...currentOrder.items];
        
        for (const incomingItem of itemsWithTime) {
          const existingItemIndex = mergedItems.findIndex(i => i.name === incomingItem.name);
          if (existingItemIndex !== -1) {
            mergedItems[existingItemIndex] = {
              ...mergedItems[existingItemIndex],
              quantity: mergedItems[existingItemIndex].quantity + incomingItem.quantity,
              addedAt: incomingItem.addedAt,
            };
          } else {
            mergedItems.push(incomingItem);
          }
        }

        await ctx.db.patch(currentOrder._id, {
          items: mergedItems,
          totalPrice: currentOrder.totalPrice + args.totalPrice,
          note: mergeNotes(currentOrder.note, args.note),
          orderDate: getOrderDateKey(),
        });
        return currentOrder._id;
      } else {
        throw new Error("Table is already in use by another order.");
      }
    }

    return await ctx.db.insert("orders", {
      customerName: args.customerName,
      tableNumber: args.tableNumber,
      items: itemsWithTime,
      totalPrice: args.totalPrice,
      note: args.note,
      orderDate: getOrderDateKey(),
      status: "pending",
    });
  },
});

export const list = query({
  args: { password: v.string() },
  returns: v.array(orderValidator),
  handler: async (ctx, args) => {
    if (args.password !== ADMIN_PASSWORD) {
      throw new Error("Unauthorized");
    }
    return await ctx.db.query("orders").order("desc").take(300);
  },
});

export const confirmOrder = mutation({
  args: { id: v.id("orders"), password: v.string() },
  returns: v.null(),
  handler: async (ctx, args) => {
    if (args.password !== ADMIN_PASSWORD) {
      throw new Error("Unauthorized");
    }

    await ctx.db.patch(args.id, {
      status: "confirmed",
      orderDate: getOrderDateKey(),
    });
    return null;
  },
});

export const clearConfirmedOrders = mutation({
  args: { password: v.string() },
  returns: v.null(),
  handler: async (ctx, args) => {
    if (args.password !== ADMIN_PASSWORD) {
      throw new Error("Unauthorized");
    }

    const today = getOrderDateKey();
    const todaysConfirmedOrders = await ctx.db
      .query("orders")
      .withIndex("by_order_date_and_status", (q) =>
        q.eq("orderDate", today).eq("status", "confirmed"),
      )
      .take(500);

    for (const order of todaysConfirmedOrders) {
      await ctx.db.patch(order._id, { status: "archived" });
    }

    return null;
  },
});

export const deleteOldOrders = mutation({
  args: { password: v.string() },
  returns: v.null(),
  handler: async (ctx, args) => {
    if (args.password !== ADMIN_PASSWORD) {
      throw new Error("Unauthorized");
    }

    const confirmedOrders = await ctx.db
      .query("orders")
      .withIndex("by_status", (q) => q.eq("status", "confirmed"))
      .take(250);

    for (const order of confirmedOrders) {
      await ctx.db.delete(order._id);
    }
    
    const archivedOrders = await ctx.db
      .query("orders")
      .withIndex("by_status", (q) => q.eq("status", "archived"))
      .take(250);

    for (const order of archivedOrders) {
      await ctx.db.delete(order._id);
    }

    return null;
  },
});

export const getPublicStats = query({
  args: {},
  returns: v.object({
    pendingCount: v.number(),
  }),
  handler: async (ctx) => {
    const pending = await ctx.db
      .query("orders")
      .withIndex("by_status", (q) => q.eq("status", "pending"))
      .take(100);

    return {
      pendingCount: pending.length,
    };
  },
});

export const updateEstimatedTime = mutation({
  args: { id: v.id("orders"), password: v.string(), estimatedTime: v.string() },
  returns: v.null(),
  handler: async (ctx, args) => {
    if (args.password !== ADMIN_PASSWORD) {
      throw new Error("Unauthorized");
    }
    await ctx.db.patch(args.id, {
      estimatedTime: args.estimatedTime,
    });
    return null;
  },
});

export const deleteOrder = mutation({
  args: { id: v.id("orders"), password: v.string() },
  returns: v.null(),
  handler: async (ctx, args) => {
    if (args.password !== ADMIN_PASSWORD) {
      throw new Error("Unauthorized");
    }
    await ctx.db.delete(args.id);
    return null;
  },
});

export const removeItemFromOrder = mutation({
  args: { id: v.id("orders"), password: v.string(), itemIndex: v.number() },
  returns: v.null(),
  handler: async (ctx, args) => {
    if (args.password !== ADMIN_PASSWORD) {
      throw new Error("Unauthorized");
    }
    const order = await ctx.db.get(args.id);
    if (!order) {
      throw new Error("Order not found");
    }
    if (order.status !== "pending") {
      throw new Error("Can only modify pending orders");
    }

    const updatedItems = [...order.items];
    if (args.itemIndex < 0 || args.itemIndex >= updatedItems.length) {
      throw new Error("Invalid item index");
    }

    updatedItems.splice(args.itemIndex, 1);

    if (updatedItems.length === 0) {
      await ctx.db.delete(args.id);
    } else {
      const newTotalPrice = updatedItems.reduce((sum, item) => {
        const priceNum = parseFloat(item.price.replace(/[^0-9.]/g, "")) || 0;
        return sum + priceNum * item.quantity;
      }, 0);

      await ctx.db.patch(args.id, {
        items: updatedItems,
        totalPrice: newTotalPrice,
      });
    }
    return null;
  },
});

export const getOrder = query({
  args: { id: v.id("orders") },
  returns: v.union(orderValidator, v.null()),
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

