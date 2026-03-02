# 🏋️ Projeto: Novo Site — Engenharia do Corpo (Unidade Camaquã)

**Objetivo:** Elevar o padrão visual e comunicacional do site da unidade Camaquã, saindo de um perfil "academia convencional" para um posicionamento "Boutique Wellness / Centro Integrado Premium".

**Referências visuais:** Onelife Centro Integrado, Studio BodyMind Sinop

---

## 📍 Dados da Unidade Camaquã (Fonte: site atual)

- **Endereço:** Av. Otto Niemeyer, 2419 — Tristeza, Porto Alegre/RS
- **Horários:**
  - Seg a Sex: 5h às 00h
  - Sábados: 8h às 17h
  - Domingos e Feriados: 10h às 16h
- **Modalidades:** Musculação, Cardio, Zumba, Spinning, Lutas, Heart Dance, Pilates Solo, Funcional

---

## 1️⃣ AGENTE UX/UI — Análise de Referências & Direção Visual

### Análise: Onelife Centro Integrado
- **Posicionamento:** Studio de treinamento personalizado, foco em resultados reais
- **Tom:** Premium, exclusivo, "longe do padrão de academia"
- **Mensagem-chave:** "Não é treinar mais, é treinar melhor"
- **Padrões visuais identificados:**
  - Layout limpo com bastante espaço em branco
  - Tipografia moderna (sans-serif, peso leve nos títulos)
  - Seções com cards de benefícios (ícones + texto curto)
  - Comunicação direta, sem jargão excessivo
  - Hero section com proposta de valor clara

### Análise: Studio BodyMind Sinop
- **Posicionamento:** Cuidado integrado corpo-mente, foco em reabilitação e qualidade de vida
- **Tom:** Acolhedor, técnico mas humano
- **Mensagem-chave:** "Movimento que cura"
- **Padrões visuais:**
  - Cores suaves/neutras (tons terrosos, verdes, beige)
  - Fotografia lifestyle (pessoas reais em ambientes iluminados)
  - Fluxo narrativo: problema → solução → prova social

### Direção Visual Proposta para Engenharia do Corpo

**Paleta de Cores:**
- Primária: Manter a identidade EC (provavelmente vermelho/preto) mas suavizar
- Secundária: Tons neutros quentes (areia, cinza claro, branco off-white)
- Acentos: Dourado ou cobre (premium touch)

**Tipografia:**
- Títulos: Sans-serif geométrica (ex: Montserrat, Poppins, Inter)
- Corpo: Sans-serif humanista (ex: Open Sans, Nunito)
- Peso leve nos headings, regular no corpo

**Layout Principles:**
- Generous whitespace (mín. 80px entre seções)
- Full-width hero com vídeo ou imagem de alta qualidade
- Cards com hover suave (transform + shadow)
- Scroll suave entre seções (smooth scroll + reveal animations)
- Mobile-first, breakpoints em 768px e 1200px

---

## 2️⃣ AGENTE DE CONTEÚDO — Copy Reposicionada

### Hero Section
**Antes (estilo atual):** "CHEGA DE ADIAR ESSA DECISÃO"
**Depois (estilo boutique):**

> **Seu corpo. Sua engenharia.**
> Treino personalizado, ambiente premium e resultados que transformam — na Zona Sul de Porto Alegre.
> [Agende sua visita]

### Modalidades (reescrita experiencial)

| Modalidade | Copy Boutique |
|---|---|
| **Musculação** | Treino de força com acompanhamento técnico, adaptado ao seu corpo e aos seus objetivos. Cada série pensada pra você. |
| **Cardio** | Equipamentos de última geração pra elevar sua frequência cardíaca com conforto e precisão. |
| **Spinning** | Pedale ao ritmo da música em sessões de alta energia. Até 800 calorias por aula. |
| **Zumba** | Dança, suor e alegria. Uma aula que não parece treino — mas entrega resultado. |
| **Heart Dance** | Ritmo, expressão e queima calórica numa experiência única de movimento. |
| **Lutas** | Técnica, disciplina e condicionamento. Do iniciante ao avançado. |
| **Pilates Solo** | Consciência corporal, postura e força profunda. Ideal pra quem busca equilíbrio. |
| **Funcional** | Movimentos naturais, alta intensidade. Treino que prepara seu corpo pra vida real. |

### Seções do Site

1. **Hero** — Proposta de valor + CTA
2. **Sobre** — A história e filosofia da EC
3. **Modalidades** — Grid visual com hover cards
4. **Estrutura** — Galeria do espaço físico (fotos profissionais)
5. **Depoimentos** — Prova social com fotos reais
6. **Horários & Localização** — Mapa + tabela clean
7. **Blog** — Últimos posts (já existe conteúdo)
8. **Contato** — Formulário + WhatsApp + Chat IA
9. **Footer** — Redes sociais, links rápidos, endereço

---

## 3️⃣ AGENTE DE DESENVOLVIMENTO — Arquitetura Técnica

### Stack Recomendada

```
Framework:  Next.js 14+ (App Router)
Styling:    Tailwind CSS 3.x
Animações:  Framer Motion
Deploy:     Vercel (CDN global, zero-config)
CMS:        Headless (Sanity ou Strapi) — opcional, pra blog
Chat:       Widget custom (React + Gemini API)
```

### Estrutura de Páginas

```
/                    → Landing page principal
/modalidades         → Detalhe de cada modalidade
/estrutura           → Galeria + tour virtual (opcional)
/blog                → Feed de artigos
/blog/[slug]         → Artigo individual
/contato             → Formulário + mapa
```

