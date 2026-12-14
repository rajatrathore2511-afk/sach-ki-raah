export const metadata = {
  title: "अस्वीकरण (Disclaimer)",
  description: "सच की राह (sachkiraah.in) का कानूनी अस्वीकरण और सामग्री संबंधी शर्तें।",
};

export default function DisclaimerPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-10">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-6 leading-relaxed text-slate-700 text-[16px] sm:text-[17px]">
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 border-b border-slate-200 pb-4">
          अस्वीकरण (Disclaimer)
        </h1>

        <p>
          <strong>सच की राह (sachkiraah.in)</strong> पर प्रकाशित सभी समाचार, लेख,
          विश्लेषण और जानकारियां सद्भावना और सामान्य जन-सूचना के उद्देश्य से प्रकाशित
          की जाती हैं। हमारी संपादकीय टीम जानकारी की सटीकता और विश्वसनीयता सुनिश्चित
          करने का पूरा प्रयास करती है, लेकिन किसी भी अनजाने में हुई त्रुटि, टाइपिंग भूल
          या जानकारी में विलंब के लिए वेबसाइट कानूनी रूप से उत्तरदायी नहीं होगी।
        </p>

        <div className="space-y-2">
          <h2 className="text-xl font-extrabold text-slate-900">
            सरकारी योजनाओं और भर्तियों से संबंधित सूचना
          </h2>
          <p>
            हमारी वेबसाइट पर प्रकाशित सरकारी योजनाओं, परीक्षा तिथियों, प्रवेश पत्र, परिणाम
            और भर्ती अधिसूचनाओं से जुड़ी खबरें आधिकारिक प्रेस विज्ञप्तियों व समाचार
            स्रोतों पर आधारित होती हैं। पाठकों को किसी भी आवेदन या वित्तीय निर्णय से
            पहले संबंधित विभाग की आधिकारिक वेबसाइट पर जाकर अंतिम पुष्टि करने की सलाह दी
            जाती है।
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-extrabold text-slate-900">
            बाहरी लिंक और विज्ञापन
          </h2>
          <p>
            इस वेबसाइट पर प्रदर्शित थर्ड-पार्टी विज्ञापनों या बाहरी वेबसाइटों के लिंक पर
            क्लिक करने के बाद होने वाले किसी भी लेन-देन या उपयोगकर्ता अनुभव के लिए{" "}
            <strong>सच की राह</strong> जिम्मेदार नहीं है।
          </p>
        </div>
      </div>
    </div>
  );
}
