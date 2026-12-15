export const demoCookie = "vitola_demo"
export const localProfile = "vitola.demo.perfil"

export function dashboardPath(destination?:string|null){
  return typeof destination==="string"&&/^\/dashboard(?:\/[a-z0-9-]+)*$/.test(destination)?destination:"/dashboard"
}
