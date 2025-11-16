import React, { useState, useEffect } from "react";
import {
  Bone,
  Stethoscope,
  Award,
  Calendar,
  Phone,
  MapPin,
  Clock,
  Star,
} from "lucide-react";

export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50"
      dir="rtl"
    >
      {/* Header */}
      <header
        className={`fixed w-full top-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-white shadow-lg" : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-[#028090] p-3 rounded-xl">
                <Bone className="text-white" size={28} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">
                  د. أحمد محمود
                </h1>
                <p className="text-sm text-gray-600">
                  استشاري جراحة العظام والمفاصل
                </p>
              </div>
            </div>
            <button className="bg-[#02c39a] text-white px-6 py-3 rounded-full font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300">
              احجز موعدك الآن
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-5xl font-bold text-gray-800 leading-tight">
                رعاية طبية متميزة
                <span className="block text-transparent bg-clip-text bg-[#02c39a]">
                  لصحة عظامك ومفاصلك
                </span>
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                خبرة تمتد لأكثر من 15 عاماً في علاج أمراض العظام والمفاصل
                باستخدام أحدث التقنيات الطبية العالمية
              </p>
              <div className="flex gap-4 pt-4">
                <button className="bg-[#02c39a] text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                  <Calendar className="inline ml-2" size={20} />
                  احجز استشارة
                </button>
                <button className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-50 transition-all duration-300">
                  <Phone className="inline ml-2" size={20} />
                  اتصل بنا
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-[#f0f3bd] rounded-3xl transform rotate-6"></div>
              <div className="relative bg-white p-8 rounded-3xl shadow-2xl">
                <div className="aspect-square bg-[#f0f3bd] rounded-2xl flex items-center justify-center">
                  <Stethoscope className="text-blue-600" size={120} />
                </div>
                <div className="mt-6 grid grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-blue-50 rounded-xl">
                    <p className="text-3xl font-bold text-blue-600">15+</p>
                    <p className="text-sm text-gray-600">سنة خبرة</p>
                  </div>
                  <div className="text-center p-4 bg-teal-50 rounded-xl">
                    <p className="text-3xl font-bold text-teal-600">5000+</p>
                    <p className="text-sm text-gray-600">عملية ناجحة</p>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-xl">
                    <div className="flex justify-center gap-1">
                      <Star
                        className="text-yellow-400 fill-yellow-400"
                        size={16}
                      />
                      <Star
                        className="text-yellow-400 fill-yellow-400"
                        size={16}
                      />
                      <Star
                        className="text-yellow-400 fill-yellow-400"
                        size={16}
                      />
                      <Star
                        className="text-yellow-400 fill-yellow-400"
                        size={16}
                      />
                      <Star
                        className="text-yellow-400 fill-yellow-400"
                        size={16}
                      />
                    </div>
                    <p className="text-sm text-gray-600 mt-1">تقييم ممتاز</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-gray-800 mb-4">
              خدماتنا الطبية
            </h3>
            <p className="text-xl text-gray-600">
              نقدم مجموعة شاملة من الخدمات الطبية المتخصصة
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "جراحة المفاصل",
                desc: "استبدال وإصلاح المفاصل بأحدث التقنيات",
                icon: "🦴",
                color: "from-blue-500 to-blue-600",
              },
              {
                title: "علاج الكسور",
                desc: "معالجة جميع أنواع الكسور والإصابات",
                icon: "🏥",
                color: "from-teal-500 to-teal-600",
              },
              {
                title: "جراحة العمود الفقري",
                desc: "علاج آلام الظهر والانزلاق الغضروفي",
                icon: "⚕️",
                color: "from-purple-500 to-purple-600",
              },
              {
                title: "الطب الرياضي",
                desc: "علاج إصابات الرياضيين والعودة للنشاط",
                icon: "🏃",
                color: "from-orange-500 to-orange-600",
              },
            ].map((service, idx) => (
              <div
                key={idx}
                className="group bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-gray-100"
              >
                <div
                  className={`bg-gradient-to-br ${service.color} w-16 h-16 rounded-xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  {service.icon}
                </div>
                <h4 className="text-2xl font-bold text-gray-800 mb-3">
                  {service.title}
                </h4>
                <p className="text-gray-600 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20 bg-[#028090] text-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Award className="mb-6" size={60} />
              <h3 className="text-4xl font-bold mb-6">خبرة ومهارة عالية</h3>
              <p className="text-xl leading-relaxed mb-8 text-blue-50">
                حاصل على الزمالة البريطانية في جراحة العظام والمفاصل، مع خبرة
                واسعة في أرقى المستشفيات العالمية. نستخدم أحدث البروتوكولات
                العلاجية لضمان أفضل النتائج لمرضانا.
              </p>
              <ul className="space-y-4">
                {[
                  "استشاري معتمد من الهيئة السعودية للتخصصات الصحية",
                  "عضو الجمعية الدولية لجراحة العظام",
                  "خبرة في جراحات المناظير المتقدمة",
                  "متابعة مستمرة مع أحدث الأبحاث العالمية",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-lg">
                    <div className="bg-white/20 rounded-full p-1">
                      <Star
                        className="text-yellow-300 fill-yellow-300"
                        size={20}
                      />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white/10 backdrop-blur-lg p-8 rounded-3xl border border-white/20">
              <h4 className="text-2xl font-bold mb-6">الشهادات والإنجازات</h4>
              <div className="space-y-4">
                {[
                  { title: "بكالوريوس الطب والجراحة", year: "2005" },
                  { title: "ماجستير جراحة العظام", year: "2010" },
                  { title: "الزمالة البريطانية FRCS", year: "2013" },
                  { title: "دكتوراه في جراحة المفاصل", year: "2016" },
                ].map((cert, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center p-4 bg-white/10 rounded-xl backdrop-blur-sm"
                  >
                    <span className="font-semibold">{cert.title}</span>
                    <span className="bg-white/20 px-4 py-1 rounded-full text-sm">
                      {cert.year}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-gray-800 mb-4">
              تواصل معنا
            </h3>
            <p className="text-xl text-gray-600">
              نحن هنا للإجابة على استفساراتك وحجز موعدك
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                icon: Phone,
                title: "اتصل بنا",
                info: "+966 50 123 4567",
                color: "blue",
              },
              {
                icon: MapPin,
                title: "العنوان",
                info: "الرياض، حي الملقا، شارع العليا",
                color: "teal",
              },
              {
                icon: Clock,
                title: "ساعات العمل",
                info: "السبت - الخميس: 9 ص - 9 م",
                color: "purple",
              },
            ].map((contact, idx) => (
              <div
                key={idx}
                className={`bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border-t-4 border-${contact.color}-600`}
              >
                <contact.icon
                  className={`text-${contact.color}-600 mb-4`}
                  size={40}
                />
                <h4 className="text-xl font-bold text-gray-800 mb-2">
                  {contact.title}
                </h4>
                <p className="text-gray-600">{contact.info}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <button className="bg-[#02c39a] text-white px-12 py-5 rounded-full font-bold text-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
              احجز استشارتك المجانية الآن
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Bone size={32} />
            <h3 className="text-2xl font-bold">د. أحمد محمود</h3>
          </div>
          <p className="text-gray-400 mb-4">استشاري جراحة العظام والمفاصل</p>
          <p className="text-gray-500 text-sm">جميع الحقوق محفوظة © 2025</p>
        </div>
      </footer>
    </div>
  );
}
