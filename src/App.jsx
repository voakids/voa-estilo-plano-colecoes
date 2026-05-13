import { useState } from "react";

const C = {
  bg:"#0E0C0A", bg2:"#1A1714", bg3:"#16130F",
  gold:"#C9A97A", cream:"#F5EFE6", muted:"#A89880",
  dim:"#6B5E52", rule:"#2A2520",
  red:"#C47A7A", green:"#7A9E7E", blue:"#7A8BA0", purp:"#9A7AAA",
};

// Coleções com cores e prioridade
const COLS = [
  { id:"mat",   emoji:"🤰", nome:"Maternidade",    sub:"A coleção mais pessoal do ano",       cor:"#C9A97A", onda:1, tipo:"URGENTE" },
  { id:"baby",  emoji:"🌱", nome:"Baby",            sub:"O começo da história",                cor:"#7A9E7E", onda:1, tipo:"URGENTE" },
  { id:"bale",  emoji:"🩰", nome:"Balé",            sub:"Cápsula — graça e delicadeza",        cor:"#9A7AAA", onda:2, tipo:"CÁPSULA" },
  { id:"verao", emoji:"☀️", nome:"Verão",           sub:"A maior coleção do semestre",         cor:"#C47A7A", onda:2, tipo:"PADRÃO" },
  { id:"beach", emoji:"🌊", nome:"Beachwear",       sub:"Unificar com Verão",                  cor:"#7A8BA0", onda:2, tipo:"INTEGRAR" },
  { id:"natal", emoji:"🎄", nome:"Natal & Família", sub:"No álbum da vovó",                   cor:"#8E6E6E", onda:3, tipo:"PADRÃO" },
];

// Semanas de maio até dezembro com o que acontece
const HOJE = "12 Mai";
const BEBE = "Out/2026";

// Cenário por coleção: cada célula é uma semana (mai semana 2 = agora)
// Formato: {fase, urgente}
const SEMANAS = [
  "Mai S2","Mai S3","Mai S4","Jun S1","Jun S2","Jun S3","Jun S4",
  "Jul S1","Jul S2","Jul S3","Jul S4","Ago S1","Ago S2","Ago S3","Ago S4",
  "Set S1","Set S2","Set S3","Set S4","Out S1","Out S2","Nov S1","Nov S2","Nov S3",
];

const GRID = {
  mat:   ["AGORA","mood","tec","brf","brf","amo","amo","apr","prod","prod","prod","foto","edit","edit","VIP","LANÇ","vnd","vnd","vnd","vnd","","","",""],
  baby:  ["AGORA","mood","tec","brf","brf","amo","amo","apr","prod","prod","prod","prod","foto","edit","VIP","","LANÇ","vnd","vnd","vnd","vnd","","",""],
  bale:  ["","","mood","tec","brf","amo","apr","prod","foto","edit","VIP","LANÇ","vnd","vnd","","","","","","","","","",""],
  verao: ["","","","pesq","mood","tec","brf","brf","amo","amo","apr","prod","prod","prod","foto","edit","VIP","LANÇ","vnd","vnd","vnd","","",""],
  beach: ["","","","","","","UNIF","UNIF","UNIF","UNIF","UNIF","UNIF","UNIF","UNIF","UNIF","UNIF","UNIF","LANÇ","vnd","vnd","vnd","","",""],
  natal: ["","","","","","","","pesq","mood","tec","brf","amo","apr","prod","prod","prod","foto","edit","VIP","LANÇ","vnd","vnd","",""],
};

const FASE_COR = {
  AGORA:"#C9A97A", mood:"#2A2240", tec:"#1A2A2A", brf:"#1A2A1A",
  amo:"#1A1A2A", apr:"#2A1A1A", prod:"#201A10", foto:"#1A1020",
  edit:"#10181A", VIP:"#2A1A00", LANÇ:"#C9A97A", vnd:"#162010",
  pesq:"#202010", UNIF:"#1A1A2A",
};
const FASE_LBL = {
  AGORA:"COMEÇAR AGORA", mood:"Moodboard", tec:"Tecidos", brf:"Fornecedor",
  amo:"Amostras", apr:"Aprovação", prod:"Produção", foto:"Foto",
  edit:"Edição", VIP:"VIP", LANÇ:"LANÇAMENTO", vnd:"Vendas",
  pesq:"Pesquisa", UNIF:"↗ Unificado c/ Verão",
};
const FASE_TEXT = {
  AGORA:"#C9A97A", mood:"#9A7AAA", tec:"#7A9E7E", brf:"#7A9E7E",
  amo:"#7A8BA0", apr:"#C47A7A", prod:"#C9A97A", foto:"#9A7AAA",
  edit:"#7A8BA0", VIP:"#C9A97A", LANÇ:"#0E0C0A", vnd:"#7A9E7E",
  pesq:"#8A8A60", UNIF:"#7A8BA0",
};

// Briefing por coleção
const BRIEFING_FIELDS = [
  { id:"narrativa",  label:"Narrativa / Conceito",        tipo:"textarea", ph:"" },
  { id:"paleta",     label:"Paleta de Cores",             tipo:"text",     ph:"" },
  { id:"pecas",      label:"Peças-Chave (mín. 5)",       tipo:"textarea", ph:"" },
  { id:"fornecedor", label:"Fornecedor",                  tipo:"text",     ph:"" },
  { id:"prazo_amo",  label:"Prazo das Amostras",          tipo:"text",     ph:"" },
  { id:"data_foto",  label:"Data da Sessão Fotográfica",  tipo:"text",     ph:"" },
  { id:"data_lanc",  label:"Data de Lançamento",          tipo:"text",     ph:"" },
  { id:"orcamento",  label:"Orçamento (R$)",              tipo:"text",     ph:"" },
  { id:"obs",        label:"Alertas / Interligações",     tipo:"textarea", ph:"" },
];

