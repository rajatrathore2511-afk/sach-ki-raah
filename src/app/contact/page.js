export const metadata = {
  title: "संपर्क करें (Contact Us)",
  description:
    "सच की राह संपादकीय टीम से समाचार सुझाव, विज्ञापन, शिकायत या प्रतिक्रिया के लिए संपर्क करें।",
};

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-10">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-6 leading-relaxed text-slate-700 text-[16px] sm:text-[17px]">
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 border-b border-slate-200 pb-4">
          संपर्क करें (Contact Us)
        </h1>

        <p>
          <strong>सच की राह (sachkiraah.in)</strong> पर अपने पाठकों के सुझावों और
          प्रतिक्रियाओं का हम स्वागत करते हैं। यदि आपके पास कोई स्थानीय समाचार सुझाव
          (News Tip), प्रेस विज्ञप्ति, विज्ञापन संबंधी पूछताछ या किसी खबर में सुधार के
          लिए जानकारी है, तो आप नीचे दिए गए माध्यमों से हमारी संपादकीय टीम से संपर्क कर
          सकते हैं:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-stone-50 border border-stone-200 rounded-xl p-5 space-y-2">
            <h2 className="text-base font-extrabold text-slate-900">
              संपादकीय एवं सहायता (Editorial &amp; Support)
            </h2>
            <p className="text-sm">
              <strong>संपादकीय विभाग:</strong> संपादकीय मंडल, सच की राह
            </p>
            <p className="text-sm">
              <strong>ईमेल:</strong>{" "}
              <a
                href="mailto:contact@sachkiraah.in"
                className="text-red-700 font-bold hover:underline"
              >
                contact@sachkiraah.in
              </a>
            </p>
            <p className="text-sm">
              <strong>आधिकारिक वेबसाइट:</strong> https://sachkiraah.in
            </p>
            <p className="text-sm text-slate-500">
              कार्य समय: सोमवार से शनिवार, सुबह 10:00 बजे से शाम 7:00 बजे तक
            </p>
          </div>

          <div className="bg-stone-50 border border-stone-200 rounded-xl p-5 space-y-2">
            <h2 className="text-base font-extrabold text-slate-900">
              प्रधान संपादकीय कार्यालय
            </h2>
            <p className="text-sm">
              <strong>पता:</strong> भानपुरा, जिला मंदसौर, मध्य प्रदेश — 458775
            </p>
            <p className="text-sm">
              <strong>देश:</strong> भारत
            </p>
            <p className="text-sm text-slate-500">
              शिकायत निवारण (Grievance): किसी भी सामग्री संबंधी आपत्ति के लिए विषय में
              &quot;Grievance&quot; लिखकर ईमेल करें।
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
