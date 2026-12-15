import test from "node:test"
import assert from "node:assert/strict"
import {properties} from "../src/data/properties"
import {portfolio} from "../src/data/portfolio"
import {projection,simulate} from "../src/lib/economics"
import {dashboardPath} from "../src/lib/demo"
import {inboxFolder} from "../src/lib/inbox"

test("Los seis activos tienen previsiones consistentes",()=>{
  assert.equal(new Set(properties.map(p=>p.slug)).size,6)
  for(const p of properties){
    const base=projection(p)
    assert.ok(projection(p,"Conservador").monthly<base.monthly)
    assert.ok(base.monthly<projection(p,"Optimista").monthly)
    assert.equal(simulate(p,base.capital).monthlyShare,base.monthly)
  }
  assert.equal(simulate(properties[0],10000).monthlyShare,65)
})
test("Los informes cubren doce meses por vivienda",()=>{
  for(const asset of portfolio){
    assert.equal(asset.history.length,12)
    for(const entry of asset.history) assert.ok(Math.abs(entry.net*asset.share/100-entry.amount)<0.006)
  }
})
test("Las consultas son privadas y el retorno se limita al área de inversor",()=>{
  assert.throws(()=>inboxFolder("public"))
  assert.equal(dashboardPath("https://example.org"),"/dashboard")
  assert.equal(dashboardPath("/dashboard/perfil"),"/dashboard/perfil")
})