const ETAPAS_COL = {
  mat:  [
    { sem:"SEMANA 1-2 (MAIO)",   et:"Briefing Maternidade",  resp:"Pamella + Estilo",  entrega:"Moodboard + 8 looks definidos + paleta",     status:"urgente" },
    { sem:"SEMANA 3-4 (MAIO)",   et:"Tecidos + Fornecedor",  resp:"Gestora + Estilo",  entrega:"Amostras de tecido pedidas + reunião feita",  status:"urgente" },
    { sem:"SEMANA 5-6 (JUNHO)",  et:"Amostras",              resp:"Estilo + Pamella",  entrega:"Protótipos aprovados",                        status:"normal"  },
    { sem:"SEMANA 7 (JUNHO)",    et:"Aprovação Final",       resp:"Pamella",           entrega:"Lista final assinada",                        status:"normal"  },
    { sem:"SEMANA 8-10 (JUL)",   et:"Produção",              resp:"Gestora",           entrega:"Peças entregues e aprovadas no QC",           status:"normal"  },
    { sem:"SEMANA 11 (AGO)",     et:"Sessão Fotográfica",    resp:"Estilo + Mkt",      entrega:"Pamella GRÁVIDA na campanha — momento único", status:"especial"},
    { sem:"SEMANA 12-13 (AGO)",  et:"Edição + Conteúdo",     resp:"Marketing",         entrega:"Banco de imagens + calendário de lançamento", status:"normal"  },
    { sem:"SEMANA 14 (AGO)",     et:"▶ VIP + LANÇAMENTO",   resp:"Todo o time",       entrega:"Coleção Maternidade ao vivo",                 status:"lanc"    },
  ],
  baby: [
    { sem:"SEMANA 1-2 (MAIO)",   et:"Briefing Baby",         resp:"Pamella + Estilo",  entrega:"Conceito + peças + paleta definidos",         status:"urgente" },
    { sem:"SEMANA 3-4 (MAIO)",   et:"Tecidos certificados",  resp:"Gestora + Estilo",  entrega:"Algodão orgânico + voil pedidos c/ amostras", status:"urgente" },
    { sem:"SEMANA 5-6 (JUNHO)",  et:"Amostras baby",         resp:"Estilo + Pamella",  entrega:"Modelagem em bebê real se possível",           status:"normal"  },
    { sem:"SEMANA 7 (JUNHO)",    et:"Aprovação Final",       resp:"Pamella",           entrega:"Linha baby aprovada completa",                status:"normal"  },
    { sem:"SEMANA 8-11 (JUL)",   et:"Produção Baby",         resp:"Gestora",           entrega:"Peças baby + QC 100%",                        status:"normal"  },
    { sem:"SEMANA 12 (AGO)",     et:"Sessão Fotográfica",    resp:"Estilo + Mkt",      entrega:"UNIFICAR c/ sessão Maternidade — mesmo dia",  status:"especial"},
    { sem:"SEMANA 13-14 (AGO)",  et:"Edição + Conteúdo",     resp:"Marketing",         entrega:"Conteúdo baby + maternidade integrados",      status:"normal"  },
    { sem:"SEMANA 16 (SET)",     et:"▶ VIP + LANÇAMENTO",   resp:"Todo o time",       entrega:"Baby ao vivo — semanas antes do bebê nascer", status:"lanc"    },
  ],
  bale: [
    { sem:"SEMANA 3 (MAIO)",     et:"Briefing Balé",         resp:"Pamella + Estilo",  entrega:"Cápsula de 6-8 peças — graça e delicadeza",   status:"urgente" },
    { sem:"SEMANA 4-5 (MAIO-JUN)",et:"Tecidos + Amostras",  resp:"Gestora + Estilo",  entrega:"Tule, cetim, malha — amostras em 2 semanas",  status:"urgente" },
    { sem:"SEMANA 6 (JUN)",      et:"Aprovação",             resp:"Pamella",           entrega:"Cápsula aprovada para produção",              status:"normal"  },
    { sem:"SEMANA 7-8 (JUN-JUL)",et:"Produção",             resp:"Gestora",           entrega:"8 peças prontas e no QC",                     status:"normal"  },
    { sem:"SEMANA 9 (JUL)",      et:"Sessão fotográfica",    resp:"Estilo + Mkt",      entrega:"Editorial balé — estúdio ou escola de dança", status:"especial"},
    { sem:"SEMANA 10 (JUL)",     et:"Edição + Conteúdo",     resp:"Marketing",         entrega:"Conteúdo completo da cápsula",                status:"normal"  },
    { sem:"SEMANA 11 (AGO)",     et:"▶ LANÇAMENTO",         resp:"Todo o time",       entrega:"Balé ao vivo — agosto",                       status:"lanc"    },
  ],
  verao: [
    { sem:"SEMANA 4 (MAIO)",     et:"Pesquisa + Moodboard",  resp:"Estilo + Pamella",  entrega:"Board verão: paleta, tecidos, 10+ peças",     status:"urgente" },
    { sem:"SEMANA 5-6 (JUN)",    et:"Tecidos + Fornecedor",  resp:"Gestora + Estilo",  entrega:"Linho, voil, popeline — amostras pedidas",    status:"urgente" },
    { sem:"SEMANA 7-8 (JUN-JUL)",et:"Amostras + Aprovação", resp:"Estilo + Pamella",  entrega:"Protótipos aprovados e lista final",           status:"normal"  },
    { sem:"SEMANA 9-11 (JUL)",   et:"Produção",              resp:"Gestora",           entrega:"Peças do verão + QC",                         status:"normal"  },
    { sem:"SEMANA 14 (AGO)",     et:"Sessão fotográfica",    resp:"Estilo + Mkt",      entrega:"UNIFICAR c/ Beachwear — mesmo dia/locação",   status:"especial"},
    { sem:"SEMANA 15-16 (SET)",  et:"Edição + VIP",          resp:"Marketing",         entrega:"Conteúdo + acesso VIP antecipado",            status:"normal"  },
    { sem:"SEMANA 17 (SET)",     et:"▶ LANÇAMENTO",         resp:"Todo o time",       entrega:"Verão ao vivo — setembro",                    status:"lanc"    },
  ],
  beach: [
    { sem:"—",                   et:"INTEGRAR com Verão",    resp:"Pamella + Estilo",  entrega:"Beachwear como categoria dentro do Verão — mesma sessão, mesmo lançamento", status:"especial" },
    { sem:"SEMANA 4 (MAIO)",     et:"Definir as peças beach",resp:"Pamella + Estilo",  entrega:"Saídas de praia, maiôs, kaftans infantis — paleta unificada com Verão",     status:"urgente" },
    { sem:"SEMANA 9-11 (JUL)",   et:"Produção Beach",        resp:"Gestora",           entrega:"Peças beach produzidas junto com Verão se possível",                       status:"normal"  },
    { sem:"SEMANA 14 (AGO)",     et:"Sessão fotográfica",    resp:"Estilo + Mkt",      entrega:"Locação: piscina, praia ou jardim com água — junto com Verão",             status:"especial"},
    { sem:"SEMANA 17 (SET)",     et:"▶ LANÇAMENTO",         resp:"Todo o time",       entrega:"Beach dentro do lançamento Verão — 1 lançamento, 2 mundos",               status:"lanc"    },
  ],
  natal: [
    { sem:"SEMANA 9 (JUL)",      et:"Pesquisa + Moodboard",  resp:"Estilo + Pamella",  entrega:"Paleta Natal, looks família, conceito",       status:"urgente" },
    { sem:"SEMANA 10 (JUL)",     et:"Tecidos + Fornecedor",  resp:"Gestora + Estilo",  entrega:"Veludo, tule, crepe — reunião com fornecedor", status:"urgente" },
    { sem:"SEMANA 11-12 (AGO)",  et:"Amostras + Aprovação",  resp:"Estilo + Pamella",  entrega:"Protótipos Natal aprovados",                  status:"normal"  },
    { sem:"SEMANA 13-15 (AGO-SET)",et:"Produção Natal",      resp:"Gestora",           entrega:"Peças de Natal produzidas + QC",              status:"normal"  },
    { sem:"SEMANA 17 (SET)",     et:"Sessão fotográfica",    resp:"Estilo + Mkt",      entrega:"Editorial família de Natal",                  status:"especial"},
    { sem:"SEMANA 18-19 (OUT)",  et:"Edição + VIP",          resp:"Marketing",         entrega:"Campanha de Natal pronta",                    status:"normal"  },
    { sem:"SEMANA 20 (OUT)",     et:"▶ VIP + LANÇAMENTO",   resp:"Todo o time",       entrega:"Natal ao vivo — novembro para as vendas",     status:"lanc"    },
  ],
};

