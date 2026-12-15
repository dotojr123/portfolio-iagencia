# Relatório de contexto — Roberto Oliveira e seu ecossistema

Elaborado por Claude em 30/11/2026, a partir da memória persistente e das instruções disponíveis neste ambiente.

## Cobertura e limitações

**Examinado (leitura integral):**

- 21 arquivos da memória persistente em `/profile.md`, `/topics/*` e `/areas/*`.
- 13 arquivos de `/projects/*/` (`overview.md`, `approach-and-stack.md`, `approach-and-tools.md`, `working-approach.md` e `ways-of-working.md`, conforme existiam em cada pasta).
- O texto das instruções de perfil (“Sinfonista de Ecossistemas v5.0”) que acompanha a conversa.

**Examinado só por listagem (não abri o conteúdo):** os 9 `index.md` das pastas de projetos.

**Sem material:** `/mnt/user-data/uploads` e `/mnt/transcripts` estão vazios.

**Não consultei:**

- Repositórios, incluindo `dotojr123/*` no GitHub, e o código-fonte dos projetos.
- Conversas completas. Só vi as notas já resumidas.
- Google Drive, Gmail e Calendar, que estão disponíveis como conectores, mas não fiz buscas neles.
- Cursos, certificações, clientes e contratos como documentos.

**Consequências para a leitura:**

- Quase tudo é “declarado por Roberto e resumido em notas”. Nada foi verificado contra código ou artefatos reais.
- As datas `[atualizado: …]` dos arquivos são datas de registro, não de ocorrência do evento. Os arquivos `backfill` foram consolidados em 19/07, 21/08, 14/09 e 21/09/2026.
- Não incluí telefone, e-mail pessoal nem documentos pessoais (regra 8 e seção 10).

## 1. Resumo executivo

Roberto é fundador da **IAgência AI**, agência de automação e orquestração de IA (F-001), baseado em Minas Gerais (F-003). Ele opera sozinho como arquiteto e construtor de sistemas multiagente, infraestrutura autônoma e ferramentas de desenvolvimento (F-002). Trabalha com várias IAs ao mesmo tempo, como Claude Code, Antigravity IDE, Gemini CLI e Hermes Agent (F-010).

**Prioridades aparentes, por evidência mais recente:**

1. Ambiente de agente com computador próprio, voz e visão (`open-infro-agent-v2`).
2. Framework próprio de decisão e construção, com Engenharia Cognitiva (EC), Reversa Master (RM) e correção do Reversa.
3. Vertical de clínicas (ProDoctor, Chatwoot, Dossiê 360).
4. Apps de saúde com visual 3D: Baby IAgencia e a versão para idosos.
5. Automações n8n para clientes, como a corretora de seguros.

**Tensão a registrar:** em 06/10/2026 ele disse estar sem trabalho fixo e buscando vagas de Social Media (F-007). Isso convive com o perfil de fundador de agência, e a nota não explica a relação (ver C-3).

**Inferido:** o perfil é de builder solo, orientado a entrega, com forte uso de IA para executar. A base é o volume de projetos paralelos e a preferência por artefatos prontos (F-012, F-019).

## 2. Perfil profissional

| ID | Fato | Status | Fonte |
| --- | --- | --- | --- |
| F-001 | Fundador da IAgência AI, agência de automação e orquestração de IA | Confirmada | `/profile.md` |
| F-002 | Constrói e gerencia sistemas multiagente, infraestrutura autônoma e developer tooling | Confirmada | `/profile.md`, `/topics/interests.md` |
| F-003 | Baseado em MG (região de Juiz de Fora / Santa Luzia) | Confirmada | `/profile.md` |
| F-004 | Comunica-se principalmente em português do Brasil | Confirmada | `/profile.md` |
| F-005 | Experiência prévia em ciência de dados e dados de turismo em Minas | Confirmada | `/profile.md`, `/projects/0198aef3…/overview.md` |
| F-006 | Cerca de 1 ano como freelancer em segurança eletrônica e redes (CFTV, alarmes, controle de acesso). Sem datas | Confirmada, desatualizável | `/profile.md` |
| F-007 | Em 06/10/2026: parado, quer vagas de Social Media, tem experiência em arte, social media e campanhas | Confirmada, pode ter mudado | `/areas/curriculo-social-media.md` |
| F-008 | Atua como desenvolvedor e consultor: treinamento de atendimento e system prompts para agências | Confirmada | `/projects/01988b75…/overview.md` |
| F-009 | Prefere execução autônoma, com o mínimo de intervenção manual | Confirmada | `/projects/01988b75…/overview.md` |
| F-010 | Usa várias plataformas de IA em paralelo, cada uma pelo ponto forte. Há documentação para preservar contexto entre elas | Confirmada | `/projects/01988b75…/working-approach.md`, `/topics/recent-work.md` |

**Objetivos profissionais declarados:**

- Construir sistemas “de referência mundial” (F-026).
- Posicionar-se no mercado de agentes autônomos enterprise.
- Lançar produtos com modelo freemium (ver F-025).

Fontes: `/projects/0198eda7…/overview.md`, `/projects/0198aef3…/overview.md`. Confirmada.

## 3. Preferências de colaboração

**Declaradas explicitamente (Confirmadas):**

