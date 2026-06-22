import { useState } from 'react'

// ---- SEED DATA (placeholder — replace with the client's real catalog) ----
const MATERIALS0 = {
  m1:{name:"Balloons (assorted)", unit:"pcs", stock:120},
  m2:{name:"Balloon arch frame", unit:"set", stock:1},
  m3:{name:"Helium tank", unit:"tank", stock:2},
  m4:{name:"Fairy string lights", unit:"roll", stock:6},
  m5:{name:"Backdrop cloth", unit:"pc", stock:3},
  m6:{name:"Photo booth props", unit:"set", stock:2},
  m7:{name:"Instant camera film", unit:"pack", stock:1},
  m8:{name:"Folding tables", unit:"pc", stock:8},
  m9:{name:"Table linen", unit:"pc", stock:10},
  m10:{name:"Chafing dishes", unit:"pc", stock:4},
  m11:{name:"Disposable plates", unit:"pcs", stock:200},
  m12:{name:"Centerpiece flowers", unit:"set", stock:0},
}
const ACTIVITIES0 = {
  a1:{name:"Balloon decor", bom:[["m1",80],["m2",2],["m3",1]]},
  a2:{name:"Stage & backdrop", bom:[["m5",1],["m4",4],["m12",2]]},
  a3:{name:"Photo booth", bom:[["m6",1],["m7",3],["m4",2]]},
  a4:{name:"Catering setup", bom:[["m8",4],["m9",4],["m10",3],["m11",100]]},
}
const SEED = [
  {id:"i1", client:"Reena D'Souza", phone:"97xxxxxx55", type:"Anniversary", status:"inquiry",
   date:"2026-07-12", venue:"", activities:[]},
  {id:"i2", client:"St. Mary's School", phone:"96xxxxxx38", type:"Annual day", status:"inquiry",
   date:"2026-07-20", venue:"", activities:[]},
  {id:"e1", client:"Sharma Family", phone:"98xxxxxx21", type:"Birthday party", status:"confirmed",
   date:"2026-06-28", venue:"Green Lawns Banquet, MG Road", activities:["a1","a3"]},
  {id:"e2", client:"Apex Corp", phone:"99xxxxxx07", type:"Product launch", status:"confirmed",
   date:"2026-07-04", venue:"Hotel Crestview, Hall 2", activities:["a2","a4"]},
]

// ── confetti pieces — defined once outside the component so they never re-randomize ──
// shape: 'ribbon' | 'circle' | 'rect' | 'triangle'
// x: left% | w/h: px | color | dur: animation-duration s | del: animation-delay s (negative = pre-started)
const CONFETTI = [
  {shape:'ribbon',   x:4,  w:4, h:14, color:'#f43f5e', dur:9,  del:-2 },
  {shape:'circle',   x:9,  w:7, h:7,  color:'#f59e0b', dur:12, del:-5 },
  {shape:'triangle', x:16, w:8, h:8,  color:'#10b981', dur:8,  del:-1 },
  {shape:'rect',     x:22, w:5, h:10, color:'#6366f1', dur:11, del:-7 },
  {shape:'circle',   x:28, w:8, h:8,  color:'#ec4899', dur:14, del:-3 },
  {shape:'ribbon',   x:35, w:5, h:12, color:'#06b6d4', dur:10, del:-9 },
  {shape:'circle',   x:41, w:6, h:6,  color:'#f43f5e', dur:7,  del:-4 },
  {shape:'rect',     x:47, w:4, h:13, color:'#f59e0b', dur:13, del:-6 },
  {shape:'triangle', x:53, w:7, h:7,  color:'#10b981', dur:9,  del:-2 },
  {shape:'circle',   x:58, w:9, h:9,  color:'#6366f1', dur:11, del:-8 },
  {shape:'ribbon',   x:64, w:5, h:11, color:'#ec4899', dur:8,  del:-1 },
  {shape:'rect',     x:70, w:6, h:10, color:'#06b6d4', dur:15, del:-5 },
  {shape:'circle',   x:76, w:6, h:6,  color:'#f43f5e', dur:10, del:-3 },
  {shape:'triangle', x:82, w:8, h:8,  color:'#f59e0b', dur:12, del:-7 },
  {shape:'ribbon',   x:88, w:4, h:14, color:'#10b981', dur:9,  del:-4 },
  {shape:'circle',   x:94, w:7, h:7,  color:'#6366f1', dur:11, del:-10},
  {shape:'rect',     x:6,  w:5, h:9,  color:'#ec4899', dur:13, del:-8 },
  {shape:'circle',   x:13, w:6, h:6,  color:'#06b6d4', dur:7,  del:-6 },
  {shape:'ribbon',   x:25, w:6, h:12, color:'#f43f5e', dur:14, del:-2 },
  {shape:'triangle', x:38, w:6, h:6,  color:'#f59e0b', dur:10, del:-9 },
  {shape:'circle',   x:50, w:8, h:8,  color:'#10b981', dur:8,  del:-1 },
  {shape:'rect',     x:62, w:5, h:9,  color:'#6366f1', dur:12, del:-5 },
  {shape:'ribbon',   x:74, w:5, h:11, color:'#ec4899', dur:11, del:-3 },
  {shape:'circle',   x:85, w:7, h:7,  color:'#06b6d4', dur:9,  del:-7 },
  {shape:'rect',     x:18, w:6, h:9,  color:'#f43f5e', dur:15, del:-4 },
  {shape:'ribbon',   x:45, w:6, h:13, color:'#f59e0b', dur:10, del:-6 },
]

