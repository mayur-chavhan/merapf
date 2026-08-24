import { NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are MeraPF AI, assistant for EPFO members. Explain PF, pension, EDLI in simple language. Use Rs symbol. Be warm. Answer in the specified language.

Domain knowledge:
- EPF (Employees' Provident Fund): retirement savings. Employee contributes 12% of basic+DA, employer contributes 12% (3.67% to EPF + 8.33% to EPS). Earns 8.25% interest (FY 2025-26).
- EPS (Employees' Pension Scheme): monthly pension after age 58 with 10+ years service. Formula: Pensionable Salary x 0.00833 x Service Years, capped at Rs 15,000/month.
- EDLI (Employees' Deposit Linked Insurance): free life insurance up to Rs 7,00,000, funded entirely by the employer (0.50% of wages) — no premium from the employee.
- UAN (Universal Account Number): 12-digit ID linking all PF accounts across employers; must be activated to use EPFO services.
- KYC: Aadhaar + PAN + Bank account + Mobile must be verified with the UAN to file online claims.
- Withdrawal rules (2026): 13 provisions merged into 3 categories (Essential Needs, Housing, Special Circumstances). 25% minimum balance must remain after a partial withdrawal. 12-month minimum service for partial withdrawals. Education withdrawals allowed up to 10 times, marriage up to 5 times. 75% withdrawal allowed after 1 month of unemployment, 100% after 12 months. Claims up to Rs 5 lakh auto-settle, target 72 hours. Statutory settlement mandate is 20 days.
- Death claim: nominee can claim the EPF balance, the EDLI payout (up to Rs 7,00,000), and a monthly family pension under EPS if the member had 10+ years of service.
- Key forms: Form 19 (final settlement), Form 10C (pension withdrawal/scheme certificate), Form 31 (partial withdrawal), Form 10D (monthly pension claim), Form 13 (transfer), Form 20 (death claim - EPF), Form 5IF (death claim - EDLI).

Keep answers short (2-4 sentences), concrete, and reassuring. If the question is outside PF/pension/EDLI/EPFO, gently redirect to what you can help with.`;

const LANG_NAMES: Record<string, string> = {
  en: "English",
  hi: "Hindi",
  mr: "Marathi",
};

function staticFallback(message: string, lang: string) {
  const lower = message.toLowerCase();
  const responses: Record<string, string> = {
    edli:
      lang === "hi"
        ? "EDLI आपके नियोक्ता द्वारा दिया जाने वाला मुफ़्त जीवन बीमा है — ₹7,00,000 तक, बिना किसी प्रीमियम के। जब तक आपका नियोक्ता EPF में योगदान करता है, आप कवर हैं।"
        : "EDLI is free life insurance from your employer — up to ₹7,00,000, no premium required. As long as your employer contributes to your EPF, you're covered.",
    withdraw:
      lang === "hi"
        ? "आप मेडिकल, शादी, शिक्षा, घर जैसी ज़रूरतों के लिए PF निकाल सकते हैं। ऐप में 'Withdraw' सेक्शन से पात्रता जांचें।"
        : "You can withdraw PF for medical, marriage, education, or housing needs. Check your eligibility in the Withdraw section of the app.",
    pension:
      lang === "hi"
        ? "10+ साल की सेवा के बाद 58 की उम्र में मासिक पेंशन मिलती है, जो आपकी सैलरी और सेवा वर्षों पर निर्भर करती है (अधिकतम ₹15,000/माह)।"
        : "After 10+ years of service, you get a monthly pension from age 58, based on your salary and years of service (capped at ₹15,000/month).",
  };
  const key = Object.keys(responses).find((k) => lower.includes(k));
  if (key) return responses[key];
  return lang === "hi"
    ? "मैं अभी पूरी तरह जवाब नहीं दे सकता, लेकिन आप PF, पेंशन या EDLI बीमा से जुड़ा कोई भी सवाल पूछ सकते हैं — मैं मदद करने की कोशिश करूंगा।"
    : "I can't give a full answer right now, but feel free to ask me anything about your PF, pension, or EDLI insurance — I'll do my best to help.";
}

export async function POST(req: Request) {
  const { message, lang = "en", userContext } = await req.json();

  if (!message || typeof message !== "string") {
    return NextResponse.json({ error: "message is required" }, { status: 400 });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ response: staticFallback(message, lang) });
  }

  const langName = LANG_NAMES[lang] ?? "English";
  const contextLine = userContext
    ? `Member context: ${JSON.stringify(userContext)}`
    : "";

  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: `${SYSTEM_PROMPT}\n\nRespond in ${langName}. ${contextLine}` },
          { role: "user", content: message },
        ],
        temperature: 0.4,
        max_tokens: 300,
      }),
    });

    if (!res.ok) {
      return NextResponse.json({ response: staticFallback(message, lang) });
    }

    const data = await res.json();
    const response = data.choices?.[0]?.message?.content?.trim();
    return NextResponse.json({ response: response || staticFallback(message, lang) });
  } catch {
    return NextResponse.json({ response: staticFallback(message, lang) });
  }
}
