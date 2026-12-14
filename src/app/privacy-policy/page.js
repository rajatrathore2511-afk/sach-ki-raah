export const metadata = {
  title: "गोपनीयता नीति (Privacy Policy)",
  description:
    "सच की राह (sachkiraah.in) की गोपनीयता नीति, कुकीज़, डेटा सुरक्षा, बच्चों की गोपनीयता, Google Analytics और Google AdSense विज्ञापन नीति की जानकारी।",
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
          लिए सर्वोच्च प्राथमिकता है। यह गोपनीयता नीति स्पष्ट करती है कि जब आप हमारी
          वेबसाइट का उपयोग करते हैं, तो किस प्रकार की जानकारी एकत्र की जाती है, उसका
          उपयोग कैसे किया जाता है और आपकी जानकारी को कैसे सुरक्षित रखा जाता है।
        </p>

        <div className="space-y-2">
          <h2 className="text-xl font-extrabold text-slate-900">
            1. एकत्र की जाने वाली जानकारी (Data Collection & Log Files)
          </h2>
          <p>
            मानक समाचार वेबसाइटों की तरह, हम वेबसाइट के सुचारू संचालन, सुरक्षा और तकनीकी
            सुधार के लिए लॉग फाइलों का उपयोग करते हैं। इनमें इंटरनेट प्रोटोकॉल (IP) पता,
            ब्राउज़र का प्रकार, इंटरनेट सेवा प्रदाता (ISP), दिनांक/समय और देखे गए पृष्ठों
            की संख्या जैसी गैर-व्यक्तिगत जानकारी शामिल हो सकती है।
          </p>
          <p>
            इसके अतिरिक्त, यदि आप हमारे <strong>संपर्क फॉर्म (Contact Form)</strong> या
            ईमेल के माध्यम से हमसे संपर्क करते हैं, तो आपके द्वारा स्वेच्छा से दिया गया नाम,
            ईमेल पता और संदेश केवल आपके प्रश्न या सुझाव का उत्तर देने के उद्देश्य से उपयोग
            किया जाता है।
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-extrabold text-slate-900">
            2. कुकीज़, Google Analytics और Google AdSense विज्ञापन
          </h2>
          <p>
            हमारी वेबसाइट पर पाठक अनुभव को बेहतर बनाने, वेबसाइट ट्रैफिक का विश्लेषण करने
            और प्रासंगिक विज्ञापन दिखाने के लिए थर्ड-पार्टी सेवाओं (जैसे{" "}
            <strong>Google Analytics / Google Tag</strong> और{" "}
            <strong>Google AdSense</strong>) की कुकीज़ और वेब बीकन का उपयोग किया जाता
            है।
          </p>
          <p>
            <strong>Google Analytics:</strong> यह सेवा हमें यह समझने में मदद करती है कि
            पाठक हमारी वेबसाइट पर किन खबरों को अधिक पढ़ते हैं और वेबसाइट का प्रदर्शन कैसा
            है। यह जानकारी अनाम (Anonymous) और सांख्यिकीय रूप में एकत्र होती है।
          </p>
          <p>
            <strong>Google AdSense:</strong> Google द्वारा विज्ञापन कुकीज़ (Advertising
            Cookies) का उपयोग Google और उसके भागीदारों को हमारी वेबसाइट या इंटरनेट पर
            अन्य वेबसाइटों पर पाठकों की पिछली यात्राओं के आधार पर प्रासंगिक विज्ञापन दिखाने
            में सक्षम बनाता है।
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
            (Opt-out) का विकल्प चुन सकते हैं। Google द्वारा डेटा के उपयोग और{" "}
            <a
              href="https://www.google.com/about/company/user-consent-policy/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-red-700 font-bold underline"
            >
              Google EU User Consent Policy
            </a>{" "}
            की अधिक जानकारी{" "}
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
            3. डेटा सुरक्षा (Data Security)
          </h2>
          <p>
            हम अपने पाठकों की जानकारी की सुरक्षा के लिए HTTPS एन्क्रिप्शन और उचित तकनीकी
            सुरक्षा उपायों का पालन करते हैं। हालांकि इंटरनेट पर कोई भी डेटा ट्रांसमिशन पूरी
            तरह जोखिम-मुक्त नहीं होता, फिर भी हम अनधिकृत पहुंच या दुरुपयोग को रोकने के लिए
            निरंतर प्रयासरत रहते हैं।
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-extrabold text-slate-900">
            4. बच्चों की गोपनीयता (Children&apos;s Privacy)
          </h2>
          <p>
            हमारी वेबसाइट सामान्य पाठकों के लिए है और हम जानबूझकर 13 वर्ष से कम आयु के
            बच्चों से कोई भी व्यक्तिगत जानकारी एकत्र नहीं करते हैं। यदि किसी अभिभावक को
            लगता है कि उनके बच्चे ने हमारी वेबसाइट पर कोई व्यक्तिगत जानकारी साझा की है, तो
            कृपया हमें तुरंत सूचित करें ताकि हम उस डेटा को हटा सकें।
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-extrabold text-slate-900">
            5. बाहरी वेबसाइटों के लिंक (Third-Party Links)
          </h2>
          <p>
            हमारे समाचार लेखों में पाठकों की सुविधा के लिए सरकारी पोर्टल या आधिकारिक
            वेबसाइटों के बाहरी लिंक दिए जा सकते हैं। उन बाहरी वेबसाइटों की गोपनीयता
            नीतियों या सामग्री पर हमारा कोई नियंत्रण नहीं है।
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-extrabold text-slate-900">
            6. सहमति, नीति में बदलाव और संपर्क (Consent & Policy Updates)
          </h2>
          <p>
            हमारी वेबसाइट का उपयोग करते समय लागू कुकी व विज्ञापन नियंत्रण विकल्प आपके
            ब्राउज़र और Google विज्ञापन सेटिंग्स के माध्यम से प्रबंधित किए जा सकते हैं।
          </p>
          <p>
            हम समय-समय पर इस गोपनीयता नीति को अपडेट कर सकते हैं। किसी भी बदलाव की स्थिति
            में इस पृष्ठ के शीर्ष पर &ldquo;अंतिम अपडेट&rdquo; की तारीख संशोधित की जाएगी।
            किसी भी प्रश्न के लिए आप <strong>contact@sachkiraah.in</strong> पर संपर्क
            कर सकते हैं।
          </p>
        </div>
      </div>
    </div>
  );
}
