// Tanıdığının WhatsApp numarasını başında '+' veya '0' olmadan yaz (Örn: 905551234567)
const WHATSAPP_NUMBER = "905444827199";

const UI_TEXT = {
  tr: {
    brandSub: "Günübirlik Turlar & Transfer",
    heroBadge: "Hızlı WhatsApp Rezervasyon",
    heroTitle: "Planlı Güzergahlar, Net Fiyatlar, Kolay Rezervasyon",
    heroDesc:
      "Kalkış saatini ve rotayı incele, sana uygun turu seç ve tek tıkla WhatsApp üzerinden yerini ayırt.",
    heroCta: "Turları İncele",
    toursHeading: "Güncel Turlar ve Güzergahlar",
    toursSub: "Fiyatlar ve kalkış saatleri örnek olarak listelenmiştir; dilediğin gibi güncelleyebilirsin.",
    routeLabel: "Güzergah",
    departureLabel: "Kalkış",
    adultPrice: "Yetişkin",
    childPrice: "Çocuk (12 yaş altı)",
    includedLabel: "Dahil Olanlar",
    bookBtn: "WhatsApp'tan Rezervasyon Yap",
    waGreeting: "Merhaba, şu tur için bilgi ve rezervasyon almak istiyorum:",
    waRoute: "Güzergah",
    waTime: "Kalkış",
    waAdult: "Yetişkin",
    waChild: "Çocuk",
    footerNote: "Tüm sorularınız ve özel grup talepleriniz için WhatsApp hattımız aktiftir."
  },
  en: {
    brandSub: "Daily Tours & Transfers",
    heroBadge: "Instant WhatsApp Booking",
    heroTitle: "Clear Routes, Transparent Pricing, Easy Booking",
    heroDesc:
      "Check departure times and routes, pick your trip, and reserve your spot on WhatsApp in one tap.",
    heroCta: "Explore Tours",
    toursHeading: "Available Tours & Routes",
    toursSub: "Sample schedules and prices are listed below and can be updated anytime in turlar.js.",
    routeLabel: "Route",
    departureLabel: "Departure",
    adultPrice: "Adult",
    childPrice: "Child (under 12)",
    includedLabel: "Included",
    bookBtn: "Book via WhatsApp",
    waGreeting: "Hello, I would like information and booking for this tour:",
    waRoute: "Route",
    waTime: "Departure",
    waAdult: "Adult",
    waChild: "Child",
    footerNote: "Reach out on WhatsApp for questions or custom group requests."
  },
  ru: {
    brandSub: "Экскурсии и трансферы",
    heroBadge: "Быстрая бронь в WhatsApp",
    heroTitle: "Чёткие маршруты, прозрачные цены, лёгкая бронь",
    heroDesc:
      "Посмотрите время отправления и маршрут, выберите поездку и забронируйте место в WhatsApp.",
    heroCta: "Смотреть туры",
    toursHeading: "Актуальные туры и маршруты",
    toursSub: "Примеры расписания и цен; при необходимости их легко изменить в файле turlar.js.",
    routeLabel: "Маршрут",
    departureLabel: "Отправление",
    adultPrice: "Взрослый",
    childPrice: "Детский (до 12 лет)",
    includedLabel: "Включено",
    bookBtn: "Забронировать в WhatsApp",
    waGreeting: "Здравствуйте! Хочу узнать подробности и забронировать тур:",
    waRoute: "Маршрут",
    waTime: "Отправление",
    waAdult: "Взрослый",
    waChild: "Детский",
    footerNote: "Свяжитесь с нами в WhatsApp по любым вопросам и групповым заявкам."
  }
};

const TOURS = [
  {
    id: "antalya-aspendos",
    adultPrice: "1200 TL",
    childPrice: "850 TL",
    tr: {
      title: "Antalya → Aspendos Turu",
      route: "Antalya → Aspendos",
      schedule: "10.00 — Hafta içi her gün",
      included: ["Ulaşım", "Kahvaltı"]
    },
    en: {
      title: "Antalya → Aspendos Tour",
      route: "Antalya → Aspendos",
      schedule: "10:00 — Weekdays daily",
      included: ["Transportation", "Breakfast"]
    },
    ru: {
      title: "Тур Анталья → Аспендос",
      route: "Анталья → Аспендос",
      schedule: "10:00 — По будням ежедневно",
      included: ["Трансфер", "Завтрак"]
    }
  },
  {
    id: "antalya-havalimani",
    adultPrice: "500 TL",
    childPrice: "400 TL",
    tr: {
      title: "Antalya → Havalimanı Transfer",
      route: "Antalya → Havalimanı",
      schedule: "17.00 — Her gün",
      included: ["Sadece ulaşım"]
    },
    en: {
      title: "Antalya → Airport Transfer",
      route: "Antalya → Airport",
      schedule: "17:00 — Daily",
      included: ["Transportation only"]
    },
    ru: {
      title: "Трансфер Анталья → Аэропорт",
      route: "Анталья → Аэропорт",
      schedule: "17:00 — Ежедневно",
      included: ["Только трансфер"]
    }
  },
  {
    id: "antalya-side-manavgat",
    adultPrice: "1100 TL",
    childPrice: "750 TL",
    tr: {
      title: "Antalya → Side & Manavgat Şelalesi",
      route: "Antalya → Side → Manavgat",
      schedule: "09.00 — Salı, Perşembe, Cumartesi",
      included: ["Ulaşım", "Rehberlik"]
    },
    en: {
      title: "Antalya → Side & Manavgat Waterfall",
      route: "Antalya → Side → Manavgat",
      schedule: "09:00 — Tue, Thu, Sat",
      included: ["Transportation", "Guided info"]
    },
    ru: {
      title: "Тур Анталья → Сиде и водопад Манавгат",
      route: "Анталья → Сиде → Манавгат",
      schedule: "09:00 — Вт, Чт, Сб",
      included: ["Трансфер", "Сопровождение"]
    }
  },
  {
    id: "antalya-kemer-koylari",
    adultPrice: "1450 TL",
    childPrice: "1000 TL",
    tr: {
      title: "Antalya → Kemer Koyları",
      route: "Antalya → Göynük → Kemer",
      schedule: "09.30 — Her gün",
      included: ["Ulaşım", "Öğle yemeği"]
    },
    en: {
      title: "Antalya → Kemer Coves",
      route: "Antalya → Goynuk → Kemer",
      schedule: "09:30 — Daily",
      included: ["Transportation", "Lunch"]
    },
    ru: {
      title: "Тур Анталья → Бухты Кемера",
      route: "Анталья → Гёйнюк → Кемер",
      schedule: "09:30 — Ежедневно",
      included: ["Трансфер", "Обед"]
    }
  },
  {
    id: "antalya-alanya-sahil",
    adultPrice: "1300 TL",
    childPrice: "900 TL",
    tr: {
      title: "Antalya → Alanya Sahil Hattı",
      route: "Antalya → Serik → Alanya",
      schedule: "08.30 — Çarşamba ve Pazar",
      included: ["Ulaşım", "Kahvaltı"]
    },
    en: {
      title: "Antalya → Alanya Coastal Line",
      route: "Antalya → Serik → Alanya",
      schedule: "08:30 — Wed & Sun",
      included: ["Transportation", "Breakfast"]
    },
    ru: {
      title: "Тур Анталья → Побережье Аланьи",
      route: "Анталья → Серик → Аланья",
      schedule: "08:30 — Ср и Вс",
      included: ["Трансфер", "Завтрак"]
    }
  }
];