export const metadata = {
  title: "गोपनीयता नीति (Privacy Policy)",
  description:
    "सच की राह (sachkiraah.in) की गोपनीयता नीति, कुकीज़, डेटा सुरक्षा और Google AdSense विज्ञापन नीति की जानकारी।",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-10">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-6 leading-relaxed text-slate-700 text-[16px] sm:text-[17px]">
        <div className="border-b border-slate-200 pb-4">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
            गोपनीयता नीति (Privacy Policy)
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            अंतिम अपडेट: दिसंबर 2026
          </p>
        </div>

        <p>
          <strong>सच की राह (sachkiraah.in)</strong> पर अपने पाठकों की गोपनीयता हमारे
          लिए सर्वोच्च प्राथमिकता है। यह गोपनीयता नीति बताती है कि जब आप हमारी वेबसाइट
          पर आते हैं, तो किस प्रकार की जानकारी एकत्र की जाती है और उसका उपयोग कैसे किया
          जाता है।
        </p>

        <div className="space-y-2">
          <h2 className="text-xl font-extrabold text-slate-900">
            1. लॉग फाइलें और सामान्य डेटा
          </h2>
          <p>
            अन्य मानक समाचार वेबसाइटों की तरह, हम भी वेबसाइट के प्रदर्शन, सुरक्षा और
            पाठक रुचि को समझने के लिए लॉग फाइलों का उपयोग करते हैं। इनमें इंटरनेट प्रोटोकॉल
            (IP) पता, ब्राउज़र का प्रकार, इंटरनेट सेवा प्रदाता (ISP), दिनांक/समय और
            देखे गए पृष्ठों की संख्या जैसी गैर-व्यक्तिगत जानकारी शामिल हो सकती है।
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-extrabold text-slate-900">
            2. कुकीज़ और Google AdSense विज्ञापन
          </h2>
          <p>
            हमारी वेबसाइट पर बेहतर उपयोगकर्ता अनुभव और प्रासंगिक विज्ञापन दिखाने के लिए
            थर्ड-पार्टी विज्ञापन वेंडर (जैसे <strong>Google AdSense</strong>) कुकीज़
            और वेब बीकन का उपयोग करते हैं।
          </p>
          <p>
            Google द्वारा विज्ञापन कुकीज़ (Advertising Cookies) का उपयोग Google और
            उसके भागीदारों को हमारी वेबसाइट या इंटरनेट पर अन्य वेबसाइटों पर पाठकों की
            पिछली यात्राओं के आधार पर प्रासंगिक विज्ञापन दिखाने में सक्षम बनाता है।
          </p>
          <p>
            पाठक{" "}
            <a
              href="https://myadcenter.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-red-700 font-bold underline"
            >
              Google विज्ञापन सेटिंग्स (My Ad Center)
            </a>{" "}
            पर जाकर व्यक्तिगत विज्ञापनों (Personalized Advertising) से बाहर निकलने
            (Opt-out) का विकल्प चुन सकते हैं। Google द्वारा डेटा के उपयोग की अधिक जानकारी{" "}
            <a
              href="https://policies.google.com/technologies/ads"
              target="_blank"
              rel="noopener noreferrer"
              className="text-red-700 font-bold underline"
            >
              Google विज्ञापन और गोपनीयता नीति
            </a>{" "}
            पर उपलब्ध है।
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-extrabold text-slate-900">
            3. बाहरी वेबसाइटों के लिंक (Third-Party Links)
          </h2>
          <p>
            हमारे समाचार लेखों में पाठकों की सुविधा के लिए सरकारी पोर्टल या आधिकारिक
            वेबसाइटों के बाहरी लिंक दिए जा सकते हैं। उन बाहरी वेबसाइटों की गोपनीयता
            नीतियों या सामग्री पर हमारा कोई नियंत्रण नहीं है।
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-extrabold text-slate-900">
            4. सहमति (Consent)
          </h2>
          <p>
            हमारी वेबसाइट का उपयोग करके, आप हमारी गोपनीयता नीति और इसकी शर्तों से अपनी
            सहमति प्रदान करते हैं। किसी भी प्रश्न के लिए आप{" "}
            <strong>contact@sachkiraah.in</strong> पर संपर्क कर सकते हैं।
          </p>
        </div>
      </div>
    </div>
  );
}
