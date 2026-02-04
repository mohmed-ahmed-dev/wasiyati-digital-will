import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import {
  FiShield,
  FiFileText,
  FiUsers,
  FiHeart,
  FiLock,
  FiArrowLeft,
} from "react-icons/fi";

const AboutPage = () => {
  const features = [
    {
      icon: FiFileText,
      title: "توثيق شامل",
      description: "وثّق كل تفاصيل وصيتك من الورثة والديون والأمانات والصدقات الجارية.",
    },
    {
      icon: FiUsers,
      title: "توزيع عادل",
      description: "حدد الورثة والمستفيدين بدقة مع تحديد نسبة كل منهم.",
    },
    {
      icon: FiHeart,
      title: "رسائل شخصية",
      description: "اترك رسائل ووصايا أخلاقية وتربوية لأحبائك.",
    },
    {
      icon: FiLock,
      title: "أمان تام",
      description: "بياناتك مشفرة ومحمية بأعلى معايير الأمان الرقمي.",
    },
    {
      icon: FiShield,
      title: "رمز تحقق",
      description: "كل وصية تحمل رمز QR فريد للتحقق من أصالتها.",
    },
  ];

  return (
    <Layout>
      <div className="min-h-[calc(100vh-200px)]">

        {/* HERO */}
        <section className="relative bg-gradient-to-b from-primary/10 to-background py-8 md:py-16">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-3xl mx-auto"
            >
              <div className="w-24 h-24 bg-primary rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl">
                <span className="text-primary-foreground text-4xl font-bold">و</span>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
                وصيتك الرقمية… أمان بعد رحيلك
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                منصة رقمية موثوقة لإنشاء وحفظ وصيتك الشرعية بسهولة وأمان،
                لتضمن وصول حقوقك ورسائلك لمن تحب.
              </p>
            </motion.div>
          </div>
        </section>

        {/* الرسالة */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="card-elevated p-8 md:p-12 max-w-4xl mx-auto text-center"
            >
              <h2 className="text-3xl font-bold mb-6">رسالتنا</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                نهدف إلى تسهيل كتابة الوصية الشرعية بطريقة رقمية آمنة،
                تحفظ الحقوق وتساعد على نشر ثقافة الاستعداد للآخرة.
              </p>

              <div className="p-6 bg-primary/5 rounded-2xl">
                <p className="text-xl font-medium text-foreground">
                  "ما حق امرئ مسلم له شيء يوصي فيه يبيت ليلتين إلا ووصيته مكتوبة عنده"
                </p>
                <p className="text-muted-foreground mt-2">متفق عليه</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* المميزات */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">مميزات المنصة</h2>
              <p className="text-muted-foreground">كل ما تحتاجه لوصيتك في مكان واحد</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  whileHover={{ y: -8 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="card-elevated p-6 hover:shadow-xl transition-all"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                    <feature.icon className="text-primary" size={24} />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto card-elevated border border-border/50 text-center p-10 md:p-14"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                لا تؤجل وصيتك
              </h2>

              <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
                اكتب وصيتك الآن واحفظ حقوقك وحقوق من تحب بطريقة شرعية وآمنة.
              </p>

              <Link to="/wizard">
                <Button size="lg" className="btn-primary text-lg px-10">
                  ابدأ وصيتك الآن
                  <FiArrowLeft className="mr-2" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>


      </div>
    </Layout>
  );
};

export default AboutPage;
