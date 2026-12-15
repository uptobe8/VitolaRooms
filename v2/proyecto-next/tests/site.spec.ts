import {test, expect} from "@playwright/test"
test("Navegación pública y área de demostración",async({page})=>{
  const base=process.env.SITE_TEST_URL||"http://localhost:3000"
  for(const route of ["/","/oportunidades","/oportunidades/chamberi-central","/contacto","/politica-de-cookies"]){
    await page.goto(base+route)
    await expect(page.locator("h1")).toBeVisible()
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBeTruthy()
  }
  await page.goto(base+"/dashboard")
  await expect(page).toHaveURL(/acceso-inversor/)
  await page.locator('form[action*="/api/demo"] button').first().click()
  await expect(page).toHaveURL(/\/dashboard$/)
})