const ALERTA_GERAL = [
  { tipo:"🔴 CRÍTICO", msg:"Maternidade e Baby precisam começar ESTA SEMANA. Qualquer dia perdido agora é 1 dia a menos antes do bebê nascer." },
  { tipo:"🟡 ESTRATÉGIA", msg:"Beachwear NÃO é uma coleção separada. É uma categoria dentro do lançamento Verão. Isso economiza 1 sessão de foto e 1 lançamento inteiro." },
  { tipo:"🟡 ESTRATÉGIA", msg:"Maternidade e Baby compartilham a mesma sessão fotográfica em agosto — com Pamella grávida. Esse momento não se repete. É a campanha mais forte do ano." },
  { tipo:"🟠 ATENÇÃO", msg:"Verão começa com 4 semanas de atraso em relação ao ideal. Compensa fazendo menos peças por coleção (6-8 peças-chave em vez de 12-15)." },
  { tipo:"🟠 ATENÇÃO", msg:"Natal pode ser lançado em outubro para o VIP e novembro para o público. Com bebê nascendo em outubro, o lançamento já pode estar pronto antes." },
  { tipo:"🟢 POSSÍVEL", msg:"Com esse plano, você lança 5 coleções (+ 1 integrada) antes de dezembro — incluindo a mais importante da sua história como fundadora." },
];

// ─── Components ──────────────────────────────────────────────────────────────
const StatusBadge = ({ s }) => {
  const map = {
    urgente:  { bg:"#2A1010", txt:"#C47A7A", label:"URGENTE AGORA" },
    normal:   { bg:C.bg2,     txt:C.muted,   label:"Programado"   },
    especial: { bg:"#1A1020", txt:"#9A7AAA", label:"★ Especial"   },
    lanc:     { bg:"#C9A97A", txt:C.bg,      label:"▶ LANÇAMENTO" },
  };
  const x = map[s] || map.normal;
  return <span style={{ background:x.bg,color:x.txt,padding:"2px 8px",borderRadius:2,fontSize:8,letterSpacing:1 }}>{x.label}</span>;
};