### Componentes Principais

```
<Hero />             → Vídeo/imagem fullscreen + CTA
<ModalidadesGrid />  → Cards com ícones + hover effect
<Depoimentos />      → Carousel com fotos + quotes
<HorariosTable />    → Tabela responsiva
<ChatWidget />       → Floating bubble + modal de chat
<MapSection />       → Google Maps embed estilizado
<BlogFeed />         → Cards de últimos posts
<Footer />           → Links + redes + endereço
```

### Performance Targets
- Lighthouse Score: >90 em todas as categorias
- LCP < 2.5s
- CLS < 0.1
- FID < 100ms
- Imagens: WebP/AVIF com lazy loading
- Fonts: Preload + font-display: swap

---

## 4️⃣ AGENTE DE CHAT — Concierge IA

### Identidade do Bot
- **Nome sugerido:** "EC Concierge" ou "Edu" (de Engenharia)
- **Personalidade:** Consultor de bem-estar — educado, motivador, técnico mas acessível
- **Tom:** Profissional e acolhedor, nunca robótico

### Interface

```
Estado: Bolha flutuante (canto inferior direito)
  → Ícone: Logo EC ou ícone de chat estilizado
  → Animação: Pulse suave pra chamar atenção
  → Badge: "Posso ajudar?" após 5s na página

Aberto: Modal de chat
  → Header: Nome + avatar do bot + indicador online
  → Corpo: Histórico de mensagens (bubbles)
  → Input: Campo de texto + botão enviar
  → Sugestões rápidas: "Horários", "Modalidades", "Agendar visita"
```

### Base de Conhecimento (System Prompt)

```
Você é o assistente virtual da Engenharia do Corpo, unidade Camaquã (Porto Alegre - Zona Sul).

DADOS DA UNIDADE:
- Endereço: Av. Otto Niemeyer, 2419 — Tristeza, POA/RS
- Horários: Seg-Sex 5h-00h | Sáb 8h-17h | Dom/Feriados 10h-16h
- Modalidades: Musculação, Cardio, Zumba, Spinning, Lutas, Heart Dance, Pilates Solo, Funcional

COMPORTAMENTO:
- Seja educado, motivador e objetivo
- Responda sobre horários, modalidades, localização e como agendar visita
- Para valores/planos, direcione ao WhatsApp da unidade
- Sugira modalidades baseado nos objetivos do visitante
- Nunca invente informações que não estejam na base
```

### Arquitetura Técnica do Chat

```
[Usuário] → [Widget React] → [API Route Next.js (/api/chat)]
                                      ↓
                              [Gemini API (gemini-pro)]
                                      ↓
                              [Resposta streamed → UI]
```

**Segurança:**
- Chave da API NUNCA no frontend
- Rate limiting: máx 10 msgs/min por sessão
- Sanitização de input (prevenir injection)
- Histórico de conversa limitado a 20 mensagens (contexto)

---

## 5️⃣ PLANO DE SEO — Porto Alegre Zona Sul

### Palavras-chave Primárias
- academia zona sul porto alegre
- academia camaquã porto alegre
- academia tristeza poa
- musculação zona sul
- pilates zona sul porto alegre
- spinning porto alegre

### Palavras-chave Long Tail
- melhor academia zona sul porto alegre
- academia com pilates tristeza
- aula de zumba zona sul poa
- treino funcional camaquã
- academia aberta domingo porto alegre
- academia 24 horas zona sul (quase — abre 5h)

### Meta Tags por Página
```
Home:
  title: "Engenharia do Corpo Camaquã | Academia Premium na Zona Sul de Porto Alegre"
  description: "Musculação, Pilates, Spinning, Lutas e mais. Treino personalizado com estrutura premium na Tristeza. Aberto de seg a dom."

Modalidades:
  title: "Modalidades | Musculação, Pilates, Funcional e mais — EC Camaquã"
  description: "Conheça todas as modalidades da Engenharia do Corpo Camaquã: Musculação, Cardio, Zumba, Spinning, Lutas, Pilates Solo e Funcional."
```

### Estratégia Local (Google Meu Negócio)
- Perfil atualizado com fotos profissionais
- Posts semanais (vincular ao blog)
- Responder todas as avaliações
- Schema markup: LocalBusiness + GymOrHealthClub
- Citações consistentes (NAP) em diretórios locais

---

## 📅 Cronograma Sugerido

| Fase | Entrega | Prazo |
|---|---|---|
| 1. Discovery | Moodboard + Sitemap + Copy final | Semana 1 |
| 2. Design | Wireframes alta fidelidade (Figma) | Semana 2-3 |
| 3. Dev | Site funcional (Next.js + Tailwind) | Semana 4-6 |
| 4. Chat | Widget de chat com Gemini integrado | Semana 5-6 |
| 5. QA & SEO | Testes, otimização, deploy | Semana 7 |
| 6. Launch | Go-live + configuração Analytics | Semana 8 |

---

## ⚠️ Pendências (aguardando cliente)

- [ ] Logo e assets visuais da marca (alta resolução)
- [ ] Fotos profissionais do espaço e equipe
- [ ] Cores oficiais da marca (confirmar paleta)
- [ ] Chave API Gemini (enviar por canal seguro)
- [ ] Onde hospedar (Vercel recomendado, ou preferência do cliente?)
- [ ] Textos sobre a história/filosofia da unidade
- [ ] Depoimentos de alunos (com autorização)
- [ ] Planos e valores (ou link do WhatsApp pra redirecionar)
