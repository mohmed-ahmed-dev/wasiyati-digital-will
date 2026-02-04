import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import { 
  FiBookOpen, 
  FiHeart, 
  FiUsers, 
  FiFileText, 
  FiAlertCircle,
  FiCheckCircle,
  FiMessageSquare,
  FiStar
} from "react-icons/fi";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const GuidancePage = () => {
  const hadiths = [
    {
      id: 1,
      text: "ما حَقُّ امرئٍ مُسلمٍ، له شيءٌ يُوصي فيه، يَبيتُ ليلَتَيْنِ إلَّا ووَصِيَّتُهُ مَكتوبةٌ عندَه",
      source: "متفق عليه",
      explanation: "يحث الحديث على أهمية كتابة الوصية وعدم التأخير فيها"
    },
    {
      id: 2,
      text: "إذا مات الإنسان انقطع عمله إلا من ثلاث: صدقة جارية، أو علم ينتفع به، أو ولد صالح يدعو له",
      source: "رواه مسلم",
      explanation: "الأعمال التي تبقى للإنسان بعد موته وتستمر في ميزان حسناته"
    },
    {
      id: 3,
      text: "إن الله تصدق عليكم عند وفاتكم بثلث أموالكم زيادة في أعمالكم",
      source: "رواه ابن ماجه",
      explanation: "الوصية فرصة لزيادة الأجر والثواب بعد الموت"
    }
  ];

  const wasiyyaRules = [
    {
      id: 1,
      title: "الثلث فقط",
      description: "لا يجوز الوصية بأكثر من ثلث المال، والثلثان يذهبان للورثة الشرعيين",
      icon: FiAlertCircle,
      color: "text-red-500",
      bgColor: "bg-red-50"
    },
    {
      id: 2,
      title: "لا وصية لوارث",
      description: "لا يجوز الوصية لمن يرث بالفعل إلا إذا أجاز باقي الورثة ذلك بعد الوفاة",
      icon: FiUsers,
      color: "text-orange-500",
      bgColor: "bg-orange-50"
    },
    {
      id: 3,
      title: "سداد الديون أولاً",
      description: "يجب سداد جميع الديون والحقوق قبل تنفيذ الوصية وتوزيع الميراث",
      icon: FiCheckCircle,
      color: "text-blue-500",
      bgColor: "bg-blue-50"
    },
    {
      id: 4,
      title: "الوصية لله",
      description: "يُستحب أن تكون الوصية في أعمال البر والخير والصدقات الجارية",
      icon: FiHeart,
      color: "text-green-500",
      bgColor: "bg-green-50"
    }
  ];

  const charityTypes = [
    {
      title: "بناء المساجد",
      description: "المساهمة في بناء أو صيانة المساجد من الصدقات الجارية العظيمة",
      icon: "🕌"
    },
    {
      title: "حفر الآبار",
      description: "حفر الآبار وتوفير المياه للناس من أعظم الصدقات الجارية",
      icon: "💧"
    },
    {
      title: "كفالة الأيتام",
      description: "كفالة اليتيم والإنفاق على تعليمه ورعايته من أفضل الأعمال",
      icon: "👨‍👦"
    },
    {
      title: "طباعة المصاحف",
      description: "طباعة وتوزيع المصاحف والكتب النافعة",
      icon: "📖"
    },
    {
      title: "الأوقاف الخيرية",
      description: "إنشاء أوقاف خيرية تستمر في نفع الناس",
      icon: "🏛️"
    },
    {
      title: "العلم النافع",
      description: "دعم طلبة العلم والمؤسسات التعليمية",
      icon: "🎓"
    }
  ];

  const messagesAdvice = [
    {
      title: "رسالة للأبناء",
      content: "اتركوا لأبنائكم نصائح قيّمة ووصايا تنفعهم في دينهم ودنياهم",
      icon: FiMessageSquare
    },
    {
      title: "رسالة للزوجة/الزوج",
      content: "عبّروا عن مشاعركم وامتنانكم لشريك حياتكم",
      icon: FiHeart
    },
    {
      title: "رسالة للأقارب",
      content: "حثّوا على صلة الرحم والتواصل بين الأقارب",
      icon: FiUsers
    },
    {
      title: "نصائح عامة",
      content: "اتركوا نصائح عامة عن الحياة والدين والأخلاق",
      icon: FiStar
    }
  ];

  const heirsGuidance = [
    {
      title: "تحديد الورثة بدقة",
      description: "اذكر جميع الورثة الشرعيين بأسمائهم وصلة القرابة بهم"
    },
    {
      title: "الأموال والممتلكات",
      description: "حدد جميع أموالك وممتلكاتك وحساباتك البنكية بوضوح"
    },
    {
      title: "التوثيق الرسمي",
      description: "يُفضل توثيق الوصية رسمياً لدى الجهات المختصة"
    },
    {
      title: "الشهود",
      description: "أشهد على وصيتك شهوداً عدول من المسلمين"
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-primary/5 to-background py-16 md:py-20">
        <div className="absolute inset-0 islamic-pattern opacity-30" />
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/80 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
              <FiBookOpen className="text-white text-4xl" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              إرشادات ونصائح الوصية
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              دليلك الشامل لكتابة وصية شرعية صحيحة تحفظ حقوقك وحقوق ورثتك
            </p>
          </motion.div>
        </div>
      </section>

      {/* الأحاديث النبوية */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              أحاديث نبوية عن الوصية
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              توجيهات نبوية كريمة عن أهمية الوصية والأعمال الباقية
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {hadiths.map((hadith, index) => (
              <motion.div
                key={hadith.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card-elevated p-6 bg-gradient-to-br from-card to-muted/30"
              >
                <div className="text-4xl text-primary mb-4">❝</div>
                <p className="text-foreground leading-relaxed mb-4 text-lg font-medium">
                  {hadith.text}
                </p>
                <div className="inline-block bg-primary/10 px-4 py-2 rounded-full mb-4">
                  <p className="text-sm text-primary font-semibold">{hadith.source}</p>
                </div>
                <p className="text-sm text-muted-foreground border-t border-border pt-4">
                  💡 {hadith.explanation}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* شروط وأحكام الوصية */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              شروط وأحكام الوصية الشرعية
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              القواعد الشرعية الأساسية لكتابة وصية صحيحة
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {wasiyyaRules.map((rule, index) => (
              <motion.div
                key={rule.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card-elevated p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex gap-4">
                  <div className={`w-14 h-14 ${rule.bgColor} rounded-2xl flex items-center justify-center shrink-0`}>
                    <rule.icon className={`${rule.color} text-2xl`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {rule.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {rule.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-10 max-w-3xl mx-auto bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-2xl p-6"
          >
            <div className="flex gap-3">
              <FiAlertCircle className="text-amber-500 text-2xl shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-foreground mb-2">ملاحظة هامة</h4>
                <p className="text-muted-foreground leading-relaxed">
                  يُنصح بمراجعة عالم شرعي موثوق أو مختص في الفقه للتأكد من صحة الوصية شرعاً،
                  خاصة في الحالات المعقدة أو عند وجود تركة كبيرة أو ورثة متعددين.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* الصدقات الجارية */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              أمثلة على الصدقات الجارية
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              أعمال خيرية يستمر ثوابها بعد الموت وتنفع صاحبها في قبره
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {charityTypes.map((charity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card-elevated p-6 text-center group hover:shadow-lg transition-all"
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                  {charity.icon}
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">
                  {charity.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {charity.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* الرسائل والوصايا */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              الرسائل والوصايا للأحباب
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              اترك رسائل قيّمة تنفع من بعدك وتكون ذكرى طيبة
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {messagesAdvice.map((advice, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card-elevated p-6 flex gap-4 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <advice.icon className="text-primary text-xl" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {advice.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {advice.content}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* إرشادات للورثة */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              نصائح لكتابة وصية واضحة
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              خطوات مهمة لضمان تنفيذ وصيتك بالشكل الصحيح
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-4">
            {heirsGuidance.map((guide, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card-elevated p-5 flex items-start gap-4"
              >
                <div className="w-10 h-10 bg-primary text-primary-foreground rounded-xl flex items-center justify-center font-bold shrink-0">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-foreground mb-1">
                    {guide.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {guide.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-primary/10 via-primary/5 to-primary/10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              ابدأ بكتابة وصيتك الآن
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              استفد من هذه الإرشادات وابدأ في توثيق وصيتك الرقمية بكل سهولة
            </p>
            <Link to="/wizard">
              <Button size="lg" className="btn-primary text-lg px-10 py-6 shadow-lg">
                <FiFileText className="ml-2" size={20} />
                ابدأ وصيتك الآن
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default GuidancePage;