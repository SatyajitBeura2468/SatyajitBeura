// Portfolio state endpoint.
const store = globalThis.__satyasomState || (globalThis.__satyasomState = {
  whispers: [],
  circuitLeaderboard: [['SAT','in',45000],['PUF','in',52000]],
  cookiesCount: 0,
  cataclysmCount: 0,
  hits: new Map()
})
const blocked = ['http','www.','spam','casino']
function clean(value, max){ return String(value || '').replace(/[<>"']/g,'').trim().slice(0,max) }
function payload(type='init'){
  return { type, whispers: store.whispers.slice(-30), circuitLeaderboard: store.circuitLeaderboard.slice(0,10),
    circuitResetTime: Date.now() + 86400000, cookiesCount: store.cookiesCount,
    cataclysmCount: store.cataclysmCount, cataclysmProgress: 0, cataclysmRunning: false, easterEggs: [] }
}
export default async function handler(req,res){
  res.setHeader('Access-Control-Allow-Origin','https://satyajitbeura2468.github.io')
  res.setHeader('Access-Control-Allow-Methods','GET,POST,OPTIONS')
  res.setHeader('Access-Control-Allow-Headers','Content-Type')
  if(req.method==='OPTIONS') return res.status(204).end()
  if(req.method==='GET') return res.status(200).json(payload())
  if(req.method!=='POST') return res.status(405).json({error:'Method not allowed'})
  const ip = String(req.headers['x-forwarded-for'] || 'local').split(',')[0]
  const now = Date.now(); const hits=(store.hits.get(ip)||[]).filter(t=>now-t<60000)
  if(hits.length>=20) return res.status(429).json({error:'Slow down'})
  hits.push(now); store.hits.set(ip,hits)
  const body = typeof req.body==='string' ? JSON.parse(req.body||'{}') : (req.body||{})
  if(body.type==='whispersInsert'){
    const message=clean(body.message,30)
    if(message && !blocked.some(w=>message.toLowerCase().includes(w))){
      store.whispers.push({id:now+'-'+Math.random().toString(36).slice(2,7),message,countryCode:clean(body.countryCode,2).toLowerCase(),x:Number(body.x)||0,y:Number(body.y)||0,z:Number(body.z)||0})
      store.whispers=store.whispers.slice(-30)
    }
    return res.status(200).json(payload('whispersInsert'))
  }
  if(body.type==='circuitInsert'){
    const tag=clean(body.tag,3).toUpperCase(); const duration=Math.round(Number(body.duration)||0)
    if(tag.length===3 && duration>5000 && duration<600000){
      store.circuitLeaderboard.push([tag,clean(body.countryCode,2).toLowerCase(),duration])
      store.circuitLeaderboard.sort((a,b)=>a[2]-b[2]); store.circuitLeaderboard=store.circuitLeaderboard.slice(0,10)
    }
    return res.status(200).json(payload('circuitUpdate'))
  }
  if(body.type==='cookiesInsert'){ store.cookiesCount += Math.min(100,Math.max(0,Number(body.amount)||0)); return res.status(200).json(payload('cookiesUpdate')) }
  if(body.type==='cataclysmInsert'){ store.cataclysmCount += 1; return res.status(200).json(payload('cataclysmUpdate')) }
  return res.status(200).json(payload())
}
