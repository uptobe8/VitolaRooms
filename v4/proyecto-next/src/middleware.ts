import { NextRequest, NextResponse } from "next/server"

export function middleware(request:NextRequest){
  const headers=new Headers(request.headers)
  headers.set("x-vitola-path",request.nextUrl.pathname)
  const response=NextResponse.next({request:{headers}})
  response.headers.set("Cache-Control","private, no-store")
  response.headers.set("X-Robots-Tag","noindex, nofollow")
  return response
}
export const config={matcher:["/dashboard/:path*"]}
