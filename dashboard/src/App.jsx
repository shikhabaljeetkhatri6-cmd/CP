import { useState, useEffect, useRef } from "react";

/* ═══════════════════════════════════════════════════════
   GLOBAL STYLES
═══════════════════════════════════════════════════════ */
const G = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;900&family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@300;400&display=swap');

*{margin:0;padding:0;box-sizing:border-box;}
:root{
  --cream:#fdf8f0;
  --warm:#f5ede0;
  --paper:#faf5ec;
  --rust:#c94f1e;
  --rust2:#e8622e;
  --amber:#e8a020;
  --sage:#5a7a5a;
  --sage2:#7aaa72;
  --charcoal:#2a2218;
  --brown:#6b4226;
  --muted:#9e8e7e;
  --border:#e8ddd0;
  --card:#ffffff;
  --shadow:rgba(42,34,24,0.1);
}
body{background:var(--cream);font-family:'DM Sans',sans-serif;color:var(--charcoal);}
::-webkit-scrollbar{width:5px;}
::-webkit-scrollbar-track{background:var(--warm);}
::-webkit-scrollbar-thumb{background:var(--rust);border-radius:99px;}

@keyframes fadeUp{from{opacity:0;transform:translateY(20px);}to{opacity:1;transform:translateY(0);}}
@keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
@keyframes slideR{from{opacity:0;transform:translateX(20px);}to{opacity:1;transform:translateX(0);}}
@keyframes slideL{from{opacity:0;transform:translateX(-20px);}to{opacity:1;transform:translateX(0);}}
@keyframes pop{0%{transform:scale(.8);opacity:0;}100%{transform:scale(1);opacity:1;}}
@keyframes spin{to{transform:rotate(360deg);}}
@keyframes sway{0%,100%{transform:rotate(-3deg);}50%{transform:rotate(3deg);}}
@keyframes barW{from{width:0;}to{}}
@keyframes countUp{from{opacity:0;transform:translateY(8px);}to{opacity:1;transform:translateY(0);}}
@keyframes shimmer{0%{opacity:.5;}50%{opacity:1;}100%{opacity:.5;}}
@keyframes float{0%,100%{transform:translateY(0);}50%{transform:translateY(-6px);}}
@keyframes bg-pan{0%{background-position:0% 50%;}50%{background-position:100% 50%;}100%{background-position:0% 50%;}}
`;

/* ═══════════════════════════════════════════════════════
   DATA
═══════════════════════════════════════════════════════ */
const MENU_ITEMS = [
  { id:1, name:"Truffle Risotto", cat:"Mains", price:28, orders:142, rating:4.9, emoji:"🍝", trend:+12, calories:580, prep:"22 min" },
  { id:2, name:"Wagyu Burger", cat:"Mains", price:34, orders:118, rating:4.8, emoji:"🍔", trend:+8, calories:720, prep:"15 min" },
  { id:3, name:"Mango Tart", cat:"Desserts", price:12, orders:97, rating:4.7, emoji:"🥭", trend:+22, calories:340, prep:"8 min" },
  { id:4, name:"Spiced Lamb Chops", cat:"Mains", price:42, orders:89, rating:4.9, emoji:"🍖", trend:+5, calories:640, prep:"28 min" },
  { id:5, name:"Caesar Salad", cat:"Starters", price:14, orders:204, rating:4.6, emoji:"🥗", trend:-3, calories:280, prep:"10 min" },
  { id:6, name:"Lobster Bisque", cat:"Starters", price:18, orders:76, rating:4.8, emoji:"🦞", trend:+18, calories:420, prep:"12 min" },
  { id:7, name:"Crème Brûlée", cat:"Desserts", price:11, orders:131, rating:4.9, emoji:"🍮", trend:+9, calories:310, prep:"5 min" },
  { id:8, name:"Mushroom Flatbread", cat:"Starters", price:16, orders:88, rating:4.7, emoji:"🍕", trend:+14, calories:490, prep:"14 min" },
];

const ORDERS = [
  { id:"#4821", table:7, items:["Truffle Risotto","Crème Brûlée"], status:"Served", total:39, time:"2m ago", avatar:"👨‍🍳" },
  { id:"#4820", table:3, items:["Wagyu Burger","Caesar Salad"], status:"Cooking", total:48, time:"8m ago", avatar:"👩‍🍳" },
  { id:"#4819", table:12, items:["Lobster Bisque","Spiced Lamb Chops","Mango Tart"], status:"Ready", total:72, time:"11m ago", avatar:"👨‍🍳" },
  { id:"#4818", table:5, items:["Mushroom Flatbread","Crème Brûlée"], status:"Served", total:27, time:"18m ago", avatar:"👩‍🍳" },
  { id:"#4817", table:9, items:["Caesar Salad","Truffle Risotto"], status:"Served", total:42, time:"25m ago", avatar:"👨‍🍳" },
  { id:"#4816", table:2, items:["Wagyu Burger"], status:"Cooking", total:34, time:"32m ago", avatar:"👩‍🍳" },
];

const INVENTORY = [
  { name:"Premium Wagyu", stock:18, max:50, unit:"kg", status:"low", emoji:"🥩" },
  { name:"Black Truffle", stock:3, max:10, unit:"oz", status:"critical", emoji:"🫧" },
  { name:"Lobster", stock:24, max:30, unit:"pcs", status:"ok", emoji:"🦞" },
  { name:"Mango", stock:40, max:60, unit:"pcs", status:"ok", emoji:"🥭" },
  { name:"Heavy Cream", stock:8, max:20, unit:"L", status:"low", emoji:"🥛" },
  { name:"Fresh Pasta", stock:22, max:25, unit:"kg", status:"ok", emoji:"🍝" },
  { name:"Saffron", stock:1, max:5, unit:"g", status:"critical", emoji:"🌼" },
  { name:"Champignons", stock:15, max:20, unit:"kg", status:"ok", emoji:"🍄" },
];

const WEEK_REVENUE = [4200,5800,4900,7100,8400,9200,6700];
const WEEK_LABELS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const CAT_DATA = [
  { name:"Mains", pct:48, color:"var(--rust)" },
  { name:"Starters", pct:28, color:"var(--amber)" },
  { name:"Desserts", pct:24, color:"var(--sage)" },
];

const REVIEWS = [
  { name:"Sophie L.", rating:5, text:"The truffle risotto was absolutely divine. Best restaurant in the city!", dish:"Truffle Risotto", time:"1h ago", avatar:"👩" },
  { name:"Marcus T.", rating:5, text:"Wagyu burger changed my life. Perfectly cooked, incredible flavors.", dish:"Wagyu Burger", time:"3h ago", avatar:"👨" },
  { name:"Elena V.", rating:4, text:"Lovely atmosphere and great food. The lamb chops were spectacular.", dish:"Lamb Chops", time:"5h ago", avatar:"👩‍🦰" },
  { name:"James K.", rating:5, text:"Crème brûlée was a masterpiece. We'll definitely be coming back!", dish:"Crème Brûlée", time:"7h ago", avatar:"🧔" },
];

/* ═══════════════════════════════════════════════════════
   HOOKS
═══════════════════════════════════════════════════════ */
const useCount = (target, d=1200) => {
  const [v, setV] = useState(0);
  useEffect(() => {
    let s=null, raf;
    const tick = ts => {
      if(!s) s=ts;
      const p = Math.min((ts-s)/d,1);
      setV(Math.floor((1-Math.pow(1-p,3))*target));
      if(p<1) raf=requestAnimationFrame(tick);
    };
    raf=requestAnimationFrame(tick);
    return ()=>cancelAnimationFrame(raf);
  },[target,d]);
  return v;
};

/* ═══════════════════════════════════════════════════════
   MINI COMPONENTS
═══════════════════════════════════════════════════════ */
const Badge = ({ status }) => {
  const cfg = {
    Served:  { bg:"#e8f5e9", color:"#2e7d32", label:"✓ Served" },
    Cooking: { bg:"#fff3e0", color:"#e65100", label:"🔥 Cooking" },
    Ready:   { bg:"#e3f2fd", color:"#1565c0", label:"✦ Ready" },
  };
  const c = cfg[status] || cfg.Served;
  return <span style={{ fontSize:10.5, fontWeight:600, padding:"3px 9px", borderRadius:20, background:c.bg, color:c.color }}>{c.label}</span>;
};

const Stars = ({ n }) => (
  <span style={{ color:"#f59e0b", fontSize:12 }}>{"★".repeat(n)}{"☆".repeat(5-n)}</span>
);

const BarChart = ({ data, labels, color="#c94f1e" }) => {
  const max = Math.max(...data);
  return (
    <div style={{ display:"flex", alignItems:"flex-end", gap:8, height:100 }}>
      {data.map((v,i) => (
        <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:4, height:"100%" }}>
          <div style={{ flex:1, display:"flex", alignItems:"flex-end", width:"100%" }}>
            <div style={{
              width:"100%", borderRadius:"4px 4px 0 0",
              height:`${(v/max)*100}%`,
              background:`linear-gradient(to top,${color},${color}cc)`,
              transformOrigin:"bottom",
              animation:`pop .6s cubic-bezier(.34,1.56,.64,1) ${i*.07}s both`,
              cursor:"pointer", transition:"opacity .2s",
            }}
              onMouseEnter={e=>e.target.style.opacity=".7"}
              onMouseLeave={e=>e.target.style.opacity="1"}
            />
          </div>
          <span style={{ fontSize:10, color:"var(--muted)", fontFamily:"DM Mono" }}>{labels[i]}</span>
        </div>
      ))}
    </div>
  );
};

const DonutRing = ({ segments, size=130 }) => {
  const r=48, cx=65, cy=65, circ=2*Math.PI*r;
  let off=0;
  return (
    <svg width={size} height={size} viewBox="0 0 130 130">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--warm)" strokeWidth="16"/>
      {segments.map((s,i)=>{
        const dash=(s.pct/100)*circ, gap=circ-dash;
        const el=(
          <circle key={i} cx={cx} cy={cy} r={r} fill="none"
            stroke={s.color} strokeWidth="16"
            strokeDasharray={`${dash} ${gap}`}
            strokeDashoffset={-off*circ/100}
            strokeLinecap="round"
            style={{ transformOrigin:"65px 65px", transform:"rotate(-90deg)",
              animation:`fadeIn 1s ease ${i*.2}s both` }}
          />
        );
        off+=s.pct; return el;
      })}
      <text x={cx} y={cy-6} textAnchor="middle" fill="var(--charcoal)"
        style={{ fontSize:20, fontFamily:"Playfair Display", fontWeight:700 }}>$46k</text>
      <text x={cx} y={cy+14} textAnchor="middle" fill="var(--muted)"
        style={{ fontSize:9, fontFamily:"DM Mono" }}>this week</text>
    </svg>
  );
};

const Stat = ({ emoji, label, value, sub, color, delay=0 }) => {
  const num = parseInt(value.replace(/[^0-9]/g,""))||0;
  const animated = useCount(num, 1300);
  const display = value.replace(/[0-9]+/, animated.toLocaleString());
  return (
    <div style={{
      background:color||"#fff", borderRadius:20, padding:"22px 24px",
      border:"1px solid var(--border)", animation:`fadeUp .5s ease ${delay}s both`,
      boxShadow:"0 4px 20px var(--shadow)", position:"relative", overflow:"hidden",
    }}>
      <div style={{
        position:"absolute", right:-10, top:-10, fontSize:56, opacity:.08,
        animation:"float 3s ease-in-out infinite",
      }}>{emoji}</div>
      <div style={{ fontSize:28, marginBottom:6 }}>{emoji}</div>
      <div style={{ fontSize:11, color:"var(--muted)", fontFamily:"DM Mono", letterSpacing:".06em", textTransform:"uppercase", marginBottom:6 }}>{label}</div>
      <div style={{ fontSize:30, fontFamily:"Playfair Display", fontWeight:900, color:"var(--charcoal)", lineHeight:1 }}>{display}</div>
      {sub && <div style={{ fontSize:11, color:"var(--sage)", fontFamily:"DM Mono", marginTop:6 }}>{sub}</div>}
    </div>
  );
};

/* ═══════════════════════════════════════════════════════
   PAGES
═══════════════════════════════════════════════════════ */

/** OVERVIEW PAGE */
const PageOverview = () => (
  <div style={{ animation:"fadeIn .4s ease" }}>
    <div style={{ marginBottom:28 }}>
      <h2 style={{ fontFamily:"Playfair Display", fontSize:28, fontWeight:900, color:"var(--charcoal)" }}>
        Today's Overview 🍽️
      </h2>
      <p style={{ color:"var(--muted)", fontSize:13, fontFamily:"DM Mono", marginTop:4 }}>
        Friday, May 8 · Dinner service in progress
      </p>
    </div>

    {/* KPIs */}
    <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, marginBottom:24 }}>
      <Stat emoji="💰" label="Today's Revenue" value="$4,820" sub="↑ 14% vs yesterday" delay={.05} />
      <Stat emoji="🧾" label="Orders Served" value="184" sub="↑ 22 from last Friday" delay={.1} />
      <Stat emoji="🪑" label="Tables Active" value="12" sub="of 18 total" delay={.15} />
      <Stat emoji="⭐" label="Avg Rating" value="4.8" sub="from 43 reviews today" delay={.2} />
    </div>

    {/* Charts row */}
    <div style={{ display:"grid", gridTemplateColumns:"1.6fr 1fr", gap:16, marginBottom:24 }}>
      {/* Weekly revenue */}
      <div style={{ background:"#fff", borderRadius:20, padding:"22px 24px", border:"1px solid var(--border)", boxShadow:"0 4px 20px var(--shadow)", animation:"fadeUp .5s ease .25s both" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:20 }}>
          <div>
            <div style={{ fontFamily:"Playfair Display", fontSize:17, fontWeight:700 }}>Weekly Revenue</div>
            <div style={{ fontSize:11, color:"var(--muted)", fontFamily:"DM Mono" }}>Total: $46,300 this week</div>
          </div>
          <span style={{ background:"#fef3e2", color:"var(--rust)", fontSize:11, fontFamily:"DM Mono", padding:"4px 10px", borderRadius:20 }}>+18.4%</span>
        </div>
        <BarChart data={WEEK_REVENUE} labels={WEEK_LABELS} color="var(--rust)" />
      </div>

      {/* Category split */}
      <div style={{ background:"#fff", borderRadius:20, padding:"22px 24px", border:"1px solid var(--border)", boxShadow:"0 4px 20px var(--shadow)", animation:"fadeUp .5s ease .3s both" }}>
        <div style={{ fontFamily:"Playfair Display", fontSize:17, fontWeight:700, marginBottom:4 }}>Sales by Category</div>
        <div style={{ fontSize:11, color:"var(--muted)", fontFamily:"DM Mono", marginBottom:16 }}>Revenue distribution</div>
        <div style={{ display:"flex", justifyContent:"center", marginBottom:16 }}>
          <DonutRing segments={CAT_DATA} />
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
          {CAT_DATA.map(c=>(
            <div key={c.name} style={{ display:"flex", alignItems:"center", gap:8 }}>
              <div style={{ width:10, height:10, borderRadius:3, background:c.color, flexShrink:0 }}/>
              <span style={{ fontSize:12, fontFamily:"DM Sans", flex:1, fontWeight:500 }}>{c.name}</span>
              <span style={{ fontSize:12, fontFamily:"DM Mono", color:"var(--muted)" }}>{c.pct}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Recent orders */}
    <div style={{ background:"#fff", borderRadius:20, padding:"22px 24px", border:"1px solid var(--border)", boxShadow:"0 4px 20px var(--shadow)", animation:"fadeUp .5s ease .35s both" }}>
      <div style={{ fontFamily:"Playfair Display", fontSize:17, fontWeight:700, marginBottom:16 }}>Recent Orders</div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12 }}>
        {ORDERS.slice(0,3).map((o,i)=>(
          <div key={o.id} style={{
            background:"var(--warm)", borderRadius:14, padding:"16px",
            border:"1px solid var(--border)", animation:`pop .4s ease ${i*.08}s both`,
          }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
              <span style={{ fontFamily:"DM Mono", fontSize:12, fontWeight:500 }}>{o.id}</span>
              <Badge status={o.status} />
            </div>
            <div style={{ fontSize:18, marginBottom:4 }}>{o.avatar}</div>
            <div style={{ fontSize:13, fontWeight:600, marginBottom:4 }}>Table {o.table}</div>
            <div style={{ fontSize:11, color:"var(--muted)", marginBottom:8 }}>{o.items.join(", ")}</div>
            <div style={{ display:"flex", justifyContent:"space-between" }}>
              <span style={{ fontSize:13, fontFamily:"Playfair Display", fontWeight:700, color:"var(--rust)" }}>${o.total}</span>
              <span style={{ fontSize:10, color:"var(--muted)", fontFamily:"DM Mono" }}>{o.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/** MENU PAGE */
const PageMenu = () => {
  const [cat, setCat] = useState("All");
  const cats = ["All","Mains","Starters","Desserts"];
  const filtered = cat==="All" ? MENU_ITEMS : MENU_ITEMS.filter(m=>m.cat===cat);

  return (
    <div style={{ animation:"fadeIn .4s ease" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <div>
          <h2 style={{ fontFamily:"Playfair Display", fontSize:28, fontWeight:900 }}>Menu Performance 🍴</h2>
          <p style={{ color:"var(--muted)", fontSize:13, fontFamily:"DM Mono", marginTop:4 }}>Dish analytics & ratings</p>
        </div>
        <div style={{ display:"flex", gap:8 }}>
          {cats.map(c=>(
            <button key={c} onClick={()=>setCat(c)} style={{
              padding:"8px 16px", borderRadius:20, border:"1px solid var(--border)", cursor:"pointer",
              background: cat===c ? "var(--rust)" : "#fff",
              color: cat===c ? "#fff" : "var(--charcoal)",
              fontFamily:"DM Sans", fontWeight:600, fontSize:12, transition:"all .2s",
            }}>{c}</button>
          ))}
        </div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16 }}>
        {filtered.map((item,i)=>(
          <div key={item.id} style={{
            background:"#fff", borderRadius:20, overflow:"hidden",
            border:"1px solid var(--border)", boxShadow:"0 4px 20px var(--shadow)",
            animation:`fadeUp .4s ease ${i*.06}s both`,
            transition:"transform .2s, box-shadow .2s", cursor:"pointer",
          }}
            onMouseEnter={e=>{ e.currentTarget.style.transform="translateY(-4px)"; e.currentTarget.style.boxShadow="0 12px 32px var(--shadow)"; }}
            onMouseLeave={e=>{ e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow="0 4px 20px var(--shadow)"; }}
          >
            <div style={{
              background:`linear-gradient(135deg, var(--warm), var(--cream))`,
              height:110, display:"flex", alignItems:"center", justifyContent:"center",
              fontSize:52, position:"relative",
            }}>
              <span style={{ animation:"float 3s ease-in-out infinite", display:"block" }}>{item.emoji}</span>
              <span style={{
                position:"absolute", top:10, right:10, fontSize:10,
                background: item.trend>0 ? "#e8f5e9" : "#fce4ec",
                color: item.trend>0 ? "#2e7d32" : "#c62828",
                fontFamily:"DM Mono", padding:"2px 7px", borderRadius:20, fontWeight:500,
              }}>{item.trend>0?"+":""}{item.trend}%</span>
            </div>
            <div style={{ padding:"14px 16px" }}>
              <div style={{ fontSize:14, fontFamily:"Playfair Display", fontWeight:700, marginBottom:2 }}>{item.name}</div>
              <div style={{ fontSize:10, color:"var(--muted)", fontFamily:"DM Mono", marginBottom:8 }}>{item.cat}</div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
                <span style={{ fontSize:18, fontFamily:"Playfair Display", fontWeight:900, color:"var(--rust)" }}>${item.price}</span>
                <Stars n={Math.round(item.rating)} />
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:6 }}>
                {[["🧾", item.orders+" orders"],["⏱️", item.prep],["🔥", item.calories+" kcal"],["⭐", item.rating]].map(([ic,v])=>(
                  <div key={ic} style={{ background:"var(--warm)", borderRadius:8, padding:"5px 8px", fontSize:10, fontFamily:"DM Mono", color:"var(--brown)", display:"flex", gap:4, alignItems:"center" }}>
                    <span>{ic}</span><span>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/** ORDERS PAGE */
const PageOrders = () => {
  const [filter, setFilter] = useState("All");
  const statuses = ["All","Cooking","Ready","Served"];
  const counts = s => ORDERS.filter(o=>o.status===s).length;
  const filtered = filter==="All" ? ORDERS : ORDERS.filter(o=>o.status===filter);

  return (
    <div style={{ animation:"fadeIn .4s ease" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <div>
          <h2 style={{ fontFamily:"Playfair Display", fontSize:28, fontWeight:900 }}>Live Orders 🔥</h2>
          <p style={{ color:"var(--muted)", fontSize:13, fontFamily:"DM Mono", marginTop:4 }}>{ORDERS.length} orders today · 2 in progress</p>
        </div>
        <div style={{ display:"flex", gap:8 }}>
          {statuses.map(s=>(
            <button key={s} onClick={()=>setFilter(s)} style={{
              padding:"8px 16px", borderRadius:20, border:"1px solid var(--border)", cursor:"pointer",
              background: filter===s ? "var(--rust)" : "#fff",
              color: filter===s ? "#fff" : "var(--charcoal)",
              fontFamily:"DM Sans", fontWeight:600, fontSize:12, transition:"all .2s",
            }}>{s} {s!=="All"&&`(${counts(s)})`}</button>
          ))}
        </div>
      </div>

      <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
        {filtered.map((o,i)=>(
          <div key={o.id} style={{
            background:"#fff", borderRadius:16, padding:"18px 22px",
            border:"1px solid var(--border)", boxShadow:"0 2px 12px var(--shadow)",
            display:"flex", alignItems:"center", gap:16,
            animation:`slideR .4s ease ${i*.06}s both`,
          }}>
            <div style={{
              width:48, height:48, borderRadius:14, background:"var(--warm)",
              display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0,
            }}>{o.avatar}</div>
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:4 }}>
                <span style={{ fontFamily:"DM Mono", fontSize:13, fontWeight:600, color:"var(--rust)" }}>{o.id}</span>
                <span style={{ fontFamily:"Playfair Display", fontSize:14, fontWeight:700 }}>Table {o.table}</span>
                <Badge status={o.status} />
              </div>
              <div style={{ fontSize:12, color:"var(--muted)", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
                {o.items.join(" · ")}
              </div>
            </div>
            <div style={{ textAlign:"right", flexShrink:0 }}>
              <div style={{ fontSize:18, fontFamily:"Playfair Display", fontWeight:900, color:"var(--rust)", marginBottom:2 }}>${o.total}</div>
              <div style={{ fontSize:10, fontFamily:"DM Mono", color:"var(--muted)" }}>{o.time}</div>
            </div>
            <button style={{
              background:"var(--warm)", border:"1px solid var(--border)", borderRadius:10,
              padding:"8px 14px", fontFamily:"DM Sans", fontSize:12, fontWeight:600, cursor:"pointer",
              color:"var(--charcoal)", transition:"all .2s", flexShrink:0,
            }}
              onMouseEnter={e=>{ e.target.style.background="var(--rust)"; e.target.style.color="#fff"; e.target.style.border="1px solid var(--rust)"; }}
              onMouseLeave={e=>{ e.target.style.background="var(--warm)"; e.target.style.color="var(--charcoal)"; e.target.style.border="1px solid var(--border)"; }}
            >Details →</button>
          </div>
        ))}
      </div>

      {/* Summary bar */}
      <div style={{
        marginTop:24, background:"linear-gradient(135deg,var(--rust),#e8622e)",
        borderRadius:20, padding:"20px 28px",
        display:"flex", gap:32, alignItems:"center",
        boxShadow:"0 8px 32px rgba(201,79,30,.3)",
        animation:"fadeUp .5s ease .4s both",
      }}>
        {[["Total Orders","6"],["Revenue","$262"],["Avg Order","$43.7"],["Fastest","Table 3 · 8min"]].map(([l,v])=>(
          <div key={l}>
            <div style={{ fontSize:10, color:"rgba(255,255,255,.7)", fontFamily:"DM Mono", textTransform:"uppercase", marginBottom:4 }}>{l}</div>
            <div style={{ fontSize:20, fontFamily:"Playfair Display", fontWeight:900, color:"#fff" }}>{v}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

/** INVENTORY PAGE */
const PageInventory = () => {
  const critical = INVENTORY.filter(i=>i.status==="critical");
  const low = INVENTORY.filter(i=>i.status==="low");

  return (
    <div style={{ animation:"fadeIn .4s ease" }}>
      <div style={{ marginBottom:24 }}>
        <h2 style={{ fontFamily:"Playfair Display", fontSize:28, fontWeight:900 }}>Inventory 🥕</h2>
        <p style={{ color:"var(--muted)", fontSize:13, fontFamily:"DM Mono", marginTop:4 }}>Stock levels & alerts</p>
      </div>

      {/* Alert banners */}
      {critical.length > 0 && (
        <div style={{
          background:"#fce4ec", border:"1.5px solid #e57373", borderRadius:14, padding:"14px 18px",
          marginBottom:16, display:"flex", alignItems:"center", gap:12, animation:"fadeUp .4s ease both",
        }}>
          <span style={{ fontSize:20 }}>🚨</span>
          <div>
            <div style={{ fontSize:13, fontWeight:700, color:"#c62828", fontFamily:"Playfair Display" }}>Critical Stock Alert</div>
            <div style={{ fontSize:11, color:"#e53935", fontFamily:"DM Mono" }}>
              {critical.map(i=>i.emoji+" "+i.name).join(" · ")} — reorder immediately!
            </div>
          </div>
        </div>
      )}
      {low.length > 0 && (
        <div style={{
          background:"#fff8e1", border:"1.5px solid #ffcc02", borderRadius:14, padding:"14px 18px",
          marginBottom:20, display:"flex", alignItems:"center", gap:12, animation:"fadeUp .4s ease .05s both",
        }}>
          <span style={{ fontSize:20 }}>⚠️</span>
          <div>
            <div style={{ fontSize:13, fontWeight:700, color:"#f57f17", fontFamily:"Playfair Display" }}>Low Stock Warning</div>
            <div style={{ fontSize:11, color:"#f9a825", fontFamily:"DM Mono" }}>
              {low.map(i=>i.emoji+" "+i.name).join(" · ")} — consider reordering soon.
            </div>
          </div>
        </div>
      )}

      <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:14 }}>
        {INVENTORY.map((item,i)=>{
          const pct = Math.round((item.stock/item.max)*100);
          const barColor = item.status==="critical" ? "#e53935" : item.status==="low" ? "#f9a825" : "var(--sage2)";
          return (
            <div key={item.name} style={{
              background:"#fff", borderRadius:16, padding:"18px 20px",
              border:`1.5px solid ${item.status==="critical"?"#e5737344":item.status==="low"?"#ffcc0244":"var(--border)"}`,
              boxShadow:"0 2px 12px var(--shadow)",
              animation:`fadeUp .4s ease ${i*.05}s both`,
            }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
                <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                  <span style={{ fontSize:26 }}>{item.emoji}</span>
                  <div>
                    <div style={{ fontSize:14, fontFamily:"Playfair Display", fontWeight:700 }}>{item.name}</div>
                    <div style={{ fontSize:10, fontFamily:"DM Mono", color:"var(--muted)" }}>{item.stock} / {item.max} {item.unit}</div>
                  </div>
                </div>
                <span style={{
                  fontSize:10, fontFamily:"DM Mono", fontWeight:600, padding:"3px 10px", borderRadius:20,
                  background: item.status==="critical"?"#fce4ec":item.status==="low"?"#fff8e1":"#e8f5e9",
                  color: item.status==="critical"?"#c62828":item.status==="low"?"#f57f17":"#2e7d32",
                }}>
                  {item.status.toUpperCase()}
                </span>
              </div>
              <div style={{ height:6, background:"var(--warm)", borderRadius:99, overflow:"hidden" }}>
                <div style={{
                  height:"100%", width:`${pct}%`, background:barColor, borderRadius:99,
                  animation:"barW 1.2s cubic-bezier(.34,1.56,.64,1) both", transition:"width 1s ease",
                }}/>
              </div>
              <div style={{ fontSize:11, color:"var(--muted)", fontFamily:"DM Mono", marginTop:6, textAlign:"right" }}>{pct}% remaining</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** REVIEWS PAGE */
const PageReviews = () => {
  const avg = (REVIEWS.reduce((a,r)=>a+r.rating,0)/REVIEWS.length).toFixed(1);
  return (
    <div style={{ animation:"fadeIn .4s ease" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <div>
          <h2 style={{ fontFamily:"Playfair Display", fontSize:28, fontWeight:900 }}>Guest Reviews ⭐</h2>
          <p style={{ color:"var(--muted)", fontSize:13, fontFamily:"DM Mono", marginTop:4 }}>What your guests are saying</p>
        </div>
        <div style={{
          background:"linear-gradient(135deg,var(--amber),#f5a623)", borderRadius:16, padding:"14px 22px",
          textAlign:"center", boxShadow:"0 6px 24px rgba(232,160,32,.3)",
        }}>
          <div style={{ fontSize:36, fontFamily:"Playfair Display", fontWeight:900, color:"#fff" }}>{avg}</div>
          <Stars n={5} />
          <div style={{ fontSize:10, fontFamily:"DM Mono", color:"rgba(255,255,255,.8)", marginTop:4 }}>{REVIEWS.length} reviews today</div>
        </div>
      </div>

      {/* Rating distribution */}
      <div style={{
        background:"#fff", borderRadius:20, padding:"22px 24px", marginBottom:20,
        border:"1px solid var(--border)", boxShadow:"0 4px 20px var(--shadow)",
        animation:"fadeUp .4s ease .05s both",
      }}>
        <div style={{ fontFamily:"Playfair Display", fontSize:16, fontWeight:700, marginBottom:16 }}>Rating Breakdown</div>
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          {[5,4,3,2,1].map(star=>{
            const cnt = REVIEWS.filter(r=>r.rating===star).length;
            const pct = Math.round((cnt/REVIEWS.length)*100);
            return (
              <div key={star} style={{ display:"flex", alignItems:"center", gap:10 }}>
                <span style={{ fontSize:12, fontFamily:"DM Mono", width:20, textAlign:"right", color:"var(--charcoal)" }}>{star}</span>
                <span style={{ fontSize:12, color:"#f59e0b" }}>★</span>
                <div style={{ flex:1, height:8, background:"var(--warm)", borderRadius:99, overflow:"hidden" }}>
                  <div style={{
                    height:"100%", width:`${pct}%`, background:`linear-gradient(90deg,var(--amber),#f5a623)`,
                    borderRadius:99, animation:"barW 1s ease both",
                  }}/>
                </div>
                <span style={{ fontSize:11, fontFamily:"DM Mono", color:"var(--muted)", width:32 }}>{cnt}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Review cards */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:16 }}>
        {REVIEWS.map((r,i)=>(
          <div key={i} style={{
            background:"#fff", borderRadius:20, padding:"22px 24px",
            border:"1px solid var(--border)", boxShadow:"0 4px 20px var(--shadow)",
            animation:`fadeUp .4s ease ${.1+i*.07}s both`,
            position:"relative", overflow:"hidden",
          }}>
            <div style={{ position:"absolute", top:-8, right:12, fontSize:64, opacity:.05, fontFamily:"Playfair Display", fontWeight:900, lineHeight:1 }}>"</div>
            <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:14 }}>
              <div style={{
                width:44, height:44, borderRadius:"50%", background:"var(--warm)",
                display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0,
              }}>{r.avatar}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontFamily:"Playfair Display", fontSize:15, fontWeight:700 }}>{r.name}</div>
                <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                  <Stars n={r.rating} />
                  <span style={{ fontSize:10, fontFamily:"DM Mono", color:"var(--muted)" }}>{r.time}</span>
                </div>
              </div>
              <span style={{ background:"var(--warm)", borderRadius:10, padding:"4px 10px", fontSize:10, fontFamily:"DM Mono", color:"var(--brown)" }}>{r.dish}</span>
            </div>
            <p style={{ fontSize:13, lineHeight:1.7, color:"var(--charcoal)", fontStyle:"italic" }}>"{r.text}"</p>
          </div>
        ))}
      </div>

      {/* Highlight banner */}
      <div style={{
        marginTop:20, background:"linear-gradient(135deg,var(--sage),var(--sage2))",
        borderRadius:20, padding:"20px 28px",
        display:"flex", justifyContent:"space-between", alignItems:"center",
        boxShadow:"0 8px 32px rgba(90,122,90,.3)",
        animation:"fadeUp .5s ease .5s both",
      }}>
        <div>
          <div style={{ fontSize:14, color:"rgba(255,255,255,.8)", fontFamily:"DM Mono", marginBottom:4 }}>Most Praised Dish Today</div>
          <div style={{ fontSize:22, fontFamily:"Playfair Display", fontWeight:900, color:"#fff" }}>🍝 Truffle Risotto</div>
        </div>
        <div style={{ textAlign:"right" }}>
          <div style={{ fontSize:36, fontFamily:"Playfair Display", fontWeight:900, color:"#fff" }}>4.9 ⭐</div>
          <div style={{ fontSize:11, fontFamily:"DM Mono", color:"rgba(255,255,255,.7)" }}>from 28 mentions</div>
        </div>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════
   MAIN APP
