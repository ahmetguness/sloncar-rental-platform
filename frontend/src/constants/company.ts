export const COMPANY_INFO = {
  brandName: 'Yaman Filo',
  legalName: 'Yaman Filo Otomotiv İnşaat Turizm İthalat ve İhracat San. Tic. Ltd. Şti.',
  foundingYear: '2013',
  corporateYear: '2017',
  website: 'https://yamanfilo.com',
  email: 'info@yamanfilo.com',
  taxId: '934 049 6595',
  mersisNo: '0934049659500001',
  secondHandLicenseNo: '4501778',
  chamberMembership: 'Manisa Ticaret ve Sanayi Odası (MTSO)',
  phones: {
    landline: {
      display: '0236 257 32 32',
      e164: '+902362573232',
      href: 'tel:+902362573232',
    },
    mobile: {
      display: '0546 239 26 26',
      e164: '+905462392626',
      href: 'tel:+905462392626',
      whatsappHref: 'https://wa.me/905462392626',
    },
  },
  social: {
    instagram: 'https://www.instagram.com/yamanfilotr',
    facebook: 'https://www.facebook.com/yamanfilo',
  },
  branches: [
    {
      id: 'sehzadeler',
      name: 'Yaman Filo Şehzadeler Merkez Şubesi',
      shortName: 'Şehzadeler Merkez',
      streetAddress: 'Arda Mah. 3202 Sk. No: 7/C',
      district: 'Şehzadeler',
      city: 'Manisa',
      postalCode: '45020',
      country: 'TR',
      phone: '+902362573232',
      phoneDisplay: '0236 257 32 32',
      description: 'Manisa merkez günlük, haftalık, aylık ve kurumsal filo kiralama genel merkezi.',
    },
    {
      id: 'muradiye',
      name: 'Yaman Filo Yunusemre Muradiye Şubesi',
      shortName: 'Yunusemre / Muradiye Şubesi',
      streetAddress: 'Muradiye Mah. Yeşil Sk. No: 3',
      district: 'Yunusemre',
      city: 'Manisa',
      postalCode: '45140',
      country: 'TR',
      phone: '+905462392626',
      phoneDisplay: '0546 239 26 26',
      description: 'Manisa Organize Sanayi Bölgesi (MOSB) ve Manisa Celal Bayar Üniversitesi Kampüsü hattındaki şube.',
    },
  ],
  serviceAreas: [
    'Manisa',
    'Şehzadeler',
    'Yunusemre',
    'Muradiye',
    'Manisa Organize Sanayi Bölgesi (MOSB)',
    'İzmir Adnan Menderes Havalimanı (ADB)',
  ],
} as const;

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'Manisa’da günlük araç kiralama için hangi şartlar aranıyor?',
    answer:
      'Yaman Filo’da araç grubuna göre genellikle en az 21 yaş ve en az 1–2 yıllık geçerli sürücü belgesi şartı uygulanır. Tüm kiralamalar Emniyet Genel Müdürlüğü KABİS (Kiralık Araç Bildirim Sistemi) ve %100 ticari rent a car kaskosu güvencesiyle sözleşmeli olarak yapılır.',
  },
  {
    question: 'Yaman Filo’nun Manisa’daki şubeleri nerede bulunuyor?',
    answer:
      'Manisa’da iki aktif şubemiz bulunmaktadır: Şehzadeler Merkez Şubemiz Arda Mah. 3202 Sk. No: 7/C adresinde; Yunusemre Muradiye Şubemiz ise Manisa Organize Sanayi Bölgesi (MOSB) ve Celal Bayar Üniversitesi Kampüsü hattındaki Muradiye Mah. Yeşil Sk. No: 3 adresindedir.',
  },
  {
    question: 'Manisa Organize Sanayi Bölgesi (MOSB) için uzun dönem filo kiralama hizmeti var mı?',
    answer:
      'Evet. Başta Manisa OSB firmaları olmak üzere kurumsal işletmelere minimum 12 ay (12–36 ay) sözleşmeli, sıfır kilometre anahtar teslim uzun dönem filo kiralama sunuyoruz. Bakım, sigorta, kasko, lastik ve vergi süreçleri tek sözleşmede yönetilir.',
  },
  {
    question: 'İzmir Adnan Menderes Havalimanı (ADB) üzerinden Manisa’ya araç teslimatı yapıyor musunuz?',
    answer:
      'Evet. Önceden yapılan rezervasyonlarda İzmir Adnan Menderes Havalimanı (ADB) varışlı yolcular için Manisa bağlantılı araç teslimatı ve iade planlaması yapılmaktadır. Detaylı saat ve uçuş bilgisi için 0236 257 32 32 veya 0546 239 26 26 numaralarından bize ulaşabilirsiniz.',
  },
  {
    question: 'Kiralık araçlarda kasko, bakım ve 7/24 yol yardım dahil mi?',
    answer:
      'Evet. Filomuzdaki araçların tamamı maksimum 3 yaşında, yetkili servis bakımlı ve ticari rent a car kaskoludur. Kiralama süresince 7/24 yol yardım ve ihtiyaç halinde ikame araç desteği sağlanır.',
  },
  {
    question: 'Manisa’da ikinci el araç satışı yapıyor musunuz?',
    answer:
      'Evet. T.C. Ticaret Bakanlığı İkinci El Motorlu Kara Taşıtı Ticareti Yetki Belgesi (Belge No: 4501778) güvencesiyle, servis geçmişi kayıtlı ve ekspertiz garantili araçlarımızı Yaman Plus çatısı altında satışa sunuyoruz.',
  },
];
