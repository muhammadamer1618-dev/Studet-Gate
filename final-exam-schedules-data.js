/* الجداول الرسمية المعتمدة لاختبارات نهاية الفصل الدراسي الأول 1448 هـ - مدارس الفلاح الأهلية */
(function () {
  const PRIMARY_SCHOOL = "مدرسة الفلاح الأهلية الابتدائية بنين";
  const UPPER_SCHOOL = "متوسطة وثانوية الفلاح الأهلية بنين";
  const PRINCIPAL = "الأستاذ عبد العزيز بن إبراهيم القحطاني";
  const CONTACT = {
    phone: "8119596",
    fax: "038119597",
    email: "alfalah.official2030@gmail.com"
  };

  const PRIMARY_LOWER_INSTRUCTIONS = [
    "يجب إحضار أدوات الطالب من «مسطرة - قلم رصاص».",
    "يبدأ الاختبار يوميًا الساعة 7:30 صباحًا."
  ];

  const PRIMARY_UPPER_INSTRUCTIONS = [
    "يجب إحضار جميع أدوات الطالب من «قلم جاف أزرق - مسطرة - قلم رصاص - علبة أدوات هندسية لمادة الرياضيات فقط».",
    "يبدأ الاختبار يوميًا الساعة 7:30 صباحًا.",
    "القلم المستخدم في الاختبارات «الجاف الأزرق» ولن يسمح باستخدام أي نوع آخر من الأقلام."
  ];

  const MIDDLE_INSTRUCTIONS = [
    "يجب حضور الطالب الساعة 6:45 صباحًا.",
    "سوف تمر الحافلة – إن شاء الله – على طلاب النقل المدرسي بدءًا من الساعة 6:00 صباحًا.",
    "يجب إحضار جميع أدوات الطالب من: قلم جاف أزرق – قلم رصاص – مسطرة – أدوات هندسية.",
    "علمًا بأن استخدام الآلة الحاسبة للصف الثالث المتوسط فقط.",
    "المنهج المقرر في الاختبار منهج الفصل الدراسي الأول كاملاً وفق خطة توزيع المنهج.",
    "يُمنع منعًا باتًا اصطحاب الجوال إلى داخل المدرسة أثناء الاختبارات، كما يُمنع استخدام المزيل في ورقة الإجابة وكثرة الشطب.",
    "القلم المستخدم في الاختبارات فقط (الجاف الأزرق) ولن يُسمح للطالب باستخدام أي نوع آخر من الأقلام."
  ];

  const SEC_G1_INSTRUCTIONS = [
    "يجب حضور الطالب الساعة 6:45 صباحًا.",
    "يبدأ الاختبار يوميًا في تمام الساعة 7:15 صباحًا.",
    "سوف تمر الحافلة – إن شاء الله – على طلاب النقل المدرسي بدءًا من الساعة 6:00 صباحًا.",
    "يجب إحضار جميع أدوات الطالب من: قلم جاف أزرق – قلم رصاص – مسطرة – علبة أدوات هندسية لمادة الرياضيات.",
    "المنهج المقرر الكتاب كاملاً في جميع المواد الموضحة بالجدول.",
    "يُمنع منعًا باتًا اصطحاب الجوال إلى داخل المدرسة أثناء الاختبارات، وفي حال اصطحاب الجوال يتم سحبه ولا يُرد إلى صاحبه.",
    "يُمنع منعًا باتًا استخدام المزيل في ورقة الإجابة كما يُمنع كثرة الشطب من قبل الطالب في ورقة إجابته.",
    "القلم المستخدم في الاختبارات فقط (الجاف الأزرق) ولن يُسمح للطالب باستخدام أي نوع آخر من الأقلام."
  ];

  const SEC_UPPER_INSTRUCTIONS = [
    "يجب حضور الطالب الساعة 6:45 صباحًا.",
    "يبدأ الاختبار يوميًا في تمام الساعة 7:15 صباحًا.",
    "سوف تمر الحافلة – إن شاء الله – على طلاب النقل المدرسي بدءًا من الساعة 6:00 صباحًا.",
    "يجب إحضار جميع أدوات الطالب من: قلم جاف أزرق – قلم رصاص – مسطرة – علبة أدوات هندسية لمادة الرياضيات.",
    "المنهج المقرر الكتاب كاملاً في جميع المواد الموضحة بالجدول.",
    "يُمنع منعًا باتًا اصطحاب الجوال إلى داخل المدرسة أثناء الاختبارات، وفي حال اصطحاب الجوال يتم سحبه ولا يُرد إلى صاحبه.",
    "يُمنع منعًا باتًا استخدام المزيل في ورقة الإجابة كما يُمنع كثرة الشطب من قبل الطالب في ورقة إجابته.",
    "القلم المستخدم في الاختبارات فقط (الجاف الأزرق) ولن يُسمح للطالب باستخدام أي نوع آخر من الأقلام."
  ];

  const PRIMARY_3_TO_6_EXAMS = [
    { day: "الخميس", hijriDate: "1448-07-22", date: "2026-12-31", period: "الأولى", from: "7:30", to: "9:30", duration: "ساعتان", subject: "إنجليزي" },
    { day: "الأحد", hijriDate: "1448-07-25", date: "2027-01-03", period: "الأولى", from: "7:30", to: "9:30", duration: "ساعتان", subject: "رياضيات" },
    { day: "الاثنين", hijriDate: "1448-07-26", date: "2027-01-04", period: "الأولى", from: "7:30", to: "9:30", duration: "ساعتان", subject: "لغتي" },
    { day: "الثلاثاء", hijriDate: "1448-07-27", date: "2027-01-05", period: "الأولى", from: "7:30", to: "9:30", duration: "ساعتان", subject: "علوم" }
  ];

  window.FINAL_EXAM_SCHEDULES_META = {
    title: "جدول اختبار نهاية الفصل الدراسي الأول",
    termLabel: "الفصل الدراسي الأول",
    yearHijri: "1448 هـ",
    issuedDate: "2026-12-23",
    principalName: PRINCIPAL,
    contact: CONTACT
  };

  window.FINAL_EXAM_SCHEDULES = [
    {
      id: "g1-primary",
      stage: "primary",
      stageLabel: "المرحلة الابتدائية",
      gradeNum: 1,
      gradeLabel: "الصف الأول الابتدائي",
      shortLabel: "أول ابتدائي",
      track: "",
      schoolTitle: PRIMARY_SCHOOL,
      attendanceTime: "7:00 ص",
      busTime: "6:30 ص",
      examStartTime: "7:30 ص",
      posterUrl: "exam-schedules/g1-primary.jpeg",
      principalName: PRINCIPAL,
      contact: CONTACT,
      instructions: PRIMARY_LOWER_INSTRUCTIONS,
      exams: [
        { day: "الخميس", hijriDate: "1448-07-22", date: "2026-12-31", period: "الأولى", from: "7:30", to: "9:30", duration: "ساعتان", subject: "رياضيات" },
        { day: "الأحد", hijriDate: "1448-07-25", date: "2027-01-03", period: "الأولى", from: "7:30", to: "9:30", duration: "ساعتان", subject: "لغتي" }
      ]
    },
    {
      id: "g2-primary",
      stage: "primary",
      stageLabel: "المرحلة الابتدائية",
      gradeNum: 2,
      gradeLabel: "الصف الثاني الابتدائي",
      shortLabel: "ثاني ابتدائي",
      track: "",
      schoolTitle: PRIMARY_SCHOOL,
      attendanceTime: "7:00 ص",
      busTime: "6:30 ص",
      examStartTime: "7:30 ص",
      posterUrl: "exam-schedules/g2-primary.jpeg",
      principalName: PRINCIPAL,
      contact: CONTACT,
      instructions: PRIMARY_LOWER_INSTRUCTIONS,
      exams: [
        { day: "الخميس", hijriDate: "1448-07-22", date: "2026-12-31", period: "الأولى", from: "7:30", to: "9:30", duration: "ساعتان", subject: "رياضيات" },
        { day: "الأحد", hijriDate: "1448-07-25", date: "2027-01-03", period: "الأولى", from: "7:30", to: "9:30", duration: "ساعتان", subject: "لغتي" }
      ]
    },
    {
      id: "g3-primary",
      stage: "primary",
      stageLabel: "المرحلة الابتدائية",
      gradeNum: 3,
      gradeLabel: "الصف الثالث الابتدائي",
      shortLabel: "ثالث ابتدائي",
      track: "",
      schoolTitle: PRIMARY_SCHOOL,
      attendanceTime: "7:00 ص",
      busTime: "6:30 ص",
      examStartTime: "7:30 ص",
      posterUrl: "exam-schedules/g3-primary.jpeg",
      principalName: PRINCIPAL,
      contact: CONTACT,
      instructions: PRIMARY_UPPER_INSTRUCTIONS,
      exams: PRIMARY_3_TO_6_EXAMS.map(e => ({ ...e }))
    },
    {
      id: "g4-primary",
      stage: "primary",
      stageLabel: "المرحلة الابتدائية",
      gradeNum: 4,
      gradeLabel: "الصف الرابع الابتدائي",
      shortLabel: "رابع ابتدائي",
      track: "",
      schoolTitle: PRIMARY_SCHOOL,
      attendanceTime: "7:00 ص",
      busTime: "6:30 ص",
      examStartTime: "7:30 ص",
      posterUrl: "exam-schedules/g4-primary.jpeg",
      principalName: PRINCIPAL,
      contact: CONTACT,
      instructions: PRIMARY_UPPER_INSTRUCTIONS,
      exams: PRIMARY_3_TO_6_EXAMS.map(e => ({ ...e }))
    },
    {
      id: "g5-primary",
      stage: "primary",
      stageLabel: "المرحلة الابتدائية",
      gradeNum: 5,
      gradeLabel: "الصف الخامس الابتدائي",
      shortLabel: "خامس ابتدائي",
      track: "",
      schoolTitle: PRIMARY_SCHOOL,
      attendanceTime: "7:00 ص",
      busTime: "6:30 ص",
      examStartTime: "7:30 ص",
      posterUrl: "exam-schedules/g5-primary.jpeg",
      principalName: PRINCIPAL,
      contact: CONTACT,
      instructions: PRIMARY_UPPER_INSTRUCTIONS,
      exams: PRIMARY_3_TO_6_EXAMS.map(e => ({ ...e }))
    },
    {
      id: "g6-primary",
      stage: "primary",
      stageLabel: "المرحلة الابتدائية",
      gradeNum: 6,
      gradeLabel: "الصف السادس الابتدائي",
      shortLabel: "سادس ابتدائي",
      track: "",
      schoolTitle: PRIMARY_SCHOOL,
      attendanceTime: "7:00 ص",
      busTime: "6:30 ص",
      examStartTime: "7:30 ص",
      posterUrl: "exam-schedules/g6-primary.jpeg",
      principalName: PRINCIPAL,
      contact: CONTACT,
      instructions: PRIMARY_UPPER_INSTRUCTIONS,
      exams: PRIMARY_3_TO_6_EXAMS.map(e => ({ ...e }))
    },
    {
      id: "g1-middle",
      stage: "middle",
      stageLabel: "المرحلة المتوسطة",
      gradeNum: 1,
      gradeLabel: "الصف الأول المتوسط",
      shortLabel: "أول متوسط",
      track: "",
      schoolTitle: UPPER_SCHOOL,
      attendanceTime: "6:45 ص",
      busTime: "6:00 ص",
      examStartTime: "7:30 ص",
      posterUrl: "exam-schedules/g1-middle.jpeg",
      principalName: PRINCIPAL,
      instructions: MIDDLE_INSTRUCTIONS,
      exams: [
        { day: "الخميس", hijriDate: "1448-07-22", date: "2026-12-31", period: "الأولى", from: "7:30", to: "9:30", duration: "ساعتان", subject: "الرياضيات" },
        { day: "الأحد", hijriDate: "1448-07-25", date: "2027-01-03", period: "الأولى", from: "7:30", to: "9:00", duration: "ساعة ونصف", subject: "اللغة الإنجليزية" },
        { day: "الاثنين", hijriDate: "1448-07-26", date: "2027-01-04", period: "الأولى", from: "7:30", to: "9:00", duration: "ساعة ونصف", subject: "العلوم" },
        { day: "الثلاثاء", hijriDate: "1448-07-27", date: "2027-01-05", period: "الأولى", from: "7:30", to: "9:30", duration: "ساعتان", subject: "اللغة العربية" }
      ]
    },
    {
      id: "g2-middle",
      stage: "middle",
      stageLabel: "المرحلة المتوسطة",
      gradeNum: 2,
      gradeLabel: "الصف الثاني المتوسط",
      shortLabel: "ثاني متوسط",
      track: "",
      schoolTitle: UPPER_SCHOOL,
      attendanceTime: "6:45 ص",
      busTime: "6:00 ص",
      examStartTime: "7:30 ص",
      posterUrl: "exam-schedules/g2-middle.jpeg",
      principalName: PRINCIPAL,
      instructions: MIDDLE_INSTRUCTIONS,
      exams: [
        { day: "الخميس", hijriDate: "1448-07-22", date: "2026-12-31", period: "الأولى", from: "7:30", to: "9:00", duration: "ساعة ونصف", subject: "اللغة الإنجليزية" },
        { day: "الأحد", hijriDate: "1448-07-25", date: "2027-01-03", period: "الأولى", from: "7:30", to: "9:30", duration: "ساعتان", subject: "الرياضيات" },
        { day: "الاثنين", hijriDate: "1448-07-26", date: "2027-01-04", period: "الأولى", from: "7:30", to: "9:30", duration: "ساعتان", subject: "اللغة العربية" },
        { day: "الثلاثاء", hijriDate: "1448-07-27", date: "2027-01-05", period: "الأولى", from: "7:30", to: "9:00", duration: "ساعة ونصف", subject: "العلوم" }
      ]
    },
    {
      id: "g3-middle",
      stage: "middle",
      stageLabel: "المرحلة المتوسطة",
      gradeNum: 3,
      gradeLabel: "الصف الثالث المتوسط",
      shortLabel: "ثالث متوسط",
      track: "",
      schoolTitle: UPPER_SCHOOL,
      attendanceTime: "6:45 ص",
      busTime: "6:00 ص",
      examStartTime: "7:30 ص",
      posterUrl: "exam-schedules/g3-middle.jpeg",
      principalName: PRINCIPAL,
      instructions: MIDDLE_INSTRUCTIONS,
      exams: [
        { day: "الخميس", hijriDate: "1448-07-22", date: "2026-12-31", period: "الأولى", from: "7:30", to: "9:00", duration: "ساعة ونصف", subject: "اللغة الإنجليزية" },
        { day: "الأحد", hijriDate: "1448-07-25", date: "2027-01-03", period: "الأولى", from: "7:30", to: "9:30", duration: "ساعتان", subject: "الرياضيات" },
        { day: "الاثنين", hijriDate: "1448-07-26", date: "2027-01-04", period: "الأولى", from: "7:30", to: "9:30", duration: "ساعتان", subject: "اللغة العربية" },
        { day: "الثلاثاء", hijriDate: "1448-07-27", date: "2027-01-05", period: "الأولى", from: "7:30", to: "9:00", duration: "ساعة ونصف", subject: "العلوم" }
      ]
    },
    {
      id: "g1-secondary",
      stage: "secondary",
      stageLabel: "المرحلة الثانوية",
      gradeNum: 1,
      gradeLabel: "الصف الأول الثانوي",
      shortLabel: "أول ثانوي",
      track: "نظام المسارات - السنة الأولى المشتركة",
      schoolTitle: UPPER_SCHOOL,
      attendanceTime: "6:45 ص",
      busTime: "6:00 ص",
      examStartTime: "7:15 ص",
      posterUrl: "exam-schedules/g1-secondary.jpeg",
      principalName: PRINCIPAL,
      instructions: SEC_G1_INSTRUCTIONS,
      exams: [
        { day: "الخميس", hijriDate: "1448-07-22", date: "2026-12-31", period: "الأولى", from: "7:15", to: "9:45", duration: "ساعتان ونصف", subject: "رياضيات 1-1" },
        { day: "الأحد", hijriDate: "1448-07-25", date: "2027-01-03", period: "الأولى", from: "7:15", to: "9:45", duration: "ساعتان ونصف", subject: "لغة إنجليزية 1-1" },
        { day: "الاثنين", hijriDate: "1448-07-26", date: "2027-01-04", period: "الأولى", from: "7:15", to: "9:15", duration: "ساعتان", subject: "أحياء 1" },
        { day: "الثلاثاء", hijriDate: "1448-07-27", date: "2027-01-05", period: "الأولى", from: "7:15", to: "9:15", duration: "ساعتان", subject: "كفايات لغوية 1-1" },
        { day: "الأربعاء", hijriDate: "1448-07-28", date: "2027-01-06", period: "الأولى", from: "7:15", to: "9:15", duration: "ساعتان", subject: "كيمياء 1" }
      ]
    },
    {
      id: "g2-secondary",
      stage: "secondary",
      stageLabel: "المرحلة الثانوية",
      gradeNum: 2,
      gradeLabel: "الصف الثاني الثانوي",
      shortLabel: "ثاني ثانوي",
      track: "نظام المسارات - المسار العام",
      formNo: "نموذج رقم (11)",
      schoolTitle: UPPER_SCHOOL,
      attendanceTime: "6:45 ص",
      busTime: "6:00 ص",
      examStartTime: "7:15 ص",
      posterUrl: "exam-schedules/g2-secondary.jpeg",
      principalName: PRINCIPAL,
      instructions: SEC_UPPER_INSTRUCTIONS,
      exams: [
        { day: "الخميس", hijriDate: "1448-07-22", date: "2026-12-31", period: "الأولى", from: "7:15", to: "9:45", duration: "ساعتان ونصف", subject: "رياضيات 2-1" },
        { day: "الأحد", hijriDate: "1448-07-25", date: "2027-01-03", period: "الأولى", from: "7:15", to: "9:45", duration: "ساعتان ونصف", subject: "لغة إنجليزية 2-1" },
        { day: "الأحد", hijriDate: "1448-07-25", date: "2027-01-03", period: "الثانية", from: "10:00", to: "12:00", duration: "ساعتان", subject: "أحياء 2-1" },
        { day: "الاثنين", hijriDate: "1448-07-26", date: "2027-01-04", period: "الأولى", from: "7:15", to: "9:15", duration: "ساعتان", subject: "فيزياء 2" },
        { day: "الثلاثاء", hijriDate: "1448-07-27", date: "2027-01-05", period: "الأولى", from: "7:15", to: "9:15", duration: "ساعتان", subject: "كفايات لغوية 2-1" },
        { day: "الأربعاء", hijriDate: "1448-07-28", date: "2027-01-06", period: "الأولى", from: "7:15", to: "9:45", duration: "ساعتان ونصف", subject: "كيمياء 2-1" }
      ]
    },
    {
      id: "g3-secondary",
      stage: "secondary",
      stageLabel: "المرحلة الثانوية",
      gradeNum: 3,
      gradeLabel: "الصف الثالث الثانوي",
      shortLabel: "ثالث ثانوي",
      track: "نظام المسارات - المسار العام",
      formNo: "نموذج رقم (11)",
      schoolTitle: UPPER_SCHOOL,
      attendanceTime: "6:45 ص",
      busTime: "6:00 ص",
      examStartTime: "7:15 ص",
      posterUrl: "exam-schedules/g3-secondary.jpeg",
      principalName: PRINCIPAL,
      instructions: SEC_UPPER_INSTRUCTIONS,
      exams: [
        { day: "الخميس", hijriDate: "1448-07-22", date: "2026-12-31", period: "الأولى", from: "7:15", to: "9:15", duration: "ساعتان", subject: "رياضيات 3-1" },
        { day: "الأحد", hijriDate: "1448-07-25", date: "2027-01-03", period: "الأولى", from: "7:15", to: "9:15", duration: "ساعتان", subject: "لغة إنجليزية 3-1" },
        { day: "الاثنين", hijriDate: "1448-07-26", date: "2027-01-04", period: "الأولى", from: "7:15", to: "9:45", duration: "ساعتان ونصف", subject: "فيزياء 3-1" },
        { day: "الثلاثاء", hijriDate: "1448-07-27", date: "2027-01-05", period: "الأولى", from: "7:15", to: "9:15", duration: "ساعتان", subject: "علوم أرض وفضاء 1-1" },
        { day: "الأربعاء", hijriDate: "1448-07-28", date: "2027-01-06", period: "الأولى", from: "7:15", to: "9:15", duration: "ساعتان", subject: "كيمياء 3" }
      ]
    }
  ];
})();
