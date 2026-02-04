import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import SocialLinks from "@/components/ui/SocialLinks";
import { FiFileText, FiUsers, FiHeart, FiShield, FiArrowLeft } from "react-icons/fi";

const Index = () => {
  const features = [
    {
      icon: FiFileText,
      title: "توثيق الوصية",
      description: "أنشئ وصيتك الرقمية بخطوات بسيطة وواضحة",
    },
    {
      icon: FiUsers,
      title: "توزيع الإرث",
      description: "حدد الورثة والمستفيدين ونسبة كل منهم",
    },
    {
      icon: FiHeart,
      title: "الصدقات الجارية",
      description: "وثّق صدقاتك الجارية ومشاريعك الخيرية",
    },
    {
      icon: FiShield,
      title: "آمن وموثوق",
      description: "بياناتك محمية ومشفرة بأعلى معايير الأمان",
    },
  ];

  const steps = [
    { number: 1, title: "البيانات الشخصية", description: "أدخل معلوماتك الأساسية" },
    { number: 2, title: "الورثة", description: "أضف الورثة والمستفيدين" },
    { number: 3, title: "الديون والأمانات", description: "وثّق التزاماتك المالية" },
    { number: 4, title: "الصدقات", description: "أضف صدقاتك الجارية" },
    { number: 5, title: "الرسائل", description: "اترك رسائل لأحبائك" },
    { number: 6, title: "المعاينة", description: "راجع وحمّل وصيتك" },
  ];

  return (
    <Layout>
      {/* قسم البطل */}
      <section className="relative overflow-hidden islamic-pattern">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="container mx-auto px-4 py-16 md:py-24 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            {/* الشعار */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="w-24 h-24 bg-primary rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg"
            >
              <span className="text-primary-foreground text-5xl font-bold">و</span>
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              وصيتي الرقمية
              <span className="block text-primary mt-2">المنصة الرقمية للأثر</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              منصة آمنة وموثوقة لإنشاء وحفظ الوصايا الرقمية،
              تمكنك من توثيق أمانيك ورسائلك لأحبائك بكل سهولة.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/wizard">
                <Button size="lg" className="btn-primary text-lg px-8">
                  ابدأ وصيتك الآن
                  <FiArrowLeft className="mr-2" />
                </Button>
              </Link>
              <Link to="/about">
                <Button size="lg" variant="outline" className="btn-outline text-lg px-8">
                  تعرف على التطبيق
                </Button>
              </Link>
            </div>

            {/* التواصل الاجتماعي */}
            <div className="mt-12">
              <p className="text-muted-foreground mb-4">تابعنا على</p>
              <div className="flex justify-center">
                <SocialLinks size="md" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* قسم المميزات */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              لماذا وصيتي الرقمية؟
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              نوفر لك أدوات سهلة وآمنة لتوثيق وصيتك بطريقة عصرية
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card-elevated p-6 text-center"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="text-primary" size={28} />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* قسم خطوات الوصية */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              كيف تنشئ وصيتك؟
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              6 خطوات بسيطة لإنشاء وصيتك الرقمية
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-4 p-5 card-elevated"
              >
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-xl flex items-center justify-center font-bold text-xl shrink-0">
                  {step.number}
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">{step.title}</h3>
                  <p className="text-muted-foreground text-sm">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/wizard">
              <Button size="lg" className="btn-primary text-lg px-8">
                ابدأ الآن
                <FiArrowLeft className="mr-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* اقتباس إسلامي */}
      <section className="py-16 bg-primary/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="text-4xl text-primary mb-4">❝</div>
            <p className="text-xl md:text-2xl text-foreground font-medium leading-relaxed mb-4">
              ما حَقُّ امرئٍ مُسلمٍ، له شيءٌ يُوصي فيه، يَبيتُ ليلَتَيْنِ إلَّا ووَصِيَّتُهُ مَكتوبةٌ عندَه
            </p>
            <p className="text-muted-foreground">متفق عليه</p>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
