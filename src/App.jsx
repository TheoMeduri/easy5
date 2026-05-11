import { useState } from "react";

const C = {
  dark: "#0E1120",
  navy: "#161929",
  card: "#1C2035",
  cyan: "#00A8BB",
  cyanLight: "#00C2D4",
  green: "#0AA854",
  lime: "#ACCC5D",
  purple: "#68529D",
  white: "#FFFFFF",
  gray: "#8B95B0",
  grayLight: "#C8D0E4",
  border: "rgba(255,255,255,0.07)",
  borderBright: "rgba(0,168,187,0.3)",
};

const TABS = [
  { id: "mercado", label: "📊 O Mercado", short: "Mercado" },
  { id: "produto", label: "💡 O Produto", short: "Produto" },
  { id: "diferenciais", label: "🏆 Diferenciais", short: "Diferenciais" },
  { id: "clientes", label: "🎯 Perfis de Cliente", short: "Clientes" },
  { id: "objecoes", label: "🛡️ Objeções", short: "Objeções" },
  { id: "pitch", label: "🎤 Pitch Pronto", short: "Pitch" },
];

const MARKET_STATS = [
  { value: "R$ 18Bi", label: "Faturamento do setor de segurança eletrônica no Brasil em 2026", color: C.cyan },
  { value: "12%", label: "CAGR do mercado de segurança eletrônica no Brasil", color: C.green },
  { value: "78%", label: "das empresas brasileiras planejam aumentar investimento em segurança", color: C.lime },
  { value: "70%", label: "das instalações corporativas migrarão para modelos híbridos nuvem/on-premise", color: C.purple },
];

const MARKET_DRIVERS = [
  { icon: "🏢", title: "Expansão corporativa", desc: "Prédios corporativos, condomínios logísticos e shoppings demandam gestão centralizada de acesso. Cada novo empreendimento é uma oportunidade." },
  { icon: "🏭", title: "Indústria em transformação", desc: "A indústria 4.0 exige rastreabilidade de pessoas e veículos integrada ao ERP, RH e segurança do trabalho. Compliance e auditoria são obrigatórios." },
  { icon: "📱", title: "Expectativa digital do usuário final", desc: "Moradores, colaboradores e visitantes esperam resolver tudo pelo celular. Quem oferece app moderno vence na comparação." },
  { icon: "⚖️", title: "LGPD como gatilho de decisão", desc: "A Lei Geral de Proteção de Dados obriga rastreabilidade e controle de dados biométricos. Empresas sem conformidade correm risco jurídico." },
  { icon: "☁️", title: "Migração para nuvem", desc: "O mercado abandona as controladoras físicas em favor de software em nuvem. Quem chega com SaaS já tem vantagem de modelo." },
  { icon: "🔗", title: "Integração como diferencial", desc: "O cliente não quer mais sistemas isolados. Ele quer uma plataforma que conversa com RH, ponto, elevador e câmeras." },
];

const PRODUCT_MODULES = [
  { icon: "⚡", color: C.cyan, name: "Fast Cadastro com IA", desc: "Cadastro biométrico e documental assistido por inteligência artificial. Reduz em até 80% o tempo de onboarding de colaboradores e visitantes." },
  { icon: "📱", color: C.green, name: "My Easy App", desc: "Aplicativo para colaboradores e moradores. Inclui Easy ID (identidade digital), Easy Pass (liberação de acesso por QR Code) e Easy Alert (notificações de entregas e visitantes)." },
  { icon: "🖥️", color: C.lime, name: "Totem de Autoatendimento", desc: "O visitante faz o próprio check-in, imprime o crachá e registra a entrada. A recepção é liberada para o que realmente importa." },
  { icon: "📊", color: C.purple, name: "Dashboard em Tempo Real", desc: "Visibilidade total: quem está no prédio, em qual área, desde que hora. Relatórios de BI com histórico completo e exportação." },
  { icon: "🔌", color: C.cyan, name: "Integrações Nativas", desc: "Integração com sistemas de RH e ponto, chamadas de elevadores (predios corporativos) e segurança do trabalho (indústria). API aberta para customizações." },
  { icon: "🛡️", color: C.green, name: "LGPD & Conformidade", desc: "Certificação Start Comply. Gestão de consentimento, auditoria de acessos e controle de dados biométricos em conformidade com a lei." },
  { icon: "⚙️", color: C.lime, name: "Quick Config", desc: "Configuração rápida e guiada. O sistema sobe sem necessidade de controladoras físicas — instalação mais rápida e sem obra." },
  { icon: "🚨", color: C.purple, name: "Monitoramento e Alertas", desc: "Prevenção de acidentes, alertas de acesso indevido, controle de áreas restritas e histórico de ocorrências em tempo real." },
];

