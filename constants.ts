
import { Scenario, FraudReport, CommunityPost, Language } from './types';

export const getMockReports = (lang: Language): FraudReport[] => {
  // Define fallback English data
  const enReports: FraudReport[] = [
    { id: '1', description: 'Money deducted but not credited to merchant via UPI', paymentMethod: 'UPI', timestamp: '2023-10-25T10:00:00Z', category: 'Transaction Failure', confidence: 0.95, aiAdvice: 'Contact bank immediately.', status: 'Resolved' },
    { id: '2', description: 'Received a call asking for OTP to update KYC', paymentMethod: 'Card', timestamp: '2023-10-26T14:30:00Z', category: 'Phishing Scam', confidence: 0.98, aiAdvice: 'Do not share OTP. Block number.', status: 'New' },
    { id: '3', description: 'Scanned a QR code to receive money but money got deducted', paymentMethod: 'QR', timestamp: '2023-10-26T16:00:00Z', category: 'QR Code Scam', confidence: 0.92, aiAdvice: 'File chargeback. Report to cyber cell.', status: 'Investigating' },
    { id: '4', description: 'Unknown app "QuickLoan" installed and stole contacts', paymentMethod: 'Other', timestamp: '2023-10-27T09:00:00Z', category: 'Suspicious App', confidence: 0.89, aiAdvice: 'Uninstall app. Factory reset phone.', status: 'New' },
    { id: '5', description: 'Credit card charged for international transaction I did not make', paymentMethod: 'Card', timestamp: '2023-10-27T11:20:00Z', category: 'Card Fraud', confidence: 0.99, aiAdvice: 'Block card immediately.', status: 'Investigating' },
    { id: '6', description: 'Sent money to wrong UPI ID by mistake', paymentMethod: 'UPI', timestamp: '2023-10-28T13:45:00Z', category: 'Wrong Transfer', confidence: 0.94, aiAdvice: 'Request reversal via UPI app.', status: 'Resolved' },
    { id: '7', description: 'Got a message about electricity bill unpaid, click link', paymentMethod: 'Other', timestamp: new Date().toISOString(), category: 'Phishing Scam', confidence: 0.91, aiAdvice: 'Ignore link.', status: 'New' },
    { id: '8', description: 'Electricity bill scam message', paymentMethod: 'Other', timestamp: new Date().toISOString(), category: 'Phishing Scam', confidence: 0.93, aiAdvice: 'Ignore link.', status: 'New' },
  ];

  if (lang === 'hi') {
    return [
      { id: '1', description: 'UPI के माध्यम से पैसे कटे लेकिन व्यापारी को जमा नहीं हुए', paymentMethod: 'UPI', timestamp: '2023-10-25T10:00:00Z', category: 'लेनदेन विफलता', confidence: 0.95, aiAdvice: 'बैंक से तुरंत संपर्क करें।', status: 'Resolved' },
      { id: '2', description: 'KYC अपडेट करने के लिए OTP मांगते हुए कॉल आई', paymentMethod: 'Card', timestamp: '2023-10-26T14:30:00Z', category: 'फिशिंग स्कैम', confidence: 0.98, aiAdvice: 'OTP साझा न करें। नंबर ब्लॉक करें।', status: 'New' },
      { id: '3', description: 'पैसे प्राप्त करने के लिए QR कोड स्कैन किया लेकिन पैसे कट गए', paymentMethod: 'QR', timestamp: '2023-10-26T16:00:00Z', category: 'QR कोड स्कैम', confidence: 0.92, aiAdvice: 'चार्जबैक फ़ाइल करें। साइबर सेल को रिपोर्ट करें।', status: 'Investigating' },
      { id: '4', description: 'अज्ञात ऐप "क्विकलोन" स्थापित किया और संपर्क चुरा लिए', paymentMethod: 'Other', timestamp: '2023-10-27T09:00:00Z', category: 'संदिग्ध ऐप', confidence: 0.89, aiAdvice: 'ऐप तुरंत अनइंस्टॉल करें। फोन रीसेट करें।', status: 'New' },
      { id: '5', description: 'क्रेडिट कार्ड से अंतरराष्ट्रीय लेनदेन के लिए शुल्क लिया गया जो मैंने नहीं किया', paymentMethod: 'Card', timestamp: '2023-10-27T11:20:00Z', category: 'कार्ड धोखाधड़ी', confidence: 0.99, aiAdvice: 'कार्ड तुरंत ब्लॉक करें।', status: 'Investigating' },
      { id: '6', description: 'गलती से गलत UPI आईडी पर पैसे भेज दिए', paymentMethod: 'UPI', timestamp: '2023-10-28T13:45:00Z', category: 'गलत हस्तांतरण', confidence: 0.94, aiAdvice: 'UPI ऐप के माध्यम से वापसी का अनुरोध करें।', status: 'Resolved' },
      { id: '7', description: 'बिजली बिल बकाया होने का संदेश मिला, लिंक पर क्लिक करें', paymentMethod: 'Other', timestamp: new Date().toISOString(), category: 'फिशिंग स्कैम', confidence: 0.91, aiAdvice: 'लिंक को अनदेखा करें।', status: 'New' },
      { id: '8', description: 'बिजली बिल स्कैम संदेश', paymentMethod: 'Other', timestamp: new Date().toISOString(), category: 'फिशिंग स्कैम', confidence: 0.93, aiAdvice: 'लिंक को अनदेखा करें।', status: 'New' },
    ];
  }

  if (lang === 'mr') {
    return [
      { id: '1', description: 'UPI द्वारे पैसे कापले गेले पण मर्चंटला मिळाले नाहीत', paymentMethod: 'UPI', timestamp: '2023-10-25T10:00:00Z', category: 'व्यवहार अयशस्वी', confidence: 0.95, aiAdvice: 'लगेच बँकेशी संपर्क साधा.', status: 'Resolved' },
      { id: '2', description: 'KYC अपडेट करण्यासाठी OTP विचारणारा कॉल आला', paymentMethod: 'Card', timestamp: '2023-10-26T14:30:00Z', category: 'फिशिंग स्कॅम', confidence: 0.98, aiAdvice: 'OTP शेअर करू नका. नंबर ब्लॉक करा.', status: 'New' },
      { id: '3', description: 'पैसे घेण्यासाठी QR कोड स्कॅन केला पण पैसे कापले गेले', paymentMethod: 'QR', timestamp: '2023-10-26T16:00:00Z', category: 'QR कोड स्कॅम', confidence: 0.92, aiAdvice: 'तक्रार दाखल करा.', status: 'Investigating' },
      { id: '4', description: '"क्विकलोन" ॲप इंस्टॉल केले आणि संपर्क चोरीला गेले', paymentMethod: 'Other', timestamp: '2023-10-27T09:00:00Z', category: 'संशयास्पद ॲप', confidence: 0.89, aiAdvice: 'ॲप अनइंस्टॉल करा. फोन रिसेट करा.', status: 'New' },
      { id: '5', description: 'माझ्या परवानगीशिवाय क्रेडिट कार्डवरून व्यवहार झाला', paymentMethod: 'Card', timestamp: '2023-10-27T11:20:00Z', category: 'कार्ड फसवणूक', confidence: 0.99, aiAdvice: 'कार्ड ब्लॉक करा.', status: 'Investigating' },
      { id: '6', description: 'चुकीच्या UPI आयडीवर पैसे पाठवले', paymentMethod: 'UPI', timestamp: '2023-10-28T13:45:00Z', category: 'चुकीचे हस्तांतरण', confidence: 0.94, aiAdvice: 'पैसे परताव्याची विनंती करा.', status: 'Resolved' },
      { id: '7', description: 'वीज बिल भरले नाही असा मेसेज आला, लिंकवर क्लिक करा', paymentMethod: 'Other', timestamp: new Date().toISOString(), category: 'फिशिंग स्कॅम', confidence: 0.91, aiAdvice: 'लिंककडे दुर्लक्ष करा.', status: 'New' },
      { id: '8', description: 'वीज बिल स्कॅम मेसेज', paymentMethod: 'Other', timestamp: new Date().toISOString(), category: 'फिशिंग स्कॅम', confidence: 0.93, aiAdvice: 'लिंककडे दुर्लक्ष करा.', status: 'New' },
    ];
  }

  if (lang === 'pa') {
    return [
      { id: '1', description: 'UPI ਰਾਹੀਂ ਪੈਸੇ ਕੱਟੇ ਗਏ ਪਰ ਵਪਾਰੀ ਨੂੰ ਨਹੀਂ ਮਿਲੇ', paymentMethod: 'UPI', timestamp: '2023-10-25T10:00:00Z', category: 'ਲੈਣ-ਦੇਣ ਅਸਫਲ', confidence: 0.95, aiAdvice: 'ਤੁਰੰਤ ਬੈਂਕ ਨਾਲ ਸੰਪਰਕ ਕਰੋ।', status: 'Resolved' },
      { id: '2', description: 'KYC ਅਪਡੇਟ ਕਰਨ ਲਈ OTP ਮੰਗਣ ਵਾਲੀ ਕਾਲ ਆਈ', paymentMethod: 'Card', timestamp: '2023-10-26T14:30:00Z', category: 'ਫਿਸ਼ਿੰਗ ਘੁਟਾਲਾ', confidence: 0.98, aiAdvice: 'OTP ਸਾਂਝਾ ਨਾ ਕਰੋ। ਨੰਬਰ ਬਲਾਕ ਕਰੋ।', status: 'New' },
      { id: '3', description: 'ਪੈਸੇ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ QR ਕੋਡ ਸਕੈਨ ਕੀਤਾ ਪਰ ਪੈਸੇ ਕੱਟੇ ਗਏ', paymentMethod: 'QR', timestamp: '2023-10-26T16:00:00Z', category: 'QR ਕੋਡ ਘੁਟਾਲਾ', confidence: 0.92, aiAdvice: 'ਸ਼ਿਕਾਇਤ ਦਰਜ ਕਰੋ।', status: 'Investigating' },
      { id: '4', description: 'ਅਣਜਾਣ ਐਪ "QuickLoan" ਇੰਸਟਾਲ ਕੀਤਾ ਅਤੇ ਸੰਪਰਕ ਚੋਰੀ ਹੋ ਗਏ', paymentMethod: 'Other', timestamp: '2023-10-27T09:00:00Z', category: 'ਸ਼ੱਕੀ ਐਪ', confidence: 0.89, aiAdvice: 'ਐਪ ਨੂੰ ਅਨਇੰਸਟਾਲ ਕਰੋ। ਫੋਨ ਰੀਸੈਟ ਕਰੋ।', status: 'New' },
      { id: '5', description: 'ਕ੍ਰੈਡਿਟ ਕਾਰਡ ਤੋਂ ਅੰਤਰਰਾਸ਼ਟਰੀ ਲੈਣ-ਦੇਣ ਹੋਇਆ ਜੋ ਮੈਂ ਨਹੀਂ ਕੀਤਾ', paymentMethod: 'Card', timestamp: '2023-10-27T11:20:00Z', category: 'ਕਾਰਡ ਧੋਖਾਧੜੀ', confidence: 0.99, aiAdvice: 'ਕਾਰਡ ਤੁਰੰਤ ਬਲਾਕ ਕਰੋ।', status: 'Investigating' },
      { id: '6', description: 'ਗਲਤੀ ਨਾਲ ਗਲਤ UPI ਆਈਡੀ ਤੇ ਪੈਸੇ ਭੇਜੇ ਗਏ', paymentMethod: 'UPI', timestamp: '2023-10-28T13:45:00Z', category: 'ਗਲਤ ਟ੍ਰਾਂਸਫਰ', confidence: 0.94, aiAdvice: 'ਪੈਸੇ ਵਾਪਸ ਮੰਗੋ।', status: 'Resolved' },
      { id: '7', description: 'ਬਿਜਲੀ ਦਾ ਬਿੱਲ ਨਾ ਭਰੇ ਜਾਣ ਦਾ ਸੁਨੇਹਾ ਆਇਆ, ਲਿੰਕ ਤੇ ਕਲਿੱਕ ਕਰੋ', paymentMethod: 'Other', timestamp: new Date().toISOString(), category: 'ਫਿਸ਼ਿੰਗ ਘੁਟਾਲਾ', confidence: 0.91, aiAdvice: 'ਲਿੰਕ ਨੂੰ ਅਣਡਿੱਠ ਕਰੋ।', status: 'New' },
      { id: '8', description: 'ਬਿਜਲੀ ਬਿੱਲ ਘੁਟਾਲਾ ਸੰਦੇਸ਼', paymentMethod: 'Other', timestamp: new Date().toISOString(), category: 'ਫਿਸ਼ਿੰਗ ਘੁਟਾਲਾ', confidence: 0.93, aiAdvice: 'ਲਿੰਕ ਨੂੰ ਅਣਡਿੱਠ ਕਰੋ।', status: 'New' },
    ];
  }

  return enReports;
};

