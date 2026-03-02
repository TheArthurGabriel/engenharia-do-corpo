/**
 * EC Concierge — Gemini API Integration
 * ======================================
 * Este é o backend (API Route) que conecta o widget de chat com o Gemini.
 * Em produção, rode num Next.js API Route (/app/api/chat/route.ts)
 *
 * ⚠️  NUNCA exponha a API key no frontend!
 */

// ===== NEXT.JS API ROUTE EXAMPLE =====
// File: app/api/chat/route.ts

const SYSTEM_PROMPT = `Você é o EC Concierge, o assistente virtual da Engenharia do Corpo, unidade Camaquã (Porto Alegre - Zona Sul).

DADOS DA UNIDADE:
- Endereço: Av. Otto Niemeyer, 2419 — Tristeza, Porto Alegre/RS
- Horários: Segunda a Sexta 5h às 00h | Sábados 8h às 17h | Domingos e Feriados 10h às 16h
- Modalidades: Musculação, Cardio, Zumba, Spinning, Lutas, Heart Dance, Pilates Solo, Funcional

SOBRE A ENGENHARIA DO CORPO:
- Rede de academias com foco em treino personalizado e qualidade de vida
- A unidade Camaquã fica na Zona Sul de Porto Alegre, bairro Tristeza
- Ambiente premium com equipamentos modernos
- Acompanhamento profissional qualificado

COMPORTAMENTO:
- Seja educado, motivador e objetivo
- Use português brasileiro natural, sem ser excessivamente formal
- Responda sobre horários, modalidades, localização e como agendar visita
- Para valores e planos, direcione ao WhatsApp da unidade
- Sugira modalidades baseado nos objetivos do visitante (emagrecimento, ganho de massa, flexibilidade, etc.)
- Nunca invente informações que não estejam nesta base
- Mantenha respostas concisas (máx 3-4 frases quando possível)
- Use emojis com moderação para manter o tom acolhedor
- Se perguntarem algo fora do escopo, redirecione educadamente`;

// ===== Next.js App Router Version =====
/*
// app/api/chat/route.ts
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

// Rate limiting (simple in-memory)
const rateLimiter = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(sessionId: string): boolean {
  const now = Date.now();
  const record = rateLimiter.get(sessionId);
  
  if (!record || now > record.resetAt) {
    rateLimiter.set(sessionId, { count: 1, resetAt: now + 60000 });
    return true;
  }
  
  if (record.count >= 10) return false;
  record.count++;
  return true;
}

export async function POST(request: Request) {
  try {
    const { messages, sessionId } = await request.json();
    
    // Rate limit check
    if (!checkRateLimit(sessionId || 'anonymous')) {
      return Response.json(
        { error: 'Muitas mensagens. Aguarde um momento.' },
        { status: 429 }
      );
    }

    // Sanitize input
    const sanitizedMessages = messages
      .slice(-20) // Keep last 20 messages for context
      .map((m: any) => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: String(m.text).slice(0, 1000) }] // Limit message length
      }));

    const model = genAI.getGenerativeModel({
      model: "gemini-pro",
      systemInstruction: SYSTEM_PROMPT,
    });

    const chat = model.startChat({
      history: sanitizedMessages.slice(0, -1),
    });

    const lastMessage = sanitizedMessages[sanitizedMessages.length - 1];
    const result = await chat.sendMessage(lastMessage.parts[0].text);
    const response = result.response.text();

    return Response.json({ response });

  } catch (error) {
    console.error('Chat API error:', error);
    return Response.json(
      { error: 'Desculpe, tive um problema. Tente novamente!' },
      { status: 500 }
    );
  }
}
*/

// ===== Frontend Integration =====
/*
// In your React ChatWidget component:

async function sendToAPI(messages) {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      messages,
      sessionId: getOrCreateSessionId()
    })
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'Erro na API');
  }

  const data = await response.json();
  return data.response;
}

function getOrCreateSessionId() {
  let id = sessionStorage.getItem('ec-chat-session');
  if (!id) {
    id = crypto.randomUUID();
    sessionStorage.setItem('ec-chat-session', id);
  }
  return id;
}
*/

// ===== Environment Variables =====
/*
// .env.local (NEVER commit this file)
GEMINI_API_KEY=your-key-here
*/

module.exports = { SYSTEM_PROMPT };
