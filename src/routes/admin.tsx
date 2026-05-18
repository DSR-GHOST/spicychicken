import { createFileRoute, Link } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { convexQuery } from '@convex-dev/react-query'
import { useMutation } from 'convex/react'
import { api } from '../../convex/_generated/api'
import React, { useEffect, useRef, useState, Suspense } from 'react'

export const Route = createFileRoute('/admin')({
  component: AdminPage,
})

function getTodayKey() {
  return new Date().toISOString().slice(0, 10)
}

function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === 'SPICYCHICKEN2024') {
      setIsAuthenticated(true)
      setError('')
    } else {
      setError('Invalid Password')
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-6">
        <form
          onSubmit={handleLogin}
          className="max-w-md w-full bg-white/5 border border-white/10 p-12 space-y-8"
        >
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <img src="/logo.png" alt="Spicy Chicken" className="h-16 object-contain drop-shadow-[0_0_15px_rgba(234,88,12,0.6)] animate-float-logo" />
            </div>
            <h1 className="text-4xl font-black tracking-tight text-orange-600">STAFF ONLY</h1>
            <p className="text-white/40 font-bold uppercase tracking-widest text-[10px] mt-2">
              Enter credentials to access panel
            </p>
          </div>
          <div className="space-y-2">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="PASSWORD"
              className="w-full bg-white/5 border border-white/10 p-4 font-bold uppercase placeholder:text-white/10 focus:border-orange-600 outline-none transition-colors text-white"
            />
            {error && (
              <p className="text-orange-500 text-[10px] font-bold uppercase tracking-widest">{error}</p>
            )}
          </div>
          <button className="w-full bg-orange-600 text-black py-4 font-black uppercase tracking-widest hover:bg-white transition-all text-xs">
            Unlock Access
          </button>
          <div className="text-center">
            <Link
              to="/"
              className="text-white/20 hover:text-orange-600 font-bold uppercase tracking-widest text-[8px] transition-colors"
            >
              ← Return to Restaurant
            </Link>
          </div>
        </form>
      </div>
    )
  }

  return (
    <Suspense fallback={
      <div className="min-h-screen bg-black text-orange-600 flex items-center justify-center font-black uppercase tracking-widest animate-pulse">
        Loading Panel...
      </div>
    }>
      <AdminPanel password={password} />
    </Suspense>
  )
}