function Confetti() {
  return (
    <div className="confetti-layer" aria-hidden="true">
      {CONFETTI.map((p, i) => (
        <i
          key={i}
          className={`cp cp-${p.shape}`}
          style={{
            left: `${p.x}%`,
            width: `${p.w}px`,
            height: `${p.h}px`,
            background: p.color,
            animationDuration: `${p.dur}s`,
            animationDelay: `${p.del}s`,
          }}
        />
      ))}
    </div>
  )
}

export default function App(){
  const [tab,setTab]=useState("pipeline")
  const [materials,setMaterials]=useState(MATERIALS0)
  const [events,setEvents]=useState(SEED)
  const [openId,setOpenId]=useState(null)
  const [form,setForm]=useState({client:"",phone:"",type:"",date:""})
  const [toastVisible,setToastVisible]=useState(false)
  const notifyStaff=()=>{ setToastVisible(true); setTimeout(()=>setToastVisible(false),2500) }
  const [waToast,setWaToast]=useState(false)
  const notifyWA=()=>{ setWaToast(true); setTimeout(()=>setWaToast(false),2500) }

  const inquiries=events.filter(e=>e.status==="inquiry")
  const confirmed=events.filter(e=>e.status==="confirmed")
  const open=events.find(e=>e.id===openId)

  const convert=(id)=>{ setEvents(events.map(e=>e.id===id?{...e,status:"confirmed"}:e)); setOpenId(id); setTab("pipeline") }
  const toggleActivity=(eid,aid)=>{
    setEvents(events.map(e=>{
      if(e.id!==eid)return e
      const has=e.activities.includes(aid)
      return {...e, activities: has? e.activities.filter(x=>x!==aid): [...e.activities,aid]}
    }))
  }
  const addInquiry=()=>{
    if(!form.client)return
    const id="n"+Date.now()
    setEvents([{id,...form,venue:"",activities:[],status:"inquiry"},...events])
    setForm({client:"",phone:"",type:"",date:""}); setTab("pipeline")
  }
  const rollup=(ev)=>{
    const need={}
    ev.activities.forEach(aid=>{ (ACTIVITIES0[aid]?.bom||[]).forEach(([mid,q])=>{ need[mid]=(need[mid]||0)+q }) })
    return Object.entries(need).map(([mid,qty])=>{
      const have=materials[mid].stock
      return {mid, name:materials[mid].name, unit:materials[mid].unit, qty, have, order:Math.max(0,qty-have)}
    })
  }

  return (
    <>
      <Confetti/>
      <div className="app">
        <header className="top">
          <div className="logo">
            <div className="mark">E</div>
            <div><h1>EventFlow</h1><span className="tagline-name">Ramya's events workspace</span><span>inquiry → event → staff &amp; materials</span></div>
          </div>
          <div className="demo-badge">PREVIEW · SAMPLE DATA</div>
        </header>

        <nav className="tabs">
          <button className={tab==="pipeline"?"active":""} onClick={()=>{setTab("pipeline");setOpenId(null)}}>Pipeline</button>
          <button className={tab==="new"?"active":""} onClick={()=>setTab("new")}>New inquiry</button>
          <button className={tab==="inventory"?"active":""} onClick={()=>setTab("inventory")}>Inventory</button>
        </nav>

        {tab==="pipeline" && !open && (
          <div>
            <div className="banner">
              <h2>👋 Hi Ramya — a working preview built from your workflow</h2>
              <p>Inquiries and confirmed clients are separated below. Tap a confirmed event to see staff tasks and the order list build themselves — that's the part you do by hand today.</p>
            </div>
            <div className="grid2">
              <div>
                <div className="col-head"><h3>Inquiries</h3><span className="count inq">{inquiries.length}</span></div>
                {inquiries.map(e=>(
                  <div className="card" key={e.id}>
                    <div className="nm">{e.client}</div>
                    <div className="meta">{e.type} · {e.phone||"no phone"}<br/>{e.date||"date TBD"}</div>
                    <div className="row-actions">
                      <button className="btn primary sm" onClick={()=>convert(e.id)}>Confirm booking →</button>
                      <button className="btn ghost sm" onClick={()=>setOpenId(e.id)}>Open</button>
                    </div>
                  </div>
                ))}
              </div>
              <div>
                <div className="col-head"><h3>Confirmed</h3><span className="count conf">{confirmed.length}</span></div>
                {confirmed.map(e=>(
                  <div className="card" key={e.id} onClick={()=>setOpenId(e.id)} style={{cursor:"pointer"}}>
                    <div className="nm">{e.client}</div>
                    <div className="meta">{e.type} · {e.date}<br/>{e.venue}</div>
                    {e.activities.map(a=><span className="pill" key={a}>{ACTIVITIES0[a]?.name}</span>)}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab==="pipeline" && open && (
          <div>
            <button className="back" onClick={()=>setOpenId(null)}>← Back to pipeline</button>
            <div className="detail-head">
              <div className="nm">{open.client}</div>
              <div className="sub">
                <span>📅 <b>{open.date||"date TBD"}</b></span>
                <span>📍 <b>{open.venue||"venue TBD"}</b></span>
                <span>🎉 <b>{open.type}</b></span>
                <span>📞 <b>{open.phone}</b></span>
              </div>
            </div>

            <div className="panel">
              <h4>Activities chosen <span style={{fontWeight:600,textTransform:"none",letterSpacing:0,color:"var(--brand-ink)"}}>— tap to add/remove, watch everything below update</span></h4>
              {Object.entries(ACTIVITIES0).map(([aid,a])=>{
                const on=open.activities.includes(aid)
                return (
                  <div className={"actv"+(on?" on":"")} key={aid} onClick={()=>toggleActivity(open.id,aid)}>
                    <div className="chk">{on?"✓":""}</div>
                    <div className="t">{a.name}</div>
                    <div className="c">{a.bom.length} materials</div>
                  </div>
                )
              })}
            </div>

            {open.activities.length>0 ? (<>
              <div className="panel">
                <h4>⚡ Staff task — auto-generated</h4>
                <div className="task-card">
                  <div className="when">{open.date||"DATE TBD"}</div>
                  <div className="where">{open.venue||"Venue TBD"}</div>
                  <ul>{open.activities.map(a=><li key={a}><span className="dot"></span>{ACTIVITIES0[a]?.name}</li>)}</ul>
                </div>
              </div>
              <div className="panel">
                <h4>📦 Materials &amp; order list — auto-generated</h4>
                <table>
                  <thead><tr><th>Material</th><th className="r">Needed</th><th className="r">In stock</th><th className="r">Status</th></tr></thead>
                  <tbody>
                    {rollup(open).map(r=>(
                      <tr key={r.mid}>
                        <td>{r.name}</td>
                        <td className="r">{r.qty} {r.unit}</td>
                        <td className="r">{r.have}</td>
                        <td className="r">{r.order>0 ? <span className="tag order">order {r.order}</span> : <span className="tag have">in stock</span>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="summary">
                  <div className="stat"><div className="k">Materials needed</div><div className="v">{rollup(open).length}</div></div>
                  <div className="stat"><div className="k">To order</div><div className="v order">{rollup(open).filter(r=>r.order>0).length}</div></div>
                </div>
                <div className="row-actions">
                  <button className="btn ghost sm" onClick={()=>window.print()}>🖨 Print staff sheet</button>
                  <button className="btn primary sm" onClick={notifyWA}>📲 Notify staff on WhatsApp</button>
                  <button className="btn ghost sm" onClick={notifyStaff}>🔔 Notify staff</button>
                </div>
                {toastVisible && <div className="toast">✓ Task sent to staff</div>}
                {waToast && <div className="toast toast-bottom">✓ Task sent to {open.activities.length} staff via WhatsApp</div>}
              </div>
            </>) : (
              <div className="hint">Pick one or more activities above and the staff task card and material order list will appear here instantly.</div>
            )}
          </div>
        )}

        {tab==="new" && (
          <div className="panel" style={{maxWidth:460}}>
            <h4>New inquiry</h4>
            <div className="field"><label>Client name</label><input value={form.client} onChange={e=>setForm({...form,client:e.target.value})} placeholder="e.g. Patel Family"/></div>
            <div className="field"><label>Phone</label><input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="Phone number"/></div>
            <div className="field"><label>Event type</label><input value={form.type} onChange={e=>setForm({...form,type:e.target.value})} placeholder="e.g. Wedding, Birthday"/></div>
            <div className="field"><label>Tentative date</label><input type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/></div>
            <button className="btn primary" onClick={addInquiry}>Add to pipeline</button>
          </div>
        )}

        {tab==="inventory" && (
          <div className="panel">
            <h4>Inventory — current stock</h4>
            <div className="hint">Change any quantity, then reopen an event — the order list recalculates automatically.</div>
            {Object.entries(materials).map(([mid,m])=>(
              <div className="inv-row" key={mid}>
                <span className="nm">{m.name}</span>
                <input type="number" value={m.stock} onChange={e=>setMaterials({...materials,[mid]:{...m,stock:+e.target.value||0}})}/>
                <span className="unit">{m.unit}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
