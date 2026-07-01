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
    custom:(t)=>{
      const placaM = t.match(/Placa-?\s*([A-Z0-9]{6,8})\b/);
      const chassiM = t.match(/Chassi-?\s*([A-Z0-9]{11,17})\b/i);
      const placa = placaM ? placaM[1].trim() : null;
      const chassi = chassiM ? chassiM[1].trim() : null;
      if(placa) return placa;
      if(chassi) return chassi;
      return null;
    }},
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

const CONSULTORAS = ["", "Francielle", "Natalia", "Leticia", "Ana Beatriz", "Heloisa P.", "Heloisa S."];
const STATUS_COTACAO = ["", "Pendente", "Cotação feita"];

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
    applyFilters();
  }catch(err){
    statusEl.style.color = "var(--manual)";
    statusEl.textContent = "Erro ao carregar: " + err.message;
  }
}

function renderRespostas(data){
  const headRow = document.getElementById("respostasHeadRow");
  const body = document.getElementById("respostasBody");

  const plainFields = FIELDS.filter(f=>f.id !== "observacao");
  const columns = ["Data/Hora", ...plainFields.map(f=>f.label), "Observação", "Consultora responsável", "Status da cotação", "Ações"];
  headRow.innerHTML = columns.map(c=>`<th>${c}</th>`).join("");

  body.innerHTML = data.map(row=>{
    const dt = new Date(row.created_at).toLocaleString("pt-BR");
    const plainCells = plainFields.map(f=>`<td>${escapeHtml(String((row.payload && row.payload[f.label]) || ""))}</td>`).join("");
    const obsValue = (row.payload && row.payload["Observação"]) || "";
    const consultoraValue = (row.payload && row.payload["Consultora responsável"]) || "";
    const statusValue = (row.payload && row.payload["Status da cotação"]) || "Pendente";

    const obsCell = `<td><textarea class="resp-obs" data-id="${row.id}" rows="2">${escapeHtml(obsValue)}</textarea></td>`;
    const consultoraCell = `<td><select class="resp-consultora" data-id="${row.id}">${CONSULTORAS.map(c=>`<option value="${c}" ${c===consultoraValue?"selected":""}>${c||"— selecionar —"}</option>`).join("")}</select></td>`;
    const statusCell = `<td><select class="resp-status status-${statusValue==="Cotação feita"?"feita":"pendente"}" data-id="${row.id}">${STATUS_COTACAO.map(s=>`<option value="${s}" ${s===statusValue?"selected":""}>${s||"— selecionar —"}</option>`).join("")}</select></td>`;
    const actionsCell = `<td class="actions-cell">
        <button class="row-btn save" data-id="${row.id}">Salvar</button>
        <button class="row-btn pdf" data-id="${row.id}">Gerar PDF</button>
        <button class="row-btn delete" data-id="${row.id}">Excluir</button>
      </td>`;

    return `<tr data-id="${row.id}"><td>${dt}</td>${plainCells}${obsCell}${consultoraCell}${statusCell}${actionsCell}</tr>`;
  }).join("");

  // listeners (recriados a cada render)
  body.querySelectorAll(".row-btn.save").forEach(btn=>{
    btn.onclick = ()=>saveRow(btn.dataset.id);
  });
  body.querySelectorAll(".row-btn.delete").forEach(btn=>{
    btn.onclick = ()=>deleteRow(btn.dataset.id);
  });
  body.querySelectorAll(".row-btn.pdf").forEach(btn=>{
    btn.onclick = ()=>generatePDF(btn.dataset.id);
  });
  body.querySelectorAll(".resp-status").forEach(sel=>{
    sel.addEventListener("change", ()=>{
      sel.className = "resp-status status-" + (sel.value==="Cotação feita" ? "feita" : "pendente");
    });
  });
}

async function saveRow(id){
  const statusEl = document.getElementById("respostasStatus");
  const row = RESPOSTAS_CACHE.find(r=>String(r.id)===String(id));
  if(!row) return;

  const obsEl = document.querySelector(`.resp-obs[data-id="${id}"]`);
  const consEl = document.querySelector(`.resp-consultora[data-id="${id}"]`);
  const statusEl2 = document.querySelector(`.resp-status[data-id="${id}"]`);

  const updatedPayload = {...row.payload};
  updatedPayload["Observação"] = obsEl.value;
  updatedPayload["Consultora responsável"] = consEl.value;
  updatedPayload["Status da cotação"] = statusEl2.value;

  statusEl.style.color = "#5b5346";
  statusEl.textContent = "Salvando...";

  try{
    const res = await fetch(`${SUPABASE_URL}/rest/v1/respostas?id=eq.${id}`, {
      method: "PATCH",
      headers: {
        "apikey": SUPABASE_ANON_KEY,
        "Authorization": `Bearer ${SUPABASE_ANON_KEY}`,
        "Content-Type": "application/json",
        "Prefer": "return=minimal"
      },
      body: JSON.stringify({ payload: updatedPayload })
    });
    if(!res.ok){
      const errText = await res.text();
      throw new Error(res.status + " — " + errText);
    }
    row.payload = updatedPayload;
    statusEl.style.color = "var(--auto)";
    statusEl.textContent = "Salvo!";
  }catch(err){
    statusEl.style.color = "var(--manual)";
    statusEl.textContent = "Erro ao salvar: " + err.message;
  }
}

