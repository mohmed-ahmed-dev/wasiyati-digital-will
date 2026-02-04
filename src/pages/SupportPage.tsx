import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import SocialLinks from "@/components/ui/SocialLinks";
import { Button } from "@/components/ui/button";
import { FiHeart, FiMail, FiMessageCircle, FiPhone } from "react-icons/fi";

const SupportPage = () => {
  const handleDonation = () => {
    // سيتم ربطه بنظام التبرعات لاحقاً
    alert("شكراً لدعمك! سيتم تفعيل هذه الخاصية قريباً.");
  };

  return (
    <Layout>
      <div className="min-h-[calc(100vh-200px)]">
        {/* رأس الصفحة */}
        <section className="bg-primary/5 py-16">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-2xl mx-auto"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FiMessageCircle className="text-primary" size={32} />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                الدعم والتواصل
              </h1>
              <p className="text-muted-foreground">
                نحن هنا لمساعدتك. تواصل معنا عبر أي من قنوات التواصل التالية
              </p>
            </motion.div>
          </div>
        </section>

        {/* قنوات التواصل */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              {/* التواصل الاجتماعي */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="card-elevated p-8 mb-8"
              >
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  تابعنا على منصات التواصل
                </h2>
                <p className="text-muted-foreground mb-6">
                  للاستفسار أو الدعم أو متابعة آخر الأخبار
                </p>
                <SocialLinks size="lg" />
              </motion.div>

              {/* طرق التواصل الأخرى */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="card-elevated p-6 text-center"
                >
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <FiMail className="text-primary" size={28} />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">البريد الإلكتروني</h3>
                  <a
                    href="mailto:support@wasiyyati.com"
                    className="text-primary hover:underline"
                  >
                    support@wasiyyati.com
                  </a>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="card-elevated p-6 text-center"
                >
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <FiPhone className="text-primary" size={28} />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">الهاتف</h3>
                  <a
                    href="tel:+966500000000"
                    className="text-primary hover:underline"
                    dir="ltr"
                  >
                    +966 50 000 0000
                  </a>
                </motion.div>
              </div>

              {/* دعم المشروع */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="card-elevated p-8 text-center bg-secondary/5 border-secondary/20"
              >
                <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <FiHeart className="text-secondary" size={32} />
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  ادعم المشروع
                </h2>
                <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
                  ساهم في تطوير هذا المشروع ليصل إلى المزيد من المسلمين حول العالم.
                  دعمك يساعدنا على تحسين الخدمة وإضافة مميزات جديدة.
                </p>
                <Button onClick={handleDonation} className="btn-secondary">
                  <FiHeart className="ml-2" />
                  تبرع للمشروع
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* الأسئلة الشائعة */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold text-foreground mb-4">
                هل تحتاج مساعدة؟
              </h2>
              <p className="text-muted-foreground">
                راجع صفحة الأسئلة الشائعة للإجابة على استفساراتك
              </p>
            </motion.div>

            <div className="max-w-2xl mx-auto space-y-4">
              {[
                {
                  q: "كيف أبدأ في إنشاء وصيتي؟",
                  a: "اضغط على زر 'ابدأ وصيتك الآن' واتبع الخطوات البسيطة لإدخال بياناتك.",
                },
                {
                  q: "هل بياناتي آمنة؟",
                  a: "نعم، جميع بياناتك مشفرة ومحمية بأعلى معايير الأمان.",
                },
                {
                  q: "هل يمكنني تعديل وصيتي لاحقاً؟",
                  a: "بالطبع! يمكنك تعديل وصيتك في أي وقت من لوحة التحكم.",
                },
                {
                  q: "كيف يمكنني طباعة الوصية؟",
                  a: "بعد إنشاء الوصية، يمكنك طباعتها أو تحميلها كملف PDF.",
                },
              ].map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="card-elevated p-5"
                >
                  <h3 className="font-bold text-foreground mb-2">{faq.q}</h3>
                  <p className="text-muted-foreground text-sm">{faq.a}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default SupportPage;