| ID | Preferência | Fonte |
| --- | --- | --- |
| F-011 | Comunicação direta e orientada à ação, sem explicações longas | `<preferences>` da memória |
| F-012 | Artefatos completos e implantáveis, em vez de orientação incremental | `<preferences>` |
| F-013 | Buscar na web antes de afirmar que uma ferramenta ou tecnologia não existe | `<preferences>` |
| F-014 | Conversa casual em português, sem jargão, como com “um amigo que sabe” | `<preferences>` |
| F-018 | Prefere open-source e gratuito, e rejeita assinaturas | `/projects/01992ce5…/overview.md` |
| F-019 | Prefere que a ferramenta instale e execute, em vez de receber passos manuais | `/projects/01992ce5…/overview.md` |
| F-020 | “A máquina testa a máquina”: nenhuma fase conta como completa sem logs reais de execução | `/areas/correcao-framework-reversa.md` |

**Dependentes de contexto (Confirmadas só para o projeto indicado):**

- **F-015:** “nada técnico, nada longo”, prefere comandos diretos (Estrada Real).
- **F-016:** quer uma recomendação definitiva escolhida por mim, não várias opções (Lia, VPS).
- **F-017:** quer análise técnica completa antes de implementar (PROMETEU, Lia).

**Instrução de perfil (F-021):** existe um texto longo, “Sinfonista de Ecossistemas v5.0”, com estas diretrizes:

- Cloudflare como coluna vertebral.
- Busca web em todo desafio.
- Honestidade bruta.
- Formato com caminhos A/B/C.

*Inferida (F-022):* esse texto pede formato longo e múltiplas opções. Isso conflita com F-011, F-016 e F-015, e a stack observada nas notas não mostra Cloudflare (ver C-4 e C-5).

## 4. Agência e modelo de negócio

**Nomes e variações encontrados (F-023, Confirmada, sem cronologia de mudança):**

- “IAgência AI”, em `/profile.md`.
- “IAgencia”, na marca do container `iagencia-desktop`, no Baby IAgencia e no `open-infro-agent` (branded under IAgência).
- “Agencia de Dados”, nome de projeto de consultoria.
- “AGENCIA-2025”, em caminho de instalação de MCPs. *Inferida:* pode ser a pasta de um ano ou fase anterior.

Não há evidência de renomeação formal.

**Serviços (F-024, Confirmada):**

- Automação de WhatsApp e fluxos n8n.
- Agentes autônomos enterprise.
- Atendimento por IA para hospitalidade.
- Consultoria e análise de dados para negócios brasileiros.
- Coleta de dados de turismo.
- Plataformas SaaS de marketing com MCP.
- Branding e identidade visual.

Fontes: `/projects/019939af…`, `/projects/0199b0c8…`, `/projects/01988b75…`, `/topics/recent-work.md`.

**Modelo de receita (F-025):**

- **Planejado:** plataforma “Elite Data Science” em freemium, com 50 beta users antes de planos de US$ 79/mês (`/projects/01988b75…/overview.md`).
- **Intenção declarada:** EC como produto comercial para clientes enterprise (`/areas/ec-reversa-master-integracao.md`).
- **Declarado:** freemium com recursos premium, nos projetos de turismo e no `/projects/0198aef3…`.
- **Contratos:** com governo/turismo (Estrada Real) e clientes de clínica e seguros (seção 6).
- **Não há** evidência de receita realizada, preços praticados ou número de clientes pagantes.

## 5. Projetos e produtos

Formato condensado. Cada item indica o tipo: **ativo**, **protótipo**, **ideia**, **concluído** ou **planejado**. As datas são de registro.

### 5.1 open-infro-agent-v2 (AOE)

- **Aliases:** `dotojr123/open-infro-agent-v2`, AOE, `iagencia-desktop`; sucessor do open-infro-agentc (fork do Bytebot).
- **Propósito:** ambiente em que o agente tem um computador exclusivo, com voz, visão e controle total.
- **Escopo:** interação por áudio; e-mail próprio e sessões logadas persistentes no BrowserOS; memória persistente; intervenção manual via VNC a qualquer momento; demo em que o agente instala o Paperclip e cria sub-agentes.
- **Stack:** NestJS, Docker, XFCE4, supervisord, noVNC, BrowserOS (60+ tools MCP), Hermes Agent, OpenClaude.
- **Estado:** **ativo/protótipo avançado**. Última evidência: 28/08/2026.
- **Decisões:** é o “organismo-base” para integrações futuras. O download frágil via API do GitHub foi trocado por URL fixa com checksum SHA-256.
- **Riscos:** a porta noVNC 6080 estava exposta em 0.0.0.0, o que a deixa pública se não houver proteção externa. O container tem contas logadas persistentes. O teste de Docker-in-Docker foi só prova de conceito, não é arquitetura.
- **Fontes:** `/areas/open-infro-agent-v2.md`, `/topics/recent-work.md`.
- **Confiança:** alta no declarado. Nada foi verificado no repositório.

### 5.2 Engenharia Cognitiva (EC) + Reversa Master (RM)