export default function CenarioColecoes() {
  const [aba, setAba]       = useState("cenario");
  const [colSel, setColSel] = useState("mat");
  const [briefing, setBriefing] = useState({});
  const [etStatus, setEtStatus] = useState({});
  const [notif, setNotif]   = useState(null);

  const col = COLS.find(c => c.id === colSel);
  const upB = (id, val) => setBriefing(b => ({...b, [`${colSel}_${id}`]: val}));
  const getB = (id) => briefing[`${colSel}_${id}`] || "";
  const upEt = (idx, val) => setEtStatus(e => ({...e, [`${colSel}_${idx}`]: val}));
  const getEt = (idx) => etStatus[`${colSel}_${idx}`] || "Pendente";

  const notify = m => { setNotif(m); setTimeout(()=>setNotif(null),2000); };

  const ST_OPT = ["Pendente","Em andamento","Concluído","Atrasado"];
  const ST_COR = {
    Pendente:    C.dim,
    "Em andamento": C.green,
    Concluído:   C.blue,
    Atrasado:    C.red,
  };

  // Semanas comprimidas para grid (mostrar a cada 2)
  const semanas_label = SEMANAS.filter((_,i)=>i%2===0);

  return (
    <div style={{ minHeight:"100vh",background:C.bg,color:"#D4C9BB",fontFamily:"'Lora',Georgia,serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=Lora:wght@400;500&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:4px;height:4px}
        ::-webkit-scrollbar-thumb{background:#C9A97A55;border-radius:2px}
        button{cursor:pointer}input,textarea,select{outline:none}
        .tb{background:none;border:none;font-family:'Lora',Georgia,serif;font-size:10px;
          letter-spacing:2px;text-transform:uppercase;padding:7px 12px;transition:color .2s}
        .tb:hover{color:#C9A97A !important}
        .col-btn{transition:all .18s;cursor:pointer}.col-btn:hover{transform:translateY(-1px)}
        textarea{resize:vertical}
        @keyframes fi{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
        .ni{animation:fi .25s ease}
        .et-row{transition:background .12s}.et-row:hover{background:#1E1A18 !important}
      `}</style>

      {notif&&<div className="ni" style={{ position:"fixed",top:14,right:14,zIndex:9999,
        background:C.bg2,border:`1px solid ${C.gold}66`,borderLeft:`3px solid ${C.gold}`,
        padding:"9px 16px",borderRadius:3,fontSize:12,color:C.cream }}>{notif}</div>}

      {/* Header */}
      <div style={{ background:C.bg2,borderBottom:`1px solid ${C.rule}`,padding:"12px 18px",
        display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap" }}>
        <div>
          <span style={{ fontFamily:"'Playfair Display',Georgia,serif",fontSize:21,color:C.cream }}>Voá</span>
          <span style={{ fontSize:8,color:C.dim,letterSpacing:3,textTransform:"uppercase",marginLeft:10 }}>Plano de Coleções 2026</span>
          <span style={{ fontSize:9,color:C.red,marginLeft:12,fontStyle:"italic" }}>
            🗓 Hoje: {HOJE} · 👶 Bebê: {BEBE}
          </span>
        </div>
        <div style={{ display:"flex",gap:1,flexWrap:"wrap" }}>
          {[["cenario","Cenário"],["timeline","Timeline"],["template","Templates"],["sessoes","Sessões Compartilhadas"]].map(([id,lb])=>(
            <button key={id} className="tb" onClick={()=>setAba(id)}
              style={{ color:aba===id?C.gold:C.dim,borderBottom:aba===id?`1px solid ${C.gold}`:"1px solid transparent" }}>{lb}</button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth:1060,margin:"0 auto",padding:"20px 16px 60px" }}>

        {/* ══ CENÁRIO ══════════════════════════════════════════════ */}
        {aba==="cenario"&&<div>
          <div style={{ fontSize:8,color:C.gold,letterSpacing:4,textTransform:"uppercase",marginBottom:5 }}>Diagnóstico</div>
          <div style={{ fontFamily:"'Playfair Display',Georgia,serif",fontSize:24,color:C.cream,marginBottom:6 }}>
            6 Coleções, 20 Semanas,<br/>1 Bebê chegando em Outubro
          </div>
          <div style={{ fontSize:12,color:C.muted,fontStyle:"italic",lineHeight:1.7,marginBottom:20 }}>
            Cenário honesto: é ambicioso, mas possível — com decisões rápidas, coleções menores e sessões compartilhadas.
          </div>

          {/* Alertas */}
          <div style={{ marginBottom:20 }}>
            {ALERTA_GERAL.map((a,i)=>(
              <div key={i} style={{ display:"flex",gap:12,padding:"9px 14px",
                background:i%2===0?C.bg2:C.bg3,borderRadius:2,marginBottom:3,
                borderLeft:`2px solid ${a.tipo.includes("🔴")?C.red:a.tipo.includes("🟡")?"#C9A97A":a.tipo.includes("🟠")?"#B08040":C.green}` }}>
                <span style={{ fontSize:12,flexShrink:0 }}>{a.tipo.slice(0,2)}</span>
                <div>
                  <span style={{ fontSize:8,color:C.dim,letterSpacing:1,marginRight:8 }}>{a.tipo.slice(3)}</span>
                  <span style={{ fontSize:11,color:C.light||C.cream,lineHeight:1.5 }}>{a.msg}</span>
                </div>
              </div>
            ))}
          </div>

          {/* As 3 ondas */}
          <div style={{ fontSize:8,color:C.gold,letterSpacing:3,textTransform:"uppercase",marginBottom:10 }}>Plano em 3 ondas</div>
          {[
            { onda:1, titulo:"ONDA 1 — ANTES DO BEBÊ", prazo:"Agosto / Setembro", cor:C.red,
              cols:["mat","baby"], desc:"As duas coleções mais pessoais e urgentes. Maternidade com Pamella grávida — um momento único na história da marca. Baby logo depois, criando a narrativa completa: da gestação à chegada.",
              decisoes:["Briefing Maternidade: ESTA SEMANA","Briefing Baby: ESTA SEMANA em paralelo","Sessão fotográfica unificada: agosto (Pamella ainda grávida)","Lançamento Maternidade: meados de agosto","Lançamento Baby: início de setembro"] },
            { onda:2, titulo:"ONDA 2 — VERÃO COMPLETO", prazo:"Setembro / Agosto", cor:C.gold,
              cols:["bale","verao","beach"], desc:"Balé em agosto como aquecimento. Verão + Beachwear em um único lançamento em setembro — economizando 1 sessão de foto e 1 campanha inteira.",
              decisoes:["Balé: cápsula de 6-8 peças, lança agosto","Beachwear: NÃO é coleção separada — é categoria do Verão","Sessão Verão + Beach: 1 dia, 1 locação, 2 mundos","Lançamento Verão: setembro"] },
            { onda:3, titulo:"ONDA 3 — NATAL", prazo:"Outubro / Novembro", cor:"#8E6E6E",
              cols:["natal"], desc:"Com o bebê chegando em outubro, o ideal é ter o Natal já editado antes do parto. Lançamento VIP em outubro, público em novembro — você aproveita o auge emocional pós-nascimento.",
              decisoes:["Briefing Natal: julho","Sessão fotográfica: setembro","VIP: outubro (antes ou depois do parto)","Lançamento público: novembro"] },
          ].map((o,i)=>(
            <div key={i} style={{ background:C.bg2,border:`1px solid ${o.cor}33`,
              borderLeft:`3px solid ${o.cor}`,borderRadius:"0 3px 3px 0",marginBottom:14,overflow:"hidden" }}>
              <div style={{ background:`${o.cor}22`,padding:"10px 16px",
                display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:8 }}>
                <div>
                  <div style={{ fontSize:9,color:o.cor,letterSpacing:2,fontFamily:"Georgia,serif" }}>{o.titulo}</div>
                  <div style={{ fontSize:14,color:C.cream,fontFamily:"'Playfair Display',Georgia,serif" }}>Prazo: {o.prazo}</div>
                </div>
                <div style={{ display:"flex",gap:6 }}>
                  {o.cols.map(cid=>{const c=COLS.find(x=>x.id===cid); return(
                    <span key={cid} style={{ background:`${c.cor}33`,border:`1px solid ${c.cor}55`,
                      color:c.cor,padding:"3px 10px",borderRadius:2,fontSize:10 }}>{c.emoji} {c.nome}</span>
                  );})}
                </div>
              </div>
              <div style={{ padding:"12px 16px" }}>
                <div style={{ fontSize:11,color:C.muted,lineHeight:1.7,marginBottom:10 }}>{o.desc}</div>
                <div style={{ fontSize:8,color:o.cor,letterSpacing:2,textTransform:"uppercase",marginBottom:6 }}>Decisões desta onda</div>
                {o.decisoes.map((d,j)=>(
                  <div key={j} style={{ display:"flex",gap:8,marginBottom:5,fontSize:11,color:C.muted }}>
                    <span style={{ color:o.cor,flexShrink:0 }}>◆</span>{d}
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Resumo de quando cada uma lança */}
          <div style={{ fontSize:8,color:C.gold,letterSpacing:3,textTransform:"uppercase",marginBottom:10,marginTop:4 }}>Calendário de lançamentos</div>
          <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))",gap:8 }}>
            {[
              { col:"mat",   lanc:"Agosto 2026",    nota:"Pamella grávida na campanha" },
              { col:"bale",  lanc:"Agosto 2026",    nota:"Cápsula — lança junto" },
              { col:"baby",  lanc:"Setembro 2026",  nota:"2-3 semanas depois da Mat." },
              { col:"verao", lanc:"Setembro 2026",  nota:"Verão + Beachwear juntos" },
              { col:"beach", lanc:"Setembro 2026",  nota:"↗ Dentro do Verão" },
              { col:"natal", lanc:"Out/Nov 2026",   nota:"VIP antes do parto" },
            ].map((x,i)=>{
              const c=COLS.find(cc=>cc.id===x.col);
              return <div key={i} style={{ background:C.bg2,border:`1px solid ${c.cor}33`,
                borderTop:`2px solid ${c.cor}`,borderRadius:3,padding:"12px 14px" }}>
                <div style={{ fontSize:12,marginBottom:4 }}>{c.emoji} {c.nome}</div>
                <div style={{ fontSize:12,color:c.cor,fontFamily:"'Playfair Display',Georgia,serif",marginBottom:4 }}>{x.lanc}</div>
                <div style={{ fontSize:9,color:C.dim,fontStyle:"italic" }}>{x.nota}</div>
              </div>;
            })}
          </div>
        </div>}

        {/* ══ TIMELINE ═════════════════════════════════════════════ */}
        {aba==="timeline"&&<div>
          <div style={{ fontSize:8,color:C.gold,letterSpacing:4,textTransform:"uppercase",marginBottom:5 }}>Visão Macro</div>
          <div style={{ fontFamily:"'Playfair Display',Georgia,serif",fontSize:24,color:C.cream,marginBottom:18 }}>
            Timeline das 6 Coleções
          </div>
          <div style={{ overflowX:"auto" }}>
            <table style={{ borderCollapse:"collapse",minWidth:800 }}>
              <thead>
                <tr>
                  <th style={{ width:120,padding:"7px 10px",textAlign:"left",fontSize:8,
                    color:C.gold,letterSpacing:2,borderBottom:`1px solid ${C.rule}`,background:C.bg3 }}>Coleção</th>
                  {SEMANAS.map((s,i)=>(
                    <th key={i} style={{ padding:"4px 2px",textAlign:"center",fontSize:7,
                      color:s.startsWith("Out")?C.red:C.dim,letterSpacing:0.5,
                      borderBottom:`1px solid ${C.rule}`,background:C.bg3,
                      whiteSpace:"nowrap",minWidth:36,
                      borderLeft:s==="Out S1"?`2px solid ${C.red}`:"none" }}>
                      {s.replace(" ","<br/>")}
                      <br/>
                      <span style={{ fontSize:6 }}>{s.split(" ")[0].slice(0,3)}</span>
                    </th>
                  ))}
                </tr>
                <tr>
                  <td style={{ padding:"4px 10px",fontSize:8,color:C.red,background:"#1A1010",fontStyle:"italic" }}>
                    🗓 Hoje →
                  </td>
                  {SEMANAS.map((s,i)=>(
                    <td key={i} style={{ background:s==="Out S1"?"#1A1010":i===0?"#2A1A00":C.bg3,
                      padding:"3px 2px",textAlign:"center",fontSize:7,
                      color:i===0?C.gold:s==="Out S1"?C.red:C.dim,
                      borderLeft:s==="Out S1"?`2px solid ${C.red}`:"none" }}>
                      {i===0?"◀ AGORA":s.startsWith("Out")&&i===20?"👶":""}
                    </td>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COLS.map((col,ri)=>(
                  <tr key={col.id} style={{ background:ri%2===0?C.bg2:C.bg3 }}>
                    <td style={{ padding:"8px 10px",verticalAlign:"middle",
                      borderBottom:`1px solid ${C.rule}` }}>
                      <div style={{ fontSize:10,color:col.cor }}>{col.emoji} {col.nome}</div>
                      <div style={{ fontSize:8,color:C.dim,marginTop:2 }}>
                        {col.tipo==="URGENTE"?"🔴 "+col.tipo:col.tipo==="CÁPSULA"?"🟣 "+col.tipo:col.tipo==="INTEGRAR"?"↗ "+col.tipo:"🟡 "+col.tipo}
                      </div>
                    </td>
                    {SEMANAS.map((s,ci)=>{
                      const fase = GRID[col.id][ci] || "";
                      const bg   = fase ? (FASE_COR[fase]||C.bg2) : C.bg;
                      const txt  = fase ? (FASE_TEXT[fase]||C.muted) : "transparent";
                      const isLanc = fase==="LANÇ";
                      return (
                        <td key={ci} style={{ padding:"4px 2px",textAlign:"center",
                          background:bg,borderBottom:`1px solid ${C.rule}`,
                          borderLeft:s==="Out S1"?`2px solid ${C.red}44`:`1px solid ${C.rule}`,
                          verticalAlign:"middle",minWidth:36 }}>
                          {fase&&<span style={{ fontSize:6,color:txt,
                            fontWeight:isLanc?"bold":"normal",
                            fontFamily:isLanc?"Helvetica,sans-serif":"Georgia,serif",
                            lineHeight:1.2,display:"block" }}>
                            {(FASE_LBL[fase]||fase).slice(0,8)}
                          </span>}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ display:"flex",gap:8,marginTop:12,flexWrap:"wrap" }}>
            {Object.entries(FASE_LBL).slice(0,8).map(([k,v])=>(
              <div key={k} style={{ display:"flex",alignItems:"center",gap:5 }}>
                <div style={{ width:10,height:10,background:FASE_COR[k]||C.bg2,borderRadius:1 }}/>
                <span style={{ fontSize:9,color:C.dim }}>{v}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop:14,padding:"10px 14px",background:C.bg2,
            border:`1px solid ${C.red}44`,borderLeft:`3px solid ${C.red}`,
            borderRadius:"0 3px 3px 0",fontSize:11,color:C.muted,fontStyle:"italic" }}>
            👶 A linha vermelha marcada em "Out S1" é a semana do bebê. Tudo antes dessa linha precisa estar lançado ou em vendas.
          </div>
        </div>}

        {/* ══ TEMPLATES ════════════════════════════════════════════ */}
        {aba==="template"&&<div>
          {/* Seletor */}
          <div style={{ display:"flex",gap:6,marginBottom:18,flexWrap:"wrap" }}>
            {COLS.map(c=>(
              <button key={c.id} className="col-btn" onClick={()=>setColSel(c.id)}
                style={{ background:colSel===c.id?`${c.cor}33`:"transparent",
                  border:`1px solid ${colSel===c.id?c.cor:C.rule}`,
                  color:colSel===c.id?c.cor:C.dim,borderRadius:3,
                  padding:"6px 14px",fontSize:10,fontFamily:"Georgia,serif" }}>
                {c.emoji} {c.nome}
              </button>
            ))}
          </div>

          {/* Header da coleção */}
          <div style={{ background:C.bg2,border:`1px solid ${col.cor}44`,
            borderTop:`3px solid ${col.cor}`,borderRadius:3,padding:"14px 18px",marginBottom:18 }}>
            <div style={{ fontFamily:"'Playfair Display',Georgia,serif",fontSize:20,color:C.cream,marginBottom:3 }}>
              {col.emoji} {col.nome}
            </div>
            <div style={{ fontSize:10,color:col.cor,fontStyle:"italic",marginBottom:8 }}>{col.sub}</div>
            <div style={{ display:"flex",gap:8,flexWrap:"wrap" }}>
              <span style={{ fontSize:9,background:`${col.cor}22`,color:col.cor,padding:"2px 10px",borderRadius:2 }}>{col.tipo}</span>
              {col.id==="beach"&&<span style={{ fontSize:9,background:"#1A1A2A",color:C.blue,padding:"2px 10px",borderRadius:2 }}>↗ Integrar com Verão</span>}
            </div>
          </div>

          {/* Briefing */}
          <div style={{ fontSize:8,color:C.gold,letterSpacing:2,textTransform:"uppercase",marginBottom:10 }}>Briefing da Coleção</div>
          {BRIEFING_FIELDS.map(f=>(
            <div key={f.id} style={{ marginBottom:12 }}>
              <div style={{ fontSize:8,color:col.cor,letterSpacing:2,textTransform:"uppercase",
                fontFamily:"Georgia,serif",marginBottom:4 }}>{f.label}</div>
              {f.tipo==="textarea"?(
                <textarea value={getB(f.id)} onChange={e=>upB(f.id,e.target.value)}
                  placeholder={f.ph} rows={3}
                  style={{ width:"100%",background:C.bg3,border:`1px solid ${C.rule}`,
                    color:C.cream,borderRadius:2,padding:"9px 12px",fontSize:11,
                    fontFamily:"Georgia,serif",lineHeight:1.6,borderLeft:`2px solid ${col.cor}44` }}/>
              ):(
                <input value={getB(f.id)} onChange={e=>upB(f.id,e.target.value)}
                  style={{ width:"100%",background:C.bg3,border:`1px solid ${C.rule}`,
                    color:C.cream,borderRadius:2,padding:"9px 12px",fontSize:11,
                    fontFamily:"Georgia,serif",borderLeft:`2px solid ${col.cor}44` }}/>
              )}
            </div>
          ))}

          {/* Etapas da coleção selecionada */}
          <div style={{ fontSize:8,color:C.gold,letterSpacing:2,textTransform:"uppercase",marginTop:18,marginBottom:10 }}>Etapas & Prazos</div>
          {(ETAPAS_COL[colSel]||[]).map((et,i)=>(
            <div key={i} className="et-row" style={{ display:"grid",
              gridTemplateColumns:"110px 1fr auto 120px",gap:0,
              marginBottom:4,background:C.bg2,borderRadius:2,overflow:"hidden",
              borderLeft:`2px solid ${et.status==="lanc"?col.cor:et.status==="urgente"?C.red:et.status==="especial"?"#9A7AAA":C.rule}` }}>
              <div style={{ padding:"10px 10px",background:C.bg3,
                display:"flex",alignItems:"center",justifyContent:"center" }}>
                <span style={{ fontSize:8,color:col.cor,textAlign:"center",lineHeight:1.4 }}>{et.sem}</span>
              </div>
              <div style={{ padding:"10px 12px" }}>
                <div style={{ fontSize:11,color:et.status==="lanc"?col.cor:C.cream,marginBottom:3 }}>{et.et}</div>
                <div style={{ fontSize:9,color:C.dim }}>{et.resp}</div>
                <div style={{ fontSize:9,color:C.muted,fontStyle:"italic",marginTop:3,lineHeight:1.4 }}>{et.entrega}</div>
              </div>
              <div style={{ padding:"10px 8px",display:"flex",alignItems:"center" }}>
                <StatusBadge s={et.status}/>
              </div>
              <div style={{ padding:"8px 8px",display:"flex",alignItems:"center" }}>
                <select value={getEt(i)} onChange={e=>upEt(i,e.target.value)}
                  style={{ background:C.bg,border:`1px solid ${C.rule}`,color:ST_COR[getEt(i)]||C.muted,
                    borderRadius:2,fontSize:10,padding:"4px 6px",width:"100%",cursor:"pointer" }}>
                  {ST_OPT.map(s=><option key={s} style={{ color:ST_COR[s] }}>{s}</option>)}
                </select>
              </div>
            </div>
          ))}
          <button onClick={()=>notify("Salvo ✓")} style={{ marginTop:14,
            background:col.cor,color:C.bg,border:"none",borderRadius:2,
            padding:"9px 24px",fontSize:11,letterSpacing:2,textTransform:"uppercase",
            fontFamily:"Georgia,serif" }}>Salvar</button>
        </div>}

        {/* ══ SESSÕES COMPARTILHADAS ═══════════════════════════════ */}
        {aba==="sessoes"&&<div>
          <div style={{ fontSize:8,color:C.gold,letterSpacing:4,textTransform:"uppercase",marginBottom:5 }}>Otimização de Recursos</div>
          <div style={{ fontFamily:"'Playfair Display',Georgia,serif",fontSize:24,color:C.cream,marginBottom:8 }}>
            Sessões Fotográficas Compartilhadas
          </div>
          <div style={{ fontSize:12,color:C.muted,fontStyle:"italic",lineHeight:1.7,marginBottom:20 }}>
            A chave para lançar 6 coleções com uma equipe pequena: compartilhar recursos.<br/>
            3 sessões fotográficas cobrem 6 coleções. Planejamento é tudo.
          </div>

          {[
            {
              sessao:"SESSÃO 1 — AGOSTO",
              subtitulo:"A sessão mais importante da história da Voá",
              cor:C.red,
              cols:["🤰 Maternidade","🌱 Baby"],
              locacao:"Ateliê ou jardim clássico — luz natural, flores, linho",
              duracao:"1 dia inteiro (8h)",
              models:"Pamella grávida (protagonista) + bebê modelo (3-8 meses) + criança modelo",
              formatos:["Feed editorial Maternidade","Reels de maternidade (Pamella conta a história da coleção)","Feed editorial Baby","Reels Baby — unboxing e detalhes","Stories de bastidores para os dois lançamentos","Conteúdo para o Voá Club (antecipação)"],
              alerta:"Esta é a única vez que Pamella aparece grávida na campanha da Voá. Não existe segunda chance. Contratar fotógrafo especializado em editorial de moda.",
            },
            {
              sessao:"SESSÃO 2 — JULHO/AGOSTO",
              subtitulo:"Cápsula Balé — editorial íntimo",
              cor:"#9A7AAA",
              cols:["🩰 Balé"],
              locacao:"Escola de ballet ou estúdio com espelhos e barras",
              duracao:"Meio dia (4h)",
              models:"2-3 crianças (meninas 4-8 anos) com postura de ballet",
              formatos:["Feed editorial balé (4-6 fotos)","1 reel de transição: aula de ballet → look Voá","Stories de bastidores e detalhes de peças"],
              alerta:"Sessão menor — pode ser feita com equipe reduzida. Foco em qualidade visual, não em volume.",
            },
            {
              sessao:"SESSÃO 3 — AGOSTO",
              subtitulo:"Verão + Beachwear — um mundo só",
              cor:C.blue,
              cols:["☀️ Verão","🌊 Beachwear"],
              locacao:"Jardim com piscina OU casarão com área externa OU praia (se logisticamente viável)",
              duracao:"1 dia inteiro (8h)",
              models:"3-4 crianças (mix de idades e gêneros) + idealmente família completa para Verão",
              formatos:["Feed editorial Verão (6-8 fotos)","Feed editorial Beachwear (4-6 fotos)","Reels Verão — looks completos","Reels Beach — brincadeiras na água com as peças","Stories para os dois lançamentos","Mini Me se possível"],
              alerta:"UNIFICAR Verão e Beachwear é a decisão estratégica mais importante deste semestre. Economiza 1 sessão, 1 campanha e semanas de trabalho.",
            },
            {
              sessao:"SESSÃO 4 — SETEMBRO",
              subtitulo:"Natal & Família — a mais elaborada",
              cor:"#8E6E6E",
              cols:["🎄 Natal & Família"],
              locacao:"Interior clássico com lareira OU jardim com decoração natalina discreta e elegante",
              duracao:"1 dia inteiro + possível meio dia extra",
              models:"Família completa (mãe, pai, filhos) + crianças modelos + bebê se disponível",
              formatos:["Feed editorial Natal completo (8-10 fotos)","Reels família: look família completo","Stories de Natal — advent calendar de conteúdo","A campanha mais emocional do ano — 1 vídeo longo especial","UGC kit: enviar looks para 3 famílias clientes para fotos reais"],
              alerta:"Com o bebê nascendo em outubro, considerar fazer 2 momentos desta sessão: setembro (sem bebê) + outubro/novembro (com o bebê real da Pamella como modelo especial do Natal).",
            },
          ].map((s,i)=>(
            <div key={i} style={{ background:C.bg2,border:`1px solid ${s.cor}33`,
              borderTop:`3px solid ${s.cor}`,borderRadius:3,padding:"18px 20px",marginBottom:14 }}>
              <div style={{ display:"flex",alignItems:"flex-start",justifyContent:"space-between",
                gap:10,flexWrap:"wrap",marginBottom:12 }}>
                <div>
                  <div style={{ fontSize:9,color:s.cor,letterSpacing:2,fontFamily:"Georgia,serif",marginBottom:4 }}>{s.sessao}</div>
                  <div style={{ fontFamily:"'Playfair Display',Georgia,serif",fontSize:16,color:C.cream,marginBottom:6 }}>{s.subtitulo}</div>
                  <div style={{ display:"flex",gap:6 }}>{s.cols.map((c,j)=>(<span key={j} style={{ fontSize:10,color:C.muted }}>{c}</span>))}</div>
                </div>
              </div>
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:14 }}>
                <div>
                  {[["Locação",s.locacao],["Duração",s.duracao],["Modelos",s.models]].map(([lb,val],j)=>(
                    <div key={j} style={{ marginBottom:8 }}>
                      <div style={{ fontSize:8,color:s.cor,letterSpacing:1,textTransform:"uppercase",marginBottom:2 }}>{lb}</div>
                      <div style={{ fontSize:10,color:C.muted,lineHeight:1.5 }}>{val}</div>
                    </div>
                  ))}
                </div>
                <div>
                  <div style={{ fontSize:8,color:s.cor,letterSpacing:1,textTransform:"uppercase",marginBottom:6 }}>Formatos a captar</div>
                  {s.formatos.map((f,j)=>(
                    <div key={j} style={{ display:"flex",gap:7,marginBottom:4,fontSize:10,color:C.muted }}>
                      <span style={{ color:s.cor,flexShrink:0 }}>◆</span>{f}
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ marginTop:12,padding:"8px 12px",
                background:s.cor==="#9A7AAA"?"#1A1020":s.cor===C.red?"#1A1010":"#1A1510",
                borderRadius:2,fontSize:10,color:s.cor,fontStyle:"italic",lineHeight:1.5 }}>
                ⚠️ {s.alerta}
              </div>
            </div>
          ))}
        </div>}

      </div>
    </div>
  );
}
