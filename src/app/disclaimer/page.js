export const metadata = {
  title: "अस्वीकरण (Disclaimer)",
  description: "सच की राह (sachkiraah.in) का कानूनी अस्वीकरण।",
};

export default function DisclaimerPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-5 leading-relaxed text-slate-700">
        <h1 className="text-3xl font-extrabold text-slate-900 border-b border-slate-200 pb-4">
          अस्वीकरण (Disclaimer)
        </h1>
        <p>
          <strong>सच की राह (sachkiraah.in)</strong> पर प्रकाशित सभी समाचार और जानकारियां सद्भावना और सामान्य सूचना के उद्देश्य से प्रकाशित की जाती हैं। हम जानकारी की पूर्णता, विश्वसनीयता और सटीकता सुनिश्चित करने का हर संभव प्रयास करते हैं, लेकिन किसी भी त्रुटि या चूक के लिए कानूनी रूप से उत्तरदायी नहीं हैं।
        </p>
        <p>
          सरकारी योजनाओं, भर्तियों या वित्तीय विषयों से संबंधित किसी भी निर्णय से पहले पाठकों को संबंधित विभाग की आधिकारिक वेबसाइट से पुष्टि करने की सलाह दी जाती है।
        </p>
      </div>
    </div>
  );
}