- **Propósito:** a EC decide o quê e por quê e guarda a memória de decisão. O RM é o builder (banco → API → frontend → devsecops) e só constrói o que a EC decidiu.
- **Decisões:** a EC foi renomeada para o namespace `ec-` e o RM manteve `rm-`. O Reversa do Sandeco entra uma única vez, para documentar código existente. Fase 1 de expansão: Antigravity e Hermes, via `.agents/skills/`. O OpenClaude fica para depois, por exigir empacotamento como plugin.
- **Estado:** migração e integração **testadas e validadas** (EC com 5 commits, RM com 5 commits, git limpo). A EC V2.0 foi auditada, com 30/30 smoke tests de API e 4/4 validações de constraint no SQLite (conferidos de forma independente). Última evidência: 21/08/2026.
- **Próximo passo:** primeiro uso real, com uma decisão não sintética.
- **Intenção comercial:** produto enterprise em torno de memória de decisão de longo prazo.
- **Riscos:** o nome “Reversa Master” já causou colisão entre os dois projetos.
- **Fontes:** `/areas/ec-reversa-master-integracao.md`.
- **Confiança:** alta no declarado. O trecho final do arquivo tem blocos acrescentados fora da estrutura, o que sugere múltiplas gravações (C-7).

### 5.3 Correção do framework Reversa

- **Aliases:** Reversa, NOVO-MASTER-REVERSA. Fork independente do original do Sandeco/UFG, com conceito próprio de “Digital Twin” com hashtags cruzadas.
- **Propósito:** o Reversa deve gerar documentação completa e confiável em monorepos grandes, sem “cascas vazias” e sem confiança maquiada.
- **Estado:** plano de 8 fases, com as fases 1 e 2 concluídas. A Fase 2 implementou as regras A/B/C no orquestrador e removeu a referência morta ao agente “Tracer”. A pendência do veredito textual do confidence-report ficou para a Fase 8. Roberto instala o Reversa a cada projeto que quer documentar, e o está usando para documentar o fazer.ai agents.
- **Operação:** via Claude Code dentro do Antigravity IDE, com validação humana entre as fases.
- **Fontes:** `/areas/correcao-framework-reversa.md`.
- **Confiança:** alta.

### 5.4 Painel de documentação em grafo (docgraph)

- **Propósito:** ferramenta própria, sem vínculo real com o Obsidian. Agentes geram documentação de repositórios com índice e links internos, exibida em painel web com grafo e árvore de pastas.
- **Escopo-alvo:** hierarquia de pastas de profundidade infinita, até 100 mil arquivos e 1 milhão de links, e um “cérebro” independente de nicho.
- **Estado:** **protótipo funcional** em D3.js (grafo, árvores, tags e backlinks), mais a skill `hierarchical-moc-vault`. O validador dessa skill achou duplicidade de `id::` e mojibake no cofre LEIS (leis brasileiras em MOCs, cofre Obsidian real e separado).
- **Avaliação de terceiros:** auditoria do pacote FKA-CIP v1.1.3, que achou bugs críticos (path traversal por UID, índice desatualizado em silêncio, colisão global de alias, evento gravado como “committed” antes da validação). Ele pediu um prompt para gerar a v1.1.4 corrigida.
- **Fontes:** `/areas/painel-documentacao-grafo.md`.
- **Confiança:** alta no declarado.

### 5.5 Baby IAgencia V4

- **Propósito:** PWA de acompanhamento pediátrico.
- **Stack:** React, Vite, Firebase.
- **Estado:** **ativo**. Última evidência: 03/10/2026. A UI está sendo redesenhada no estilo 3D/clay de duas referências (login “Welcome Back” e dashboard de música).
- **Método:** comparar lado a lado com a referência, criticar e repetir o ciclo. Após a primeira versão, ele aprovou o rumo mas apontou que fontes e ícones ainda não têm o relevo da referência.
- **Fontes:** `/areas/baby-iagencia.md`.
- **Confiança:** média. Não há dados sobre usuários ou uso em produção.

### 5.6 Versão do app para idosos

- **Propósito e público:** replicar a proposta do Baby IAgencia para idosos, voltado ao cuidador ou familiar. Armazena remédios, pressão e glicose, e facilita a conexão com o médico.
- **Escopo do MVP (5 páginas):** remédios (com confirmação), pressão, glicose, documentos e exames/consultas. Três perfis na mesma conta (idoso-admin, cuidador, visão básica do idoso) e botão de emergência que avisa as outras contas.
- **Stack e método:** Google AI Studio (modo Build), com Drive, Calendar e Sheets conectados, usando o gauntlet-loop. As referências são Medisafe e Apple Saúde, mais uma imagem em 3D/glassmorphism. Ele pediu só o front-end ao Claude.
- **Estado:** **ideia em especificação**. Última evidência: 13/10/2026.
- **Fontes:** `/areas/versao-idoso-cuidador.md`.
- **Confiança:** alta. Não é produto entregue.

### 5.7 Vertical de clínicas: mcp-prodoctor, Dossiê 360, agente Chatwoot

- **mcp-prodoctor:** servidor MCP em TypeScript que liga a ProDoctor Cloud API a agentes. Ele achou bugs reais (`process.exit(1)` no import e módulo `LocaisProDoctor` ausente). Os endpoints não implementados de maior valor são LocaisProDoctor, Convênios e Domínios. Estado: contribuição de correções, sem data de entrega.
- **Dossiê 360:** inteligência de mercado via SerpApi (instagram\_profile, google\_local, google\_ads), com relatório HTML/PDF. Cobre 4 cidades e 82 players mapeados, e foi entregue em xlsx. Última evidência: 14/08/2026.
- **Agente multicliente (Chatwoot ou Whaticket):** arquitetura em camadas Evolution API → Chatwoot → MCP → agente autônomo → interface simplificada para o cliente final. Motivação: os painéis atuais são pouco amigáveis. Está em avaliação de servidores MCP e arquitetura. É **ideia/design**, ligada ao fazer.ai agents.
- **Fontes:** `/areas/mcp-prodoctor.md`, `/areas/dossie-360-clinica.md`, `/areas/chatwoot-agente-multicliente.md`, `/areas/open-infro-agent-v2.md`.
- **Confiança:** média. Ver C-2 sobre o vínculo entre os três.

