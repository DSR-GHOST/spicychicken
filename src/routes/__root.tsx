import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRouteWithContext,
} from '@tanstack/react-router'
import * as React from 'react'
import type { QueryClient } from '@tanstack/react-query'
import appCss from '~/styles/app.css?url'

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient
}>()({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'App',
      },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', href: '/favicon.ico' },
    ],
  }),
  errorComponent: ({ error }) => (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-12">
      <div className="max-w-md text-center">
        <h1 className="text-6xl font-black italic text-yellow-400 mb-6 tracking-tighter">ERROR</h1>
        <p className="font-bold uppercase tracking-widest text-xs opacity-50 mb-8">{error.message}</p>
        <button 
          onClick={() => window.location.reload()}
          className="bg-white text-black px-8 py-3 font-black uppercase tracking-widest text-xs hover:bg-yellow-400 transition-all"
        >
          Refresh Page
        </button>
      </div>
    </div>
  ),
  pendingComponent: () => (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin" />
    </div>
  ),
  notFoundComponent: () => <div>Route not found</div>,
  component: RootComponent,
})

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
