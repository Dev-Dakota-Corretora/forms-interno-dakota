/* =========================================================
   DEFINIÇÃO DOS CAMPOS DO FORMULÁRIO
   ========================================================= */
const FIELDS = [
  {id:"concessionaria", label:"Qual a concessionária está sendo comprado o veículo?", required:true, type:"select",
    options:["", "Action PSA","Atri Araraquara","Atri Ribeirão Preto","Audi RP","Euro Franca","Euro Geely Matriz","Euro Matriz",
      "GT8 Chery Araraquara","GT8 Chery Franca","Jetour Way Matriz","Keiji Franca","Keiji Matriz","Koi Honda","Koi Honda Barretos",
      "Leapmotor RP","New Hyundai Araraquara","New Hyundai Barretos","New Hyundai Franca","New Hyundai Matriz","New Hyundai Sertãozinho",
      "Now Omoda/Jaecoo","Onne Ribeirão Preto","Onne Rio Preto","Ontake Barretos","Ontake Matriz","Ortovel Matriz","Ortovel Uberaba",
      "Ortovel Uberlandia","RAM House RP","RP Jeep","RP Jeep Araraquara","RP Jeep Franca","RP Jeep São Carlos","Thor Matriz","Thor Rio Preto"]},
  {id:"email", label:"E-mail", required:false, type:"text",
    patterns:[/E-?mail:?\s*([^\s,;]+@[^\s,;]+)/i]},
  {id:"nome", label:"Nome completo do condutor", required:true, type:"text",
    patterns:[/Nome\s*[-:]\s*([^\n]+)/i, /Nome completo[^:\n]*[:\-]\s*([^\n]+)/i]},
  {id:"cpf", label:"CPF ou CNPJ", required:true, type:"text",
    patterns:[/CPF\/?CNPJ[\s\-:]*([\d.\/\-]{8,18})/i]},
  {id:"estado_civil", label:"Estado civil", required:true, type:"select",
    options:["", "Solteiro(a)","Casado(a)","Divorciado(a)","Viúvo(a)","Reside com companheiro(a) a mais de 2 anos (com comprovação)"],
    patterns:[/Estado civil:?\s*([A-Za-zÀ-ú]+)/i],
    map:v=>{
      const k=v.toLowerCase();
      if(k.startsWith("solt"))return "Solteiro(a)";
      if(k.startsWith("casad"))return "Casado(a)";
      if(k.startsWith("divorc"))return "Divorciado(a)";
      if(k.startsWith("viuv")||k.startsWith("viúv"))return "Viúvo(a)";
      return v;
    }},
  {id:"telefone", label:"Telefone / Celular (Whatsapp)", required:true, type:"text",
    patterns:[/Telefones?:?\s*\(?(\d{2})\)?\s?(\d{4,5}-?\d{4})/i],
    join:(m)=>m? "("+m[1]+") "+m[2] : null},
  {id:"modelo", label:"Modelo completo do veículo (Ano Fab./Modelo)", required:true, type:"text",
    custom:(t)=>{
      const marca = t.match(/Ve[íi]culo\s*Marca\s*([^\,\n]+),\s*Modelo\s*([^\n]+)/i);
      const ano = t.match(/Ano e modelo de fabrica[çc]ao\s*([\d\/]+)/i);
      if(!marca) return null;
      let s = (marca[1].trim()+" "+marca[2].trim()).trim();
      if(ano) s += " ("+ano[1].trim()+")";
      return s;
    }},
  {id:"placa", label:"Placa ou Chassi do veículo", required:true, type:"text",
    patterns:[/Placa-?\s*([A-Z0-9]{6,8})/i, /Chassi-?\s*([A-Z0-9]{11,17})/i]},
  {id:"financiado", label:"O veículo vai ser financiado?", required:true, type:"select",
    options:["", "Sim","Não"]},
  {id:"isencao", label:"Veículo foi comprado com isenção de imposto?", required:true, type:"select",
    options:["", "SEM ISENÇÃO","IPI","ICMS","IPI / ICMS ( PCD )"]},
  {id:"garagem_noite", label:"Veículo fica em garagem durante a noite?", required:true, type:"select",
    options:["", "Sim","Não","As vezes"]},
  {id:"cep", label:"Cep de Pernoite do veículo", required:true, type:"text",
    patterns:[/CEP de pernoite do carro\s*\?\s*([\d\-]{8,9})/i, /CEP:?\s*([\d\-]{8,9})/i]},
  {id:"tipo_residencia", label:"Tipo de residência", required:true, type:"select",
    options:["", "Casa com portão manual","Casa com portão eletrônico","Casa em condomínio","Apartamento","Chácara / Sítio / Outros"]},
  {id:"estender_26", label:"Estender cobertura para pessoas entre 18 e 26 anos? (fora o condutor principal)", required:true, type:"select",
    options:["", "Não","Sim, para o sexo feminino","Sim, para o sexo masculino","Sim, para o sexo feminino e masculino"],
    patterns:[/menor de 26 anos\s*\?\s*(Sim|N[ãa]o)/i],
    map:v=> v.toLowerCase().startsWith("n") ? "Não" : null},
  {id:"uso_app", label:"Utiliza o veículo para transporte por aplicativo ou táxi?", required:true, type:"select",
    options:["", "Sim, Uber, 99 ou Outros.","Sim, para Táxi","Não","As vezes","Futuramente"],
    patterns:[/Utiliza[çc][ãa]o por Uber\s*\?\s*(Sim|N[ãa]o)/i],
    map:v=> v.toLowerCase().startsWith("n") ? "Não" : "Sim, Uber, 99 ou Outros."},
  {id:"possui_bonus", label:"Possui seguro atual do qual vai usar o bônus?", required:true, type:"select",
    options:["", "Sim","Não"]},
  {id:"uso_curso", label:"Usa o veículo para ir a curso ou faculdade?", required:true, type:"select",
    options:["", "Sim","Não"],
    patterns:[/curso ou faculdade\s*\?\s*(Sim|N[ãa]o)/i]},
  {id:"uso_trabalho", label:"Usa o veículo para ir ao trabalho?", required:true, type:"select",
    options:["", "Sim","Não"],
    patterns:[/ida e volta ao trabalho\s*\?\s*(Sim|N[ãa]o)/i]},
  {id:"garagem_trabalho", label:"Tem garagem no trabalho?", required:true, type:"select",
    options:["", "Sim","Não"]},
  {id:"visita_clientes", label:"Visita clientes ou faz entregas com o veículo?", required:true, type:"select",
    options:["", "Sim","Não"],
    patterns:[/visitar clientes ou entrega\s*\?\s*(Sim|N[ãa]o)/i]},
  {id:"seguradora_atual", label:"Qual a sua seguradora atual? (se houver)", required:false, type:"text"},
  {id:"bonus_atual", label:"Qual o seu bônus atual? (se houver)", required:false, type:"text"},
  {id:"sinistro", label:"Teve sinistro na apólice atual nos últimos 12 meses?", required:false, type:"select",
    options:["", "Sim","Não","Sim, mais de um"]},
  {id:"observacao", label:"Observação", required:false, type:"textarea"}
];