### 5.8 n8n “Recebimento das Apólices”

- **Propósito:** automação para corretora de seguros. Recebe PDFs por webhook do WhatsApp (Evolution API) e por pasta de entrada no Drive. Extrai os dados com gpt-4o-mini, checa duplicidade na planilha, organiza em pastas por mês e registra no Sheets.
- **Estado:** análise do fluxo e versão v2 corrigida e testada, entregue na conversa. Não há evidência de implantação no cliente. Última evidência: 28/10/2026.
- **Fontes:** `/areas/n8n-apolices.md` e `/areas/n8n-recebimento-apolices.md`. São dois arquivos para o mesmo assunto, o que é redundância de registro.
- **Confiança:** alta.

### 5.9 Ferramental de agentes: OpenClaw Browser Channel, BrowserOS MCP skill, skills SAP

- **OpenClaw Browser Channel:** extensão Chrome (Manifest V3) com CDP via `chrome.debugger`, códigos de pareamento de sessão e ponte MCP. Está implantada em VPS com WSS, nginx TLS e systemd. **Concluído.**
- **BrowserOS MCP skill:** pacote com ciclo OBSERVE→AÇÃO→CONFIRME→VALIDE. Registrado como em trabalho ativo.
- **Skills SAP:** quatro skills com o skill-creator (`sap-observability-engineer`, `sap-basis-senior`, `sap-sre`, `devops-platform-monitoring`). **Concluído** como artefato. Não há registro de cliente SAP.
- **Fontes:** `/areas/openclaw-browser-channel.md`, `/areas/browseros-mcp-skill.md`, `/areas/sap-observability-skills.md`, `/topics/recent-work.md`.
- **Confiança:** média. Foi relatado como construído, sem inspeção dos artefatos.

### 5.10 Jarvis (agente pessoal) e Jarvis Prime

- **Jarvis (28/08/2026):** mapeamento de habilidades de um agente “estilo Homem de Ferro”. Para ele, o AOE v2 já tem corpo, controle e visualização. Falta só o agente iniciar o contato por conta própria.
- **Jarvis Prime (anterior, `/projects/01988b75…`):** super-agente orquestrador em Gemini CLI, com agentes especializados em n8n, AnythingLLM e GCP, num ecossistema em VPS com hierarquia Orquestrador → Supervisores → Células.
- **Estado:** Jarvis é **ideia/mapeamento**. Jarvis Prime está registrado como workstream ativo em 14/09/2026, com baixa evidência de entrega.
- **Confiança:** baixa a média.

### 5.11 Pipeline cinematográfico (video-shotcraft)

- **Propósito:** evoluir a skill de vídeo de produto em Remotion para qualidade de estúdio, com avatar 3D de nível Disney, caminhada e lip sync.
- **Restrições:** só ferramentas gratuitas ou públicas e nuvem, sem GPU local.
- **Estado:** **ideia e pesquisa**. Existe um documento de referência com MetaHuman, Audio2Face, Unreal MRQ, Veo/Kling, DaVinci e ComfyUI.
- **Fontes:** `/areas/video-shotcraft-avatar-pipeline.md`.
- **Confiança:** média.

### 5.12 Estrada Real (turismo)

- **Aliases:** Estrada Real tourism group, SerpAPI scraping, projeto de marketing digital.
- **Propósito:** banco de dados completo de estabelecimentos nas cidades da rota, com restaurantes como fase 1 (estimativa de 5–8 mil), sem limite de paginação e com cobertura de 100%.
- **Stack:** Python, SerpApi/Google Maps, SQLite, Haversine, regex de cidade, Crawl4AI (hotéis e pousadas).
- **Estado e problemas:** registra mais de 125 mil registros de 236+ cidades. Há uma taxa de 49,1% de atribuição errada de cidade. O projeto foi devolvido pelo conselho por qualidade de dados. A causa diagnosticada são buscas regionais que ignoram limites municipais.
- **Decisão técnica:** respeitar os limites administrativos e validar por parsing de endereço.
- **Dependência:** o prazo do contrato é apertado. As datas são desconhecidas.
- **Fontes:** `/projects/0199775f…`, `/projects/0198aef3…`, `/projects/01988b75…`.
- **Confiança:** média, com divergências em C-1.

### 5.13 Outros projetos de menor evidência

