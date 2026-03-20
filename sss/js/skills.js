// js/skills.js
// ملف يحتوي على بيانات جميع المهارات للبيئة السردية

const skillsData = {
    // المهارات الأساسية (1-14)
    basic: [
        { id: 1, title: "#include &lt;iostream&gt;", description: "شرح وظيفة استيراد المكتبات", page: "s01.html" },
        { id: 2, title: "الدالة main()", description: "شرح وظيفة الدالة الرئيسية", page: "s02.html" },
        { id: 3, title: "الأقواس {}", description: "شرح وظيفة الأقواس في تحديد الكتل", page: "s03.html" },
        { id: 4, title: "أنواع البيانات", description: "int, float, char", page: "s04.html" },
        { id: 5, title: "المتغير والثابت", description: "الفرق بين Variable و Constant", page: "s05.html" },
        { id: 6, title: "الفرق بين cout و cin", description: "الإخراج والإدخال", page: "s06.html" },
        { id: 7, title: "الجمل الشرطية if", description: "اتخاذ القرارات", page: "s07.html" },
        { id: 8, title: "حلقة for", description: "التكرار بعدد محدد", page: "s08.html" },
        { id: 9, title: "المصفوفة (Array)", description: "تخزين مجموعة من البيانات", page: "s09.html" },
        { id: 10, title: "أنواع الأخطاء", description: "ترجمة، منطقية، تنفيذية", page: "s10.html" },
        { id: 11, title: "الهيكل الأساسي لبرنامج C++", description: "القالب الثابت لأي برنامج", page: "s11.html" },
        { id: 12, title: "التمييز بين أجزاء البرنامج", description: "مكتبات، دالة، أقواس، عبارات", page: "s12.html" },
        { id: 13, title: "فتح محادثة مع ChatGPT", description: "طلب شرح من الذكاء الاصطناعي", page: "s13.html" },
        { id: 14, title: "طلب توليد برنامج من ChatGPT", description: "كيف تطلب كوداً", page: "s14.html" }
    ],
    
    // مهارات الصياغة والتوليد (15-26)
    generation: [
        { id: 15, title: "صياغة أمر لتعريف متغير int", description: "طلب برنامج يعرف متغير sum قيمته 10", page: "s15.html" },
        { id: 16, title: "صياغة أمر لتعريف ثابت PI", description: "طلب تعريف ثابت PI قيمته 3.14", page: "s16.html" },
        { id: 17, title: "صياغة أمر لقراءة رقمين", description: "طلب برنامج يقرأ رقمين من المستخدم", page: "s17.html" },
        { id: 18, title: "صياغة أمر لطباعة ناتج عملية", description: "طباعة 'النتيجة = ' مع قيمة متغير", page: "s18.html" },
        { id: 19, title: "صياغة أمر لاستخدام if", description: "فحص درجة الحرارة وطباعة 'الجو حار'", page: "s19.html" },
        { id: 20, title: "صياغة أمر لاستخدام if-else", description: "طباعة 'ناجح' أو 'راسب'", page: "s20.html" },
        { id: 21, title: "صياغة أمر لاستخدام switch", description: "آلة حاسبة بسيطة", page: "s21.html" },
        { id: 22, title: "صياغة أمر لاستخدام for", description: "طباعة الأرقام من 1 إلى 10", page: "s22.html" },
        { id: 23, title: "صياغة أمر لاستخدام while", description: "حساب متوسط درجات تنتهي بمدخل 999", page: "s23.html" },
        { id: 24, title: "صياغة أمر لتعريف مصفوفة أحادية البعد", description: "مصفوفة numbers من 5 عناصر", page: "s24.html" },
        { id: 25, title: "صياغة أمر لقراءة عناصر مصفوفة وطباعتها", description: "قراءة 5 أرقام وطباعتها", page: "s25.html" },
        { id: 26, title: "صياغة أمر لتعريف مصفوفة ثنائية الأبعاد", description: "مصفوفة 3×4 وطباعة محتوياتها", page: "s26.html" }
    ],
    
    // مهارات التقييم والتحليل (27-32)
    analysis: [
        { id: 27, title: "اكتشاف خطأ نسيان الفاصلة المنقوطة", description: "خطأ ; في نهاية الجملة", page: "s27.html" },
        { id: 28, title: "اكتشاف خطأ كتابة main بشكل خاطئ", description: "mian أو Mmain بدلاً من main", page: "s28.html" },
        { id: 29, title: "اكتشاف خطأ استخدام * بدلاً من +", description: "خطأ منطقي في العمليات الحسابية", page: "s29.html" },
        { id: 30, title: "اكتشاف خطأ استخدام = بدلاً من ==", description: "تخصيص بدلاً من مقارنة", page: "s30.html" },
        { id: 31, title: "اكتشاف خطأ القسمة على صفر", description: "خطأ تنفيذي محتمل", page: "s31.html" },
        { id: 32, title: "اكتشاف خطأ الوصول خارج نطاق المصفوفة", description: "arr[5] لمصفوفة حجمها 5", page: "s32.html" }
    ],
    
    // مهارات التعديل والتحسين (33-36)
    improvement: [
        { id: 33, title: "تعديل أسماء متغيرات غير معبرة", description: "تغيير a إلى student_grade", page: "s33.html" },
        { id: 34, title: "إضافة تعليقات مناسبة للكود", description: "شرح الكود باستخدام //", page: "s34.html" },
        { id: 35, title: "نسخ رسالة خطأ وطلب تصحيحها من الأداة", description: "استخدام ChatGPT لتصحيح الأخطاء", page: "s35.html" },
        { id: 36, title: "إعادة اختبار الكود المُصحح بمدخلات مختلفة", description: "اختبار الحالات الحدودية", page: "s36.html" }
    ]
};

// دالة لجلب جميع المهارات كمصفوفة واحدة مرتبة
function getAllSkills() {
    return [
        ...skillsData.basic,
        ...skillsData.generation,
        ...skillsData.analysis,
        ...skillsData.improvement
    ];
}

// دالة لجلب مهارة بواسطة ID
function getSkillById(id) {
    const allSkills = getAllSkills();
    return allSkills.find(skill => skill.id === id);
}

// دالة لجلب الصفحة التالية
function getNextPage(currentId) {
    if (currentId < 36) {
        const nextSkill = getSkillById(currentId + 1);
        return nextSkill ? nextSkill.page : null;
    }
    return null;
}

// دالة لجلب الصفحة السابقة
function getPreviousPage(currentId) {
    if (currentId > 1) {
        const prevSkill = getSkillById(currentId - 1);
        return prevSkill ? prevSkill.page : null;
    }
    return null;
}