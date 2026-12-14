export const metadata = {
  title: "हमारे बारे में (About Us)",
  description:
    "सच की राह (sachkiraah.in) का उद्देश्य, संपादकीय नीति, फैक्ट-चेक प्रक्रिया और टीम की जानकारी।",
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-10">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-6 leading-relaxed text-slate-700 text-[16px] sm:text-[17px]">
        <div className="border-b border-slate-200 pb-4">
          <span className="text-xs font-extrabold uppercase tracking-wider text-red-700 bg-red-50 px-3 py-1 rounded-full">
            निष्पक्ष • निर्भीक • विश्वसनीय
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-3">
            हमारे बारे में (About Us)
          </h1>
        </div>

        <p>
          <strong>सच की राह (sachkiraah.in)</strong> एक स्वतंत्र डिजिटल हिंदी समाचार
          मंच है, जिसकी स्थापना आम नागरिकों तक सटीक, तथ्यपरक और जनहित से जुड़ी खबरें
          सरल हिंदी भाषा में पहुंचाने के उद्देश्य से की गई है।
        </p>

        <p>
          हमारा मानना है कि पत्रकारिता का पहला धर्म सत्य, पारदर्शिता और जनसरोकार है।
          इसी सोच के साथ हमारी संपादकीय टीम किसी भी समाचार, सरकारी योजना या भर्ती
          अपडेट को प्रकाशित करने से पहले आधिकारिक अधिसूचनाओं और विश्वसनीय स्रोतों से
          उसकी पुष्टि करती है।
        </p>

        <div className="space-y-2.5">
          <h2 className="text-xl font-extrabold text-slate-900">
            हम किन विषयों को कवर करते हैं?
          </h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>राष्ट्रीय और राज्य समाचार:</strong> देश और मध्य प्रदेश की प्रमुख
              नीतिगत, प्रशासनिक और सामाजिक घटनाएं।
            </li>
            <li>
              <strong>अपना शहर (ग्राउंड रिपोर्ट):</strong> मंदसौर, भानपुरा, इंदौर,
              उज्जैन, भोपाल सहित स्थानीय शहरों व कस्बों की ज़मीनी खबरें।
            </li>
            <li>
              <strong>शिक्षा, परीक्षा और भर्ती:</strong> बोर्ड परीक्षाएं, पुलिस व
              सरकारी भर्ती अधिसूचनाएं, एडमिट कार्ड और परिणाम।
            </li>
            <li>
              <strong>सरकारी योजनाएं और किसान कल्याण:</strong> केंद्र व राज्य सरकार की
              जन-कल्याणकारी योजनाओं की पात्रता और आवेदन प्रक्रिया।
            </li>
            <li>
              <strong>टेक्नोलॉजी, ऑटो और बिज़नेस:</strong> आम जीवन से जुड़ी नई तकनीक,
              बाज़ार भाव और आर्थिक अपडेट।
            </li>
          </ul>
        </div>

        <div className="bg-stone-50 border border-stone-200 rounded-xl p-5 space-y-2">
          <h2 className="text-lg font-extrabold text-slate-900">
            संपादकीय एवं सुधार नीति (Editorial & Correction Policy)
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-600">
            हम भ्रामक हेडलाइन (Clickbait) और अपुष्ट अफवाहों से दूर रहते हैं। यदि किसी
            प्रकाशित समाचार में तथ्यात्मक सुधार की आवश्यकता होती है, तो संपादकीय टीम
            द्वारा तुरंत जांच कर लेख को अपडेट किया जाता है। पाठक किसी भी सुझाव या
            सुधार के लिए हमसे संपर्क कर सकते हैं।
          </p>
        </div>
      </div>
    </div>
  );
}