| Projeto | Tipo | Resumo | Fonte |
| --- | --- | --- | --- |
| Elite Data Science | Planejado | Plataforma de consultoria de dados em freemium. Ver F-025 | `/projects/01988b75…` |
| Tourism SaaS marketplace / “download-versión” | Planejamento (SDD, análise de engenharia reversa concluída) | Marketplace multi-tenant em Next.js 14 e Supabase, com Stripe | `/projects/01992ce5…` |
| BMAD / Tourm | Fundação adquirida | Site de reservas de praia e resort sobre o template Tourm React (ThemeForest). O nome do projeto (BMAD) não bate com o conteúdo | `/projects/01999b1a…` |
| Agência de Dados | Consultoria ativa (até 14/09) | Análise de WhatsApp exports e web scraping; relatórios, dashboards e ROI | `/projects/0199b0c8…` |
| Harpy | Exploração | Agentes enterprise e envio em massa por WhatsApp com n8n. LemonAI foi avaliado e considerado instável para produção | `/projects/019939af…` |
| Lia (VPS) | Infra em andamento | UI-TARS-desktop, Easypanel e Automatisch em Ubuntu 24.04, com bloqueios de Docker e Node | `/projects/019945c8…` |
| PROMETEU | Exploração | Open WebUI, ByteBot, Dyad, Igniter.js e MCP | `/projects/0198eda7…` |
| ARC-AGI-3 (Kaggle) | Concluído ou perdido (prazo em set/2026) | Agente com WorldModel e memória de transição. Corrigiu o erro arquitetural de predição de grid em vez de ação turno a turno | `/topics/recent-work.md` |
| MASTER.md v4.0 e CLAUDE.md v2.0 | Concluído | Bootstrap universal de agentes com memória em 3 camadas, e framework de “segundo cérebro” | `/topics/recent-work.md` |
| NVIDIA NIM / Paperclip + Hermes | Concluído | Rotação de 6 chaves por limite de 40 RPM, e Docker Compose unificado com Traefik | `/topics/recent-work.md` |
| QEMU/Alpine em Termux | Ativo | Sem detalhes | `/areas/qemu-alpine-termux.md` |
| API Conecta gov.br / CadÚnico | Em análise (nov/2026) | Enviou o catálogo e pediu análise das possibilidades | `/topics/recent-work.md` |

## 6. Clientes e trabalhos comerciais

Descrições genéricas, a menos que o nome seja necessário.

| Cliente ou setor | Necessidade | Entrega e tecnologias | Estado e ressalvas |
| --- | --- | --- | --- |
| Grupo/rota turística Estrada Real (governo e turismo) | Banco completo de estabelecimentos | Scraping com SerpApi, Python e SQLite | Devolvido pelo conselho. Prazo apertado. Ver 5.12 |
| Clínica de cardiologia (PE) | Inteligência de mercado e atendimento por WhatsApp | Dossiê 360 em HTML/xlsx. Agente Chatwoot em desenho | Dossiê entregue em xlsx (14/08/2026). Agente é ideia. *Inferida:* o ProDoctor serve a essa clínica (C-2) |
| Corretora de seguros | Recebimento e organização de apólices | n8n, Evolution API, OpenAI e Google Sheets | v2 corrigida e testada. Sem evidência de implantação |
| Hospitalidade (Pousada Casarão) e hotéis/pousadas | Atendimento por IA no WhatsApp e dados de mercado | Agentes com conversa curta e contextual | Sem datas ou resultados. Hotéis são prospects |
| Atacado de roupas e vinícolas/destilarias de MG | Análise de negócio | Parsing de exportações do WhatsApp, relatórios e ROI | Sem datas |
| Uau! Sorvetes | Identidade visual | Branding | Sem datas |
| Agências de marketing | Treinamento de atendimento, system prompts e SaaS | MCP, calendário, scraping e SEO | Sem nomes |

## 7. Tecnologias, ferramentas e infraestrutura

Legenda: **U** = usado em projeto confirmado (conforme as notas, não verificado em código). **A** = avaliado ou estudado. **P** = preferência declarada. **M** = apenas mencionado.

| Categoria | Itens |
| --- | --- |
| Linguagens | Python (U), TypeScript/Node.js (U), JavaScript (U), Go compilado para contornar Docker limitado no Windows (U) |
| Frontend | React/Vite (U, Baby IAgencia e dashboards), Next.js 14 (U/P), Tailwind, Framer Motion e Recharts (U), Tourm (U), D3.js (U) |
| Backend | NestJS (U), Flask (M) |
| Bancos | PostgreSQL (P), Supabase (P, “BaaS preferido”), Firebase (U, Baby IAgencia), SQLite (U), Redis (M) |
| IA e modelos | Claude, GPT e Gemini (U), Hugging Face para voz em português (U/A), NVIDIA NIM (U), gpt-4o-mini no n8n (U), MediaPipe, OpenCV e DeepFace (A) |
| Agentes e orquestração | Hermes Agent, OpenClaude, BrowserOS MCP e Bytebot (U), Paperclip (U), Gemini CLI (U), CrewAI, Roma, CAMEL e Open Interpreter (M, plano de integração), LemonAI (A, rejeitado para produção) |
| Automação | n8n (U), Evolution API e Baileys (U), Chatwoot e Whaticket (A), Twilio (M), Automatisch (A) |
| Nuvem e hospedagem | VPS Ubuntu 24.04 (U), Easypanel, Railway e Traefik (U/A), Docker e Docker Compose (U), GCP (M), Vercel (M, migração futura), Google AI Studio (U) |
| Observabilidade | Prometheus e Grafana (via skills SAP, U como skill), Analytics Engine e outros itens Cloudflare (M, só no texto do perfil) |
| Ferramentas de dev | Claude Code, Antigravity IDE e VS Code (U), Cursor e Windsurf (M), Remotion (U), ComfyUI e DaVinci (A), SerpApi (U, com 15 milhões de créditos) |
| Mensageria e dados | WhatsApp Business APIs (U), Google Sheets e Drive (U), Crawl4AI (U) |

**Cloudflare:** aparece só como diretriz do texto de perfil. Não há uso confirmado nos projetos lidos (C-5).

