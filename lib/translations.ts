export type Lang = "hi" | "en" | "mr" | "ta" | "te" | "bn" | "gu" | "kn";

export const languages: { code: Lang; label: string }[] = [
  { code: "hi", label: "हिंदी" },
  { code: "en", label: "English" },
  { code: "mr", label: "मराठी" },
  { code: "ta", label: "தமிழ்" },
  { code: "te", label: "తెలుగు" },
  { code: "bn", label: "বাংলা" },
  { code: "gu", label: "ગુજરાતી" },
  { code: "kn", label: "ಕನ್ನಡ" },
];

const translations = {
  tagline: {
    en: "Your PF. Your Pension. Your Insurance. One App.",
    hi: "आपका PF. आपकी पेंशन. आपका बीमा. एक ऐप.",
    mr: "तुमचा PF. तुमची पेन्शन. तुमचा विमा. एक अ‍ॅप.",
    ta: "உங்கள் PF. உங்கள் ஓய்வூதியம். உங்கள் காப்பீடு. ஒரே செயலி.",
    te: "మీ PF. మీ పింఛను. మీ బీమా. ఒకే యాప్.",
    bn: "আপনার PF. আপনার পেনশন. আপনার বীমা. একটি অ্যাপ.",
    gu: "તમારું PF. તમારું પેન્શન. તમારો વીમો. એક એપ.",
    kn: "ನಿಮ್ಮ PF. ನಿಮ್ಮ ಪಿಂಚಣಿ. ನಿಮ್ಮ ವಿಮೆ. ಒಂದೇ ಆ್ಯಪ್.",
  },
  appName: {
    en: "MeraPF",
    hi: "मेरा PF",
    mr: "माझा PF",
    ta: "எனது PF",
    te: "నా PF",
    bn: "আমার PF",
    gu: "મારું PF",
    kn: "ನನ್ನ PF",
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
    ta: "மீண்டும் வரவேற்கிறோம்",
    te: "తిరిగి స్వాగతం",
    bn: "আবার স্বাগতম",
    gu: "ફરી સ્વાગત છે",
    kn: "ಮತ್ತೆ ಸ್ವಾಗತ",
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
    ta: "டாஷ்போர்டு",
    te: "డాష్‌బోర్డ్",
    bn: "ড্যাশবোর্ড",
    gu: "ડેશબોર્ડ",
    kn: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
  },
  navPassbook: {
    en: "Passbook",
    hi: "पासबुक",
    mr: "पासबुक",
    ta: "பாஸ்புக்",
    te: "పాస్‌బుక్",
    bn: "পাসবুক",
    gu: "પાસબુક",
    kn: "ಪಾಸ್‌ಬುಕ್",
  },
  navClaims: {
    en: "Claims",
    hi: "दावे",
    mr: "दावे",
    ta: "கோரிக்கைகள்",
    te: "క్లెయిమ్‌లు",
    bn: "দাবি",
    gu: "દાવાઓ",
    kn: "ಕ್ಲೈಮ್‌ಗಳು",
  },
  navHelp: {
    en: "Help",
    hi: "सहायता",
    mr: "मदत",
    ta: "உதவி",
    te: "సహాయం",
    bn: "সাহায্য",
    gu: "મદદ",
    kn: "ಸಹಾಯ",
  },
  navMore: {
    en: "More",
    hi: "अधिक",
    mr: "अधिक",
  },
  settingsLabel: {
    en: "Settings",
    hi: "सेटिंग्स",
    mr: "सेटिंग्ज",
  },
  languageLabel: {
    en: "Language",
    hi: "भाषा",
    mr: "भाषा",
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
  claimFileTitle: {
    en: "File a Claim",
    hi: "दावा दर्ज करें",
    mr: "दावा दाखल करा",
  },
  stepLabel: {
    en: "Step",
    hi: "चरण",
    mr: "टप्पा",
  },
  step1Title: {
    en: "Confirm claim type",
    hi: "दावे का प्रकार पुष्टि करें",
    mr: "दाव्याचा प्रकार निश्चित करा",
  },
  claimTypeAutoSelected: {
    en: "Selected based on your eligibility check",
    hi: "आपकी पात्रता जांच के आधार पर चुना गया",
    mr: "तुमच्या पात्रता तपासणीच्या आधारे निवडले",
  },
  changeLabel: {
    en: "Change",
    hi: "बदलें",
    mr: "बदला",
  },
  claimTypePfAdvance: {
    en: "PF Advance",
    hi: "PF अग्रिम",
    mr: "PF आगाऊ रक्कम",
  },
  claimTypeFullSettlement: {
    en: "Full Settlement",
    hi: "पूर्ण निपटान",
    mr: "पूर्ण निपटारा",
  },
  claimTypePensionWithdrawal: {
    en: "Pension Withdrawal",
    hi: "पेंशन निकासी",
    mr: "पेन्शन काढणे",
  },
  step2Title: {
    en: "Verify your KYC details",
    hi: "अपनी KYC जानकारी सत्यापित करें",
    mr: "तुमची KYC माहिती सत्यापित करा",
  },
  kycAllVerified: {
    en: "All KYC verified. You're good to go!",
    hi: "सभी KYC सत्यापित हैं. आप आगे बढ़ सकते हैं!",
    mr: "सर्व KYC सत्यापित आहे. तुम्ही पुढे जाऊ शकता!",
  },
  bankLabel: {
    en: "Bank",
    hi: "बैंक",
    mr: "बँक",
  },
  aadhaarLabel: {
    en: "Aadhaar",
    hi: "आधार",
    mr: "आधार",
  },
  panLabel: {
    en: "PAN",
    hi: "PAN",
    mr: "PAN",
  },
  linkedBadge: {
    en: "Linked",
    hi: "लिंक्ड",
    mr: "लिंक्ड",
  },
  step3Title: {
    en: "Amount & purpose",
    hi: "राशि और उद्देश्य",
    mr: "रक्कम आणि उद्देश",
  },
  amountLabel: {
    en: "Amount",
    hi: "राशि",
    mr: "रक्कम",
  },
  maxAmountLabel: {
    en: "Max",
    hi: "अधिकतम",
    mr: "कमाल",
  },
  purposeLabel: {
    en: "Purpose",
    hi: "उद्देश्य",
    mr: "उद्देश",
  },
  step4Title: {
    en: "Review & submit",
    hi: "समीक्षा करें और जमा करें",
    mr: "आढावा घ्या आणि सबमिट करा",
  },
  summaryTypeLabel: {
    en: "Type",
    hi: "प्रकार",
    mr: "प्रकार",
  },
  summaryEtaLabel: {
    en: "Estimated Settlement",
    hi: "अनुमानित निपटान",
    mr: "अंदाजित निपटारा",
  },
  etaValue: {
    en: "3-5 business days",
    hi: "3-5 कार्य दिवस",
    mr: "3-5 कामकाजाचे दिवस",
  },
  autoSettlementNote: {
    en: "Auto-settlement for claims under ₹5 lakh",
    hi: "₹5 लाख से कम दावों के लिए ऑटो-निपटान",
    mr: "₹5 लाखांपेक्षा कमी दाव्यांसाठी ऑटो-निपटारा",
  },
  submitClaim: {
    en: "Submit Claim",
    hi: "दावा जमा करें",
    mr: "दावा सबमिट करा",
  },
  continueButton: {
    en: "Continue",
    hi: "जारी रखें",
    mr: "पुढे सुरू ठेवा",
  },
  claimSubmittedTitle: {
    en: "Claim Submitted Successfully!",
    hi: "दावा सफलतापूर्वक जमा हुआ!",
    mr: "दावा यशस्वीरित्या सबमिट झाला!",
  },
  claimIdLabel: {
    en: "Claim ID",
    hi: "दावा आईडी",
    mr: "दावा आयडी",
  },
  expectedSettlementLabel: {
    en: "Expected settlement",
    hi: "अपेक्षित निपटान",
    mr: "अपेक्षित निपटारा",
  },
  notifyPromise: {
    en: "We'll notify you when your claim is processed and the money is credited to your account.",
    hi: "जब आपका दावा प्रोसेस हो जाएगा और पैसा आपके खाते में जमा हो जाएगा, तो हम आपको सूचित करेंगे.",
    mr: "तुमचा दावा प्रक्रिया होऊन पैसे तुमच्या खात्यात जमा झाल्यावर आम्ही तुम्हाला सूचित करू.",
  },
  trackClaimButton: {
    en: "Track This Claim",
    hi: "इस दावे को ट्रैक करें",
    mr: "हा दावा ट्रॅक करा",
  },
  backToDashboard: {
    en: "Back to Dashboard",
    hi: "डैशबोर्ड पर वापस जाएं",
    mr: "डॅशबोर्डवर परत जा",
  },
  claimsTitle: {
    en: "Your Claims",
    hi: "आपके दावे",
    mr: "तुमचे दावे",
  },
  claimsSubtitle: {
    en: "Track the status of your PF claims",
    hi: "अपने PF दावों की स्थिति ट्रैक करें",
    mr: "तुमच्या PF दाव्यांची स्थिती ट्रॅक करा",
  },
  filterAll: {
    en: "All",
    hi: "सभी",
    mr: "सर्व",
  },
  filterActive: {
    en: "Active",
    hi: "सक्रिय",
    mr: "सक्रिय",
  },
  filterPast: {
    en: "Past",
    hi: "पिछले",
    mr: "मागील",
  },
  activeClaimsHeading: {
    en: "Active Claims",
    hi: "सक्रिय दावे",
    mr: "सक्रिय दावे",
  },
  pastClaimsHeading: {
    en: "Past Claims",
    hi: "पिछले दावे",
    mr: "मागील दावे",
  },
  filedLabel: {
    en: "Filed",
    hi: "दर्ज किया गया",
    mr: "दाखल केले",
  },
  settledLabel: {
    en: "Settled",
    hi: "निपटाया गया",
    mr: "निकाली काढले",
  },
  viewDetails: {
    en: "View Details",
    hi: "विवरण देखें",
    mr: "तपशील पहा",
  },
  downloadReceipt: {
    en: "Download Receipt",
    hi: "रसीद डाउनलोड करें",
    mr: "पावती डाउनलोड करा",
  },
  noClaimsYet: {
    en: "No claims yet",
    hi: "अभी तक कोई दावा नहीं",
    mr: "अद्याप कोणताही दावा नाही",
  },
  noClaimsSubtitle: {
    en: "When you file a claim, you'll be able to track its progress here.",
    hi: "जब आप कोई दावा दर्ज करेंगे, तो आप यहाँ इसकी प्रगति ट्रैक कर सकेंगे.",
    mr: "तुम्ही दावा दाखल केल्यावर, तुम्ही इथे त्याची प्रगती ट्रॅक करू शकाल.",
  },
  fileClaimCta: {
    en: "File a Claim",
    hi: "दावा दर्ज करें",
    mr: "दावा दाखल करा",
  },
  pensionCalcTitle: {
    en: "Pension Calculator",
    hi: "पेंशन कैलकुलेटर",
    mr: "पेन्शन कॅल्क्युलेटर",
  },
  pensionCalcSubtitle: {
    en: "See how much monthly pension you will get at retirement",
    hi: "देखें सेवानिवृत्ति पर आपको कितनी मासिक पेंशन मिलेगी",
    mr: "निवृत्तीनंतर तुम्हाला किती मासिक पेन्शन मिळेल ते पहा",
  },
  sliderCurrentService: {
    en: "Your Current Service",
    hi: "आपकी वर्तमान सेवा",
    mr: "तुमची सध्याची सेवा",
  },
  sliderYearsToRetirement: {
    en: "Years until retirement (age 58)",
    hi: "सेवानिवृत्ति तक वर्ष (आयु 58)",
    mr: "निवृत्तीपर्यंतची वर्षे (वय ५८)",
  },
  sliderExpectedSalary: {
    en: "Expected salary at retirement",
    hi: "सेवानिवृत्ति पर अपेक्षित वेतन",
    mr: "निवृत्तीच्या वेळी अपेक्षित पगार",
  },
  estimatedMonthlyPension: {
    en: "Estimated Monthly Pension",
    hi: "अनुमानित मासिक पेंशन",
    mr: "अंदाजित मासिक पेन्शन",
  },
  startingAtAge58: {
    en: "Starting at age 58",
    hi: "58 वर्ष की आयु से शुरू",
    mr: "वयाच्या ५८ पासून सुरू",
  },
  requirementsTitle: {
    en: "Requirements",
    hi: "आवश्यकताएं",
    mr: "आवश्यकता",
  },
  reqServiceYears: {
    en: "10+ years of service",
    hi: "10+ वर्ष की सेवा",
    mr: "10+ वर्षांची सेवा",
  },
  reqAge: {
    en: "Age 58 (or 50 for early pension with reduction)",
    hi: "आयु 58 (या कटौती के साथ जल्दी पेंशन के लिए 50)",
    mr: "वय ५८ (किंवा कपातीसह लवकर पेन्शनसाठी ५०)",
  },
  reqSalaryCap: {
    en: "Salary cap of ₹15,000/month for calculation",
    hi: "गणना के लिए ₹15,000/माह की वेतन सीमा",
    mr: "गणनेसाठी ₹15,000/महिना पगार मर्यादा",
  },
  downloadProjection: {
    en: "Download Projection (PDF)",
    hi: "प्रोजेक्शन डाउनलोड करें (PDF)",
    mr: "प्रोजेक्शन डाउनलोड करा (PDF)",
  },
  aiFoundTitle: {
    en: "AI Found Something Important!",
    hi: "AI को कुछ महत्वपूर्ण मिला!",
    mr: "AI ला काहीतरी महत्त्वाचे सापडले!",
  },
  oldAccountIntro: {
    en: "You have money in an old PF account from your previous employer:",
    hi: "आपके पिछले नियोक्ता के एक पुराने PF खाते में पैसा है:",
    mr: "तुमच्या मागील नियोक्त्याच्या जुन्या PF खात्यात पैसे आहेत:",
  },
  previousEmployerLabel: {
    en: "Previous Employer",
    hi: "पिछला नियोक्ता",
    mr: "मागील नियोक्ता",
  },
  pfAccountLabel: {
    en: "PF Account",
    hi: "PF खाता",
    mr: "PF खाते",
  },
  balanceLabel: {
    en: "Balance",
    hi: "शेष राशि",
    mr: "शिल्लक",
  },
  lastContributionLabel: {
    en: "Last contribution",
    hi: "अंतिम योगदान",
    mr: "शेवटचे योगदान",
  },
  inactiveWarning: {
    en: "This account is inactive (3+ years). It will stop earning interest if not transferred.",
    hi: "यह खाता निष्क्रिय है (3+ वर्ष). यदि ट्रांसफर नहीं किया गया तो यह ब्याज कमाना बंद कर देगा.",
    mr: "हे खाते निष्क्रिय आहे (3+ वर्षे). ट्रान्सफर न केल्यास व्याज मिळणे बंद होईल.",
  },
  transferBenefitsTitle: {
    en: "Benefits of Transferring",
    hi: "ट्रांसफर करने के लाभ",
    mr: "ट्रान्सफर करण्याचे फायदे",
  },
  benefitPensionYears: {
    en: "Adds 4 years to your pension service",
    hi: "आपकी पेंशन सेवा में 4 वर्ष जोड़ता है",
    mr: "तुमच्या पेन्शन सेवेत 4 वर्षे जोडते",
  },
  benefitEdli: {
    en: "Keeps EDLI ₹7L life cover active",
    hi: "EDLI ₹7L जीवन कवर सक्रिय रखता है",
    mr: "EDLI ₹7L जीवन विमा सक्रिय ठेवते",
  },
  benefitTds: {
    en: "Avoids TDS on early withdrawal",
    hi: "जल्दी निकासी पर TDS से बचाता है",
    mr: "लवकर पैसे काढल्यास TDS टाळते",
  },
  benefitSimpler: {
    en: "All money in one account = simpler",
    hi: "एक खाते में सारा पैसा = आसान",
    mr: "एका खात्यात सर्व पैसे = सोपे",
  },
  transferFormTitle: {
    en: "Transfer Details",
    hi: "ट्रांसफर विवरण",
    mr: "ट्रान्सफर तपशील",
  },
  transferFromLabel: {
    en: "Transfer From",
    hi: "ट्रांसफर से",
    mr: "ट्रान्सफर कडून",
  },
  transferToLabel: {
    en: "Transfer To",
    hi: "ट्रांसफर को",
    mr: "ट्रान्सफर करण्यासाठी",
  },
  amountToTransferLabel: {
    en: "Amount to transfer",
    hi: "ट्रांसफर की जाने वाली राशि",
    mr: "ट्रान्सफर करायची रक्कम",
  },
  pensionServiceAddedLabel: {
    en: "Pension service years added",
    hi: "जोड़े गए पेंशन सेवा वर्ष",
    mr: "जोडलेली पेन्शन सेवा वर्षे",
  },
  confirmDetailsCheckbox: {
    en: "I confirm these details are correct",
    hi: "मैं पुष्टि करता हूं कि यह विवरण सही है",
    mr: "मी पुष्टी करतो की हे तपशील बरोबर आहेत",
  },
  submitTransfer: {
    en: "Submit Transfer Request",
    hi: "ट्रांसफर अनुरोध जमा करें",
    mr: "ट्रान्सफर विनंती सबमिट करा",
  },
  transferSubmittedTitle: {
    en: "Transfer Request Submitted!",
    hi: "ट्रांसफर अनुरोध जमा हुआ!",
    mr: "ट्रान्सफर विनंती सबमिट झाली!",
  },
  transferIdLabel: {
    en: "Transfer ID",
    hi: "ट्रांसफर आईडी",
    mr: "ट्रान्सफर आयडी",
  },
  transferEtaValue: {
    en: "15-20 business days",
    hi: "15-20 कार्य दिवस",
    mr: "15-20 कामकाजाचे दिवस",
  },
  insuranceTitle: {
    en: "EDLI Insurance",
    hi: "EDLI बीमा",
    mr: "EDLI विमा",
  },
  insuranceHeroTag: {
    en: "Free. No premiums. Auto-active.",
    hi: "मुफ़्त. कोई प्रीमियम नहीं. अपने आप सक्रिय.",
    mr: "मोफत. प्रीमियम नाही. आपोआप सक्रिय.",
  },
  insuranceCoverageNote: {
    en: "As long as your employer contributes to EPF, you are covered.",
    hi: "जब तक आपका नियोक्ता EPF में योगदान करता है, आप कवर हैं.",
    mr: "जोपर्यंत तुमचा नियोक्ता EPF मध्ये योगदान देतो, तोपर्यंत तुम्ही कव्हर आहात.",
  },
  insuranceComparison: {
    en: "More than most term plans that charge ₹3,000-5,000/year!",
    hi: "ज़्यादातर टर्म प्लान से बेहतर, जो ₹3,000-5,000/साल लेते हैं!",
    mr: "बहुतांश टर्म प्लॅन्सपेक्षा जास्त, जे ₹3,000-5,000/वर्ष आकारतात!",
  },
  nomineeCardTitle: {
    en: "Your Nominee",
    hi: "आपका नॉमिनी",
    mr: "तुमचा नॉमिनी",
  },
  nomineeRelationLabel: {
    en: "Relationship",
    hi: "रिश्ता",
    mr: "नाते",
  },
  nomineeUpdatedLabel: {
    en: "Last updated",
    hi: "आख़िरी बार अपडेट",
    mr: "शेवटचे अपडेट",
  },
  updateNominee: {
    en: "Update Nominee",
    hi: "नॉमिनी अपडेट करें",
    mr: "नॉमिनी अपडेट करा",
  },
  addNominee: {
    en: "Add Nominee",
    hi: "नॉमिनी जोड़ें",
    mr: "नॉमिनी जोडा",
  },
  howToClaimTitle: {
    en: "How to Claim (in case of death)",
    hi: "दावा कैसे करें (मृत्यु की स्थिति में)",
    mr: "दावा कसा करावा (मृत्यूच्या स्थितीत)",
  },
  claimItemEpfTitle: {
    en: "EPF Balance",
    hi: "EPF शेष राशि",
    mr: "EPF शिल्लक",
  },
  claimItemEpfDesc: {
    en: "Full accumulated PF balance is paid to the nominee",
    hi: "पूरा जमा PF शेष नॉमिनी को दिया जाता है",
    mr: "संपूर्ण जमा PF शिल्लक नॉमिनीला दिली जाते",
  },
  claimItemEdliTitle: {
    en: "EDLI Payout — up to ₹7,00,000",
    hi: "EDLI भुगतान — ₹7,00,000 तक",
    mr: "EDLI पेआउट — ₹7,00,000 पर्यंत",
  },
  claimItemEdliDesc: {
    en: "Free life insurance amount paid on top of PF balance",
    hi: "PF शेष के अलावा मुफ़्त जीवन बीमा राशि",
    mr: "PF शिल्लकीव्यतिरिक्त मोफत जीवन विमा रक्कम",
  },
  claimItemPensionTitle: {
    en: "Monthly Family Pension (if 10+ years service)",
    hi: "मासिक पारिवारिक पेंशन (यदि 10+ वर्ष सेवा)",
    mr: "मासिक कौटुंबिक पेन्शन (जर 10+ वर्षे सेवा असेल तर)",
  },
  claimItemPensionDesc: {
    en: "Spouse and children receive monthly pension under EPS",
    hi: "जीवनसाथी और बच्चों को EPS के तहत मासिक पेंशन मिलती है",
    mr: "जोडीदार आणि मुलांना EPS अंतर्गत मासिक पेन्शन मिळते",
  },
  requiredDocumentsTitle: {
    en: "Required Documents",
    hi: "आवश्यक दस्तावेज़",
    mr: "आवश्यक कागदपत्रे",
  },
  docDeathCertificate: {
    en: "Death certificate (original + copy)",
    hi: "मृत्यु प्रमाण पत्र (मूल + प्रति)",
    mr: "मृत्यू प्रमाणपत्र (मूळ + प्रत)",
  },
  docNomineeId: {
    en: "Nominee's ID & bank account proof",
    hi: "नॉमिनी का पहचान पत्र और बैंक खाता प्रमाण",
    mr: "नॉमिनीचा ओळखपत्र आणि बँक खाते पुरावा",
  },
  docSuccessionCertificate: {
    en: "Succession certificate (if no nominee registered)",
    hi: "उत्तराधिकार प्रमाण पत्र (यदि कोई नॉमिनी पंजीकृत नहीं है)",
    mr: "वारसा प्रमाणपत्र (नॉमिनी नोंदणीकृत नसल्यास)",
  },
  docFormsFilled: {
    en: "Form 20, Form 5IF, Form 10D (filled by nominee)",
    hi: "फॉर्म 20, फॉर्म 5IF, फॉर्म 10D (नॉमिनी द्वारा भरा गया)",
    mr: "फॉर्म 20, फॉर्म 5IF, फॉर्म 10D (नॉमिनीने भरलेला)",
  },
  downloadFamilyInfo: {
    en: "Download Info for Family (PDF)",
    hi: "परिवार के लिए जानकारी डाउनलोड करें (PDF)",
    mr: "कुटुंबासाठी माहिती डाउनलोड करा (PDF)",
  },
  insuranceAiTip: {
    en: "Share this page with your family — they'll know exactly what to claim and how, without hunting for information when it matters most.",
    hi: "इस पेज को अपने परिवार के साथ शेयर करें — उन्हें पता होगा कि क्या और कैसे दावा करना है, ज़रूरत के समय जानकारी ढूंढने की परेशानी नहीं होगी.",
    mr: "हे पान तुमच्या कुटुंबासोबत शेअर करा — त्यांना नक्की काय आणि कसा दावा करायचा हे कळेल, गरजेच्या वेळी माहिती शोधावी लागणार नाही.",
  },
  helpTitle: {
    en: "AI Help Assistant",
    hi: "AI सहायता सहायक",
    mr: "AI मदत सहाय्यक",
  },
  helpSubtitle: {
    en: "Ask anything about your PF, pension, or insurance",
    hi: "अपने PF, पेंशन या बीमा के बारे में कुछ भी पूछें",
    mr: "तुमच्या PF, पेन्शन किंवा विम्याबद्दल काहीही विचारा",
  },
  chatPlaceholder: {
    en: "Type your question...",
    hi: "अपना सवाल लिखें...",
    mr: "तुमचा प्रश्न लिहा...",
  },
  chatSend: {
    en: "Send",
    hi: "भेजें",
    mr: "पाठवा",
  },
  chatWelcome: {
    en: "Namaste! I'm your MeraPF AI assistant. Ask me anything about PF, pension, or EDLI insurance.",
    hi: "नमस्ते! मैं आपका MeraPF AI सहायक हूं. PF, पेंशन या EDLI बीमा के बारे में मुझसे कुछ भी पूछें.",
    mr: "नमस्कार! मी तुमचा MeraPF AI सहाय्यक आहे. PF, पेन्शन किंवा EDLI विम्याबद्दल मला काहीही विचारा.",
  },
  quickQuestionsTitle: {
    en: "Common Questions",
    hi: "सामान्य प्रश्न",
    mr: "सामान्य प्रश्न",
  },
  qqEpfVsEps: {
    en: "What's the difference between EPF and EPS?",
    hi: "EPF और EPS में क्या फ़र्क़ है?",
    mr: "EPF आणि EPS मध्ये काय फरक आहे?",
  },
  qqWithdraw: {
    en: "How do I withdraw my PF?",
    hi: "मैं अपना PF कैसे निकालूं?",
    mr: "मी माझा PF कसा काढू?",
  },
  qqEdli: {
    en: "What is EDLI insurance?",
    hi: "EDLI बीमा क्या है?",
    mr: "EDLI विमा म्हणजे काय?",
  },
  qqTransfer: {
    en: "How do I transfer PF when I change jobs?",
    hi: "नौकरी बदलने पर मैं PF कैसे ट्रांसफर करूं?",
    mr: "नोकरी बदलताना मी PF कसा ट्रान्सफर करू?",
  },
  qqPension: {
    en: "How is my monthly pension calculated?",
    hi: "मेरी मासिक पेंशन की गणना कैसे होती है?",
    mr: "माझी मासिक पेन्शन कशी मोजली जाते?",
  },
  qqClaimStatus: {
    en: "How do I check my claim status?",
    hi: "मैं अपने दावे की स्थिति कैसे जांचूं?",
    mr: "मी माझ्या दाव्याची स्थिती कशी तपासू?",
  },
  qqInterest: {
    en: "How much interest does my PF earn?",
    hi: "मेरे PF पर कितना ब्याज मिलता है?",
    mr: "माझ्या PF वर किती व्याज मिळते?",
  },
  qqNominee: {
    en: "How do I update my nominee details?",
    hi: "मैं अपने नॉमिनी की जानकारी कैसे अपडेट करूं?",
    mr: "मी माझ्या नॉमिनीची माहिती कशी अपडेट करू?",
  },
  needMoreHelpTitle: {
    en: "Need more help?",
    hi: "और मदद चाहिए?",
    mr: "अजून मदत हवी?",
  },
  escalateGrievance: {
    en: "File Grievance",
    hi: "शिकायत दर्ज करें",
    mr: "तक्रार नोंदवा",
  },
  escalateOffice: {
    en: "Find EPFO Office",
    hi: "EPFO कार्यालय खोजें",
    mr: "EPFO कार्यालय शोधा",
  },
  escalateCall: {
    en: "Call 1800-118-005",
    hi: "1800-118-005 पर कॉल करें",
    mr: "1800-118-005 वर कॉल करा",
  },
  chatError: {
    en: "Sorry, I couldn't respond right now. Please try again.",
    hi: "क्षमा करें, मैं अभी जवाब नहीं दे सका. कृपया फिर से प्रयास करें.",
    mr: "क्षमस्व, मी आत्ता उत्तर देऊ शकलो नाही. कृपया पुन्हा प्रयत्न करा.",
  },
} as const;

export type TranslationKey = keyof typeof translations;

export function translate(key: TranslationKey, lang: Lang): string {
  const entry = translations[key] as Partial<Record<Lang, string>>;
  return entry[lang] ?? entry.en ?? "";
}
