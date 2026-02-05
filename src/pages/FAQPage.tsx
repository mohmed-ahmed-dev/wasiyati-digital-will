import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { 
  FiHelpCircle, 
  FiArrowLeft, 
  FiSearch,
  FiBook,
  FiShield,
  FiSettings,
  FiDollarSign,
  FiFileText,
  FiMessageCircle
} from "react-icons/fi";

const FAQPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = [
    { id: "general", name: "عام", icon: FiBook, color: "from-blue-500 to-blue-600" },
    { id: "usage", name: "الاستخدام", icon: FiSettings, color: "from-green-500 to-green-600" },
    { id: "security", name: "الأمان", icon: FiShield, color: "from-red-500 to-red-600" },
    { id: "legal", name: "الشرعية", icon: FiFileText, color: "from-purple-500 to-purple-600" },
    { id: "pricing", name: "التكلفة", icon: FiDollarSign, color: "from-amber-500 to-amber-600" },
  ];

  const faqs = [
    {
      category: "general",
      question: "ما هي وصيتي الرقمية؟",
      answer:
        "وصيتي الرقمية هي منصة إلكترونية مجانية تتيح لك إنشاء وحفظ وصيتك الشرعية بطريقة سهلة وآمنة ومتوافقة مع أحكام الشريعة الإسلامية. تُمكّنك المنصة من توثيق الورثة الشرعيين، وتسجيل الديون والأمانات، وتحديد الصدقات الجارية، بالإضافة إلى ترك رسائل شخصية قيّمة لأحبائك. الهدف هو تسهيل عملية كتابة الوصية وجعلها متاحة للجميع.",
      tags: ["تعريف", "منصة", "وصية"]
    },
    {
      category: "general",
      question: "لماذا أحتاج إلى وصية رقمية؟",
      answer:
        "الوصية من السنن المؤكدة في الإسلام، وقد حث النبي ﷺ على كتابتها. الوصية الرقمية تساعدك على: (1) حفظ حقوقك وحقوق الورثة، (2) تجنب النزاعات العائلية، (3) توثيق الديون والأمانات، (4) الاستمرار في العمل الصالح بعد الموت عبر الصدقات الجارية، (5) ترك رسائل نصح وإرشاد لأبنائك وأحبائك.",
      tags: ["أهمية", "فوائد", "حديث"]
    },
    {
      category: "usage",
      question: "كيف أبدأ في إنشاء وصيتي؟",
      answer:
        "إنشاء الوصية بسيط ويتم في 6 خطوات: (1) سجل دخولك أو أنشئ حساب جديد، (2) أدخل بياناتك الشخصية الأساسية، (3) أضف الورثة الشرعيين ونسبة كل منهم، (4) وثّق الديون والأمانات التي عليك أو لك، (5) حدد الصدقات الجارية والمشاريع الخيرية، (6) اكتب رسائلك الشخصية. بعد ذلك يمكنك معاينة الوصية وتحميلها كـ PDF.",
      tags: ["بداية", "خطوات", "تعليمات"]
    },
    {
      category: "usage",
      question: "هل يمكنني تعديل وصيتي بعد إنشائها؟",
      answer:
        "نعم، يمكنك تعديل وصيتك في أي وقت من خلال لوحة التحكم الخاصة بك. يُنصح بمراجعة وتحديث وصيتك بشكل دوري (كل 6 أشهر أو سنة) أو عند حدوث تغييرات مهمة في حياتك مثل: الزواج، الإنجاب، شراء ممتلكات جديدة، أو تغير الظروف المالية. كل تعديل يتم حفظه بتاريخ ووقت محدد.",
      tags: ["تعديل", "تحديث", "تغيير"]
    },
    {
      category: "usage",
      question: "كيف يمكنني طباعة أو تحميل الوصية؟",
      answer:
        "بعد إنشاء وصيتك ومراجعتها، انتقل إلى صفحة المعاينة حيث ستجد خيارين: (1) تحميل كـ PDF: يتم إنشاء ملف PDF احترافي يحتوي على جميع تفاصيل وصيتك مع رمز QR للتحقق، (2) طباعة مباشرة: يمكنك طباعة الوصية مباشرة من المتصفح. ننصحك بحفظ نسخة رقمية ونسخة ورقية في مكان آمن.",
      tags: ["طباعة", "تحميل", "PDF"]
    },
    {
      category: "usage",
      question: "هل يمكنني إضافة مرفقات أو وثائق؟",
      answer:
        "حالياً، النسخة الأساسية تدعم إدخال المعلومات النصية. نعمل على إضافة ميزة رفع المستندات في التحديثات القادمة، مما سيتيح لك إرفاق: صور الممتلكات، نسخ من العقود، صور الوثائق الرسمية، وغيرها. يمكنك حالياً ذكر مواقع هذه الوثائق في حقل الملاحظات.",
      tags: ["مرفقات", "وثائق", "ملفات"]
    },
    {
      category: "security",
      question: "هل بياناتي آمنة؟",
      answer:
        "أمان بياناتك هو أولويتنا القصوى. نستخدم: (1) تشفير SSL/TLS لجميع البيانات المنقولة، (2) تشفير قاعدة البيانات، (3) المصادقة الثنائية (2FA) اختيارية، (4) نسخ احتياطية يومية، (5) عدم مشاركة بياناتك مع أي طرف ثالث. بياناتك مخزنة على خوادم آمنة ولا يمكن الوصول إليها إلا من خلال حسابك المحمي.",
      tags: ["أمان", "حماية", "تشفير", "خصوصية"]
    },
    {
      category: "security",
      question: "من يمكنه الوصول إلى وصيتي؟",
      answer:
        "وصيتك خاصة بك تماماً. لا يمكن لأي شخص الوصول إليها إلا أنت من خلال حسابك المحمي بكلمة مرور. يمكنك اختيار مشاركة نسخة PDF من وصيتك مع: محامٍ، وصي موثوق، أو أفراد عائلتك. ننصح بإعلام شخص موثوق بمكان وجود نسخة الوصية دون إعطائه الوصول لحسابك.",
      tags: ["وصول", "مشاركة", "خصوصية"]
    },
    {
      category: "security",
      question: "ماذا يحدث لحسابي إذا توفيت؟",
      answer:
        "نوفر ميزة 'الوصي الرقمي' (قريباً) التي تتيح لك تعيين شخص موثوق يمكنه الوصول لحسابك بعد فترة من عدم النشاط. حالياً، ننصحك بـ: (1) حفظ نسخة PDF من وصيتك في مكان آمن، (2) إعلام شخص موثوق بمعلومات حسابك (في مظروف مختوم)، (3) تحديث الوصية دورياً.",
      tags: ["وفاة", "حساب", "وصي"]
    },
    {
      category: "security",
      question: "ما هو رمز QR الموجود في الوصية؟",
      answer:
        "رمز QR هو رمز فريد ومشفر يُنشأ لكل وصية ويحتوي على: (1) معرّف الوصية الفريد، (2) تاريخ الإنشاء والتعديل الأخير، (3) توقيع رقمي للتحقق من الأصالة. يمكن لأي شخص مسح الرمز للتحقق من أن الوصية صادرة من منصتنا ولم يتم التلاعب بها. هذا يضمن مصداقية الوصية.",
      tags: ["QR", "رمز", "تحقق", "توثيق"]
    },
    {
      category: "legal",
      question: "هل الوصية الرقمية معتبرة شرعاً؟",
      answer:
        "الوصية الرقمية هي وسيلة حديثة لتوثيق رغباتك وفق أحكام الشريعة الإسلامية. المنصة مصممة لتكون متوافقة مع الأحكام الشرعية (عدم تجاوز الثلث، لا وصية لوارث، إلخ). مع ذلك، ننصح بـ: (1) مراجعة عالم شرعي موثوق للتأكد من صحة الوصية، (2) توثيقها رسمياً حسب قوانين بلدك، (3) إشهاد شهود عدول عليها.",
      tags: ["شرعية", "إسلامية", "فتوى", "أحكام"]
    },
    {
      category: "legal",
      question: "ما هي حدود الوصية شرعاً؟",
      answer:
        "الوصية في الإسلام لها ضوابط شرعية واضحة: (1) لا تتجاوز ثلث المال (الثلثان للورثة)، (2) لا تكون لوارث إلا بإذن باقي الورثة، (3) تُسدد الديون قبل تنفيذ الوصية، (4) يُستحب أن تكون في أعمال البر والخير، (5) يجب أن تكون الوصية واضحة لا لبس فيها. المنصة تنبهك لهذه الحدود.",
      tags: ["حدود", "ثلث", "ضوابط", "شروط"]
    },
    {
      category: "legal",
      question: "هل يجب توثيق الوصية رسمياً؟",
      answer:
        "التوثيق الرسمي يختلف حسب قوانين كل دولة. في معظم الدول العربية، يُنصح بـ: (1) توثيق الوصية لدى كاتب العدل أو المحكمة الشرعية، (2) الإشهاد عليها بشاهدين عدلين، (3) حفظ نسخة في السجلات الرسمية. الوصية الرقمية تسهل عليك إعداد مسودة احترافية يمكن تقديمها للتوثيق الرسمي.",
      tags: ["توثيق", "رسمي", "قانوني", "كاتب عدل"]
    },
    {
      category: "legal",
      question: "هل يمكن الطعن في الوصية الرقمية؟",
      answer:
        "كأي وصية، يمكن الطعن فيها إذا: (1) خالفت الأحكام الشرعية، (2) تجاوزت الثلث، (3) كانت تحت إكراه، (4) كان الموصي غير أهل للوصية. لتقليل فرص الطعن: وثّق الوصية رسمياً، اطلب مشورة شرعية، أشهد عليها شهوداً، وتأكد من توافقها مع الشريعة.",
      tags: ["طعن", "نزاع", "قانوني"]
    },
    {
      category: "pricing",
      question: "هل الخدمة مجانية؟",
      answer:
        "نعم، الخدمة الأساسية مجانية بالكامل ولن نفرض أي رسوم على الميزات الأساسية. نسعى لتوفير هذه الخدمة كصدقة جارية للمسلمين. قد نضيف ميزات متقدمة اختيارية مدفوعة مستقبلاً (مثل التخزين السحابي المتقدم، الاستشارات الشرعية، التوثيق الرقمي) لكن الخدمة الأساسية ستبقى مجانية دائماً.",
      tags: ["مجاني", "تكلفة", "رسوم", "اشتراك"]
    },
    {
      category: "pricing",
      question: "كيف يمكنني دعم المشروع؟",
      answer:
        "شكراً لاهتمامك بدعم المشروع! يمكنك المساهمة من خلال: (1) التبرع المالي عبر صفحة الدعم، (2) نشر المنصة بين معارفك، (3) الدعاء لنا وللمسلمين، (4) المساهمة في التطوير إذا كنت مبرمجاً، (5) تقديم الاقتراحات والتحسينات. كل دعم يساهم في وصول الخدمة لمزيد من المسلمين.",
      tags: ["دعم", "تبرع", "مساهمة", "صدقة"]
    },
    {
      category: "pricing",
      question: "هل يوجد حد لعدد الوصايا التي يمكنني إنشاؤها؟",
      answer:
        "لا، يمكنك إنشاء وصايا متعددة (للتحديث، أو لظروف مختلفة) دون أي حد. كل وصية تُحفظ بتاريخها ويمكنك الوصول لجميع النسخ. ننصح بالاحتفاظ بوصية واحدة محدّثة فقط لتجنب الالتباس، مع أرشفة النسخ القديمة للرجوع إليها عند الحاجة.",
      tags: ["عدد", "وصايا", "متعددة"]
    },
    {
      category: "general",
      question: "ما الفرق بين الوصية والميراث؟",
      answer:
        "الميراث: توزيع التركة على الورثة الشرعيين حسب الأنصبة المحددة في القرآن (الأبناء، الزوج/ة، الوالدان، إلخ). الوصية: توجيه جزء من المال (لا يتجاوز الثلث) لأغراض معينة كالصدقات أو أشخاص غير الورثة. الديون تُسدد أولاً، ثم الوصية (من الثلث)، ثم يُقسم الباقي (الثلثان) كميراث.",
      tags: ["ميراث", "فرق", "توزيع"]
    },
    {
      category: "general",
      question: "كيف أتواصل معكم للدعم أو الاستفسار؟",
      answer:
        "يمكنك التواصل معنا عبر عدة قنوات: (1) صفحة الدعم والتواصل في الموقع، (2) البريد الإلكتروني: mohmedkk04@gmail.com، (3) حساباتنا على وسائل التواصل الاجتماعي (تويتر، فيسبوك، إنستغرام)، (4) نموذج الاتصال في الموقع. نرد على جميع الاستفسارات خلال 24-48 ساعة.",
      tags: ["تواصل", "دعم", "مساعدة", "استفسار"]
    },
  ];

  // Filter FAQs based on search and category
  const filteredFaqs = faqs.filter(faq => {
    const matchesSearch = searchQuery === "" || 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.tags.some(tag => tag.includes(searchQuery));
    
    const matchesCategory = selectedCategory === null || faq.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <Layout>
      <div className="min-h-[calc(100vh-200px)]">
        {/* رأس الصفحة */}
        <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-primary/5 to-background py-20">
          <div className="absolute inset-0 islamic-pattern opacity-30" />
          <div className="container mx-auto px-4 relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-3xl mx-auto"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/80 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <FiHelpCircle className="text-white" size={40} />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                الأسئلة الشائعة
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8">
                إجابات شاملة على أكثر الأسئلة شيوعاً حول منصة وصيتي الرقمية
              </p>

              {/* شريط البحث */}
              <div className="max-w-xl mx-auto">
                <div className="relative">
                  <FiSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                  <Input
                    type="text"
                    placeholder="ابحث في الأسئلة..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pr-12 py-6 text-lg rounded-xl"
                  />
                </div>
                {searchQuery && (
                  <p className="text-sm text-muted-foreground mt-2">
                    {filteredFaqs.length} نتيجة
                  </p>
                )}
              </div>
            </motion.div>
          </div>
        </section>

        {/* التصنيفات */}
        <section className="py-8 bg-muted/30 border-y border-border">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-3">
              <button
                onClick={() => setSelectedCategory(null)}
                className={`px-6 py-3 rounded-xl font-medium transition-all ${
                  selectedCategory === null
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                الكل ({faqs.length})
              </button>
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
                    selectedCategory === category.id
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <category.icon size={18} />
                  {category.name}
                  <span className="text-xs opacity-70">
                    ({faqs.filter(f => f.category === category.id).length})
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* الأسئلة */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <AnimatePresence mode="wait">
                {filteredFaqs.length > 0 ? (
                  <motion.div
                    key="faqs-list"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <Accordion type="single" collapsible className="space-y-4">
                      {filteredFaqs.map((faq, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05 }}
                        >
                          <AccordionItem
                            value={`item-${index}`}
                            className="card-elevated px-6 md:px-8 border-0 overflow-hidden"
                          >
                            <AccordionTrigger className="text-right font-bold text-foreground hover:no-underline py-6 text-lg">
                              <div className="flex items-start gap-4 w-full">
                                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center shrink-0 mt-1">
                                  <FiMessageCircle className="text-primary" size={16} />
                                </div>
                                <span className="flex-1 text-right">{faq.question}</span>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="text-muted-foreground pb-6 leading-relaxed text-base pr-12">
                              {faq.answer}
                              
                              {/* Tags */}
                              <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border">
                                {faq.tags.map((tag, i) => (
                                  <span
                                    key={i}
                                    className="px-3 py-1 bg-primary/5 text-primary text-xs rounded-full"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </AccordionContent>
                          </AccordionItem>
                        </motion.div>
                      ))}
                    </Accordion>
                  </motion.div>
                ) : (
                  <motion.div
                    key="no-results"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="text-center py-16"
                  >
                    <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                      <FiSearch className="text-muted-foreground" size={40} />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">
                      لا توجد نتائج
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      لم نجد أي أسئلة تطابق بحثك "{searchQuery}"
                    </p>
                    <Button
                      onClick={() => {
                        setSearchQuery("");
                        setSelectedCategory(null);
                      }}
                      variant="outline"
                    >
                      إعادة تعيين البحث
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* إحصائيات مفيدة */}
              {filteredFaqs.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
                >
                  <div className="card-elevated p-6 text-center">
                    <div className="text-3xl font-bold text-primary mb-2">
                      {faqs.length}
                    </div>
                    <p className="text-sm text-muted-foreground">سؤال وجواب</p>
                  </div>
                  <div className="card-elevated p-6 text-center">
                    <div className="text-3xl font-bold text-primary mb-2">
                      {categories.length}
                    </div>
                    <p className="text-sm text-muted-foreground">تصنيف</p>
                  </div>
                  <div className="card-elevated p-6 text-center">
                    <div className="text-3xl font-bold text-primary mb-2">
                      24-48
                    </div>
                    <p className="text-sm text-muted-foreground">ساعة وقت الرد</p>
                  </div>
                </motion.div>
              )}

              {/* دعوة للعمل */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="mt-16 p-8 md:p-12 bg-gradient-to-br from-primary/10 via-primary/5 to-primary/10 rounded-3xl border border-primary/20"
              >
                <div className="text-center max-w-2xl mx-auto">
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                    لم تجد إجابة لسؤالك؟
                  </h2>
                  <p className="text-lg text-muted-foreground mb-8">
                    فريق الدعم لدينا مستعد للإجابة على جميع استفساراتك وتقديم المساعدة
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/support">
                      <Button variant="outline" size="lg" className="btn-outline px-8">
                        <FiMessageCircle className="ml-2" />
                        تواصل معنا
                      </Button>
                    </Link>
                    <Link to="/wizard">
                      <Button size="lg" className="btn-primary px-8">
                        ابدأ وصيتك الآن
                        <FiArrowLeft className="mr-2" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>

              {/* روابط مفيدة */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                <Link to="/guidance" className="card-elevated p-6 hover:shadow-lg transition-shadow group">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-50 dark:bg-blue-950/20 rounded-xl flex items-center justify-center shrink-0">
                      <FiBook className="text-blue-500" size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                        إرشادات ونصائح
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        تعرف على الأحكام الشرعية والنصائح العملية لكتابة وصيتك
                      </p>
                    </div>
                  </div>
                </Link>

                <Link to="/about" className="card-elevated p-6 hover:shadow-lg transition-shadow group">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-purple-50 dark:bg-purple-950/20 rounded-xl flex items-center justify-center shrink-0">
                      <FiFileText className="text-purple-500" size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                        عن المنصة
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        اعرف المزيد عن رسالتنا وأهدافنا ورؤيتنا للمستقبل
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default FAQPage;