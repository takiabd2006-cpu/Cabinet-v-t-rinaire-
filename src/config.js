// Remplacez les valeurs vides par les vrais liens/coordonnées de la clinique.
// Pour WhatsApp, utilisez le numéro international sans + ni espaces (ex: 213XXXXXXXXX).
export const clinic = {
  name: "Cabinet Vétérinaire",
  doctor: "Dr Merad",
  city: "Batna, Algérie",
  address: "H53C+JVF, Batna, Algérie",
  phone: "+213 699 55 57 65",
  whatsapp: "213699555765",
  facebook: "https://www.facebook.com/share/19rtMgr6rF/",
  instagram: "https://www.instagram.com/cabinet_veterinaire_batna/",
  maps: "https://www.google.com/maps/search/?api=1&query=H53C%2BJVF%2C+Batna%2C+Algeria",
  googleReviews: "",
  email: "Dr.merad.sofiane@outlook.com",
  rating: "4.1+",
  hours: [
    { day: "Tous les jours", time: "24h/24 – 7j/7" }
  ]
};

export const services = [
  {
    icon: "✚",
    title: { fr: "Médecine générale et consultations", ar: "الطب العام والفحوصات", en: "General medicine & consultations" },
    desc: {
      fr: "Consultation et examen clinique. Diagnostic et traitement des maladies. Suivi médical et médecine préventive.",
      ar: "الفحص السريري، تشخيص الأمراض وعلاجها، المتابعة الطبية والطب الوقائي.",
      en: "Clinical consultations and examinations, diagnosis and treatment, medical follow-up and preventive care."
    }
  },
  {
    icon: "＋",
    title: { fr: "Chirurgie vétérinaire", ar: "الجراحة البيطرية", en: "Veterinary surgery" },
    desc: {
      fr: "Chirurgie générale et orthopédique. Stérilisation et castration. Chirurgie des tissus mous et urgences chirurgicales.",
      ar: "الجراحة العامة وجراحة العظام، التعقيم والإخصاء، جراحة الأنسجة الرخوة والحالات الجراحية الاستعجالية.",
      en: "General and orthopedic surgery, sterilization and castration, soft-tissue surgery and surgical emergencies."
    }
  },
  {
    icon: "♡",
    title: { fr: "Vaccination et prévention", ar: "التلقيح والوقاية", en: "Vaccination & prevention" },
    desc: {
      fr: "Protocoles vaccinaux, vermifugation, prévention des maladies infectieuses et conseils d’hygiène et de nutrition.",
      ar: "برامج التلقيح، مكافحة الديدان، الوقاية من الأمراض المعدية ونصائح النظافة والتغذية.",
      en: "Vaccination protocols, deworming, prevention of infectious diseases, and hygiene and nutrition advice."
    }
  },
  {
    icon: "⌕",
    title: { fr: "Imagerie médicale", ar: "التصوير الطبي", en: "Medical imaging" },
    desc: {
      fr: "Radiologie vétérinaire, échographie et exploration diagnostique.",
      ar: "الأشعة البيطرية، التصوير بالموجات فوق الصوتية والاستكشاف التشخيصي.",
      en: "Veterinary radiology, ultrasound and diagnostic imaging."
    }
  },
  {
    icon: "⌁",
    title: { fr: "Analyses et laboratoire", ar: "التحاليل والمخبر", en: "Laboratory & testing" },
    desc: {
      fr: "Analyses biologiques, examens hématologiques et examens de laboratoire.",
      ar: "التحاليل البيولوجية، فحوصات الدم والتحاليل المخبرية.",
      en: "Biological analyses, hematology tests and laboratory examinations."
    }
  },
  {
    icon: "✿",
    title: { fr: "Reproduction animale", ar: "التكاثر الحيواني", en: "Animal reproduction" },
    desc: {
      fr: "Suivi et diagnostic de gestation, suivi de la reproduction et conseils reproductifs.",
      ar: "متابعة وتشخيص الحمل، متابعة التكاثر وتقديم الاستشارات التناسلية.",
      en: "Pregnancy monitoring and diagnosis, reproductive follow-up and reproductive advice."
    }
  }
];