## 8. Formação e comunidades

Nenhuma evidência de cursos, certificações, programas formais ou comunidades. A única referência próxima é o interesse declarado em desenho de identidade visual e produção de vídeo cinematográfico (`/topics/interests.md`), que é interesse, não formação. As lacunas estão em C-8.

## 9. Objetivos, decisões e princípios

| ID | Item | Data de registro | Fonte |
| --- | --- | --- | --- |
| F-026 | Meta: sistemas “de referência mundial” e documentação de referência | 14/09/2026 | `/projects/01988b75…`, `/projects/0198aef3…` |
| F-027 | Princípio: validação de dados e respeito às fronteiras municipais é inegociável | 14/09/2026 | `/projects/0199775f…`, `/projects/01988b75…/working-approach.md` |
| F-028 | Princípio: construir documentação e memória antes de implementar | 14/09/2026 | `/projects/01988b75…/working-approach.md` |
| F-029 | Princípio: lançar rápido e refinar com feedback | 14/09/2026 | `/projects/01988b75…/working-approach.md` |
| F-030 | Princípio: prompts simples e focados costumam superar os sofisticados demais | 14/09/2026 | `/projects/01988b75…/working-approach.md` |
| F-031 | Princípio: dados reais, sem simulação por LLM nem dados falsos em scraping | 14/09/2026 | `/projects/0198aef3…` |
| F-032 | Decisão: EC decide e RM constrói. O Reversa documenta uma vez e sai | 21/08/2026 | `/areas/ec-reversa-master-integracao.md` |
| F-033 | Decisão: AOE é o organismo-base fixo para integrações futuras | 28/08/2026 | `/areas/open-infro-agent-v2.md` |
| F-034 | Decisão: ferramenta própria de grafo, sem integração com o Obsidian | 21/08/2026 | `/areas/painel-documentacao-grafo.md` |
| F-035 | Distingue ferramenta para teste de ferramenta pronta para produção enterprise (LemonAI foi rejeitado) | 14/09/2026 | `/projects/019939af…` |
| F-036 | Segurança: atenção a injeção de código e exposição de chaves | 14/09/2026 | `/projects/0198eda7…/approach-and-stack.md` |

## 10. Contexto pessoal relevante

Só o que ajuda a colaboração:

- Trabalha em português e tem origem e base em MG (F-003, F-004).
- Usa Windows (VS Code e PowerShell, em projetos mais antigos) e Ubuntu em VPS e desktop.
- Está em busca de vaga de Social Media (F-007).
- Tem interesse em identidade visual e em vídeo cinematográfico (`/topics/interests.md`). Tem registro de experiência em campanhas e arte (F-007).

Omiti dados de contato e documentos pessoais, e não os acrescentei por falta de relevância para o trabalho técnico.

## 11. Cronologia

As datas são de registro (última atualização do arquivo), não da ocorrência do evento. Quando possível, indico estimativa.

| Data | Evento | Fonte | Confiança |
| --- | --- | --- | --- |
| \~ago–out/2025 (inferido) | Criação das pastas de projeto. Os identificadores têm formato UUID v7, que embute o timestamp. Não verifiquei isso por outra fonte | listagem de `/projects/` | Baixa |
| 19/07/2026 | Registro de BrowserOS skill, OpenClaw Channel, skills SAP e QEMU/Termux | `/areas/*` | Média |
| 14/08/2026 | Dossiê 360 da clínica | `/areas/dossie-360-clinica.md` | Média |
| 21/08/2026 | Registro de Chatwoot, EC-RM, correção do Reversa, painel de grafo, video-shotcraft e mcp-prodoctor | `/areas/*` | Média |
| 28/08/2026 | AOE v2 e Jarvis | `/areas/open-infro-agent-v2.md`, `/areas/jarvis-agente-pessoal.md` | Média |
| 14/09/2026 | Consolidação dos contextos das pastas de projeto | `/projects/*` | Alta como data de registro |
| set/2026 | Prazo do ARC-AGI-3 no Kaggle | `/topics/recent-work.md` | Baixa. Já passou, sem resultado registrado |
| 03/10/2026 | Redesenho 3D do Baby IAgencia | `/areas/baby-iagencia.md` | Média |
| 06/10/2026 | Currículo de Social Media | `/areas/curriculo-social-media.md` | Média |
| 13/10/2026 | Especificação do app para idosos | `/areas/versao-idoso-cuidador.md` | Média |
| 28/10/2026 | Fluxo n8n das apólices e a v2 | `/areas/n8n-*.md` | Média |
| nov/2026 | Análise das APIs do Conecta gov.br e do CadÚnico | `/topics/recent-work.md` | Média |

## 12. Lacunas, contradições e perguntas em aberto

**Contradições e divergências:**

