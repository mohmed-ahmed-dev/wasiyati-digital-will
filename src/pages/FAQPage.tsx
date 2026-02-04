import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FiHelpCircle, FiArrowLeft } from "react-icons/fi";

const FAQPage = () => {
  const faqs = [
    {
      question: "ما هي وصيتي الرقمية؟",
      answer:
        "وصيتي الرقمية هي منصة إلكترونية تتيح لك إنشاء وحفظ وصيتك الشرعية بطريقة سهلة وآمنة. تُمكّنك من توثيق الورثة، والديون، والأمانات، والصدقات الجارية، بالإضافة إلى ترك رسائل شخصية لأحبائك.",
    },
    {
      question: "كيف أبدأ في إنشاء وصيتي؟",
      answer:
        "يمكنك البدء بالضغط على زر 'ابدأ وصيتك الآن' في الصفحة الرئيسية، ثم اتباع الخطوات الست البسيطة لإدخال بياناتك الشخصية، وتحديد الورثة، وتوثيق الديون والأمانات، وإضافة الصدقات الجارية، وكتابة رسائلك الشخصية.",
    },
    {
      question: "هل بياناتي آمنة؟",
      answer:
        "نعم، نحرص على حماية بياناتك بأعلى معايير الأمان الرقمي. جميع البيانات مشفرة ومخزنة بشكل آمن، ولا يمكن لأي طرف الوصول إليها دون إذنك.",
    },
    {
      question: "هل يمكنني تعديل وصيتي بعد إنشائها؟",
      answer:
        "نعم، يمكنك تعديل وصيتك في أي وقت من خلال لوحة التحكم. ننصحك بمراجعة وصيتك وتحديثها بشكل دوري لضمان أنها تعكس رغباتك الحالية.",
    },
    {
      question: "كيف يمكنني طباعة أو تحميل الوصية؟",
      answer:
        "بعد إنشاء وصيتك، يمكنك معاينتها وتحميلها كملف PDF أو طباعتها مباشرة من صفحة المعاينة أو من لوحة التحكم.",
    },
    {
      question: "ما هو رمز QR الموجود في الوصية؟",
      answer:
        "رمز QR هو رمز فريد لكل وصية يُستخدم للتحقق من أصالتها. يمكن لأي شخص مسح الرمز للتحقق من أن الوصية صادرة من منصتنا.",
    },
    {
      question: "هل الخدمة مجانية؟",
      answer:
        "نعم، الخدمة الأساسية مجانية بالكامل. نسعى لتوفير هذه الخدمة للجميع كصدقة جارية.",
    },
    {
      question: "كيف يمكنني دعم المشروع؟",
      answer:
        "يمكنك دعم المشروع من خلال صفحة الدعم والتواصل، حيث يمكنك التبرع للمساهمة في تطوير المنصة ووصولها لمزيد من المسلمين.",
    },
    {
      question: "هل الوصية الرقمية معتبرة شرعاً؟",
      answer:
        "الوصية الرقمية هي وسيلة لتوثيق رغباتك وتسهيل الرجوع إليها. ننصحك باستشارة عالم شرعي للتأكد من توافق وصيتك مع أحكام الشريعة الإسلامية، وقد تحتاج لتوثيقها رسمياً حسب قوانين بلدك.",
    },
    {
      question: "كيف أتواصل معكم للدعم أو الاستفسار؟",
      answer:
        "يمكنك التواصل معنا عبر صفحة الدعم والتواصل، حيث تجد روابط منصات التواصل الاجتماعي والبريد الإلكتروني ورقم الهاتف.",
    },
  ];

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
                <FiHelpCircle className="text-primary" size={32} />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                الأسئلة الشائعة
              </h1>
              <p className="text-muted-foreground">
                إجابات على أكثر الأسئلة شيوعاً حول منصة وصيتي الرقمية
              </p>
            </motion.div>
          </div>
        </section>

        {/* الأسئلة */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="space-y-4">
                {faqs.map((faq, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <AccordionItem
                      value={`item-${index}`}
                      className="card-elevated px-6 border-0"
                    >
                      <AccordionTrigger className="text-right font-bold text-foreground hover:no-underline py-5">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  </motion.div>
                ))}
              </Accordion>

              {/* دعوة للعمل */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-center mt-12 p-8 bg-primary/5 rounded-2xl"
              >
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  لم تجد إجابة لسؤالك؟
                </h2>
                <p className="text-muted-foreground mb-6">
                  تواصل معنا وسنرد على استفساراتك في أقرب وقت
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/support">
                    <Button variant="outline" className="btn-outline">
                      تواصل معنا
                    </Button>
                  </Link>
                  <Link to="/wizard">
                    <Button className="btn-primary">
                      ابدأ وصيتك الآن
                      <FiArrowLeft className="mr-2" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default FAQPage;