const DIFFERENTIALS = [
  {
    number: "01",
    color: C.cyan,
    title: "Sem controladoras físicas",
    desc: "A arquitetura do Easy Control opera sem controladoras físicas. Isso significa implantação mais rápida, sem obra, com custo de instalação até 40% menor. Para o cliente, é menos risco e menos complexidade.",
    client_value: "Menor investimento inicial e implantação em dias, não meses."
  },
  {
    number: "02",
    color: C.green,
    title: "Plataforma SaaS com atualização contínua",
    desc: "O cliente paga uma mensalidade e recebe atualizações, novas funcionalidades e suporte incluído. Sem custo de versão, sem projeto de upgrade. A plataforma evolui junto com o negócio.",
    client_value: "Previsibilidade de custo. Sempre na versão mais atual sem pagar a mais."
  },
  {
    number: "03",
    color: C.lime,
    title: "App nativo para o usuário final",
    desc: "O My Easy App é o único ponto de contato do colaborador ou morador com o sistema. Convite digital, QR Code de acesso, alerta de entrega — tudo em um app moderno, sem treinamento.",
    client_value: "Adoção imediata. Usuário não precisa de manual para usar."
  },
  {
    number: "04",
    color: C.purple,
    title: "Integração com chamada de elevadores",
    desc: "Para prédios corporativos, o Easy Control integra o controle de acesso com a chamada de elevadores. O colaborador toca o crachá na catraca e o elevador já é direcionado ao andar autorizado.",
    client_value: "Fluxo premium que impressiona visitantes e diferencia o empreendimento."
  },
  {
    number: "05",
    color: C.cyan,
    title: "Segurança do Trabalho integrada",
    desc: "Para indústrias, o app integra check-lists de segurança do trabalho diretamente no fluxo de acesso. Nenhum colaborador sem EPI ou com treinamento vencido entra na área de risco.",
    client_value: "Reduz acidentes e elimina não conformidades em auditorias."
  },
  {
    number: "06",
    color: C.green,
    title: "LGPD com certificação",
    desc: "O Easy Control possui certificação Start Comply, atestando conformidade com a LGPD. Isso é um argumento de venda para qualquer cliente que trate dados biométricos e precise de rastreabilidade.",
    client_value: "Segurança jurídica. O cliente não precisa se preocupar com adequação."
  },
];

const CLIENT_PROFILES = [
  {
    color: C.cyan,
    icon: "🏢",
    segment: "Prédios Corporativos",
    who: "Gestora de facilities, gerente de administração predial",
    pain: "Recepção sobrecarregada, visitantes aguardando, falta de rastreabilidade de quem está no prédio.",
    trigger: "Novo empreendimento, renovação de contrato de facilities, incidente de segurança.",
    hook: "\"Você consegue saber agora mesmo quantas pessoas estão no prédio e em qual andar?\"",
    features: ["Totem de autoatendimento", "Integração com elevadores", "Dashboard em tempo real", "My Easy App para colaboradores"],
  },
  {
    color: C.green,
    icon: "🏭",
    segment: "Indústria",
    who: "Gerente de RH, SESMT, Segurança Patrimonial",
    pain: "Sistemas isolados de RH, ponto e portaria. Auditorias de segurança do trabalho manuais. Dificuldade de rastrear prestadores.",
    trigger: "Auditoria pendente, acidente recente, integração industrial, novo parque fabril.",
    hook: "\"Você tem como provar em tempo real que nenhum colaborador com EPI vencido está na linha de produção?\"",
    features: ["Segurança do trabalho no app", "Integração com RH e ponto", "Fast Cadastro com IA", "Controle de prestadores"],
  },
  {
    color: C.lime,
    icon: "🏘️",
    segment: "Condomínios Residenciais",
    who: "Síndico, administradora",
    pain: "Portaria recebendo 80+ chamadas por dia para liberar visitantes. Moradores dependentes da portaria para tudo.",
    trigger: "Troca de síndico, assembleia com demandas de modernização, problemas com portaria.",
    hook: "\"Quantas chamadas por dia a sua portaria recebe só para liberar visitante? E se o morador pudesse fazer isso direto pelo celular?\"",
    features: ["My Easy App para moradores", "eVisit (convite digital)", "Totem de autoatendimento", "Histórico de acessos"],
  },
  {
    color: C.purple,
    icon: "🏬",
    segment: "Facilities Management",
    who: "Gerente de FM, facility manager terceirizado",
    pain: "Gestão de múltiplas unidades sem visibilidade centralizada. Relatórios manuais, falta de integração.",
    trigger: "Contrato novo de gestão, exigência do cliente final, evento de segurança.",
    hook: "\"Você consegue gerar um relatório de acesso de todas as unidades que você gerencia em menos de 1 minuto?\"",
    features: ["Dashboard multi-unidade", "Relatórios de BI", "LGPD e auditoria", "API e integrações"],
  },
];