- **C-1. Estrada Real, escopo e números.** Duas fontes divergem: 236 cidades, 125 mil registros e 5–8 mil restaurantes (`/projects/0199775f…`, `/projects/01988b75…`) contra 177 municípios e 1.630 km (`/projects/01988b75…`). Também há a taxa de erro de 49,1% e a devolução pelo conselho, sem data. Não sei qual número é o atual. Os 125 mil registros podem ser de todos os negócios, enquanto o contrato de restaurantes trata só da fase 1.
- **C-2. Vínculo das clínicas.** O `mcp-prodoctor` fala de “clínicas médicas brasileiras”, o Dossiê é de uma clínica de cardiologia em PE e o painel Chatwoot é “pra clínica”. As fontes ligam os três, mas não confirmam que é o mesmo cliente.
- **C-3. Situação profissional.** Fundador de agência com clientes enterprise (F-001, `/projects/019939af…`) versus “parado, sem trabalho fixo” em 06/10/2026 (F-007). Pode ser momento financeiro, mudança de fase ou nota sobre trabalho de CLT. Não consigo dizer qual.
- **C-4. Estilo de resposta.** Respostas curtas e diretas (F-011, F-015) versus análise técnica completa antes de implementar (F-017) e formato longo do texto de perfil (F-021). *Inferida:* depende do tipo de tarefa, e quem decide é o contexto.
- **C-5. Cloudflare.** O texto de perfil coloca Cloudflare como coluna vertebral, mas nenhum projeto lido o usa. Pode ser aspiração ou stack futura.
- **C-6. Docker.** “Docker limitado no sistema” (Windows, projeto SDD) versus uso intenso de Docker em VPS Ubuntu. Provavelmente são ambientes e épocas diferentes.
- **C-7. Nome do usuário do Claude Code.** O arquivo EC-RM diz que o usuário do Claude Code é “José Ramos Júnior”. Isso não bate com “Roberto Oliveira” em nenhuma outra fonte. Pode ser conta compartilhada, nome de sistema ou erro de registro. Além disso, o arquivo tem blocos anexados fora da estrutura original.
- **C-8. Registro redundante.** `n8n-apolices.md` e `n8n-recebimento-apolices.md` descrevem o mesmo fluxo.
- **C-9. Nome do projeto “BMAD”.** O conteúdo é um site de praia e resort com o template Tourm, sem relação evidente com o nome.
- **C-10. Baby IAgencia e a stack.** Usa Firebase, mas o backend “preferido” declarado em outro projeto é Supabase. Pode ser decisão por projeto.
- **C-11. open-infro-agentc e v2.** O `recent-work.md` diz que o agentc foi “lançado”, e o arquivo do v2 o chama de sucessor. Não está claro se o agentc continua publicado.

**Não verificado:**

- O conteúdo dos repositórios e se os projetos estão em produção.
- Preços, receita e número de clientes.
- Cursos, certificações e comunidades.
- Datas reais de quase todos os eventos.
- Estado atual do ARC-AGI-3, do Estrada Real e da busca de emprego.

**Perguntas que Roberto poderia responder:**

1. Qual é o escopo atual do Estrada Real e qual dos números (236 ou 177) vale?
2. A IAgência AI está faturando agora, e o que a vaga de Social Media significa para ela?
3. As clínicas (ProDoctor, Dossiê e Chatwoot) são o mesmo cliente?
4. Quais projetos estão em produção e quais são protótipos?
5. Existe formação ou certificação que deva constar?
6. Cloudflare é meta ou já está em uso em algum projeto?
7. “José Ramos Júnior” é uma conta, uma pessoa ou um erro?

## 13. Candidatas a memória persistente

Apenas sugestões, nada foi salvo. Excluí dados de contato, documentos e itens sensíveis ou temporários.

| # | Texto sugerido | Por que seria útil | Fonte | Confiança | Categoria |
| --- | --- | --- | --- | --- | --- |
| 1 | “Prefere português do Brasil, direto, sem jargão e sem enrolação” | Define o tom padrão | F-011, F-014 | Alta | Preferência estável |
| 2 | “Prefere entregáveis completos e prontos para usar, em vez de orientação em partes” | Evita rodadas extras | F-012 | Alta | Preferência estável |
| 3 | “Pesquisar na web antes de afirmar que uma ferramenta não existe” | Evita respostas erradas sobre tecnologias novas | F-013 | Alta | Preferência estável |
| 4 | “Em tarefas de infra e VPS, quer uma recomendação definitiva, não várias opções” | Evita menus de alternativas | F-016 | Média | Preferência estável |
| 5 | “Regra de validação: nenhuma fase conta como concluída sem logs reais de execução” | Orienta a conduta em tarefas de agentes | F-020 | Alta | Preferência estável |
| 6 | “Prefere open-source e gratuito, e rejeita assinaturas” | Guia as recomendações de ferramentas | F-018 | Média | Preferência estável |
| 7 | “Fundador da IAgência AI (automação e orquestração de IA); trabalha sozinho, com várias IAs em paralelo” | Contexto profissional base | F-001, F-010 | Alta | Contexto profissional |
| 8 | “Ferramentas de trabalho: Claude Code e Antigravity IDE, com Windows e VPS Ubuntu” | Ajusta comandos e caminhos | F-010, `/projects/01992ce5…` | Média | Contexto profissional |
| 9 | “EC decide e RM constrói; o Reversa documenta uma vez e sai” | Evita confundir os três projetos | F-032 | Alta | Projeto ativo |
| 10 | “open-infro-agent-v2 (AOE) é o organismo-base para integrações futuras” | Orienta decisões de arquitetura | F-033 | Alta | Projeto ativo |
| 11 | “Baby IAgencia V4 (PWA pediátrico em React, Vite e Firebase) está em redesenho 3D/clay” | Contexto de um projeto ativo | `/areas/baby-iagencia.md` | Alta | Projeto ativo |
| 12 | “Vertical de clínicas: mcp-prodoctor, Dossiê 360 e agente Chatwoot multicliente” | Agrupa três frentes ligadas | `/areas/mcp-prodoctor.md`, `/areas/chatwoot-agente-multicliente.md` | Média | Projeto ativo |
| 13 | “Em dados geográficos, validar por limites municipais, nunca só por raio” | Regra aprendida em um erro de projeto | F-027 | Alta | Outro |
| 14 | “Gosta de redesenho com comparação lado a lado e ciclos de refinamento até igualar a referência” | Método de design recorrente | `/areas/baby-iagencia.md`, `/areas/versao-idoso-cuidador.md` | Média | Preferência estável |
| 15 | “EC é pensada como produto comercial enterprise de memória de decisão” | Direção estratégica declarada | `/areas/ec-reversa-master-integracao.md` | Média | Projeto ativo |

