import { jsx, jsxs } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { convexQuery } from "@convex-dev/react-query";
import { useMutation } from "convex/react";
import { a as api } from "./api-B4qLQuEf.js";
import { useState, Suspense, useRef, useEffect } from "react";
import "convex/server";
function getTodayKey() {
  return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
}
function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const handleLogin = (e) => {
    e.preventDefault();
    if (password === "SPICYCHICKEN2024") {
      setIsAuthenticated(true);
      setError("");
    } else {
      setError("Invalid Password");
    }
  };
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsx("div", { className: "min-h-screen bg-black flex items-center justify-center p-6", children: /* @__PURE__ */ jsxs("form", { onSubmit: handleLogin, className: "max-w-md w-full bg-white/5 border border-white/10 p-12 space-y-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsx("div", { className: "flex justify-center mb-6", children: /* @__PURE__ */ jsx("img", { src: "/logo.png", alt: "Spicy Chicken", className: "h-16 object-contain drop-shadow-[0_0_15px_rgba(234,88,12,0.6)] animate-float-logo" }) }),
        /* @__PURE__ */ jsx("h1", { className: "text-4xl font-black tracking-tight text-orange-600", children: "STAFF ONLY" }),
        /* @__PURE__ */ jsx("p", { className: "text-white/40 font-bold uppercase tracking-widest text-[10px] mt-2", children: "Enter credentials to access panel" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsx("input", { type: "password", value: password, onChange: (e) => setPassword(e.target.value), placeholder: "PASSWORD", className: "w-full bg-white/5 border border-white/10 p-4 font-bold uppercase placeholder:text-white/10 focus:border-orange-600 outline-none transition-colors text-white" }),
        error && /* @__PURE__ */ jsx("p", { className: "text-orange-500 text-[10px] font-bold uppercase tracking-widest", children: error })
      ] }),
      /* @__PURE__ */ jsx("button", { className: "w-full bg-orange-600 text-black py-4 font-black uppercase tracking-widest hover:bg-white transition-all text-xs", children: "Unlock Access" }),
      /* @__PURE__ */ jsx("div", { className: "text-center", children: /* @__PURE__ */ jsx(Link, { to: "/", className: "text-white/20 hover:text-orange-600 font-bold uppercase tracking-widest text-[8px] transition-colors", children: "← Return to Restaurant" }) })
    ] }) });
  }
  return /* @__PURE__ */ jsx(Suspense, { fallback: /* @__PURE__ */ jsx("div", { className: "min-h-screen bg-black text-orange-600 flex items-center justify-center font-black uppercase tracking-widest animate-pulse", children: "Loading Panel..." }), children: /* @__PURE__ */ jsx(AdminPanel, { password }) });
}
function AdminPanel({
  password
}) {
  const {
    data
  } = useSuspenseQuery(convexQuery(api.orders.list, {
    password
  }));
  const orders = data;
  const confirmOrder = useMutation(api.orders.confirmOrder);
  const clearConfirmed = useMutation(api.orders.clearConfirmedOrders);
  const deleteOldOrders = useMutation(api.orders.deleteOldOrders);
  const updateEstimatedTime = useMutation(api.orders.updateEstimatedTime);
  const pendingOrders = orders.filter((o) => o.status === "pending");
  const confirmedOrders = orders.filter((o) => o.status === "confirmed");
  const todayKey = getTodayKey();
  const todaysConfirmedOrders = confirmedOrders.filter((order) => order.orderDate === todayKey);
  const oldOrders = orders.filter((order) => order.status !== "pending" && order.orderDate !== todayKey);
  const dailyTotal = todaysConfirmedOrders.reduce((sum, order) => sum + order.totalPrice, 0);
  const [lastPendingCount, setLastPendingCount] = useState(pendingOrders.length);
  const [newOrderAlert, setNewOrderAlert] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const audioRef = useRef(null);
  useEffect(() => {
    const saved = localStorage.getItem("spicychicken-staff-notifications");
    if (saved === "off") {
      setNotificationsEnabled(false);
    }
  }, []);
  useEffect(() => {
    localStorage.setItem("spicychicken-staff-notifications", notificationsEnabled ? "on" : "off");
  }, [notificationsEnabled]);
  useEffect(() => {
    if (pendingOrders.length > lastPendingCount) {
      if (notificationsEnabled) {
        setNewOrderAlert(true);
        if (audioRef.current) {
          audioRef.current.play().catch((e) => console.log("Audio play blocked", e));
        }
        const timer = setTimeout(() => setNewOrderAlert(false), 4500);
        setLastPendingCount(pendingOrders.length);
        return () => clearTimeout(timer);
      }
      setLastPendingCount(pendingOrders.length);
      return;
    }
    if (pendingOrders.length < lastPendingCount) {
      setLastPendingCount(pendingOrders.length);
    }
  }, [pendingOrders.length, lastPendingCount, notificationsEnabled]);
  const handlePrint = (order) => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;
    const itemsHtml = order.items.map((item) => `
      <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
        <span>${item.quantity}x ${item.name}</span>
        <span>${item.price}</span>
      </div>
    `).join("");
    printWindow.document.write(`
      <html>
        <head>
          <title>Receipt - ${order._id}</title>
          <style>
            body { font-family: 'Courier New', Courier, monospace; padding: 20px; color: #000; width: 300px; }
            .header { text-align: center; border-bottom: 2px dashed #000; padding-bottom: 10px; margin-bottom: 10px; }
            .title { font-size: 24px; font-weight: bold; }
            .info { font-size: 12px; margin-bottom: 10px; }
            .items { border-bottom: 1px dashed #000; padding-bottom: 10px; margin-bottom: 10px; }
            .note { border: 1px dashed #000; padding: 8px; margin-bottom: 10px; font-size: 11px; }
            .total { font-size: 18px; font-weight: bold; text-align: right; }
            .footer { text-align: center; font-size: 10px; margin-top: 20px; }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="title">SPICY CHICKEN</div>
            <p>PREMIUM GRILLED CHICKEN.</p>
          </div>
          <div class="info">
            <p>Order: ${order._id.slice(0, 8)}</p>
            <p>Date: ${new Date(order._creationTime).toLocaleString()}</p>
            <p>Customer: ${order.customerName}</p>
            <p>Table: ${order.tableNumber}</p>
          </div>
          ${order.note ? `<div class="note"><strong>NOTE:</strong> ${order.note}</div>` : ""}
          <div class="items">
            ${itemsHtml}
          </div>
          <div class="total">
            TOTAL: ${order.totalPrice.toLocaleString()} IQD
          </div>
          <div class="footer">
            THANK YOU FOR EATING BOLD!
          </div>
          <script>
            window.onload = () => {
              window.print();
              window.close();
            };
          <\/script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-black text-white font-sans flex flex-col md:flex-row", children: [
    /* @__PURE__ */ jsx("audio", { ref: audioRef, src: "https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3" }),
    /* @__PURE__ */ jsx("div", { className: `fixed top-8 left-1/2 -translate-x-1/2 z-[200] transition-all duration-500 transform ${newOrderAlert ? "translate-y-0 opacity-100" : "-translate-y-20 opacity-0"}`, children: /* @__PURE__ */ jsxs("div", { className: "bg-orange-600 text-white px-8 py-4 font-black uppercase tracking-widest shadow-2xl flex items-center gap-4 border border-red-500/50", children: [
      /* @__PURE__ */ jsx("span", { className: "text-2xl", children: "🔔" }),
      "NEW ORDER RECEIVED!"
    ] }) }),
    /* @__PURE__ */ jsxs("aside", { className: "w-full md:w-80 bg-white/5 border-r border-white/10 p-8 flex flex-col", children: [
      /* @__PURE__ */ jsxs("div", { className: "mb-8", children: [
        /* @__PURE__ */ jsx("h2", { className: "text-orange-600 font-black uppercase tracking-widest text-xs mb-2", children: "Total of the Day" }),
        /* @__PURE__ */ jsxs("div", { className: "text-4xl font-black tracking-tight", children: [
          dailyTotal.toLocaleString(),
          " IQD"
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-white/30 text-[10px] font-bold uppercase mt-1", children: "Confirmed orders today" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-3 max-h-52 overflow-y-auto pr-2 custom-scrollbar", children: [
        todaysConfirmedOrders.map((order) => /* @__PURE__ */ jsxs("div", { className: "p-3 border border-white/10 bg-black/40 text-[10px]", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-start mb-2", children: [
            /* @__PURE__ */ jsxs("span", { className: "font-black text-white/50 uppercase", children: [
              "#",
              order._id.slice(0, 6)
            ] }),
            /* @__PURE__ */ jsxs("span", { className: "text-orange-600 font-black", children: [
              order.totalPrice.toLocaleString(),
              " IQD"
            ] })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "font-bold uppercase tracking-tight truncate", children: order.customerName }),
          /* @__PURE__ */ jsxs("div", { className: "text-white/30 mt-1 uppercase", children: [
            "Table: ",
            order.tableNumber
          ] }),
          /* @__PURE__ */ jsx("div", { className: "mt-2 space-y-1 border-t border-white/5 pt-2", children: order.items.map((item, i) => /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-white/50", children: [
            /* @__PURE__ */ jsxs("span", { children: [
              item.quantity,
              "x ",
              item.name
            ] }),
            /* @__PURE__ */ jsx("span", { children: item.price })
          ] }, `${order._id}-${i}`)) })
        ] }, order._id)),
        todaysConfirmedOrders.length === 0 && /* @__PURE__ */ jsx("div", { className: "py-8 text-center opacity-20 border border-dashed border-white/10 text-[10px] font-bold uppercase", children: "No daily sales" })
      ] }),
      /* @__PURE__ */ jsx("button", { onClick: () => clearConfirmed({
        password
      }), className: "mt-6 w-full border border-orange-600/30 text-orange-600 py-3 font-black uppercase text-[10px] tracking-widest hover:bg-orange-600 hover:text-white transition-all", children: "Reset Daily Total" }),
      /* @__PURE__ */ jsxs("div", { className: "mt-8 border-t border-white/10 pt-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center mb-3", children: [
          /* @__PURE__ */ jsx("h3", { className: "text-white/70 font-black uppercase text-[10px] tracking-widest", children: "Old Orders" }),
          /* @__PURE__ */ jsx("button", { onClick: () => setShowResetConfirm(true), className: "text-[9px] font-black uppercase text-orange-600 hover:text-white transition-colors", children: "Reset History" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar", children: [
          oldOrders.map((order) => /* @__PURE__ */ jsxs("div", { className: "p-4 border border-white/10 text-[10px] bg-black/30 flex flex-col gap-2 relative", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-start gap-2", children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsxs("span", { className: "font-black text-white/80", children: [
                  "#",
                  order._id.slice(0, 6)
                ] }),
                /* @__PURE__ */ jsx("p", { className: "text-white/50", children: new Date(order._creationTime).toLocaleString() })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-end gap-1", children: [
                /* @__PURE__ */ jsx("span", { className: "bg-orange-600/20 text-orange-500 font-bold px-2 py-0.5 rounded-sm", children: "PAID" }),
                /* @__PURE__ */ jsxs("span", { className: "text-white/50 uppercase font-bold", children: [
                  "Table: ",
                  order.tableNumber
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsx("p", { className: "text-white font-black text-xs truncate uppercase tracking-tight", children: order.customerName }),
            order.note && /* @__PURE__ */ jsxs("div", { className: "bg-orange-600/10 border border-orange-600/20 p-2 text-[9px] mt-1", children: [
              /* @__PURE__ */ jsx("span", { className: "text-orange-500 font-bold uppercase block mb-0.5", children: "Note:" }),
              /* @__PURE__ */ jsx("span", { className: "text-white/80 whitespace-pre-wrap", children: order.note })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "mt-2 space-y-1 border-t border-white/5 pt-2", children: order.items.map((item, i) => /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center text-white/50", children: [
              /* @__PURE__ */ jsxs("span", { children: [
                item.quantity,
                "x ",
                item.name
              ] }),
              /* @__PURE__ */ jsx("span", { children: item.price })
            ] }, `${order._id}-${i}`)) }),
            /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-end border-t border-white/5 pt-2 mt-1", children: [
              /* @__PURE__ */ jsx("button", { onClick: () => handlePrint(order), className: "text-white/40 hover:text-orange-500 font-black uppercase tracking-widest transition-colors", children: "Print" }),
              /* @__PURE__ */ jsxs("span", { className: "text-orange-600 font-black text-sm", children: [
                order.totalPrice.toLocaleString(),
                " IQD"
              ] })
            ] })
          ] }, order._id)),
          oldOrders.length === 0 && /* @__PURE__ */ jsx("div", { className: "text-[10px] text-white/30 uppercase font-bold text-center border border-dashed border-white/10 py-6", children: "No old orders" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("main", { className: "flex-1 p-8 lg:p-12 overflow-y-auto h-screen relative", children: [
      /* @__PURE__ */ jsx("div", { className: `absolute inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center transition-all duration-300 ${showResetConfirm ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`, children: /* @__PURE__ */ jsxs("div", { className: "bg-black border border-white/10 p-8 max-w-sm w-full mx-4 shadow-[0_0_50px_rgba(234,88,12,0.1)]", children: [
        /* @__PURE__ */ jsxs("div", { className: "text-center mb-6", children: [
          /* @__PURE__ */ jsx("span", { className: "text-4xl block mb-4", children: "⚠️" }),
          /* @__PURE__ */ jsx("h2", { className: "text-xl font-black text-orange-600 tracking-tight uppercase", children: "Reset Old Orders" }),
          /* @__PURE__ */ jsx("p", { className: "text-white/50 text-xs font-bold uppercase tracking-widest mt-2 leading-relaxed", children: "This will permanently delete all old order history. Are you sure?" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex gap-4", children: [
          /* @__PURE__ */ jsx("button", { onClick: () => setShowResetConfirm(false), className: "flex-1 border border-white/20 py-3 font-black uppercase text-[10px] tracking-widest hover:bg-white hover:text-black transition-colors", children: "Cancel" }),
          /* @__PURE__ */ jsx("button", { onClick: async () => {
            await deleteOldOrders({
              password
            });
            setShowResetConfirm(false);
          }, className: "flex-1 bg-orange-600 py-3 font-black uppercase text-[10px] tracking-widest text-white hover:bg-red-500 transition-colors shadow-[0_0_15px_rgba(234,88,12,0.4)]", children: "Confirm Delete" })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxs("header", { className: "flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4 mb-10 border-b border-white/10 pb-8", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h1", { className: "text-4xl lg:text-6xl font-black tracking-tight text-orange-600", children: "ACTIVE ORDERS" }),
          /* @__PURE__ */ jsx("p", { className: "text-white/40 font-bold uppercase tracking-widest text-xs mt-2", children: "Manage active orders and table assignments." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxs("button", { onClick: () => setNotificationsEnabled((prev) => !prev), className: `px-4 py-2 border font-black uppercase text-[10px] tracking-widest transition-all ${notificationsEnabled ? "border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white" : "border-white/20 text-white/60 hover:border-white/60"}`, children: [
            "Notifications: ",
            notificationsEnabled ? "ON" : "OFF"
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "bg-orange-600 text-white px-6 py-2 font-black uppercase text-xs tracking-widest", children: [
            pendingOrders.length,
            " Pending"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mb-12", children: [
        /* @__PURE__ */ jsx("h2", { className: "text-xl font-black tracking-tight text-white/40 uppercase mb-4 text-[10px]", children: "Table Status" }),
        /* @__PURE__ */ jsx("div", { className: "grid grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-3", children: Array.from({
          length: 24
        }, (_, i) => {
          const tableNum = (i + 1).toString();
          const order = pendingOrders.find((o) => o.tableNumber === tableNum);
          const isAvailable = !order;
          return /* @__PURE__ */ jsxs("div", { className: `p-3 border rounded-lg text-center font-black uppercase transition-all ${isAvailable ? "border-white/10 text-white/30 bg-white/5" : "border-orange-600 bg-orange-600/10 text-orange-600 shadow-[0_0_15px_rgba(234,88,12,0.2)]"}`, children: [
            /* @__PURE__ */ jsxs("div", { className: "text-xs mb-1", children: [
              "T",
              tableNum
            ] }),
            /* @__PURE__ */ jsx("div", { className: "text-[8px] tracking-widest", children: isAvailable ? "Available" : "Active" })
          ] }, tableNum);
        }) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid gap-6", children: pendingOrders.length === 0 ? /* @__PURE__ */ jsx("div", { className: "py-24 text-center border-2 border-dashed border-white/10", children: /* @__PURE__ */ jsx("p", { className: "text-white/20 font-black uppercase tracking-widest", children: "The grill is quiet. No pending orders." }) }) : pendingOrders.map((order) => /* @__PURE__ */ jsxs("div", { className: "bg-white/5 border border-white/10 p-8 flex flex-col xl:flex-row gap-8 hover:border-orange-600/50 transition-colors", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-start mb-4 gap-3", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsxs("span", { className: "text-[10px] font-black uppercase tracking-widest text-orange-600", children: [
                "Order ID: ",
                order._id.slice(0, 8)
              ] }),
              /* @__PURE__ */ jsx("h2", { className: "text-2xl font-black uppercase tracking-tight mt-1", children: order.customerName })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "bg-white/10 px-3 py-1 text-[10px] font-black uppercase tracking-widest", children: new Date(order._creationTime).toLocaleTimeString() })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-2 gap-8 text-sm", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("h3", { className: "text-white/30 font-black uppercase text-[10px] tracking-widest mb-2", children: "Order Info" }),
              /* @__PURE__ */ jsxs("p", { className: "text-orange-600 mt-1 font-black uppercase tracking-widest", children: [
                "Table: ",
                order.tableNumber
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "mt-4", children: [
                /* @__PURE__ */ jsx("h3", { className: "text-white/30 font-black uppercase text-[10px] tracking-widest mb-2", children: "Estimated Time" }),
                /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-2", children: ["10 mins", "15 mins", "20 mins", "30 mins", "45 mins"].map((time) => /* @__PURE__ */ jsx("button", { onClick: () => updateEstimatedTime({
                  id: order._id,
                  password,
                  estimatedTime: time
                }), className: `px-3 py-1 border text-[10px] font-black uppercase tracking-widest transition-all ${order.estimatedTime === time ? "bg-orange-600 border-orange-600 text-white shadow-[0_0_10px_rgba(234,88,12,0.5)]" : "bg-white/5 border-white/20 text-white/60 hover:border-white/60 hover:text-white"}`, children: time }, time)) })
              ] }),
              order.note && /* @__PURE__ */ jsxs("div", { className: "mt-4 border border-orange-600/30 bg-orange-600/10 p-3 text-xs", children: [
                /* @__PURE__ */ jsx("p", { className: "text-orange-600 font-black uppercase text-[10px] mb-1", children: "Food Note" }),
                /* @__PURE__ */ jsx("p", { className: "text-white/90 whitespace-pre-wrap", children: order.note })
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("h3", { className: "text-white/30 font-black uppercase text-[10px] tracking-widest mb-2", children: "Order Items" }),
              /* @__PURE__ */ jsx("ul", { className: "space-y-3", children: order.items.map((item, i) => /* @__PURE__ */ jsxs("li", { className: "flex justify-between items-start font-bold gap-4 border-b border-white/5 pb-2 last:border-0", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex flex-col", children: [
                  /* @__PURE__ */ jsxs("span", { children: [
                    item.quantity,
                    "x ",
                    item.name
                  ] }),
                  item.addedAt && /* @__PURE__ */ jsxs("span", { className: "text-[9px] text-white/40 uppercase tracking-widest font-normal mt-1", children: [
                    "Added: ",
                    new Date(item.addedAt).toLocaleTimeString()
                  ] })
                ] }),
                /* @__PURE__ */ jsx("span", { className: "text-white/40", children: item.price })
              ] }, `${order._id}-${i}`)) }),
              /* @__PURE__ */ jsxs("div", { className: "mt-4 pt-4 border-t border-white/5 flex justify-between items-end", children: [
                /* @__PURE__ */ jsx("span", { className: "text-[10px] font-black uppercase text-white/40", children: "Total Amount" }),
                /* @__PURE__ */ jsxs("span", { className: "text-xl font-black text-orange-600", children: [
                  order.totalPrice.toLocaleString(),
                  " IQD"
                ] })
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex xl:flex-col justify-end gap-2 shrink-0", children: [
          /* @__PURE__ */ jsx("button", { onClick: () => confirmOrder({
            id: order._id,
            password
          }), className: "bg-orange-600 text-white px-8 py-4 font-black uppercase text-xs tracking-widest hover:bg-red-500 transition-colors shadow-[0_0_15px_rgba(234,88,12,0.4)]", children: "Finish Order" }),
          /* @__PURE__ */ jsx("button", { onClick: () => handlePrint(order), className: "border border-white/20 px-8 py-4 font-black uppercase text-xs tracking-widest hover:bg-white hover:text-black transition-all", children: "Print Receipt" })
        ] })
      ] }, order._id)) })
    ] })
  ] });
}
export {
  AdminPage as component
};