/* =========================================================
   ABAS (Preencher / Respostas)
   ========================================================= */
function setupTabs(){
  const buttons = document.querySelectorAll(".tab-btn");
  buttons.forEach(btn=>{
    btn.addEventListener("click", ()=>{
      buttons.forEach(b=>b.classList.remove("active"));
      document.querySelectorAll(".view").forEach(v=>v.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("view-"+btn.dataset.tab).classList.add("active");
      if(btn.dataset.tab === "respostas") loadRespostas();
    });
  });
}

/* =========================================================
   MONTAGEM DO FORMULÁRIO
   ========================================================= */
function buildUI(){
  const c = document.getElementById("fieldsContainer");
  c.innerHTML = "<h2>Formulário Interno de Seguros — Ortovel · Dakota</h2>";
  FIELDS.forEach(f=>{
    const div = document.createElement("div");
    div.className = "field";
    div.id = "field-"+f.id;

    const top = document.createElement("div");
    top.className = "field-top";
    top.innerHTML = `<span class="field-label">${f.label}${f.required?'<span class="req">*</span>':''}</span><span class="badge" id="badge-${f.id}">PREENCHER</span>`;
    div.appendChild(top);

    const row = document.createElement("div");
    row.className = "field-row";

    if(f.type === "select"){
      const sel = document.createElement("select");
      sel.id = "input-"+f.id;
      f.options.forEach(o=>{
        const opt = document.createElement("option");
        opt.value = o; opt.textContent = o || "— selecionar —";
        sel.appendChild(opt);
      });
      row.appendChild(sel);
    } else if(f.type === "textarea"){
      const ta = document.createElement("textarea");
      ta.id = "input-"+f.id;
      ta.rows = 3;
      row.appendChild(ta);
    } else {
      const inp = document.createElement("input");
      inp.type = "text"; inp.id = "input-"+f.id;
      row.appendChild(inp);
      const btn = document.createElement("button");
      btn.className = "copy-btn"; btn.textContent = "Copiar";
      btn.onclick = ()=>{
        const val = document.getElementById("input-"+f.id).value;
        if(val) navigator.clipboard.writeText(val);
      };
      row.appendChild(btn);
    }
    div.appendChild(row);
    c.appendChild(div);
  });
}

function setField(f, value){
  const isFilled = value !== null && value !== undefined && String(value).trim() !== "";
  const inputEl = document.getElementById("input-"+f.id);
  const fieldEl = document.getElementById("field-"+f.id);
  const badgeEl = document.getElementById("badge-"+f.id);
  if(isFilled){
    inputEl.value = value;
    fieldEl.classList.add("filled");
    badgeEl.textContent = "AUTOMÁTICO";
  } else {
    inputEl.value = "";
    fieldEl.classList.remove("filled");
    badgeEl.textContent = "PREENCHER";
  }
}

function extract(){
  const text = document.getElementById("raw").value;
  let filledCount = 0;

  FIELDS.forEach(f=>{
    let value = null;

    if(f.custom){
      value = f.custom(text);
    } else if(f.join){
      let m = null;
      for(const p of f.patterns){ m = text.match(p); if(m) break; }
      value = f.join(m);
    } else if(f.patterns){
      for(const p of f.patterns){
        const m = text.match(p);
        if(m){ value = m[1].trim(); break; }
      }
      if(value && f.map){
        const mapped = f.map(value);
        value = mapped !== null ? mapped : value;
      }
    }

    setField(f, value);
    if(value) filledCount++;
  });

  document.getElementById("counter").textContent = filledCount + "/" + FIELDS.length;
}

/* =========================================================
   ENVIO PARA O SUPABASE
   ========================================================= */
async function submitForm(){
  const statusEl = document.getElementById("submitStatus");

  if(!SUPABASE_URL.includes("supabase.co") || SUPABASE_ANON_KEY.startsWith("SUA-")){
    statusEl.style.color = "var(--manual)";
    statusEl.textContent = "Configure o config.js com a URL e a chave do seu projeto Supabase antes de enviar.";
    return;
  }

  const payload = {};
  FIELDS.forEach(f=>{
    payload[f.label] = document.getElementById("input-"+f.id).value || "";
  });

  statusEl.style.color = "#5b5346";
  statusEl.textContent = "Enviando...";

  try{
    const res = await fetch(`${SUPABASE_URL}/rest/v1/respostas`, {
      method: "POST",
      headers: {
        "apikey": SUPABASE_ANON_KEY,
        "Authorization": `Bearer ${SUPABASE_ANON_KEY}`,
        "Content-Type": "application/json",
        "Prefer": "return=minimal"
      },
      body: JSON.stringify({ payload: payload })
    });

    if(!res.ok){
      const errText = await res.text();
      throw new Error(res.status + " — " + errText);
    }

    statusEl.style.color = "var(--auto)";
    statusEl.textContent = "Enviado com sucesso!";
  }catch(err){
    statusEl.style.color = "var(--manual)";
    statusEl.textContent = "Erro ao enviar: " + err.message;
  }
}

/* =========================================================
   LEITURA DAS RESPOSTAS (aba Respostas)
   ========================================================= */
let RESPOSTAS_CACHE = [];

async function loadRespostas(){
  const statusEl = document.getElementById("respostasStatus");
  const countEl = document.getElementById("respostasCount");

  if(!SUPABASE_URL.includes("supabase.co") || SUPABASE_ANON_KEY.startsWith("SUA-")){
    statusEl.style.color = "var(--manual)";
    statusEl.textContent = "Configure o config.js com a URL e a chave do seu projeto Supabase para ver as respostas.";
    return;
  }

  statusEl.style.color = "#5b5346";
  statusEl.textContent = "Carregando...";

  try{
    const res = await fetch(`${SUPABASE_URL}/rest/v1/respostas?select=*&order=created_at.desc`, {
      headers:{
        "apikey": SUPABASE_ANON_KEY,
        "Authorization": `Bearer ${SUPABASE_ANON_KEY}`
      }
    });
    if(!res.ok){
      const errText = await res.text();
      throw new Error(res.status + " — " + errText);
    }
    const data = await res.json();
    RESPOSTAS_CACHE = data;
    statusEl.textContent = "";
    countEl.textContent = data.length + " resposta(s) recebida(s).";
    renderRespostas(data);
  }catch(err){
    statusEl.style.color = "var(--manual)";
    statusEl.textContent = "Erro ao carregar: " + err.message;
  }
}

function renderRespostas(data){
  const headRow = document.getElementById("respostasHeadRow");
  const body = document.getElementById("respostasBody");
  const columns = ["Data/Hora", ...FIELDS.map(f=>f.label)];

  headRow.innerHTML = columns.map(c=>`<th>${c}</th>`).join("");

  body.innerHTML = data.map(row=>{
    const dt = new Date(row.created_at).toLocaleString("pt-BR");
    const cells = [dt, ...FIELDS.map(f=> (row.payload && row.payload[f.label]) || "")];
    return "<tr>" + cells.map(c=>`<td>${escapeHtml(String(c))}</td>`).join("") + "</tr>";
  }).join("");
}

function escapeHtml(str){
  return str.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
}

function filterRespostas(term){
  term = term.trim().toLowerCase();
  if(!term){ renderRespostas(RESPOSTAS_CACHE); return; }
  const filtered = RESPOSTAS_CACHE.filter(row=>{
    const text = JSON.stringify(row.payload || {}).toLowerCase();
    return text.includes(term);
  });
  renderRespostas(filtered);
}

/* =========================================================
   INICIALIZAÇÃO
   ========================================================= */
document.addEventListener("DOMContentLoaded", ()=>{
  setupTabs();
  buildUI();
  document.getElementById("counter").textContent = "0/"+FIELDS.length;

  document.getElementById("extractBtn").onclick = extract;
  document.getElementById("resetBtn").onclick = ()=>{
    document.getElementById("raw").value = "";
    FIELDS.forEach(f=>setField(f, null));
    document.getElementById("counter").textContent = "0/"+FIELDS.length;
  };
  document.getElementById("submitBtn").onclick = submitForm;
  document.getElementById("refreshBtn").onclick = loadRespostas;
  document.getElementById("filterInput").addEventListener("input", (e)=>filterRespostas(e.target.value));

  // mantém o destaque visual quando o usuário edita manualmente
  document.getElementById("fieldsContainer").addEventListener("input", (e)=>{
    if(["INPUT","SELECT","TEXTAREA"].includes(e.target.tagName)){
      const id = e.target.id.replace("input-","");
      const fieldEl = document.getElementById("field-"+id);
      const badgeEl = document.getElementById("badge-"+id);
      if(e.target.value.trim()){
        fieldEl.classList.add("filled");
        if(badgeEl.textContent !== "AUTOMÁTICO") badgeEl.textContent = "MANUAL";
      } else {
        fieldEl.classList.remove("filled");
        badgeEl.textContent = "PREENCHER";
      }
    }
  });
});