export const getMockCommunityPosts = (lang: Language): CommunityPost[] => {
  const isHi = lang === 'hi';
  const isMr = lang === 'mr';
  const isPa = lang === 'pa';

  if (isHi) {
    return [
      {
        id: '1',
        user: 'राहुल शर्मा',
        handle: '@rahul_s',
        content: 'अभी +91-98765... से एक कॉल आया जो "बिजली विभाग" से होने का दावा कर रहा था। उन्होंने कहा कि अगर मैंने केवाईसी अपडेट नहीं किया तो 2 घंटे में मेरी बिजली काट दी जाएगी। मैं लगभग फंस गया था! सावधान रहें दोस्तों। #Phishing #ScamAlert',
        timestamp: '2 घंटे पहले',
        likes: 24,
        comments: 5,
        tags: ['Phishing', 'ScamAlert']
      },
      {
        id: '2',
        user: 'प्रिया वर्मा',
        handle: '@priya_v',
        content: 'क्या किसी को रविवार शाम को UPI विफलताओं की समस्या का सामना करना पड़ा है? मेरे पैसे कट गए लेकिन व्यापारी को नहीं मिले। 4 घंटे हो गए हैं।',
        timestamp: '5 घंटे पहले',
        likes: 12,
        comments: 8,
        tags: ['UPI', 'ServerDown']
      },
      {
        id: '3',
        user: 'अमित कुमार',
        handle: '@amit_tech',
        content: 'नया फ्रॉड ट्रेंड अलर्ट: OLX पर लोग आपका आइटम खरीदने से पहले "खाता सत्यापित" करने के लिए QR कोड स्कैन करने के लिए कह रहे हैं। पैसे प्राप्त करने के लिए कुछ भी स्कैन न करें! #OLXScam #QRCode',
        timestamp: '1 दिन पहले',
        likes: 156,
        comments: 32,
        tags: ['OLXScam', 'QRCode', 'Awareness']
      }
    ];
  }

  if (isMr) {
    return [
      {
        id: '1',
        user: 'राहुल पाटील',
        handle: '@rahul_p',
        content: '"विद्युत विभाग" मधून असल्याचा दावा करणाऱ्या +91-98765... नंबरवरून कॉल आला. ते म्हणाले की जर मी केवायसी अपडेट केले नाही तर 2 तासात वीज कापली जाईल. मी जवळपास फसलो होतो! सावध रहा मित्रांनो. #Phishing',
        timestamp: '2 तासांपूर्वी',
        likes: 24,
        comments: 5,
        tags: ['Phishing', 'ScamAlert']
      },
      {
        id: '2',
        user: 'प्रिया साळुंखे',
        handle: '@priya_s',
        content: 'कोणाला रविवारी संध्याकाळी UPI समस्या येत आहेत का? माझे पैसे कापले गेले पण समोरच्याला मिळाले नाहीत.',
        timestamp: '5 तासांपूर्वी',
        likes: 12,
        comments: 8,
        tags: ['UPI', 'ServerDown']
      },
      {
        id: '3',
        user: 'अमित देशमुख',
        handle: '@amit_tech',
        content: 'OLX वर लोक "खाते सत्यापित" करण्यासाठी QR कोड स्कॅन करायला सांगत आहेत. पैसे घेण्यासाठी कधीही स्कॅन करू नका! #OLXScam',
        timestamp: '1 दिवसापूर्वी',
        likes: 156,
        comments: 32,
        tags: ['OLXScam', 'QRCode']
      }
    ];
  }

  if (isPa) {
    return [
      {
        id: '1',
        user: 'ਰਾਹੁਲ ਸਿੰਘ',
        handle: '@rahul_singh',
        content: 'ਮੈਨੂੰ ਹੁਣੇ "ਬਿਜਲੀ ਵਿਭਾਗ" ਤੋਂ ਕਾਲ ਆਈ। ਉਨ੍ਹਾਂ ਨੇ ਕਿਹਾ ਕਿ ਜੇਕਰ ਮੈਂ ਕੇਵਾਈਸੀ ਅਪਡੇਟ ਨਹੀਂ ਕੀਤੀ ਤਾਂ ਮੇਰੀ ਬਿਜਲੀ ਕੱਟ ਦਿੱਤੀ ਜਾਵੇਗੀ। ਮੈਂ ਲਗਭਗ ਫਸ ਗਿਆ ਸੀ! ਸਾਵਧਾਨ ਰਹੋ ਦੋਸਤੋ। #Phishing',
        timestamp: '2 ਘੰਟੇ ਪਹਿਲਾਂ',
        likes: 24,
        comments: 5,
        tags: ['Phishing', 'ScamAlert']
      },
      {
        id: '2',
        user: 'ਪ੍ਰਿਆ ਕੌਰ',
        handle: '@priya_kaur',
        content: 'ਕੀ ਕਿਸੇ ਨੂੰ ਐਤਵਾਰ ਸ਼ਾਮ ਨੂੰ UPI ਫੇਲ੍ਹ ਹੋਣ ਦੀ ਸਮੱਸਿਆ ਆਈ ਹੈ? ਮੇਰੇ ਪੈਸੇ ਕੱਟੇ ਗਏ ਪਰ ਦੁਕਾਨਦਾਰ ਨੂੰ ਨਹੀਂ ਮਿਲੇ।',
        timestamp: '5 ਘੰਟੇ ਪਹਿਲਾਂ',
        likes: 12,
        comments: 8,
        tags: ['UPI', 'ServerDown']
      },
      {
        id: '3',
        user: 'ਅਮਿਤ ਸ਼ਰਮਾ',
        handle: '@amit_tech',
        content: 'OLX ਤੇ ਲੋਕ "ਖਾਤਾ ਵੈਰੀਫਾਈ" ਕਰਨ ਲਈ QR ਕੋਡ ਸਕੈਨ ਕਰਨ ਲਈ ਕਹਿ ਰਹੇ ਹਨ। ਪੈਸੇ ਲੈਣ ਲਈ ਕਦੇ ਵੀ ਸਕੈਨ ਨਾ ਕਰੋ! #OLXScam',
        timestamp: '1 ਦਿਨ ਪਹਿਲਾਂ',
        likes: 156,
        comments: 32,
        tags: ['OLXScam', 'QRCode']
      }
    ];
  }

  // English Fallback
  return [
    {
      id: '1',
      user: 'Rahul Sharma',
      handle: '@rahul_s',
      content: 'Just got a call from +91-98765... claiming to be from "Electricity Dept". They said my power would be cut in 2 hours unless I updated KYC. ALMOST fell for it! Beware guys. #Phishing #ScamAlert',
      timestamp: '2 hours ago',
      likes: 24,
      comments: 5,
      tags: ['Phishing', 'ScamAlert']
    },
    {
      id: '2',
      user: 'Priya Verma',
      handle: '@priya_v',
      content: 'Has anyone faced issues with UPI failures on Sunday evenings? My money got deducted but merchant didn\'t receive it. It\'s been 4 hours.',
      timestamp: '5 hours ago',
      likes: 12,
      comments: 8,
      tags: ['UPI', 'ServerDown']
    },
    {
      id: '3',
      user: 'Amit Kumar',
      handle: '@amit_tech',
      content: 'New fraud trend alert: People on OLX asking to scan QR codes to "Verify Account" before buying your item. DO NOT SCAN anything to receive money! #OLXScam #QRCode',
      timestamp: '1 day ago',
      likes: 156,
      comments: 32,
      tags: ['OLXScam', 'QRCode', 'Awareness']
    }
  ];
};