═══════════════════════════════════════════════════════ */
const PAGES = [
  { id:"overview",  icon:"🏠", label:"Overview" },
  { id:"menu",      icon:"🍴", label:"Menu" },
  { id:"orders",    icon:"🧾", label:"Orders" },
  { id:"inventory", icon:"📦", label:"Inventory" },
  { id:"reviews",   icon:"⭐", label:"Reviews" },
];

export default function App() {
  const [page, setPage] = useState("overview");
  const [time, setTime] = useState(new Date());
  useEffect(()=>{ const t=setInterval(()=>setTime(new Date()),1000); return()=>clearInterval(t); },[]);

  const content = {
    overview:  <PageOverview />,
    menu:      <PageMenu />,
    orders:    <PageOrders />,
    inventory: <PageInventory />,
    reviews:   <PageReviews />,
  };

  return (
    <>
      <style>{G}</style>
      <div style={{ minHeight:"100vh", background:"var(--cream)", display:"flex" }}>
        {/* Sidebar */}
        <aside style={{
          width:220, flexShrink:0, background:"#fff",
          borderRight:"1px solid var(--border)", padding:"24px 14px",
          display:"flex", flexDirection:"column", gap:4,
          boxShadow:"2px 0 20px rgba(42,34,24,.06)",
          animation:"slideL .5s ease both",
        }}>
          {/* Logo */}
          <div style={{ padding:"8px 12px 28px" }}>
            <div style={{ display:"flex", alignItems:"center", gap:10 }}>
              <div style={{
                width:36, height:36, borderRadius:12,
                background:"linear-gradient(135deg,var(--rust),var(--amber))",
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:18, boxShadow:"0 4px 12px rgba(201,79,30,.3)",
              }}>🍽️</div>
              <div>
                <div style={{ fontFamily:"Playfair Display", fontWeight:900, fontSize:16, lineHeight:1.1 }}>Saveur</div>
                <div style={{ fontSize:9, fontFamily:"DM Mono", color:"var(--muted)", letterSpacing:".08em" }}>RESTAURANT OS</div>
              </div>
            </div>
          </div>

          {PAGES.map(p=>(
            <button key={p.id} onClick={()=>setPage(p.id)} style={{
              display:"flex", alignItems:"center", gap:10, padding:"11px 14px",
              borderRadius:12, border:"none", cursor:"pointer", textAlign:"left", width:"100%",
              background: page===p.id ? "linear-gradient(135deg,var(--rust),var(--rust2))" : "transparent",
              color: page===p.id ? "#fff" : "var(--charcoal)",
              fontFamily:"DM Sans", fontWeight:600, fontSize:13,
              boxShadow: page===p.id ? "0 4px 16px rgba(201,79,30,.3)" : "none",
              transition:"all .2s",
            }}
              onMouseEnter={e=>{ if(page!==p.id) e.currentTarget.style.background="var(--warm)"; }}
              onMouseLeave={e=>{ if(page!==p.id) e.currentTarget.style.background="transparent"; }}
            >
              <span style={{ fontSize:18 }}>{p.icon}</span>
              {p.label}
            </button>
          ))}

          <div style={{ flex:1 }}/>

          {/* Status */}
          <div style={{
            background:"var(--warm)", borderRadius:14, padding:"14px",
            border:"1px solid var(--border)",
          }}>
            <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:6 }}>
              <div style={{ width:7, height:7, borderRadius:"50%", background:"var(--sage2)", animation:"shimmer 2s infinite" }}/>
              <span style={{ fontSize:11, fontFamily:"DM Mono", color:"var(--sage)", fontWeight:600 }}>Kitchen Open</span>
            </div>
            <div style={{ fontSize:11, fontFamily:"DM Mono", color:"var(--muted)" }}>
              {time.toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"})}
            </div>
            <div style={{ fontSize:11, fontFamily:"DM Sans", color:"var(--brown)", fontWeight:600, marginTop:2 }}>
              Dinner Service 🌙
            </div>
          </div>
        </aside>

        {/* Main */}
        <main style={{ flex:1, overflow:"auto", padding:"28px 32px" }}>
          {/* Top bar */}
          <div style={{
            display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:28,
            animation:"fadeUp .4s ease both",
          }}>
            <div style={{ fontSize:11, fontFamily:"DM Mono", color:"var(--muted)" }}>
              📍 Saveur Bistro · 42 Rue de la Paix, Paris
            </div>
            <div style={{ display:"flex", gap:10, alignItems:"center" }}>
              <div style={{
                background:"#fff", border:"1px solid var(--border)", borderRadius:10,
                padding:"8px 14px", fontSize:12, fontFamily:"DM Mono", color:"var(--muted)",
                display:"flex", alignItems:"center", gap:8,
              }}>🔍 Search dishes...</div>
              <div style={{
                width:36, height:36, borderRadius:"50%",
                background:"linear-gradient(135deg,var(--rust),var(--amber))",
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:14, fontWeight:700, color:"#fff", cursor:"pointer",
                boxShadow:"0 4px 12px rgba(201,79,30,.3)",
              }}>C</div>
            </div>
          </div>

          {content[page]}
        </main>
      </div>
    </>
  );
}
