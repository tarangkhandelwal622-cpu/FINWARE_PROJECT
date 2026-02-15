import { GoogleGenAI, Type } from "@google/genai";
import { FraudReport } from '../types';

// Safely access process.env.API_KEY to prevent "ReferenceError: process is not defined" 
// in browser environments that don't polyfill 'process'.
const getApiKey = () => {
  try {
    if (typeof process !== 'undefined' && process.env) {
      return process.env.API_KEY || '';
    }
  } catch (e) {
    // Ignore errors accessing process
  }
  return '';
};

const API_KEY = getApiKey();

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const analyzeFraudReport = async (
  description: string, 
  paymentMethod: string
): Promise<Partial<FraudReport>> => {
  
  if (!API_KEY) {
    console.warn("No API Key found. Using fallback mock logic.");
    return fallbackAnalysis(description);
  }

  try {
    const prompt = `
      You are a Senior Digital Payment Security Expert. A user has reported a potential fraud or payment issue.
      
      Context:
      - User Description: "${description}"
      - Payment Method: "${paymentMethod}"

      Your Task:
      1. Identify the specific Category of fraud or issue (e.g., 'UPI Phishing', 'Fake Customer Care', 'Device Compromise', 'Transaction Timeout').
      2. Assess Confidence (0.0 to 1.0).
      3. Provide 'aiAdvice': A specific, step-by-step action plan. 
         - Focus on immediate mitigation (e.g. "Block card ending in XXXX", "Disable Net Banking").
         - Include official reporting channels (e.g., '1930' helpline in India, bank dispute forms).
         - Avoid generic advice like "be careful". Tell them exactly what to do *now*.
         - Keep it under 80 words but make every word count. Use numbered steps if needed.

      Output JSON format: { "category": string, "confidence": number, "aiAdvice": string }
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            category: { type: Type.STRING },
            confidence: { type: Type.NUMBER },
            aiAdvice: { type: Type.STRING }
          }
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("Empty response from AI");
    
    return JSON.parse(jsonText);

  } catch (error) {
    console.error("AI Analysis failed:", error);
    return fallbackAnalysis(description);
  }
};

// Fallback logic if API key is missing or fails
const fallbackAnalysis = (text: string): Partial<FraudReport> => {
  const t = text.toLowerCase();
  
  // Enhanced fallback logic with specific, actionable steps
  if (t.includes('otp') || t.includes('code') || t.includes('pin')) {
    return { 
      category: 'OTP/PIN Fraud', 
      confidence: 0.95, 
      aiAdvice: '1. Immediately change your UPI PIN and Net Banking password.\n2. Contact your bank to disable the compromised card/account.\n3. Do not share any new OTPs.' 
    };
  }
  if (t.includes('qr') || t.includes('scan')) {
    return { 
      category: 'QR Code Scam', 
      confidence: 0.92, 
      aiAdvice: '1. Do not enter your PIN. Pins are only for sending money.\n2. Report the user on the app (OLX/GPay).\n3. If money was deducted, file a chargeback with your bank immediately quoting the Transaction ID.' 
    };
  }
  if (t.includes('fail') || t.includes('deduct') || t.includes('pending')) {
    return { 
      category: 'Transaction Failure', 
      confidence: 0.90, 
      aiAdvice: '1. Wait 48 hours as most failed transactions auto-reverse.\n2. Do not search for customer care numbers on Google (high phishing risk).\n3. Use the "Raise Dispute" button in your payment app.' 
    };
  }
  if (t.includes('link') || t.includes('sms') || t.includes('kyc') || t.includes('update')) {
    return { 
      category: 'Phishing Scam', 
      confidence: 0.88, 
      aiAdvice: '1. Do NOT click the link or download any app.\n2. Forward the SMS to the Cyber Crime reporting number (1930 in India).\n3. Block the sender immediately.' 
    };
  }
  if (t.includes('loan') || t.includes('app') || t.includes('install') || t.includes('screen')) {
    return { 
      category: 'Malicious App / Screen Sharing', 
      confidence: 0.95, 
      aiAdvice: '1. Turn off the internet immediately (Flight Mode).\n2. Uninstall the suspicious app.\n3. Factory reset your phone to ensure no background trackers remain.\n4. Change banking passwords from a different device.' 
    };
  }
  if (t.includes('wrong') || t.includes('transfer') || t.includes('sent')) {
    return { 
        category: 'Wrong Transfer', 
        confidence: 0.85, 
        aiAdvice: '1. Take a screenshot of the transaction.\n2. Visit your bank branch immediately with the UTR number.\n3. Request a written confirmation of the wrong credit to initiate a reversal.' 
    };
  }
  
  return { 
    category: 'General Payment Issue', 
    confidence: 0.6, 
    aiAdvice: '1. Contact your official bank support through their mobile app only.\n2. Check your account statement for unauthorized debits.\n3. Report to 1930 if you suspect fraud.' 
  };
};