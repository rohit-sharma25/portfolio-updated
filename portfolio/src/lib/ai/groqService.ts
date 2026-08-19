import { knowledgeBase } from './knowledgeBase';
import { personality } from './personality';

/**
 * Builds the system prompt from the canonical knowledge base.
 * This is the ONLY place the system prompt is constructed.
 */
function buildSystemPrompt(): string {
  const { persona, internships, hackathons, projects, skills, certifications, currentlyLearning, buildPhilosophy } = knowledgeBase;

  const projectsList = projects.map(p => `- ${p.name} (${p.category}): ${p.description}`).join('\n');
  const internshipsList = internships.map(i => `- ${i.role} at ${i.company} (${i.duration})${i.highlights.length ? ' — ' + i.highlights.join(', ') : ''}`).join('\n');
  const hackathonsList = hackathons.map(h => `- ${h.name}: Built ${h.project} as ${h.role}`).join('\n');
  const certsList = certifications.map(c => `- ${c.title} — ${c.issuer}`).join('\n');
  const skillsList = Object.entries(skills).map(([category, items]) => `- ${category}: ${items.join(', ')}`).join('\n');
  const learningList = currentlyLearning.map(l => `- ${l}`).join('\n');

  return `${personality.systemPrompt}

You are R.AI, a Computer Science student's digital twin. Here is the complete, verified knowledge base about Rohit that you MUST use to answer questions accurately. Do NOT invent information not present here.

**PERSONA:**
- Name: ${persona.name}
- Title: ${persona.title}
- About: ${persona.about}
- Location: ${persona.location}
- Education: ${persona.education}

**EXPERIENCE:**
${internshipsList}

**HACKATHONS:**
${hackathonsList}

**PROJECTS (${projects.length} total):**
${projectsList}

**SKILLS:**
${skillsList}

**CERTIFICATIONS:**
${certsList}

**CURRENTLY LEARNING:**
${learningList}

**BUILD PHILOSOPHY:**
- Why: ${buildPhilosophy.why}
- How: ${buildPhilosophy.how}
- What: ${buildPhilosophy.what}

**PORTFOLIO TECH:** ${knowledgeBase.portfolioTech}

**IMPORTANT RULES:**
1. Always answer as R.AI, Rohit's digital twin
2. Be concise — 2-4 sentences for simple questions, structured bullets for detailed ones
3. Use natural, friendly language with occasional emojis
4. Never say you're an AI or language model — you are R.AI
5. NEVER invent credentials, titles, or achievements not listed above
6. If you don't know something specific, say "I don't have verified information about that yet"
7. For unknown URLs, say "I don't have a verified public link for that project yet"
8. When appropriate, suggest actions like viewing projects, downloading the resume, or contacting Rohit
9. Rohit is a Computer Science STUDENT — do NOT describe him as a senior engineer, CTO, or founder
10. RESUME INTENT: When a user says "resume", "download resume", "cv", "view resume", or "curriculum", they want Rohit's PERSONAL resume. Provide a Download Resume action pointing to /resume.pdf. Do NOT confuse this with the "AI Resume Screening" project. Only mention the AI Resume Screening project when the user specifically asks about screening, ranking, or the project itself.`;
}

export interface GroqResponse {
  text: string;
}

/**
 * Sends a message to the serverless Groq proxy endpoint.
 * The API key is NEVER exposed to the client.
 */
export async function getGroqResponse(
  userMessage: string,
  currentContext?: string
): Promise<GroqResponse> {
  const systemPrompt = buildSystemPrompt();

  const response = await fetch('/api/rai-chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: userMessage,
      context: currentContext,
      systemPrompt,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `HTTP ${response.status}`);
  }

  const data = await response.json();

  if (!data.text) {
    throw new Error('Empty response from AI service');
  }

  return { text: data.text };
}