const OBJECTIONS = [
  {
    q: "Já temos um sistema de controle de acesso.",
    a: "Ótimo ponto. A maioria dos nossos clientes também tinha. O que identificamos juntos é que o sistema antigo não tem app para o usuário final, não integra com RH e não está em conformidade com a LGPD. Posso te mostrar um case de migração? Foi feita sem trocar o hardware da portaria.",
    color: C.cyan,
  },
  {
    q: "O preço é muito alto.",
    a: "Entendo. Vamos calcular o custo real da situação atual: quanto custa por mês a recepção respondendo chamados de visitantes? Quanto custa uma não conformidade em auditoria? O Easy Control normalmente se paga em menos de 6 meses com a redução de retrabalho operacional.",
    color: C.green,
  },
  {
    q: "Preciso levar para aprovação da diretoria.",
    a: "Perfeito. Vou te passar um material executivo de uma página com os números que a diretoria precisa ver: custo de implantação, ROI estimado e referências do setor. Quando é a próxima reunião? Posso estar presente ou fazer uma apresentação rápida por vídeo.",
    color: C.lime,
  },
  {
    q: "Não quero trocar todo o meu hardware.",
    a: "Não precisa. O Easy Control é compatível com os equipamentos que você já tem — catracas, leitoras, câmeras. A transição é feita sem obra e sem parada operacional. O que muda é o software e a experiência do usuário.",
    color: C.purple,
  },
  {
    q: "Nunca ouvi falar da Easy Control.",
    a: "Normal — somos uma empresa brasileira focada em entregar uma experiência que as grandes multinacionais não conseguem por serem engessadas. Nossos clientes escolhem a gente exatamente por isso: suporte ágil, customização real e produto que evolui junto com a necessidade deles.",
    color: C.cyan,
  },
  {
    q: "Preciso pensar. Me manda um e-mail.",
    a: "Claro que mando. Mas antes de eu ir: qual é a principal dúvida que ainda não foi respondida? Porque o e-mail que eu mando é bem mais útil quando sei exatamente o que você precisa ver para tomar a decisão.",
    color: C.green,
  },
];

