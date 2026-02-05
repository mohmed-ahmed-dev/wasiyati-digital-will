import { useState } from "react";
import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import SocialLinks from "@/components/ui/SocialLinks";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  FiHeart, 
  FiMail, 
  FiMessageCircle, 
  FiPhone,
  FiSend,
  FiMapPin,
  FiClock,
  FiCheckCircle,
  FiHelpCircle,
  FiGift
} from "react-icons/fi";
import { toast } from "sonner";
import { Link } from "react-router-dom";

const SupportPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("الرجاء ملء جميع الحقول المطلوبة");
      return;
    }

    setIsSubmitting(true);

    // Simulate sending email (في الإنتاج، أرسل إلى Backend API أو EmailJS)
    try {
      // محاكاة الإرسال
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast.success("تم إرسال رسالتك بنجاح!", {
        description: "سنرد عليك في أقرب وقت ممكن",
        icon: <FiCheckCircle className="text-green-500" />,
      });

      // Reset form
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      toast.error("حدث خطأ في الإرسال. حاول مرة أخرى");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDonation = () => {
    toast.success("شكراً لاهتمامك بدعم المشروع!", {
      description: "سيتم توجيهك إلى صفحة التبرعات قريباً",
      duration: 4000,
    });
  };

  const contactMethods = [
    {
      icon: FiMail,
      title: "البريد الإلكتروني",
      value: "mohmedkk04@gmail.com",
      href: "mailto:mohmedkk04@gmail.com",
      description: "للاستفسارات والدعم الفني",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: FiPhone,
      title: "الهاتف / واتساب",
      value: "+249 91 585 4612",
      href: "tel:+249915854612",
      description: "متاح من 9 صباحاً - 9 مساءً",
      color: "from-green-500 to-green-600",
    },
    {
      icon: FiMapPin,
      title: "الموقع",
      value: "السودان - الخرطوم",
      href: null,
      description: "نخدم جميع الدول العربية",
      color: "from-purple-500 to-purple-600",
    },
  ];

  const supportOptions = [
    {
      icon: FiHelpCircle,
      title: "الأسئلة الشائعة",
      description: "ابحث عن إجابات سريعة للأسئلة الشائعة",
      link: "/faq",
      color: "bg-blue-50 dark:bg-blue-950/20",
      iconColor: "text-blue-500",
    },
    {
      icon: FiMessageCircle,
      title: "الدعم الفني",
      description: "تواصل معنا للحصول على مساعدة فنية",
      link: "#contact-form",
      color: "bg-green-50 dark:bg-green-950/20",
      iconColor: "text-green-500",
    },
    {
      icon: FiGift,
      title: "اقتراحات وتحسينات",
      description: "شاركنا أفكارك لتحسين المنصة",
      link: "#contact-form",
      color: "bg-purple-50 dark:bg-purple-950/20",
      iconColor: "text-purple-500",
    },
  ];

  const stats = [
    { value: "24-48", label: "ساعة وقت الرد", icon: FiClock },
    { value: "100%", label: "مجاني", icon: FiCheckCircle },
    { value: "24/7", label: "دعم متواصل", icon: FiMessageCircle },
  ];

  return (
    <Layout>
      <div className="min-h-[calc(100vh-200px)]">
        {/* رأس الصفحة المحسّن */}
        <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-primary/5 to-background py-20">
          <div className="absolute inset-0 islamic-pattern opacity-30" />
          <div className="container mx-auto px-4 relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-3xl mx-auto"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/80 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <FiMessageCircle className="text-white" size={40} />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                الدعم والتواصل
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                نحن هنا لمساعدتك. تواصل معنا عبر أي من قنوات التواصل التالية وسنرد عليك في أقرب وقت
              </p>

              {/* إحصائيات سريعة */}
              <div className="grid grid-cols-3 gap-4 mt-10 max-w-2xl mx-auto">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="bg-card/80 backdrop-blur-sm rounded-xl p-4 border border-border"
                  >
                    <stat.icon className="text-primary mx-auto mb-2" size={24} />
                    <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* خيارات الدعم السريع */}
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {supportOptions.map((option, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    to={option.link}
                    className="block card-elevated p-6 hover:shadow-lg transition-all group"
                  >
                    <div className={`w-14 h-14 ${option.color} rounded-2xl flex items-center justify-center mb-4`}>
                      <option.icon className={`${option.iconColor} text-2xl`} />
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {option.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {option.description}
                    </p>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* قنوات التواصل */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                طرق التواصل معنا
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                اختر الطريقة الأنسب لك للتواصل معنا
              </p>
            </motion.div>

            <div className="max-w-5xl mx-auto">
              {/* طرق التواصل الرئيسية */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                {contactMethods.map((method, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="card-elevated p-8 text-center hover:shadow-lg transition-shadow"
                  >
                    <div className={`w-16 h-16 bg-gradient-to-br ${method.color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md`}>
                      <method.icon className="text-white" size={28} />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {method.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      {method.description}
                    </p>
                    {method.href ? (
                      <a
                        href={method.href}
                        className="text-primary hover:underline font-medium text-lg"
                        dir="ltr"
                      >
                        {method.value}
                      </a>
                    ) : (
                      <p className="text-foreground font-medium">{method.value}</p>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* نموذج التواصل */}
              <motion.div
                id="contact-form"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="card-elevated p-8 md:p-10 mb-8"
              >
                <div className="text-center mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                    أرسل لنا رسالة
                  </h2>
                  <p className="text-muted-foreground">
                    املأ النموذج وسنرد عليك خلال 24-48 ساعة
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-foreground font-medium">
                        الاسم <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="أدخل اسمك الكامل"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="input-field"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-foreground font-medium">
                        البريد الإلكتروني <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="example@email.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="input-field"
                        dir="ltr"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject" className="text-foreground font-medium">
                      الموضوع
                    </Label>
                    <Input
                      id="subject"
                      name="subject"
                      type="text"
                      placeholder="موضوع الرسالة (اختياري)"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="input-field"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-foreground font-medium">
                      الرسالة <span className="text-red-500">*</span>
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="اكتب رسالتك أو استفسارك هنا..."
                      value={formData.message}
                      onChange={handleInputChange}
                      className="input-field min-h-[150px] resize-y"
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-primary text-lg py-6"
                    size="lg"
                  >
                    {isSubmitting ? (
                      "جاري الإرسال..."
                    ) : (
                      <>
                        إرسال الرسالة
                        <FiSend className="mr-2" />
                      </>
                    )}
                  </Button>
                </form>
              </motion.div>

              {/* التواصل الاجتماعي */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="card-elevated p-8 mb-8 text-center"
              >
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  تابعنا على منصات التواصل الاجتماعي
                </h2>
                <p className="text-muted-foreground mb-6">
                  للبقاء على اطلاع بآخر الأخبار والتحديثات والنصائح
                </p>
                <SocialLinks size="lg" />
              </motion.div>

              {/* دعم المشروع */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative overflow-hidden rounded-3xl"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-rose-500/20 via-rose-500/10 to-pink-500/20" />
                <div className="card-elevated p-10 md:p-12 text-center relative">
                  <div className="w-20 h-20 bg-gradient-to-br from-rose-500 to-pink-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <FiHeart className="text-white" size={36} />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                    ساهم في نشر الخير
                  </h2>
                  <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                    تبرعك يساعدنا على تطوير المنصة وإضافة ميزات جديدة ونشر الوعي بأهمية الوصية.
                    كل مساهمة، مهما كانت صغيرة، تحدث فرقاً كبيراً في خدمة المسلمين.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                    <Button 
                      onClick={handleDonation} 
                      size="lg"
                      className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white shadow-lg hover:shadow-xl transition-all px-8 py-6 text-lg"
                    >
                      <FiHeart className="ml-2" />
                      تبرع لدعم المشروع
                    </Button>
                    <Link to="/about">
                      <Button 
                        size="lg"
                        variant="outline"
                        className="border-rose-500 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 px-8 py-6 text-lg"
                      >
                        تعرف على المشروع
                      </Button>
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
                    <div className="bg-card/80 backdrop-blur-sm rounded-xl p-4 border border-rose-200 dark:border-rose-800">
                      <div className="text-3xl font-bold text-rose-500 mb-1">100%</div>
                      <div className="text-sm text-muted-foreground">شفافية كاملة</div>
                    </div>
                    <div className="bg-card/80 backdrop-blur-sm rounded-xl p-4 border border-rose-200 dark:border-rose-800">
                      <div className="text-3xl font-bold text-rose-500 mb-1">∞</div>
                      <div className="text-sm text-muted-foreground">صدقة جارية</div>
                    </div>
                    <div className="bg-card/80 backdrop-blur-sm rounded-xl p-4 border border-rose-200 dark:border-rose-800">
                      <div className="text-3xl font-bold text-rose-500 mb-1">🤲</div>
                      <div className="text-sm text-muted-foreground">دعمك مهم</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ملاحظة مهمة */}
        <section className="py-12 bg-blue-50 dark:bg-blue-950/20">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto text-center"
            >
              <div className="flex items-start gap-4 p-6 bg-card rounded-2xl border border-blue-200 dark:border-blue-800">
                <FiCheckCircle className="text-blue-500 text-3xl shrink-0" />
                <div className="text-right">
                  <h3 className="font-bold text-foreground mb-2">
                    نلتزم بالرد على جميع الرسائل
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    نحرص على الرد على جميع الاستفسارات والرسائل خلال 24-48 ساعة كحد أقصى.
                    إذا كان استفسارك عاجلاً، يرجى التواصل عبر الواتساب.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default SupportPage;