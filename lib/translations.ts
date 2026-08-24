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
} as const;

export type TranslationKey = keyof typeof translations;

export function translate(key: TranslationKey, lang: Lang): string {
  return translations[key][lang];
}
