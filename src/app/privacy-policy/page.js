export const metadata = {
  title: "गोपनीयता नीति (Privacy Policy)",
  description: "सच की राह (sachkiraah.in) की गोपनीयता नीति और कुकीज़ की जानकारी।",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-5 leading-relaxed text-slate-700">
        <h1 className="text-3xl font-extrabold text-slate-900 border-b border-slate-200 pb-4">
          गोपनीयता नीति (Privacy Policy)
        </h1>
        <p>
          <strong>सच की राह (sachkiraah.in)</strong> पर अपने पाठकों की गोपनीयता हमारे लिए सर्वोच्च प्राथमिकता है। यह दस्तावेज़ बताता है कि हम किस प्रकार की जानकारी एकत्र करते हैं और उसका उपयोग कैसे करते हैं।
        </p>
        <h2 className="text-xl font-bold text-slate-900">कुकीज़ और Google AdSense</h2>
        <p>
          हमारी वेबसाइट पर बेहतर अनुभव और विज्ञापन दिखाने के लिए थर्ड-पार्टी वेंडर्स (जैसे Google AdSense) कुकीज़ का उपयोग कर सकते हैं। Google की विज्ञापन कुकीज़ उसे और उसके भागीदारों को उपयोगकर्ताओं की हमारी साइट या इंटरनेट पर अन्य साइटों की यात्राओं के आधार पर विज्ञापन दिखाने में सक्षम बनाती हैं।
        </p>
        <p>
          पाठक Google विज्ञापन सेटिंग्स पर जाकर व्यक्तिगत विज्ञापनों (Personalized Advertising) से बाहर निकलने का विकल्प चुन सकते हैं।
        </p>
      </div>
    </div>
  );
}