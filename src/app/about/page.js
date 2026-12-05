export const metadata = {
  title: "हमारे बारे में (About Us)",
  description: "सच की राह (sachkiraah.in) का उद्देश्य, संपादकीय नीति और टीम की जानकारी।",
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-5 leading-relaxed text-slate-700">
        <h1 className="text-3xl font-extrabold text-slate-900 border-b border-slate-200 pb-4">
          हमारे बारे में (About Us)
        </h1>
        <p>
          <strong>सच की राह (sachkiraah.in)</strong> एक स्वतंत्र डिजिटल हिंदी समाचार पोर्टल है। हमारा मुख्य उद्देश्य पाठकों तक देश, प्रदेश, स्थानीय शहरों, सरकारी योजनाओं और तकनीक से जुड़ी सटीक, निष्पक्ष और तथ्यपरक जानकारी पहुंचाना है।
        </p>
        <p>
          हमारा मानना है कि पत्रकारिता का पहला धर्म सत्य और जनहित है। इसलिए हम किसी भी खबर को प्रकाशित करने से पहले उसके तथ्यों की जांच करते हैं और भ्रामक या सनसनीखेज खबरों से दूर रहते हैं।
        </p>
        <h2 className="text-xl font-bold text-slate-900 pt-2">हम क्या कवर करते हैं?</h2>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>राष्ट्रीय और राज्य स्तरीय प्रमुख घटनाक्रम</li>
          <li>मध्य प्रदेश और स्थानीय शहरों (मंदसौर, भानपुरा, इंदौर, भोपाल, उज्जैन आदि) की ग्राउंड रिपोर्ट</li>
          <li>आम नागरिक और किसानों के लिए उपयोगी सरकारी योजनाएं</li>
          <li>टेक्नोलॉजी, शिक्षा और रोजगार से जुड़े महत्वपूर्ण अपडेट</li>
        </ul>
      </div>
    </div>
  );
}