export const getScenarios = (lang: Language): Scenario[] => {
  if (lang === 'hi') {
    return [
      {
        id: 's1',
        title: 'भुगतान विफल, राशि कट गई',
        description: 'सबसे आम मुद्दा जहां पैसा आपके खाते से निकल जाता है लेकिन रिसीवर को नहीं मिलता है।',
        icon: 'AlertCircle',
        steps: ['48 घंटे प्रतीक्षा करें; अधिकांश रिवर्सल स्वचालित हैं।', 'अपने UPI/बैंक ऐप में लेनदेन की स्थिति की जाँच करें।', 'लेनदेन आईडी का उपयोग करके भुगतान ऐप के भीतर विवाद उठाएं।'],
        prevention: ['प्रसंस्करण के दौरान बैक बटन दबाने से बचें।', 'भुगतान करने से पहले इंटरनेट स्थिरता की जाँच करें।'],
        estimatedResolution: '3-7 कार्य दिवस'
      },
      {
        id: 's2',
        title: 'गलत UPI आईडी पर पैसे भेज दिए',
        description: 'गलत VPA या फोन नंबर पर आकस्मिक स्थानांतरण।',
        icon: 'ArrowRightLeft',
        steps: ['तुरंत लेनदेन का स्क्रीनशॉट लें।', 'समर्थन से संपर्क करें।', 'बैंक से संपर्क करें।'],
        prevention: ['पिन दर्ज करने से पहले प्रदर्शित नाम सत्यापित करें।'],
        estimatedResolution: '7-15 कार्य दिवस'
      },
      {
        id: 's3',
        title: 'QR कोड "पैसे प्राप्त करें" स्कैम',
        description: 'धोखेबाज आपसे रिफंड या पुरस्कार "प्राप्त" करने के लिए QR कोड स्कैन करने के लिए कहता है।',
        icon: 'QrCode',
        steps: ['रुकें! कभी भी QR कोड स्कैन न करें।', 'साइबर सेल को रिपोर्ट करें।', 'बैंक खाता ब्लॉक करें।'],
        prevention: ['याद रखें: QR कोड केवल पैसे भेजने के लिए हैं।'],
        estimatedResolution: 'कम संभावना'
      },
      {
        id: 's4',
        title: 'फर्जी रिफंड/KYC संदेश',
        description: 'SMS दावा करता है कि आपका खाता ब्लॉक है।',
        icon: 'MessageSquareWarning',
        steps: ['लिंक पर क्लिक न करें।', 'नंबर पर कॉल न करें।', 'प्रेषक को ब्लॉक करें।'],
        prevention: ['बैंक कभी भी SMS के माध्यम से लिंक नहीं भेजते हैं।'],
        estimatedResolution: 'तत्काल'
      }
    ];
  }

  if (lang === 'mr') {
    return [
      {
        id: 's1',
        title: 'पेमेंट अयशस्वी, रक्कम कापली गेली',
        description: 'पैसे खात्यातून गेले पण समोरच्याला मिळाले नाहीत.',
        icon: 'AlertCircle',
        steps: ['48 तास वाट पहा.', 'अॅपमध्ये स्थिती तपासा.', 'तक्रार नोंदवा.'],
        prevention: ['बॅक बटण दाबू नका.', 'इंटरनेट तपासा.'],
        estimatedResolution: '3-7 दिवस'
      },
      {
        id: 's2',
        title: 'चुकीच्या UPI आयडीवर पैसे पाठवले',
        description: 'चुकून दुसऱ्या कोणाला तरी पैसे पाठवले.',
        icon: 'ArrowRightLeft',
        steps: ['स्क्रीनशॉट घ्या.', 'बँकेशी संपर्क साधा.', 'तक्रार करा.'],
        prevention: ['नाव तपासा.', '1 रुपया पाठवून खात्री करा.'],
        estimatedResolution: '7-15 दिवस'
      },
      {
        id: 's3',
        title: 'QR कोड "पैसे मिळवा" स्कॅम',
        description: 'पैसे मिळवण्यासाठी कोड स्कॅन करण्यास सांगितले जाते.',
        icon: 'QrCode',
        steps: ['स्कॅन करू नका.', 'सायबर सेलला कळवा.', 'खाते ब्लॉक करा.'],
        prevention: ['QR कोड फक्त पैसे देण्यासाठी असतात.'],
        estimatedResolution: 'कमी शक्यता'
      },
      {
        id: 's4',
        title: 'बनावट रिफंड/KYC मेसेज',
        description: 'खाते बंद होण्याचा खोटा मेसेज.',
        icon: 'MessageSquareWarning',
        steps: ['लिंक उघडू नका.', 'कॉल करू नका.', 'ब्लॉक करा.'],
        prevention: ['बँक कधीही लिंक पाठवत नाही.'],
        estimatedResolution: 'लगेच'
      }
    ];
  }

  if (lang === 'pa') {
    return [
      {
        id: 's1',
        title: 'ਭੁਗਤਾਨ ਅਸਫਲ, ਰਕਮ ਕੱਟੀ ਗਈ',
        description: 'ਪੈਸੇ ਖਾਤੇ ਵਿੱਚੋਂ ਕੱਟੇ ਗਏ ਪਰ ਪ੍ਰਾਪਤਕਰਤਾ ਨੂੰ ਨਹੀਂ ਮਿਲੇ।',
        icon: 'AlertCircle',
        steps: ['48 ਘੰਟੇ ਉਡੀਕ ਕਰੋ।', 'ਸਥਿਤੀ ਦੀ ਜਾਂਚ ਕਰੋ।', 'ਵਿਵਾਦ ਦਰਜ ਕਰੋ।'],
        prevention: ['ਬੈਕ ਬਟਨ ਨਾ ਦਬਾਓ।', 'ਇੰਟਰਨੈੱਟ ਦੀ ਜਾਂਚ ਕਰੋ।'],
        estimatedResolution: '3-7 ਦਿਨ'
      },
      {
        id: 's2',
        title: 'ਗਲਤ UPI ਆਈਡੀ ਤੇ ਪੈਸੇ ਭੇਜੇ ਗਏ',
        description: 'ਗਲਤੀ ਨਾਲ ਕਿਸੇ ਹੋਰ ਨੂੰ ਪੈਸੇ ਭੇਜੇ ਗਏ।',
        icon: 'ArrowRightLeft',
        steps: ['ਸਕਰੀਨਸ਼ਾਟ ਲਓ।', 'ਬੈਂਕ ਨਾਲ ਸੰਪਰਕ ਕਰੋ।', 'ਸ਼ਿਕਾਇਤ ਕਰੋ।'],
        prevention: ['ਨਾਮ ਦੀ ਜਾਂਚ ਕਰੋ।', 'ਪਹਿਲਾਂ 1 ਰੁਪਇਆ ਭੇਜੋ।'],
        estimatedResolution: '7-15 ਦਿਨ'
      },
      {
        id: 's3',
        title: 'QR ਕੋਡ "ਪੈਸੇ ਪ੍ਰਾਪਤ ਕਰੋ" ਘੁਟਾਲਾ',
        description: 'ਪੈਸੇ ਲੈਣ ਲਈ ਕੋਡ ਸਕੈਨ ਕਰਨ ਲਈ ਕਿਹਾ ਜਾਂਦਾ ਹੈ।',
        icon: 'QrCode',
        steps: ['ਸਕੈਨ ਨਾ ਕਰੋ।', 'ਸਾਈਬਰ ਸੈੱਲ ਨੂੰ ਦੱਸੋ।', 'ਖਾਤਾ ਬਲਾਕ ਕਰੋ।'],
        prevention: ['QR ਕੋਡ ਸਿਰਫ ਪੈਸੇ ਦੇਣ ਲਈ ਹੁੰਦੇ ਹਨ।'],
        estimatedResolution: 'ਘੱਟ ਸੰਭਾਵਨਾ'
      },
      {
        id: 's4',
        title: 'ਜਾਅਲੀ ਰਿਫੰਡ/KYC ਸੁਨੇਹਾ',
        description: 'ਖਾਤਾ ਬੰਦ ਹੋਣ ਦਾ ਝੂਠਾ ਸੁਨੇਹਾ।',
        icon: 'MessageSquareWarning',
        steps: ['ਲਿੰਕ ਨਾ ਖੋਲ੍ਹੋ।', 'ਕਾਲ ਨਾ ਕਰੋ।', 'ਬਲਾਕ ਕਰੋ।'],
        prevention: ['ਬੈਂਕ ਕਦੇ ਵੀ ਲਿੰਕ ਨਹੀਂ ਭੇਜਦਾ।'],
        estimatedResolution: 'ਤੁਰੰਤ'
      }
    ];
  }

  // English fallback
  return [
    {
      id: 's1',
      title: 'Payment Failed, Amount Deducted',
      description: 'The most common issue where money leaves your account but the receiver does not get it.',
      icon: 'AlertCircle',
      steps: [
        'Wait for 48 hours; most reversals are automatic.',
        'Check the transaction status in your UPI/Bank app.',
        'Raise a dispute within the payment app using the Transaction ID.',
        'If not resolved in 3 days, contact your bank ombudsman.'
      ],
      prevention: ['Avoid pressing back button during processing.', 'Check internet stability before paying.'],
      estimatedResolution: '3-7 Business Days'
    },
    {
      id: 's2',
      title: 'Sent Money to Wrong UPI ID',
      description: 'Accidental transfer to an incorrect VPA or phone number.',
      icon: 'ArrowRightLeft',
      steps: [
        'Take a screenshot of the transaction immediately.',
        'Contact support of your payment app to raise a "Wrong Transfer" ticket.',
        'Contact your bank and provide the UTR number.',
        'If the receiver is uncooperative, file a complaint with NPCI.'
      ],
      prevention: ['Verify the name displayed before entering PIN.', 'Send ₹1 test transaction first.'],
      estimatedResolution: '7-15 Business Days (Conditional)'
    },
    {
      id: 's3',
      title: 'QR Code "Receive Money" Scam',
      description: 'Fraudster asks you to scan a QR code to "receive" a refund or prize.',
      icon: 'QrCode',
      steps: [
        'Stop! Never scan a QR code to receive money.',
        'If you entered your PIN, the money is gone. Call 1930 immediately.',
        'Block your bank account temporarily.',
        'Report the number.'
      ],
      prevention: ['Remember: QR Codes are ONLY for sending money, never receiving.', 'Pins are for OUTGOING funds only.'],
      estimatedResolution: 'Low chance of recovery if PIN was entered'
    },
    {
      id: 's4',
      title: 'Fake Refund/KYC Message',
      description: 'SMS claiming your account is blocked or a refund is pending with a phishing link.',
      icon: 'MessageSquareWarning',
      steps: [
        'Do NOT click the link.',
        'Do NOT call the number in the SMS.',
        'Forward the SMS to the official phishing reporting number.',
        'Block the sender.'
      ],
      prevention: ['Banks never send links for KYC via SMS.', 'Check the sender ID.'],
      estimatedResolution: 'Immediate (if link not clicked)'
    }
  ];
};

