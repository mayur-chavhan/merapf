export type Lang = "hi" | "en" | "mr";

export const languages: { code: Lang; label: string }[] = [
  { code: "hi", label: "हिंदी" },
  { code: "en", label: "English" },
  { code: "mr", label: "मराठी" },
];

const translations = {
  tagline: {
    en: "Your PF. Your Pension. Your Insurance. One App.",
    hi: "आपका PF. आपकी पेंशन. आपका बीमा. एक ऐप.",
    mr: "तुमचा PF. तुमची पेन्शन. तुमचा विमा. एक अ‍ॅप.",
  },
  appName: {
    en: "MeraPF",
    hi: "मेरा PF",
    mr: "माझा PF",
  },
  uanLabel: {
    en: "UAN Number",
    hi: "UAN नंबर",
    mr: "UAN क्रमांक",
  },
  passwordLabel: {
    en: "Password / OTP",
    hi: "पासवर्ड / OTP",
    mr: "पासवर्ड / OTP",
  },
  loginButton: {
    en: "Login with OTP",
    hi: "OTP से लॉगिन करें",
    mr: "OTP ने लॉगिन करा",
  },
  findUan: {
    en: "Don't know your UAN? Find it in 30 seconds",
    hi: "अपना UAN नहीं पता? 30 सेकंड में खोजें",
    mr: "तुमचा UAN माहीत नाही? ३० सेकंदात शोधा",
  },
  learnPf: {
    en: "New to PF? Learn how it works in 60 seconds",
    hi: "PF के बारे में नहीं जानते? 60 सेकंड में सीखें",
    mr: "PF बद्दल माहीत नाही? ६० सेकंदात शिका",
  },
  demoCreds: {
    en: "Demo credentials — UAN: 100123456789, OTP: 1234",
    hi: "डेमो जानकारी — UAN: 100123456789, OTP: 1234",
    mr: "डेमो माहिती — UAN: 100123456789, OTP: 1234",
  },
  mockDisclaimer: {
    en: "Mock data — Not real EPFO",
    hi: "नकली डेटा — असली EPFO नहीं",
    mr: "मॉक डेटा — खरे EPFO नाही",
  },
  loginError: {
    en: "Invalid UAN or OTP. Use the demo credentials shown above.",
    hi: "गलत UAN या OTP. ऊपर दिए गए डेमो विवरण का उपयोग करें.",
    mr: "चुकीचा UAN किंवा OTP. वरील डेमो तपशील वापरा.",
  },
  greeting: {
    en: "Welcome back",
    hi: "नमस्ते",
    mr: "नमस्कार",
  },
  welcomeDashboard: {
    en: "Welcome to MeraPF",
    hi: "मेरा PF में आपका स्वागत है",
    mr: "माझा PF मध्ये आपले स्वागत आहे",
  },
  pfJourneySubtitle: {
    en: "Your PF journey starts here",
    hi: "आपकी PF यात्रा यहाँ से शुरू होती है",
    mr: "तुमचा PF प्रवास इथून सुरू होतो",
  },
  navDashboard: {
    en: "Dashboard",
    hi: "डैशबोर्ड",
    mr: "डॅशबोर्ड",
  },
  navPassbook: {
    en: "Passbook",
    hi: "पासबुक",
    mr: "पासबुक",
  },
  navClaims: {
    en: "Claims",
    hi: "दावे",
    mr: "दावे",
  },
  navHelp: {
    en: "Help",
    hi: "सहायता",
    mr: "मदत",
  },
  logout: {
    en: "Logout",
    hi: "लॉग आउट",
    mr: "लॉग आउट",
  },
  uanShort: {
    en: "UAN",
    hi: "UAN",
    mr: "UAN",
  },
  kycVerified: {
    en: "KYC: Verified",
    hi: "KYC: सत्यापित",
    mr: "KYC: सत्यापित",
  },
  totalBalance: {
    en: "Total PF Balance",
    hi: "कुल PF शेष",
    mr: "एकूण PF शिल्लक",
  },
  thisMonth: {
    en: "this month",
    hi: "इस महीने",
    mr: "या महिन्यात",
  },
  viewPassbook: {
    en: "View Passbook",
    hi: "पासबुक देखें",
    mr: "पासबुक पहा",
  },
  epfTitle: {
    en: "EPF",
    hi: "EPF",
    mr: "EPF",
  },
  epfSubtitle: {
    en: "Retirement Savings",
    hi: "सेवानिवृत्ति बचत",
    mr: "निवृत्ती बचत",
  },
  epsTitle: {
    en: "EPS Pension",
    hi: "EPS पेंशन",
    mr: "EPS पेन्शन",
  },
  epsSubtitle: {
    en: "After age 58",
    hi: "58 वर्ष की आयु के बाद",
    mr: "वयाच्या ५८ नंतर",
  },
  epsEstMonthly: {
    en: "est.",
    hi: "अनुमानित",
    mr: "अंदाजे",
  },
  calculate: {
    en: "Calculate",
    hi: "गणना करें",
    mr: "गणना करा",
  },
  edliTitle: {
    en: "EDLI Cover",
    hi: "EDLI कवर",
    mr: "EDLI कवच",
  },
  edliSubtitle: {
    en: "Free Life Insurance — No premium",
    hi: "मुफ़्त जीवन बीमा — कोई प्रीमियम नहीं",
    mr: "मोफत जीवन विमा — प्रीमियम नाही",
  },
  knowMore: {
    en: "Know more",
    hi: "और जानें",
    mr: "अधिक जाणून घ्या",
  },
  aiAssistantTitle: {
    en: "AI Assistant",
    hi: "AI सहायक",
    mr: "AI सहाय्यक",
  },
  aiAssistantPrompt: {
    en: "What would you like to do today?",
    hi: "आज आप क्या करना चाहेंगे?",
    mr: "आज तुम्हाला काय करायचे आहे?",
  },
  actionWithdraw: {
    en: "Withdraw PF",
    hi: "PF निकालें",
    mr: "PF काढा",
  },
  actionTransfer: {
    en: "Transfer PF",
    hi: "PF ट्रांसफर करें",
    mr: "PF ट्रान्सफर करा",
  },
  actionCheckClaim: {
    en: "Check Claim",
    hi: "दावा जांचें",
    mr: "दावा तपासा",
  },
  actionUpdateKyc: {
    en: "Update KYC",
    hi: "KYC अपडेट करें",
    mr: "KYC अपडेट करा",
  },
  actionFileGrievance: {
    en: "File Grievance",
    hi: "शिकायत दर्ज करें",
    mr: "तक्रार नोंदवा",
  },
  quickActionsTitle: {
    en: "Quick Actions",
    hi: "त्वरित कार्य",
    mr: "जलद कृती",
  },
  qaWithdraw: {
    en: "Withdraw",
    hi: "निकासी",
    mr: "पैसे काढा",
  },
  qaTransfer: {
    en: "Transfer",
    hi: "ट्रांसफर",
    mr: "ट्रान्सफर",
  },
  qaInsurance: {
    en: "Insurance",
    hi: "बीमा",
    mr: "विमा",
  },
  activeClaimTitle: {
    en: "Active Claim",
    hi: "सक्रिय दावा",
    mr: "सक्रिय दावा",
  },
  expectedSettlement: {
    en: "Expected settlement",
    hi: "अपेक्षित निपटान",
    mr: "अपेक्षित निपटारा",
  },
  track: {
    en: "Track",
    hi: "ट्रैक करें",
    mr: "ट्रॅक करा",
  },
  didYouKnow: {
    en: "Did you know?",
    hi: "क्या आप जानते हैं?",
    mr: "तुम्हाला माहीत आहे का?",
  },
  tipEdli: {
    en: "You have ₹7 lakh life insurance through EDLI — at no cost to you. Check your nominee details →",
    hi: "EDLI के ज़रिए आपके पास ₹7 लाख का जीवन बीमा है — बिना किसी शुल्क के. अपनी नॉमिनी जानकारी जांचें →",
    mr: "EDLI द्वारे तुमच्याकडे ₹7 लाखांचा जीवन विमा आहे — कोणत्याही शुल्काशिवाय. तुमची नॉमिनी माहिती तपासा →",
  },
  tipTransfer: {
    en: "Transferring old PF adds to your pension service years. Check if you have inactive accounts →",
    hi: "पुराने PF को ट्रांसफर करने से आपकी पेंशन सेवा अवधि बढ़ती है. जांचें कि क्या आपके पास निष्क्रिय खाते हैं →",
    mr: "जुना PF ट्रान्सफर केल्याने तुमची पेन्शन सेवा वर्षे वाढतात. तुमची निष्क्रिय खाती आहेत का ते तपासा →",
  },
  tipInterest: {
    en: "Your EPF earns 8.25% tax-free interest. That's better than most FDs!",
    hi: "आपके EPF पर 8.25% टैक्स-फ्री ब्याज मिलता है. यह ज़्यादातर FD से बेहतर है!",
    mr: "तुमच्या EPF वर 8.25% करमुक्त व्याज मिळते. हे बहुतांश FD पेक्षा चांगले आहे!",
  },
  passbookTitle: {
    en: "Passbook",
    hi: "पासबुक",
    mr: "पासबुक",
  },
  balanceBreakdown: {
    en: "Balance Breakdown",
    hi: "शेष विवरण",
    mr: "शिल्लक तपशील",
  },
  employeeShareLabel: {
    en: "Employee Share",
    hi: "कर्मचारी हिस्सा",
    mr: "कर्मचारी हिस्सा",
  },
  employerShareLabel: {
    en: "Employer Share",
    hi: "नियोक्ता हिस्सा",
    mr: "नियोक्ता हिस्सा",
  },
  epsShareLabel: {
    en: "EPS Share",
    hi: "EPS हिस्सा",
    mr: "EPS हिस्सा",
  },
  monthlyContributions: {
    en: "12-Month Contributions",
    hi: "12-महीने का योगदान",
    mr: "१२-महिन्यांचे योगदान",
  },
  interestEarnedLabel: {
    en: "Interest Earned",
    hi: "अर्जित ब्याज",
    mr: "मिळालेले व्याज",
  },
  interestRateAnnum: {
    en: "p.a.",
    hi: "प्रति वर्ष",
    mr: "दरवर्षी",
  },
  transactionHistory: {
    en: "Transaction History",
    hi: "लेन-देन इतिहास",
    mr: "व्यवहार इतिहास",
  },
  credited: {
    en: "Credited",
    hi: "जमा",
    mr: "जमा",
  },
  loadMore: {
    en: "Load more",
    hi: "और देखें",
    mr: "आणखी पहा",
  },
  aiInsightTitle: {
    en: "AI Insight",
    hi: "AI जानकारी",
    mr: "AI माहिती",
  },
  aiInsightText: {
    en: "Your employer has been consistent with contributions for 12 months. Your corpus is growing at ~₹60K/year. At this rate, you'll have ₹12L by age 45.",
    hi: "आपके नियोक्ता ने 12 महीनों से लगातार योगदान दिया है. आपका कोष ~₹60K/वर्ष की दर से बढ़ रहा है. इस दर से, 45 वर्ष की आयु तक आपके पास ₹12L होंगे.",
    mr: "तुमच्या नियोक्त्याने १२ महिने सातत्याने योगदान दिले आहे. तुमचा निधी ~₹60K/वर्ष दराने वाढत आहे. या दराने, वयाच्या ४५ व्या वर्षी तुमच्याकडे ₹12L असतील.",
  },
  downloadStatement: {
    en: "Download Statement",
    hi: "स्टेटमेंट डाउनलोड करें",
    mr: "स्टेटमेंट डाउनलोड करा",
  },
  downloadStarted: {
    en: "Download started",
    hi: "डाउनलोड शुरू हुआ",
    mr: "डाउनलोड सुरू झाले",
  },
  total: {
    en: "Total",
    hi: "कुल",
    mr: "एकूण",
  },
  withdrawCheckTitle: {
    en: "Withdrawal Eligibility Checker",
    hi: "निकासी पात्रता जांच",
    mr: "पैसे काढण्याची पात्रता तपासा",
  },
  withdrawCheckSubtitle: {
    en: "3 quick questions. No forms, no jargon.",
    hi: "3 आसान सवाल. कोई फॉर्म नहीं, कोई जटिल शब्द नहीं.",
    mr: "3 सोपे प्रश्न. फॉर्म नाही, अवघड शब्द नाहीत.",
  },
  questionLabel: {
    en: "Question",
    hi: "प्रश्न",
    mr: "प्रश्न",
  },
  ofLabel: {
    en: "of",
    hi: "में से",
    mr: "पैकी",
  },
  q1Title: {
    en: "Why do you need the money?",
    hi: "आपको पैसों की ज़रूरत क्यों है?",
    mr: "तुम्हाला पैशांची गरज का आहे?",
  },
  q2Title: {
    en: "How long have you been in EPFO?",
    hi: "आप कितने समय से EPFO में हैं?",
    mr: "तुम्ही किती काळापासून EPFO मध्ये आहात?",
  },
  q2Confirmed: {
    en: "Confirmed from your records",
    hi: "आपके रिकॉर्ड से पुष्टि की गई",
    mr: "तुमच्या नोंदींवरून पुष्टी केली",
  },
  q3Title: {
    en: "Are you currently employed?",
    hi: "क्या आप वर्तमान में कार्यरत हैं?",
    mr: "तुम्ही सध्या नोकरीत आहात का?",
  },
  q3Employed: {
    en: "Yes, I'm employed",
    hi: "हाँ, मैं कार्यरत हूँ",
    mr: "होय, मी नोकरीत आहे",
  },
  q3NotEmployed: {
    en: "No, I left my job",
    hi: "नहीं, मैंने नौकरी छोड़ दी",
    mr: "नाही, मी नोकरी सोडली",
  },
  q3WhenLeft: {
    en: "When did you leave?",
    hi: "आपने कब छोड़ी?",
    mr: "तुम्ही कधी सोडली?",
  },
  reasonMedical: {
    en: "Medical",
    hi: "चिकित्सा",
    mr: "वैद्यकीय",
  },
  reasonMarriage: {
    en: "Marriage",
    hi: "विवाह",
    mr: "विवाह",
  },
  reasonEducation: {
    en: "Education",
    hi: "शिक्षा",
    mr: "शिक्षण",
  },
  reasonHouse: {
    en: "House Purchase",
    hi: "घर खरीदना",
    mr: "घर खरेदी",
  },
  reasonHomeLoan: {
    en: "Home Loan Repayment",
    hi: "होम लोन चुकाना",
    mr: "गृह कर्ज परतफेड",
  },
  reasonRenovation: {
    en: "Renovation",
    hi: "नवीनीकरण",
    mr: "नूतनीकरण",
  },
  reasonUnemployed: {
    en: "Lost Job",
    hi: "नौकरी छूटी",
    mr: "नोकरी गेली",
  },
  reasonFullWithdrawal: {
    en: "Full Withdrawal",
    hi: "पूर्ण निकासी",
    mr: "पूर्ण पैसे काढणे",
  },
  reasonSpecial: {
    en: "Special Circumstances",
    hi: "विशेष परिस्थिति",
    mr: "विशेष परिस्थिती",
  },
  resultEligibleTitle: {
    en: "You're Eligible!",
    hi: "आप पात्र हैं!",
    mr: "तुम्ही पात्र आहात!",
  },
  resultNotEligibleTitle: {
    en: "Not Eligible Yet",
    hi: "अभी पात्र नहीं हैं",
    mr: "अद्याप पात्र नाही",
  },
  maxWithdrawalLabel: {
    en: "Maximum Withdrawal Amount",
    hi: "अधिकतम निकासी राशि",
    mr: "कमाल पैसे काढण्याची रक्कम",
  },
  balanceRemainingLabel: {
    en: "will remain in your account after withdrawal",
    hi: "निकासी के बाद आपके खाते में शेष रहेंगे",
    mr: "पैसे काढल्यानंतर तुमच्या खात्यात शिल्लक राहतील",
  },
  tdsNote: {
    en: "TDS (tax) may apply since your service is under 5 years and the amount exceeds ₹50,000.",
    hi: "TDS (कर) लागू हो सकता है क्योंकि आपकी सेवा 5 वर्ष से कम है और राशि ₹50,000 से अधिक है.",
    mr: "TDS (कर) लागू होऊ शकतो कारण तुमची सेवा 5 वर्षांपेक्षा कमी आहे आणि रक्कम ₹50,000 पेक्षा जास्त आहे.",
  },
  startWithdrawal: {
    en: "Start Withdrawal",
    hi: "निकासी शुरू करें",
    mr: "पैसे काढणे सुरू करा",
  },
  explainInHindi: {
    en: "Explain in Hindi",
    hi: "अंग्रेज़ी में समझाएं",
    mr: "हिंदीत समजावा",
  },
  talkToAiAssistant: {
    en: "Talk to AI Assistant",
    hi: "AI सहायक से बात करें",
    mr: "AI सहाय्यकाशी बोला",
  },
  backButton: {
    en: "Back",
    hi: "वापस",
    mr: "मागे",
  },
  startOver: {
    en: "Start Over",
    hi: "फिर से शुरू करें",
    mr: "पुन्हा सुरू करा",
  },
} as const;

export type TranslationKey = keyof typeof translations;

export function translate(key: TranslationKey, lang: Lang): string {
  return translations[key][lang];
}