const PITCHES = [
  {
    duration: "30 segundos",
    icon: "⚡",
    color: C.cyan,
    context: "Corredor da feira, primeiro contato",
    script: "A Easy Control é uma plataforma brasileira de controle de acesso que funciona sem controladoras físicas, tem app nativo para o usuário final e integra RH, segurança do trabalho e elevadores. Nossos clientes reduzem em até 70% as chamadas operacionais na portaria e implantam em dias, não meses. Posso te mostrar em 5 minutos no stand?",
  },
  {
    duration: "2 minutos",
    icon: "🎯",
    color: C.green,
    context: "Visitante qualificado sentado no stand",
    script: "Deixa eu começar com uma pergunta: hoje, na sua operação, você consegue saber em tempo real quem está no prédio, em qual área e desde que hora? E o seu colaborador consegue convidar um visitante pelo celular sem passar pela recepção?\n\nSe a resposta for não para qualquer um dos dois, o Easy Control resolve isso. Somos uma plataforma SaaS de controle de acesso que opera sem controladoras físicas — o que significa instalação sem obra e custo de manutenção até 40% menor.\n\nO usuário final gerencia tudo pelo My Easy App: convida visitantes, abre portas com QR Code e recebe alerta quando a encomenda chega. A recepção para de ser um gargalo.\n\nPara indústrias, integramos segurança do trabalho direto no fluxo de acesso. Para prédios corporativos, conectamos com o sistema de elevadores. Para FM, dashboard multi-unidade com relatórios em um clique.\n\nTemos certificação LGPD, então o departamento jurídico também fica tranquilo. O que faz mais sentido para a sua realidade?",
  },
  {
    duration: "5 minutos",
    icon: "💼",
    color: C.lime,
    context: "Reunião agendada, tomador de decisão presente",
    script: "Obrigada pela atenção. Vou ser direta: trouxe aqui três perguntas que revelam se o Easy Control faz sentido pra vocês.\n\nPrimeira: a portaria de vocês recebe chamadas para liberar visitante? Se sim, o nosso totem de autoatendimento e o app eliminam isso.\n\nSegunda: os sistemas de RH, ponto e controle de acesso de vocês se falam? Se não, alguém na equipe está fazendo isso manualmente — e esse custo oculto é maior do que parece.\n\nTerceira: em caso de auditoria ou incidente, vocês conseguem gerar um relatório de quem estava em qual área e em qual horário em menos de 2 minutos? Se não, vocês têm um risco jurídico e operacional aberto.\n\nO Easy Control é a resposta para as três. A gente opera sem controladoras físicas, então a implantação é feita sem obra — normalmente em menos de 30 dias. O modelo é SaaS: uma mensalidade que inclui suporte, atualizações e treinamento.\n\nNossos clientes começam pela dor mais urgente — geralmente a recepção ou a LGPD — e ampliam o uso ao longo do tempo. Eu gostaria de propor uma demonstração ao vivo com o seu cenário real. Quando seria o melhor momento?",
  },
];

function StatCard({ value, label, color }) {
  return (
    <div style={{
      background: C.card,
      border: `1px solid ${color}40`,
      borderRadius: 12,
      padding: "18px 16px",
      borderLeft: `3px solid ${color}`,
      flex: 1,
      minWidth: 140,
    }}>
      <div style={{ fontSize: 28, fontWeight: 900, color, letterSpacing: "-0.02em", marginBottom: 6 }}>{value}</div>
      <div style={{ fontSize: 11, color: C.gray, lineHeight: 1.5 }}>{label}</div>
    </div>
  );
}

function Tag({ text, color }) {
  return (
    <span style={{ background: `${color}20`, color, border: `1px solid ${color}40`, borderRadius: 99, padding: "2px 10px", fontSize: 10, fontWeight: 700, letterSpacing: "0.04em" }}>
      {text}
    </span>
  );
}