export const getRiskQuestions = (lang: Language) => {
  if (lang === 'hi') {
    return [
      { id: 1, question: "क्या आप अपने सभी भुगतान ऐप्स के लिए एक ही पिन का उपयोग करते हैं?", weight: 20, riskAnswer: 'Yes' },
      { id: 2, question: "क्या आपने कभी फोन पर किसी के साथ OTP साझा किया है?", weight: 30, riskAnswer: 'Yes' },
      { id: 3, question: "क्या आप 'पैसे प्राप्त' करने के लिए QR कोड स्कैन करते हैं?", weight: 25, riskAnswer: 'Yes' },
      { id: 4, question: "क्या आप बैंकिंग लेनदेन के लिए सार्वजनिक वाई-फाई का उपयोग करते हैं?", weight: 15, riskAnswer: 'Yes' },
      { id: 5, question: "क्या आपका फोन सॉफ्टवेयर अपडेट है?", weight: 10, riskAnswer: 'No' }
    ];
  }

  if (lang === 'mr') {
    return [
      { id: 1, question: "तुम्ही सर्व ॲप्ससाठी एकच पिन वापरता का?", weight: 20, riskAnswer: 'Yes' },
      { id: 2, question: "तुम्ही कधी कोणाशी OTP शेअर केला आहे का?", weight: 30, riskAnswer: 'Yes' },
      { id: 3, question: "पैसे मिळवण्यासाठी तुम्ही QR कोड स्कॅन करता का?", weight: 25, riskAnswer: 'Yes' },
      { id: 4, question: "बँकिंगसाठी तुम्ही सार्वजनिक वाय-फाय वापरता का?", weight: 15, riskAnswer: 'Yes' },
      { id: 5, question: "तुमचा फोन अपडेटेड आहे का?", weight: 10, riskAnswer: 'No' }
    ];
  }

  if (lang === 'pa') {
    return [
      { id: 1, question: "ਕੀ ਤੁਸੀਂ ਸਾਰੇ ਐਪਸ ਲਈ ਇੱਕੋ ਪਿੰਨ ਵਰਤਦੇ ਹੋ?", weight: 20, riskAnswer: 'Yes' },
      { id: 2, question: "ਕੀ ਤੁਸੀਂ ਕਦੇ ਕਿਸੇ ਨਾਲ OTP ਸਾਂਝਾ ਕੀਤਾ ਹੈ?", weight: 30, riskAnswer: 'Yes' },
      { id: 3, question: "ਕੀ ਤੁਸੀਂ ਪੈਸੇ ਲੈਣ ਲਈ QR ਕੋਡ ਸਕੈਨ ਕਰਦੇ ਹੋ?", weight: 25, riskAnswer: 'Yes' },
      { id: 4, question: "ਕੀ ਤੁਸੀਂ ਬੈਂਕਿੰਗ ਲਈ ਜਨਤਕ ਵਾਈ-ਫਾਈ ਵਰਤਦੇ ਹੋ?", weight: 15, riskAnswer: 'Yes' },
      { id: 5, question: "ਕੀ ਤੁਹਾਡਾ ਫੋਨ ਅਪਡੇਟ ਹੈ?", weight: 10, riskAnswer: 'No' }
    ];
  }

  // English fallback
  return [
    { id: 1, question: "Do you use the same PIN for all your payment apps?", weight: 20, riskAnswer: 'Yes' },
    { id: 2, question: "Have you ever shared an OTP with someone over the phone?", weight: 30, riskAnswer: 'Yes' },
    { id: 3, question: "Do you scan QR codes sent by strangers to 'receive' money?", weight: 25, riskAnswer: 'Yes' },
    { id: 4, question: "Do you use public Wi-Fi (airports/cafes) for banking transactions?", weight: 15, riskAnswer: 'Yes' },
    { id: 5, question: "Is your phone software/banking app updated to the latest version?", weight: 10, riskAnswer: 'No' }
  ];
};