function AdminPanel({ password }: { password: string }) {
  const { data } = useSuspenseQuery(convexQuery(api.orders.list, { password }) as any)
  const orders = data as any[]
  const confirmOrder = useMutation(api.orders.confirmOrder)
  const clearConfirmed = useMutation(api.orders.clearConfirmedOrders)
  const deleteOldOrders = useMutation(api.orders.deleteOldOrders)
  const updateEstimatedTime = useMutation(api.orders.updateEstimatedTime)
  const deleteOrder = useMutation(api.orders.deleteOrder)
  const removeItemFromOrder = useMutation(api.orders.removeItemFromOrder)

  const pendingOrders = orders.filter((o: any) => o.status === 'pending')
  const confirmedOrders = orders.filter((o: any) => o.status === 'confirmed')
  const todayKey = getTodayKey()

  const todaysConfirmedOrders = confirmedOrders.filter((order: any) => order.orderDate === todayKey)
  const oldOrders = orders.filter(
    (order: any) => order.status !== 'pending' && order.orderDate !== todayKey,
  )
  const dailyTotal = todaysConfirmedOrders.reduce((sum: any, order: any) => sum + order.totalPrice, 0)

  const [lastPendingCount, setLastPendingCount] = useState(pendingOrders.length)
  const [newOrderAlert, setNewOrderAlert] = useState(false)
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)
  const [showResetConfirm, setShowResetConfirm] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    const saved = localStorage.getItem('spicychicken-staff-notifications')
    if (saved === 'off') {
      setNotificationsEnabled(false)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('spicychicken-staff-notifications', notificationsEnabled ? 'on' : 'off')
  }, [notificationsEnabled])

  useEffect(() => {
    if (pendingOrders.length > lastPendingCount) {
      if (notificationsEnabled) {
        setNewOrderAlert(true)
        if (audioRef.current) {
          audioRef.current.play().catch((e) => console.log('Audio play blocked', e))
        }
        const timer = setTimeout(() => setNewOrderAlert(false), 4500)
        setLastPendingCount(pendingOrders.length)
        return () => clearTimeout(timer)
      }
      setLastPendingCount(pendingOrders.length)
      return
    }

    if (pendingOrders.length < lastPendingCount) {
      setLastPendingCount(pendingOrders.length)
    }
  }, [pendingOrders.length, lastPendingCount, notificationsEnabled])

  const handlePrint = (order: any) => {
    const printWindow = window.open('', '_blank')
    if (!printWindow) return

    const itemsHtml = order.items
      .map(
        (item: any) => `
      <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
        <span>${item.quantity}x ${item.name}</span>
        <span>${item.price}</span>
      </div>
    `,
      )
      .join('')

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
          ${order.note ? `<div class="note"><strong>NOTE:</strong> ${order.note}</div>` : ''}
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
          </script>
        </body>
      </html>
    `)
    printWindow.document.close()
  }

  return (
    <div className="min-h-screen bg-black text-white font-sans flex flex-col md:flex-row">
      <audio ref={audioRef} src="https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3" />

      <div
        className={`fixed top-8 left-1/2 -translate-x-1/2 z-[200] transition-all duration-500 transform ${
          newOrderAlert ? 'translate-y-0 opacity-100' : '-translate-y-20 opacity-0'
        }`}
      >
        <div className="bg-orange-600 text-white px-8 py-4 font-black uppercase tracking-widest shadow-2xl flex items-center gap-4 border border-red-500/50">
          <span className="text-2xl">🔔</span>
          NEW ORDER RECEIVED!
        </div>
      </div>

      <aside className="w-full md:w-80 bg-white/5 border-r border-white/10 p-8 flex flex-col">
        <div className="mb-8">
          <h2 className="text-orange-600 font-black uppercase tracking-widest text-xs mb-2">
            Total of the Day
          </h2>
          <div className="text-4xl font-black tracking-tight">{dailyTotal.toLocaleString()} IQD</div>
          <p className="text-white/30 text-[10px] font-bold uppercase mt-1">Confirmed orders today</p>
        </div>

        <div className="space-y-3 max-h-52 overflow-y-auto pr-2 custom-scrollbar">
          {todaysConfirmedOrders.map((order: any) => (
            <div key={order._id} className="p-3 border border-white/10 bg-black/40 text-[10px]">
              <div className="flex justify-between items-start mb-2">
                <span className="font-black text-white/50 uppercase">#{order._id.slice(0, 6)}</span>
                <span className="text-orange-600 font-black">{order.totalPrice.toLocaleString()} IQD</span>
              </div>
              <div className="font-bold uppercase tracking-tight truncate">{order.customerName}</div>
              <div className="text-white/30 mt-1 uppercase">Table: {order.tableNumber}</div>
              <div className="mt-2 space-y-1 border-t border-white/5 pt-2">
                {order.items.map((item: any, i: number) => (
                  <div key={`${order._id}-${i}`} className="flex justify-between text-white/50">
                    <span>{item.quantity}x {item.name}</span>
                    <span>{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
          {todaysConfirmedOrders.length === 0 && (
            <div className="py-8 text-center opacity-20 border border-dashed border-white/10 text-[10px] font-bold uppercase">
              No daily sales
            </div>
          )}
        </div>

        <button
          onClick={() => clearConfirmed({ password })}
          className="mt-6 w-full border border-orange-600/30 text-orange-600 py-3 font-black uppercase text-[10px] tracking-widest hover:bg-orange-600 hover:text-white transition-all"
        >
          Reset Daily Total
        </button>

        <div className="mt-8 border-t border-white/10 pt-6">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-white/70 font-black uppercase text-[10px] tracking-widest">Old Orders</h3>
            <button
              onClick={() => setShowResetConfirm(true)}
              className="text-[9px] font-black uppercase text-orange-600 hover:text-white transition-colors"
            >
              Reset History
            </button>
          </div>
          
          <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
            {oldOrders.map((order: any) => (
              <div key={order._id} className="p-4 border border-white/10 text-[10px] bg-black/30 flex flex-col gap-2 relative">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <span className="font-black text-white/80">#{order._id.slice(0, 6)}</span>
                    <p className="text-white/50">{new Date(order._creationTime).toLocaleString()}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="bg-orange-600/20 text-orange-500 font-bold px-2 py-0.5 rounded-sm">PAID</span>
                    <span className="text-white/50 uppercase font-bold">Table: {order.tableNumber}</span>
                  </div>
                </div>
                
                <p className="text-white font-black text-xs truncate uppercase tracking-tight">{order.customerName}</p>
                
                {order.note && (
                  <div className="bg-orange-600/10 border border-orange-600/20 p-2 text-[9px] mt-1">
                    <span className="text-orange-500 font-bold uppercase block mb-0.5">Note:</span>
                    <span className="text-white/80 whitespace-pre-wrap">{order.note}</span>
                  </div>
                )}
                
                <div className="mt-2 space-y-1 border-t border-white/5 pt-2">
                  {order.items.map((item: any, i: number) => (
                    <div key={`${order._id}-${i}`} className="flex justify-between items-center text-white/50">
                      <span>{item.quantity}x {item.name}</span>
                      <span>{item.price}</span>
                    </div>
                  ))}
                </div>
                
                <div className="flex justify-between items-end border-t border-white/5 pt-2 mt-1">
                  <button
                    onClick={() => handlePrint(order)}
                    className="text-white/40 hover:text-orange-500 font-black uppercase tracking-widest transition-colors"
                  >
                    Print
                  </button>
                  <span className="text-orange-600 font-black text-sm">{order.totalPrice.toLocaleString()} IQD</span>
                </div>
              </div>
            ))}
            {oldOrders.length === 0 && (
              <div className="text-[10px] text-white/30 uppercase font-bold text-center border border-dashed border-white/10 py-6">No old orders</div>
            )}
          </div>
        </div>
      </aside>

      <main className="flex-1 p-8 lg:p-12 overflow-y-auto h-screen relative">
        {/* Reset Confirmation Modal */}
        <div className={`absolute inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center transition-all duration-300 ${showResetConfirm ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
          <div className="bg-black border border-white/10 p-8 max-w-sm w-full mx-4 shadow-[0_0_50px_rgba(234,88,12,0.1)]">
            <div className="text-center mb-6">
              <span className="text-4xl block mb-4">⚠️</span>
              <h2 className="text-xl font-black text-orange-600 tracking-tight uppercase">Reset Old Orders</h2>
              <p className="text-white/50 text-xs font-bold uppercase tracking-widest mt-2 leading-relaxed">
                This will permanently delete all old order history. Are you sure?
              </p>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="flex-1 border border-white/20 py-3 font-black uppercase text-[10px] tracking-widest hover:bg-white hover:text-black transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={async () => {
                  await deleteOldOrders({ password });
                  setShowResetConfirm(false);
                }}
                className="flex-1 bg-orange-600 py-3 font-black uppercase text-[10px] tracking-widest text-white hover:bg-red-500 transition-colors shadow-[0_0_15px_rgba(234,88,12,0.4)]"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
        <header className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4 mb-10 border-b border-white/10 pb-8">
          <div>
            <h1 className="text-4xl lg:text-6xl font-black tracking-tight text-orange-600">ACTIVE ORDERS</h1>
            <p className="text-white/40 font-bold uppercase tracking-widest text-xs mt-2">
              Manage active orders and table assignments.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setNotificationsEnabled((prev) => !prev)}
              className={`px-4 py-2 border font-black uppercase text-[10px] tracking-widest transition-all ${
                notificationsEnabled
                  ? 'border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white'
                  : 'border-white/20 text-white/60 hover:border-white/60'
              }`}
            >
              Notifications: {notificationsEnabled ? 'ON' : 'OFF'}
            </button>
            <div className="bg-orange-600 text-white px-6 py-2 font-black uppercase text-xs tracking-widest">
              {pendingOrders.length} Pending
            </div>
          </div>
        </header>

        <div className="mb-12">
          <h2 className="text-xl font-black tracking-tight text-white/40 uppercase mb-4 text-[10px]">
            Table Status
          </h2>
          <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-3">
            {Array.from({ length: 24 }, (_, i) => {
              const tableNum = (i + 1).toString()
              const order = pendingOrders.find((o: any) => o.tableNumber === tableNum)
              const isAvailable = !order
              return (
                <div
                  key={tableNum}
                  className={`p-3 border rounded-lg text-center font-black uppercase transition-all ${
                    isAvailable
                      ? 'border-white/10 text-white/30 bg-white/5'
                      : 'border-orange-600 bg-orange-600/10 text-orange-600 shadow-[0_0_15px_rgba(234,88,12,0.2)]'
                  }`}
                >
                  <div className="text-xs mb-1">T{tableNum}</div>
                  <div className="text-[8px] tracking-widest">
                    {isAvailable ? 'Available' : 'Active'}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="grid gap-6">
          {pendingOrders.length === 0 ? (
            <div className="py-24 text-center border-2 border-dashed border-white/10">
              <p className="text-white/20 font-black uppercase tracking-widest">
                The grill is quiet. No pending orders.
              </p>
            </div>
          ) : (
            pendingOrders.map((order: any) => (
              <div
                key={order._id}
                className="bg-white/5 border border-white/10 p-8 flex flex-col xl:flex-row gap-8 hover:border-orange-600/50 transition-colors"
              >
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-4 gap-3">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-orange-600">
                        Order ID: {order._id.slice(0, 8)}
                      </span>
                      <h2 className="text-2xl font-black uppercase tracking-tight mt-1">
                        {order.customerName}
                      </h2>
                    </div>
                    <div className="bg-white/10 px-3 py-1 text-[10px] font-black uppercase tracking-widest">
                      {new Date(order._creationTime).toLocaleTimeString()}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8 text-sm">
                    <div>
                      <h3 className="text-white/30 font-black uppercase text-[10px] tracking-widest mb-2">
                        Order Info
                      </h3>
                      <p className="text-orange-600 mt-1 font-black uppercase tracking-widest">
                        Table: {order.tableNumber}
                      </p>
                      
                      <div className="mt-4">
                        <h3 className="text-white/30 font-black uppercase text-[10px] tracking-widest mb-2">
                          Estimated Time
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {['10 mins', '15 mins', '20 mins', '30 mins', '45 mins'].map(time => (
                            <button
                              key={time}
                              onClick={() => updateEstimatedTime({ id: order._id, password, estimatedTime: time })}
                              className={`px-3 py-1 border text-[10px] font-black uppercase tracking-widest transition-all ${
                                order.estimatedTime === time
                                  ? 'bg-orange-600 border-orange-600 text-white shadow-[0_0_10px_rgba(234,88,12,0.5)]'
                                  : 'bg-white/5 border-white/20 text-white/60 hover:border-white/60 hover:text-white'
                              }`}
                            >
                              {time}
                            </button>
                          ))}
                        </div>
                      </div>

                      {order.note && (
                        <div className="mt-4 border border-orange-600/30 bg-orange-600/10 p-3 text-xs">
                          <p className="text-orange-600 font-black uppercase text-[10px] mb-1">Food Note</p>
                          <p className="text-white/90 whitespace-pre-wrap">{order.note}</p>
                        </div>
                      )}
                    </div>
                    <div>
                      <h3 className="text-white/30 font-black uppercase text-[10px] tracking-widest mb-2">
                        Order Items
                      </h3>
                      <ul className="space-y-3">
                        {order.items.map((item: any, i: number) => (
                          <li key={`${order._id}-${i}`} className="flex justify-between items-start font-bold gap-4 border-b border-white/5 pb-2 last:border-0">
                            <div className="flex flex-col">
                              <span>
                                {item.quantity}x {item.name}
                              </span>
                              {item.addedAt && (
                                <span className="text-[9px] text-white/40 uppercase tracking-widest font-normal mt-1">
                                  Added: {new Date(item.addedAt).toLocaleTimeString()}
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-3 shrink-0">
                              <span className="text-white/40">{item.price}</span>
                              <button
                                onClick={async () => {
                                  if (confirm(`Remove "${item.name}" from order?`)) {
                                    try {
                                      await removeItemFromOrder({ id: order._id, password, itemIndex: i })
                                    } catch (err: any) {
                                      alert(err.message || 'Failed to remove item')
                                    }
                                  }
                                }}
                                className="text-white/30 hover:text-red-500 hover:scale-110 transition-all font-black text-xs px-1"
                                title="Remove item"
                              >
                                ✕
                              </button>
                            </div>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-end">
                        <span className="text-[10px] font-black uppercase text-white/40">Total Amount</span>
                        <span className="text-xl font-black text-orange-600">
                          {order.totalPrice.toLocaleString()} IQD
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex xl:flex-col justify-end gap-2 shrink-0">
                  <button
                    onClick={() => confirmOrder({ id: order._id, password })}
                    className="bg-orange-600 text-white px-8 py-4 font-black uppercase text-xs tracking-widest hover:bg-red-500 transition-colors shadow-[0_0_15px_rgba(234,88,12,0.4)]"
                  >
                    Finish Order
                  </button>
                  <button
                    onClick={() => handlePrint(order)}
                    className="border border-white/20 px-8 py-4 font-black uppercase text-xs tracking-widest hover:bg-white hover:text-black transition-all"
                  >
                    Print Receipt
                  </button>
                  <button
                    onClick={async () => {
                      if (confirm(`Cancel and delete entire order for ${order.customerName}?`)) {
                        try {
                          await deleteOrder({ id: order._id, password })
                        } catch (err: any) {
                          alert(err.message || 'Failed to cancel order')
                        }
                      }
                    }}
                    className="border border-red-600/30 text-red-500 hover:bg-red-600 hover:text-white px-8 py-4 font-black uppercase text-xs tracking-widest transition-all"
                  >
                    Cancel Order
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  )
}