## 14. Índice de fontes consultadas

**Lidas integralmente (arquivos da memória):**

- `/profile.md`, `/topics/interests.md`, `/topics/recent-work.md`.
- `/areas/`: baby-iagencia, browseros-mcp-skill, chatwoot-agente-multicliente, correcao-framework-reversa, curriculo-social-media, dossie-360-clinica, ec-reversa-master-integracao, jarvis-agente-pessoal, mcp-prodoctor, n8n-apolices, n8n-recebimento-apolices, open-infro-agent-v2, openclaw-browser-channel, painel-documentacao-grafo, qemu-alpine-termux, sap-observability-skills, versao-idoso-cuidador, video-shotcraft-avatar-pipeline.
- `/projects/` (13 arquivos): `01988b75…` (overview, working-approach), `0198aef3…` (overview), `0198eda7…` (overview, approach-and-stack), `01992ce5…` (overview), `019939af…` (overview), `019945c8…` (overview, ways-of-working), `0199775f…` (overview), `01999b1a…` (overview), `0199b0c8…` (overview, approach-and-tools).
- Texto de preferências e perfil (`<preferences>` da memória) e o texto das instruções “Sinfonista v5.0”.

**Só listadas (conteúdo não aberto):** os 9 `index.md` dos projetos.

**Consultadas e vazias:** `/mnt/user-data/uploads`, `/mnt/transcripts`.

**Não consultadas:** GitHub e repositórios, Google Drive, Gmail, Calendar, arquivos locais de Roberto e transcrições das conversas originais.

## Resumo para consolidação

1. **F-001:** fundador da IAgência AI. *Confirmado.* `/profile.md`.
2. **F-002/F-010:** builder solo de sistemas multiagente, com várias IAs em paralelo. *Confirmado.* `/profile.md`, `/projects/01988b75…`.
3. **F-007:** sem trabalho fixo em 06/10/2026 e buscando vagas de Social Media. *Confirmado, pode ter mudado.* `/areas/curriculo-social-media.md`.
4. **F-011/F-014:** prefere pt-BR direto e sem jargão. *Confirmado.* `<preferences>`.
5. **F-012:** prefere entregáveis completos e prontos. *Confirmado.* `<preferences>`.
6. **F-013:** pesquisar na web antes de negar a existência de uma ferramenta. *Confirmado.* `<preferences>`.
7. **F-016/F-017:** recomendação definitiva em infra, análise completa antes de implementar. *Confirmado só nesses contextos.* `/projects/019945c8…`, `/projects/0198eda7…`.
8. **F-020:** “a máquina testa a máquina”. *Confirmado.* `/areas/correcao-framework-reversa.md`.
9. **F-018:** open-source e gratuito. *Confirmado.* `/projects/01992ce5…`.
10. **F-032:** papéis de EC, RM e Reversa. *Confirmado.* `/areas/ec-reversa-master-integracao.md`.
11. **F-033:** AOE v2 é o organismo-base, com voz, visão e controle total. Porta noVNC exposta. *Confirmado.* `/areas/open-infro-agent-v2.md`.
12. **5.3:** correção do Reversa em 8 fases, com as fases 1 e 2 concluídas. *Confirmado.* `/areas/correcao-framework-reversa.md`.
13. **5.5:** Baby IAgencia V4 em redesenho 3D/clay. *Confirmado.* `/areas/baby-iagencia.md`.
14. **5.6:** app para idosos em especificação, não entregue. *Confirmado.* `/areas/versao-idoso-cuidador.md`.
15. **5.7/C-2:** projetos de clínica ligados, mas o vínculo entre clientes não está confirmado. *Incerto.* `/areas/mcp-prodoctor.md`, `/areas/dossie-360-clinica.md`, `/areas/chatwoot-agente-multicliente.md`.
16. **5.8:** fluxo n8n das apólices com v2 testada, sem implantação confirmada. *Confirmado a v2; implantação incerta.* `/areas/n8n-apolices.md`.
17. **5.12/C-1:** Estrada Real com 49,1% de erro de cidade e devolução pelo conselho. Escopo (236 ou 177) divergente. *Incerto.* `/projects/0199775f…`, `/projects/01988b75…`.
18. **F-025:** receita só planejada (Elite Data Science em freemium, EC enterprise). Receita realizada desconhecida. *Planejado/incerto.* `/projects/01988b75…`, `/areas/ec-reversa-master-integracao.md`.
19. **C-5:** Cloudflare é diretriz do texto de perfil, sem uso confirmado nos projetos. *Incerto.* texto de perfil.
20. **C-7:** “José Ramos Júnior” aparece como usuário do Claude Code, sem relação confirmada com Roberto. *Incerto.* `/areas/ec-reversa-master-integracao.md`.