async function deleteRow(id){
  if(!confirm("Excluir esta resposta? Essa ação não pode ser desfeita.")) return;
  const statusEl = document.getElementById("respostasStatus");

  try{
    const res = await fetch(`${SUPABASE_URL}/rest/v1/respostas?id=eq.${id}`, {
      method: "DELETE",
      headers: {
        "apikey": SUPABASE_ANON_KEY,
        "Authorization": `Bearer ${SUPABASE_ANON_KEY}`
      }
    });
    if(!res.ok){
      const errText = await res.text();
      throw new Error(res.status + " — " + errText);
    }
    RESPOSTAS_CACHE = RESPOSTAS_CACHE.filter(r=>String(r.id)!==String(id));
    renderRespostas(RESPOSTAS_CACHE);
    document.getElementById("respostasCount").textContent = RESPOSTAS_CACHE.length + " resposta(s) recebida(s).";
    statusEl.style.color = "var(--auto)";
    statusEl.textContent = "Excluído.";
  }catch(err){
    statusEl.style.color = "var(--manual)";
    statusEl.textContent = "Erro ao excluir: " + err.message;
  }
}

function generatePDF(id){
  const row = RESPOSTAS_CACHE.find(r=>String(r.id)===String(id));
  if(!row) return;

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  const margin = 14;
  let y = 18;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("Formulário Interno de Seguros — Ortovel · Dakota", margin, y);
  y += 7;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(90,90,90);
  doc.text("Recebido em: " + new Date(row.created_at).toLocaleString("pt-BR"), margin, y);
  doc.setTextColor(0,0,0);
  y += 8;
  doc.setDrawColor(200,200,200);
  doc.line(margin, y, 196, y);
  y += 6;

  const allLabels = [...FIELDS.map(f=>f.label), "Consultora responsável", "Status da cotação"];

  allLabels.forEach(label=>{
    const value = (row.payload && row.payload[label]) || "—";

    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    const labelLines = doc.splitTextToSize(label, 180);
    if(y + labelLines.length*5 > 285){ doc.addPage(); y = 18; }
    doc.text(labelLines, margin, y);
    y += labelLines.length*5 + 1;

    doc.setFont("helvetica", "normal");
    const valueLines = doc.splitTextToSize(String(value), 180);
    if(y + valueLines.length*5 > 285){ doc.addPage(); y = 18; }
    doc.text(valueLines, margin, y);
    y += valueLines.length*5 + 5;
  });

  const nomeSafe = ((row.payload && row.payload["Nome completo do condutor"]) || "cliente")
    .replace(/[^a-zA-Z0-9 ]/g,"").trim().replace(/\s+/g,"_");
  doc.save(`ficha_${nomeSafe}.pdf`);
}

function escapeHtml(str){
  return str.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
}

function populateFilterDropdowns(){
  const concSel = document.getElementById("filterConcessionaria");
  concSel.innerHTML = '<option value="">Todas as concessionárias</option>' +
    FIELDS.find(f=>f.id==="concessionaria").options.filter(o=>o).map(o=>`<option value="${o}">${o}</option>`).join("");

  const consSel = document.getElementById("filterConsultora");
  consSel.innerHTML = '<option value="">Todas as consultoras</option>' +
    CONSULTORAS.filter(c=>c).map(c=>`<option value="${c}">${c}</option>`).join("");
}

function applyFilters(){
  const term = document.getElementById("filterInput").value.trim().toLowerCase();
  const concessionaria = document.getElementById("filterConcessionaria").value;
  const consultora = document.getElementById("filterConsultora").value;
  const status = document.getElementById("filterStatus").value;

  const filtered = RESPOSTAS_CACHE.filter(row=>{
    const p = row.payload || {};
    if(term && !JSON.stringify(p).toLowerCase().includes(term)) return false;
    if(concessionaria && p["Qual a concessionária está sendo comprado o veículo?"] !== concessionaria) return false;
    if(consultora && p["Consultora responsável"] !== consultora) return false;
    if(status){
      const rowStatus = p["Status da cotação"] || "Pendente";
      if(rowStatus !== status) return false;
    }
    return true;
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
  populateFilterDropdowns();
  document.getElementById("filterInput").addEventListener("input", applyFilters);
  document.getElementById("filterConcessionaria").addEventListener("change", applyFilters);
  document.getElementById("filterConsultora").addEventListener("change", applyFilters);
  document.getElementById("filterStatus").addEventListener("change", applyFilters);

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
