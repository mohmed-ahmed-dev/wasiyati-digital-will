import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import SocialLinks from "@/components/ui/SocialLinks";
import { FiFileText, FiUsers, FiHeart, FiShield, FiArrowLeft, FiCheck, FiLock, FiDownload } from "react-icons/fi";

const Index = () => {
  const features = [
    {
      icon: FiFileText,
      title: "توثيق الوصية",
      description: "أنشئ وصيتك الرقمية بخطوات بسيطة وواضحة وفق الشريعة الإسلامية",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: FiUsers,
      title: "توزيع الإرث",
      description: "حدد الورثة والمستفيدين ونسبة كل منهم بدقة ووضوح تام",
      color: "from-green-500 to-green-600",
    },
    {
      icon: FiHeart,
      title: "الصدقات الجارية",
      description: "وثّق صدقاتك الجارية ومشاريعك الخيرية التي تستمر بعد وفاتك",
      color: "from-rose-500 to-rose-600",
    },
    {
      icon: FiShield,
      title: "آمن وموثوق",
      description: "بياناتك محمية ومشفرة بأعلى معايير الأمان العالمية",
      color: "from-purple-500 to-purple-600",
    },
  ];

  const steps = [
    { 
      number: 1, 
      title: "البيانات الشخصية", 
      description: "أدخل معلوماتك الأساسية واسم الموصي",
      icon: FiFileText,
    },
    { 
      number: 2, 
      title: "الورثة والمستفيدين", 
      description: "حدد الورثة الشرعيين والمستفيدين من الوصية",
      icon: FiUsers,
    },
    { 
      number: 3, 
      title: "الديون والأمانات", 
      description: "وثّق التزاماتك المالية والأمانات لدى الغير",
      icon: FiCheck,
    },
    { 
      number: 4, 
      title: "الصدقات الجارية", 
      description: "سجّل صدقاتك ومشاريعك الخيرية المستمرة",
      icon: FiHeart,
    },
    { 
      number: 5, 
      title: "الرسائل الشخصية", 
      description: "اترك رسائل قيّمة ونصائح لأحبائك وأهلك",
      icon: FiFileText,
    },
    { 
      number: 6, 
      title: "المراجعة والتحميل", 
      description: "راجع وصيتك وحمّلها بصيغة PDF آمنة",
      icon: FiDownload,
    },
  ];

  const benefits = [
    { text: "سهولة الاستخدام", icon: FiCheck },
    { text: "مجاني بالكامل", icon: FiCheck },
    { text: "حماية البيانات", icon: FiLock },
    { text: "متوافق مع الشريعة", icon: FiCheck },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <Layout>
      {/* قسم البطل المحسّن */}
      <section className="relative overflow-hidden islamic-pattern">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-primary/5 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent" />
        
        <div className="container mx-auto px-4 py-8 md:py-16 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-center max-w-4xl mx-auto"
          >
          

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 leading-tight"
            >
              وصيتي الرقمية
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary mb-6"
            >
              المنصة الرقمية للأثر الباقي
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-3xl mx-auto"
            >
              منصة آمنة وموثوقة لإنشاء وحفظ الوصايا الرقمية وفق الشريعة الإسلامية،
              تمكنك من توثيق أمانيك ورسائلك لأحبائك بكل سهولة ويسر، واترك أثراً طيباً يبقى بعدك.
            </motion.p>

            {/* المميزات السريعة */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap justify-center gap-4 mb-10"
            >
              {benefits.map((benefit, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-2 bg-background/80 backdrop-blur-sm px-4 py-2 rounded-full border border-primary/20"
                >
                  <benefit.icon className="text-primary" size={16} />
                  <span className="text-sm font-medium text-foreground">{benefit.text}</span>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link to="/wizard">
                <Button size="lg" className="btn-primary text-lg px-10 py-6 shadow-lg hover:shadow-xl transition-shadow">
                  ابدأ وصيتك الآن
                  <FiArrowLeft className="mr-2" size={20} />
                </Button>
              </Link>
              <Link to="/about">
                <Button size="lg" variant="outline" className="btn-outline text-lg px-10 py-6">
                  تعرف على المنصة
                </Button>
              </Link>
            </motion.div>

            {/* التواصل الاجتماعي */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-14"
            >
              <p className="text-muted-foreground mb-4 font-medium">تابعنا وشارك الخير</p>
              <div className="flex justify-center">
                <SocialLinks size="md" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* قسم المميزات المحسّن */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-muted/30 to-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              لماذا تختار وصيتي الرقمية؟
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              نوفر لك أدوات سهلة وآمنة لتوثيق وصيتك بطريقة عصرية متوافقة مع الشريعة الإسلامية
            </p>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="card-elevated p-8 text-center group cursor-pointer"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-shadow`}>
                  <feature.icon className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* قسم خطوات الوصية المحسّن */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              كيف تنشئ وصيتك الرقمية؟
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              ست خطوات بسيطة وواضحة لإنشاء وصيتك الرقمية الكاملة
            </p>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
          >
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                variants={itemVariants}
                whileHover={{ scale: 1.03, transition: { duration: 0.3 } }}
                className="flex gap-5 p-7 card-elevated group cursor-pointer"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground rounded-2xl flex items-center justify-center font-bold text-2xl shrink-0 shadow-md group-hover:shadow-lg transition-shadow">
                  {step.number}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-foreground mb-2">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-center mt-16"
          >
            <Link to="/wizard">
              <Button size="lg" className="btn-primary text-xl px-12 py-7 shadow-lg hover:shadow-xl transition-shadow">
                ابدأ رحلتك الآن
                <FiArrowLeft className="mr-2" size={22} />
              </Button>
            </Link>
            <p className="text-muted-foreground mt-4 text-sm">
              لا يستغرق الأمر أكثر من 10 دقائق
            </p>
          </motion.div>
        </div>
      </section>

      {/* اقتباس إسلامي محسّن */}
      <section className="py-20 md:py-24 bg-gradient-to-br from-primary/10 via-primary/5 to-primary/10 relative overflow-hidden">
        <div className="absolute inset-0 islamic-pattern opacity-30" />
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="text-6xl text-primary mb-6 font-serif">❝</div>
            <p className="text-2xl md:text-3xl text-foreground font-medium leading-relaxed mb-6 px-4">
              ما حَقُّ امرئٍ مُسلمٍ، له شيءٌ يُوصي فيه، يَبيتُ ليلَتَيْنِ إلَّا ووَصِيَّتُهُ مَكتوبةٌ عندَه
            </p>
            <div className="inline-block bg-primary/10 px-6 py-3 rounded-full">
              <p className="text-primary font-semibold">رواه البخاري ومسلم</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* قسم دعوة للعمل النهائي */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              لا تؤجل وصيتك
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              ابدأ الآن في توثيق وصيتك وأمانيك، واترك أثراً طيباً يبقى بعدك
            </p>
            <Link to="/wizard">
              <Button size="lg" className="btn-primary text-lg px-10 py-6 shadow-lg">
                ابدأ مجاناً الآن
                <FiArrowLeft className="mr-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;