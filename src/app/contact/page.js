export const metadata = {
  title: "संपर्क करें (Contact Us)",
  description: "सच की राह संपादकीय टीम से संपर्क करने के लिए ईमेल और विवरण।",
};

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-5 leading-relaxed text-slate-700">
        <h1 className="text-3xl font-extrabold text-slate-900 border-b border-slate-200 pb-4">
          संपर्क करें (Contact Us)
        </h1>
        <p>
          यदि आपके पास कोई समाचार सुझाव (News Tip), प्रेस विज्ञप्ति, विज्ञापन संबंधी पूछताछ या किसी खबर में सुधार के लिए प्रतिक्रिया है, तो आप हमसे सीधे संपर्क कर सकते हैं:
        </p>
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2 text-sm">
          <p><strong>संपादकीय कार्यालय:</strong> भानपुरा, जिला मंदसौर, मध्य प्रदेश (भारत)</p>
          <p><strong>ईमेल (Editorial & Support):</strong> contact@sachkiraah.in</p>
          <p><strong>वेबसाइट:</strong> https://sachkiraah.in</p>
        </div>
      </div>
    </div>
  );
}