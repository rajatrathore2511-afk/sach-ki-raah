export const metadata = {
  title: "नियम एवं शर्तें (Terms & Conditions)",
  description: "सच की राह (sachkiraah.in) के उपयोग के नियम एवं शर्तें।",
};

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-10">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-6 leading-relaxed text-slate-700 text-[16px] sm:text-[17px]">
        <div className="border-b border-slate-200 pb-4">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
            नियम एवं शर्तें (Terms & Conditions)
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            प्रभावी तिथि: दिसंबर 2026
          </p>
        </div>

        <p>
          <strong>सच की राह (sachkiraah.in)</strong> में आपका स्वागत है। इस वेबसाइट
          को एक्सेस करने और उपयोग करने का अर्थ है कि आप नीचे दिए गए नियमों और शर्तों का
          पालन करने के लिए सहमत हैं।
        </p>

        <div className="space-y-2">
          <h2 className="text-xl font-extrabold text-slate-900">
            1. बौद्धिक संपदा अधिकार (Intellectual Property)
          </h2>
          <p>
            जब तक अन्यथा उल्लेख न किया गया हो, <strong>सच की राह</strong> पर प्रकाशित
            सभी मौलिक समाचार लेख, ग्राफिक्स, लोगो और सामग्री के कॉपीराइट अधिकार{" "}
            <strong>sachkiraah.in</strong> के पास सुरक्षित हैं। बिना पूर्व लिखित अनुमति
            के हमारी सामग्री की व्यावसायिक रूप से नकल करना या पुनः प्रकाशित करना प्रतिबंधित
            है।
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-extrabold text-slate-900">
            2. वेबसाइट का उचित उपयोग
          </h2>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>
              आप इस वेबसाइट का उपयोग केवल वैध और व्यक्तिगत सूचना प्राप्त करने के उद्देश्य
              से करेंगे।
            </li>
            <li>
              वेबसाइट के सर्वर, सुरक्षा व्यवस्था या सामग्री को नुकसान पहुंचाने वाला कोई
              भी प्रयास वर्जित है।
            </li>
            <li>
              आप समाचार लेखों के लिंक सोशल मीडिया या व्हाट्सएप पर सीधे साझा कर सकते हैं।
            </li>
          </ul>
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-extrabold text-slate-900">
            3. नियमों में परिवर्तन
          </h2>
          <p>
            <strong>सच की राह</strong> बिना किसी पूर्व सूचना के किसी भी समय इन नियमों
            और शर्तों में संशोधन करने का अधिकार सुरक्षित रखता है।
          </p>
        </div>
      </div>
    </div>
  );
}