export default function GuiaVendas() {
  const [tab, setTab] = useState("mercado");
  const [openObj, setOpenObj] = useState(null);
  const [openPitch, setOpenPitch] = useState(null);

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", background: C.dark, minHeight: "100vh", color: C.white }}>

      {/* HEADER */}
      <div style={{
        background: `linear-gradient(135deg, ${C.navy} 0%, #0A1628 100%)`,
        borderBottom: `1px solid ${C.border}`,
        padding: "20px 18px 0",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
          <div style={{
            background: `linear-gradient(135deg, ${C.cyan}, ${C.green})`,
            borderRadius: 8,
            padding: "6px 12px",
            fontSize: 11,
            fontWeight: 800,
            color: C.dark,
            letterSpacing: "0.06em",
          }}>EASY CONTROL</div>
          <div style={{ color: C.gray, fontSize: 11 }}>Guia de Vendas — 13ª Infra FM 2026</div>
        </div>
        <h1 style={{ fontSize: 20, fontWeight: 900, margin: "0 0 4px", letterSpacing: "-0.02em" }}>
          <span style={{ color: C.cyan }}>Playbook</span> de Vendas
        </h1>
        <p style={{ color: C.gray, fontSize: 12, margin: "0 0 16px" }}>
          Tudo que você precisa saber para converter na feira. Estude, absorva e arrase.
        </p>

        {/* TABS */}
        <div style={{ display: "flex", gap: 0, overflowX: "auto", marginBottom: -1 }}>
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              background: "transparent",
              border: "none",
              borderBottom: tab === t.id ? `2px solid ${C.cyan}` : "2px solid transparent",
              padding: "10px 12px",
              fontSize: 11,
              fontWeight: tab === t.id ? 700 : 500,
              color: tab === t.id ? C.cyan : C.gray,
              cursor: "pointer",
              whiteSpace: "nowrap",
              transition: "all 0.2s",
            }}>{t.short}</button>
          ))}
        </div>
      </div>

      <div style={{ padding: "20px 16px 48px" }}>

        {/* MERCADO */}
        {tab === "mercado" && (
          <div>
            <div style={{ background: `linear-gradient(135deg, ${C.cyan}15, ${C.green}10)`, border: `1px solid ${C.cyan}30`, borderRadius: 12, padding: "16px", marginBottom: 20 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: C.cyan, letterSpacing: "0.08em", marginBottom: 6 }}>POR QUE ESSE MERCADO É UMA OPORTUNIDADE AGORA</div>
              <div style={{ fontSize: 13, color: C.grayLight, lineHeight: 1.7 }}>
                O mercado de segurança eletrônica no Brasil é projetado para atingir <strong style={{ color: C.white }}>R$ 18 bilhões em 2026</strong>, crescendo 12% ao ano. A Infra FM reúne exatamente os decisores que estão comprando agora: gestores de facilities, síndicos, gerentes de RH e diretores de operações. Cada pessoa que para no stand é um cliente em potencial ativo.
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
              {MARKET_STATS.map((s, i) => <StatCard key={i} {...s} />)}
            </div>

            <div style={{ fontSize: 12, fontWeight: 700, color: C.gray, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>O que está empurrando o mercado</div>

            {MARKET_DRIVERS.map((d, i) => (
              <div key={i} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: "14px", marginBottom: 8, display: "flex", gap: 12, alignItems: "flex-start" }}>
                <span style={{ fontSize: 22, flexShrink: 0 }}>{d.icon}</span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: C.white, marginBottom: 3 }}>{d.title}</div>
                  <div style={{ fontSize: 12, color: C.gray, lineHeight: 1.6 }}>{d.desc}</div>
                </div>
              </div>
            ))}

            <div style={{ background: C.card, border: `1px solid ${C.green}30`, borderRadius: 12, padding: "16px", marginTop: 16 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: C.green, marginBottom: 8 }}>FRASE PARA USAR NA ABERTURA DA CONVERSA</div>
              <div style={{ fontSize: 14, color: C.white, lineHeight: 1.7, fontStyle: "italic", borderLeft: `3px solid ${C.green}`, paddingLeft: 12 }}>
                "O mercado de controle de acesso no Brasil vai movimentar R$ 18 bilhões este ano. Toda empresa que ainda não modernizou o acesso está deixando dinheiro na mesa — em produtividade, em segurança e em compliance. É exatamente sobre isso que eu vim conversar com você."
              </div>
            </div>
          </div>
        )}

        {/* PRODUTO */}
        {tab === "produto" && (
          <div>
            <div style={{ background: `linear-gradient(135deg, ${C.navy}, #0A1628)`, border: `1px solid ${C.cyan}30`, borderRadius: 12, padding: "16px", marginBottom: 20 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: C.cyan, letterSpacing: "0.08em", marginBottom: 6 }}>O QUE É O EASY CONTROL</div>
              <div style={{ fontSize: 14, color: C.white, lineHeight: 1.8, fontWeight: 600 }}>
                Uma plataforma SaaS brasileira de controle de acesso que opera <span style={{ color: C.cyan }}>sem controladoras físicas</span>, com app nativo para o usuário final e integração nativa com RH, ponto, elevadores e segurança do trabalho.
              </div>
              <div style={{ marginTop: 10, display: "flex", gap: 8, flexWrap: "wrap" }}>
                <Tag text="SaaS" color={C.cyan} />
                <Tag text="Sem controladoras" color={C.green} />
                <Tag text="LGPD Certificado" color={C.lime} />
                <Tag text="App nativo" color={C.purple} />
                <Tag text="Made in Brazil" color={C.cyan} />
              </div>
            </div>

            <div style={{ fontSize: 12, fontWeight: 700, color: C.gray, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>Módulos da plataforma</div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {PRODUCT_MODULES.map((m, i) => (
                <div key={i} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: "14px", borderTop: `3px solid ${m.color}` }}>
                  <div style={{ fontSize: 22, marginBottom: 6 }}>{m.icon}</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: m.color, marginBottom: 5 }}>{m.name}</div>
                  <div style={{ fontSize: 11, color: C.gray, lineHeight: 1.6 }}>{m.desc}</div>
                </div>
              ))}
            </div>

            <div style={{ background: C.card, border: `1px solid ${C.purple}30`, borderRadius: 12, padding: "16px", marginTop: 16 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: C.purple, marginBottom: 8 }}>MODELO COMERCIAL — O QUE O CLIENTE PAGA</div>
              <div style={{ fontSize: 13, color: C.grayLight, lineHeight: 1.8 }}>
                O Easy Control é vendido no modelo <strong style={{ color: C.white }}>SaaS (assinatura mensal)</strong> por número de pontos de acesso. O cliente paga uma mensalidade e recebe suporte, atualizações e novas funcionalidades incluídos. Sem custo de versão, sem projeto de upgrade. A implantação é feita pela equipe Easy Control com acompanhamento dedicado nos primeiros dias.
              </div>
            </div>
          </div>
        )}

        {/* DIFERENCIAIS */}
        {tab === "diferenciais" && (
          <div>
            <div style={{ fontSize: 13, color: C.gray, lineHeight: 1.7, marginBottom: 20 }}>
              Estes são os 6 argumentos que vencem comparações com qualquer concorrente. Memorize a essência de cada um — não o texto palavra por palavra.
            </div>

            {DIFFERENTIALS.map((d, i) => (
              <div key={i} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, marginBottom: 12, overflow: "hidden" }}>
                <div style={{ background: `${d.color}15`, borderBottom: `1px solid ${d.color}30`, padding: "12px 16px", display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ fontSize: 22, fontWeight: 900, color: d.color, opacity: 0.5, fontVariantNumeric: "tabular-nums" }}>{d.number}</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: C.white }}>{d.title}</div>
                </div>
                <div style={{ padding: "14px 16px" }}>
                  <div style={{ fontSize: 13, color: C.grayLight, lineHeight: 1.7, marginBottom: 12 }}>{d.desc}</div>
                  <div style={{ background: `${d.color}10`, border: `1px solid ${d.color}30`, borderRadius: 8, padding: "10px 12px" }}>
                    <div style={{ fontSize: 10, fontWeight: 700, color: d.color, letterSpacing: "0.06em", marginBottom: 3 }}>VALOR PARA O CLIENTE</div>
                    <div style={{ fontSize: 12, color: C.white }}>{d.client_value}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CLIENTES */}
        {tab === "clientes" && (
          <div>
            <div style={{ fontSize: 13, color: C.gray, lineHeight: 1.7, marginBottom: 20 }}>
              Na Infra FM, você vai encontrar esses 4 perfis. Cada um tem uma dor diferente e um gatilho diferente. Adapte a abordagem assim que identificar com quem está falando.
            </div>

            {CLIENT_PROFILES.map((p, i) => (
              <div key={i} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, marginBottom: 14, overflow: "hidden" }}>
                <div style={{ background: `${p.color}20`, borderBottom: `1px solid ${p.color}30`, padding: "12px 16px", display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 22 }}>{p.icon}</span>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 800, color: C.white }}>{p.segment}</div>
                    <div style={{ fontSize: 11, color: p.color }}>{p.who}</div>
                  </div>
                </div>
                <div style={{ padding: "14px 16px" }}>
                  <div style={{ marginBottom: 10 }}>
                    <div style={{ fontSize: 10, fontWeight: 700, color: C.gray, letterSpacing: "0.06em", marginBottom: 4 }}>DOR PRINCIPAL</div>
                    <div style={{ fontSize: 12, color: C.grayLight, lineHeight: 1.6 }}>{p.pain}</div>
                  </div>
                  <div style={{ marginBottom: 12 }}>
                    <div style={{ fontSize: 10, fontWeight: 700, color: C.gray, letterSpacing: "0.06em", marginBottom: 4 }}>GATILHO DE COMPRA</div>
                    <div style={{ fontSize: 12, color: C.grayLight, lineHeight: 1.6 }}>{p.trigger}</div>
                  </div>
                  <div style={{ background: `${p.color}10`, border: `1px solid ${p.color}30`, borderRadius: 8, padding: "10px 12px", marginBottom: 12 }}>
                    <div style={{ fontSize: 10, fontWeight: 700, color: p.color, letterSpacing: "0.06em", marginBottom: 4 }}>PERGUNTA DE ABERTURA</div>
                    <div style={{ fontSize: 12, color: C.white, fontStyle: "italic", lineHeight: 1.6 }}>{p.hook}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 10, fontWeight: 700, color: C.gray, letterSpacing: "0.06em", marginBottom: 6 }}>FUNCIONALIDADES QUE RESOLVEM</div>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      {p.features.map((f, j) => <Tag key={j} text={f} color={p.color} />)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* OBJEÇÕES */}
        {tab === "objecoes" && (
          <div>
            <div style={{ background: `${C.purple}15`, border: `1px solid ${C.purple}30`, borderRadius: 10, padding: "12px 14px", marginBottom: 20 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: C.purple, marginBottom: 4 }}>Como usar este guia</div>
              <div style={{ fontSize: 12, color: C.gray, lineHeight: 1.6 }}>Objeção não é rejeição. É pedido de mais informação. Nunca defenda o produto — devolva a pergunta para entender o que está por trás da objeção antes de responder.</div>
            </div>

            {OBJECTIONS.map((o, i) => (
              <div key={i} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, marginBottom: 8, overflow: "hidden" }}>
                <button onClick={() => setOpenObj(openObj === i ? null : i)} style={{
                  background: "transparent", border: "none", width: "100%", cursor: "pointer",
                  padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10,
                }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "flex-start", textAlign: "left" }}>
                    <span style={{ fontSize: 16 }}>❝</span>
                    <span style={{ fontSize: 13, fontWeight: 600, color: C.white, lineHeight: 1.5 }}>{o.q}</span>
                  </div>
                  <span style={{ color: C.gray, fontSize: 16, flexShrink: 0, transform: openObj === i ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>▾</span>
                </button>
                {openObj === i && (
                  <div style={{ padding: "0 16px 14px", borderTop: `1px solid ${o.color}20` }}>
                    <div style={{ background: `${o.color}10`, borderLeft: `3px solid ${o.color}`, padding: "12px 14px", borderRadius: "0 8px 8px 0", fontSize: 13, color: C.grayLight, lineHeight: 1.7 }}>
                      {o.a}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* PITCH */}
        {tab === "pitch" && (
          <div>
            <div style={{ fontSize: 13, color: C.gray, lineHeight: 1.7, marginBottom: 20 }}>
              Três versões do pitch para contextos diferentes. Adapte ao vocabulário do cliente — nunca leia. Use como base para criar sua versão natural.
            </div>

            {PITCHES.map((p, i) => (
              <div key={i} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, marginBottom: 12, overflow: "hidden" }}>
                <button onClick={() => setOpenPitch(openPitch === i ? null : i)} style={{
                  background: "transparent", border: "none", width: "100%", cursor: "pointer",
                  padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ background: `${p.color}20`, width: 40, height: 40, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{p.icon}</div>
                    <div style={{ textAlign: "left" }}>
                      <div style={{ fontSize: 14, fontWeight: 700, color: C.white }}>{p.duration}</div>
                      <div style={{ fontSize: 11, color: C.gray }}>{p.context}</div>
                    </div>
                  </div>
                  <span style={{ color: C.gray, fontSize: 16, transform: openPitch === i ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>▾</span>
                </button>
                {openPitch === i && (
                  <div style={{ padding: "0 16px 16px" }}>
                    <div style={{ background: `${p.color}08`, border: `1px solid ${p.color}25`, borderRadius: 10, padding: "14px" }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: p.color, letterSpacing: "0.06em", marginBottom: 8 }}>SCRIPT</div>
                      <div style={{ fontSize: 13, color: C.grayLight, lineHeight: 1.9, whiteSpace: "pre-line" }}>{p.script}</div>
                    </div>
                  </div>
                )}
              </div>
            ))}

            <div style={{ background: C.card, border: `1px solid ${C.green}30`, borderRadius: 12, padding: "16px", marginTop: 16 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: C.green, marginBottom: 10, letterSpacing: "0.06em" }}>REGRA DE OURO NO STAND</div>
              {[
                "Nenhum visitante sai sem deixar o contato e sem ser convidado a cadastrar no totem.",
                "A primeira pergunta é sempre sobre a realidade do cliente, nunca sobre o produto.",
                "Cliente demonstrou interesse? Proponha assinar o termo de compromisso ainda no stand.",
                "No encerramento: defina sempre um próximo passo claro com data e hora.",
              ].map((r, i) => (
                <div key={i} style={{ display: "flex", gap: 10, marginBottom: i < 3 ? 10 : 0, alignItems: "flex-start" }}>
                  <div style={{ width: 20, height: 20, borderRadius: 99, background: C.green, color: C.dark, fontSize: 10, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>{i + 1}</div>
                  <div style={{ fontSize: 13, color: C.grayLight, lineHeight: 1.6 }}>{r}</div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
