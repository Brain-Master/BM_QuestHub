/** Reviewed public profiles. Stable school/campus IDs are not presentation names. */
type CampusProfile = {address:string; latitude?:number; longitude?:number; metro?:string; district?:string; mapUrl:string; photoUrl?:string; photoAlt?:string; photoSource?:string; entranceNote?:string; directions?:string[]; contactNote?:string};
type SchoolProfile = {name:string; website?:string; telegram?:string; logoUrl:string; logoAlt?:string; description:string; verifiedAt:string; nameSource:string; preparing?:boolean; campuses:Record<string,CampusProfile>};
export const schoolProfiles: Record<string,SchoolProfile> = {
  "school-1416": {
    name: "Школа № 1416 «Лианозово»", website: "https://sch1416sv.mskobr.ru/",
    logoUrl: "/sites/school-1416/logo.webp",
    description: "Четыре группы ШМИ-1 по четвергам на Новгородской улице, 12. Преподаватель — Любченко Марина Викторовна.",
    verifiedAt: "2026-12-07", nameSource: "https://www.mos.ru/pgu2/activity/card/1108153",
    campuses: { "school-1416": {
      address: "Новгородская ул., 12", latitude: 55.895203541, longitude: 37.581229479,
      metro: "Алтуфьево", district: "Лианозово",
      mapUrl: "https://yandex.ru/maps/?pt=37.581229479,55.895203541&z=17&l=map",
      photoUrl: "/sites/school-1416/novgorodskaya-12-sign.webp",
      photoAlt: "Табличка у входа в корпус школы № 1416, Новгородская улица, 12",
      photoSource: "https://sch1416sv.mskobr.ru/showAlbum/30079/40",
      entranceNote: "Кабинет 318. Порядок прохода уточните у BrainMaster.",
    }},
  },
  "school-1539": {
    name:"ГБОУ города Москвы «Школа № 1539»",website:"https://gym1539sv.mskobr.ru/",
    logoUrl:"/sites/school-1539/malomoskovskaya-7-facade.jpg",logoAlt:"Фасад школы № 1539 на Маломосковской улице, 7",
    description:"Школа Молодого IT-Инженера BrainMaster в Алексеевском районе Москвы. На площадке открыт набор в четыре группы ШМИ-1 — первого года обучения — для детей 6–14 лет. Занятия по пятницам с декабря 2026 года по май 2027 года. Преподаватель — Тихомирова Марина Дмитриевна. Стоимость: 1 000 ₽ за занятие, 24 000 ₽ за курс. Выберите удобное время и подайте заявку на mos.ru.",
    verifiedAt:"2026-11-18",nameSource:"https://www.mos.ru/pgu2/activity/card/1098766",
    campuses:{"school-1539-malomoskovskaya-7":{
      address:"Маломосковская ул., 7",latitude:55.813850,longitude:37.644522,metro:"Алексеевская",district:"Алексеевский",
      mapUrl:"https://yandex.com/maps/org/shkola_1539_uchebny_korpus/1400695341/",
      photoUrl:"/sites/school-1539/malomoskovskaya-7-facade.jpg",photoAlt:"Фасад и территория школы № 1539: Маломосковская улица, 7",
      photoSource:"https://yandex.com/maps/org/shkola_1539_uchebny_korpus/1400695341/",
      entranceNote:"Занятия проходят в школьном здании по адресу Маломосковская улица, 7. Дом 7, корпус 1 — другой адрес. Вход и кабинет уточните перед первым занятием.",
      directions:["Ближайшее метро по карточкам mos.ru — «Алексеевская», ориентировочно 12 минут пешком. Постройте маршрут до Маломосковской улицы, 7.","Перед первым занятием уточните у BrainMaster вход, кабинет и порядок прохода ребёнка и сопровождающего."],
      contactNote:"Преподаватель BrainMaster — Тихомирова Марина Дмитриевна. Общий телефон школы: +7 (499) 299-15-39. Вопросы о программе и занятиях адресуйте BrainMaster.",
    }},
  },
  "school-37": {
    name:"ГБОУ города Москвы «Школа № 37»",website:"https://sch37.mskobr.ru/",logoUrl:"/sites/school-37/venue-avatar-original.jpg",logoAlt:"Здание школы № 37 на Мичуринском проспекте, 28",
    description:"Школа Молодого IT-Инженера BrainMaster в Раменках, на Мичуринском проспекте, 28. По средам, четвергам и пятницам: ШМИ-1 в 14:15 и 15:15, ШМИ-2 в 16:15. Каждая группа занимается один раз в неделю, занятие длится 45 минут. Преподаватель — Кузнецова Ольга Максимовна. Возраст 6–13 лет; стоимость — 1 375 ₽ за занятие. Выберите подходящий день и время в расписании.",
    verifiedAt:"2026-09-22",nameSource:"https://www.mos.ru/pgu2/activity/card/1019466",
    campuses:{"school-37-michurinsky-28":{address:"Мичуринский проспект, 28",latitude:55.702891,longitude:37.502471,metro:"Раменки",district:"Раменки",mapUrl:"https://yandex.com/maps/213/moscow/house/michurinskiy_prospekt_28/Z04YcwdiTUIGQFtvfXtxc3RqZQ==/",photoUrl:"/sites/school-37/michurinsky-28-original.jpg",photoAlt:"Фасад школы № 37: Мичуринский проспект, 28",photoSource:"https://yandex.com/maps/org/shkola_37_shkolny_korpus/1318471492/",
      entranceNote:"Занятия проходят в школьном здании на Мичуринском проспекте, 28. Точка на карте обозначает здание, не согласованный вход на занятие.",
      directions:["Откройте маршрут до Мичуринского проспекта, 28; ближайшая станция метро — «Раменки».","Перед первым занятием уточните у BrainMaster кабинет, вход и порядок прохода ребёнка и сопровождающего."],
      contactNote:"Преподаватель всех девяти групп — Кузнецова Ольга Максимовна. Назначение подтверждено BrainMaster; техническое поле mos.ru может содержать другое имя."}},
  },
  "bm-base-moscow": {
    name:"Мехвариум — база BrainMaster",logoUrl:"/sites/bm-base-moscow/mechvarium-mark.svg",preparing:false,
    description:"Мехвариум на Рязанском проспекте, 38. С 25 октября 2026 года — углублённый первый год Школы Молодого IT-Инженера для 1–6 классов. По воскресеньям, 90 минут (2 академических часа), 2 000 ₽ за занятие. Преподаватель — Ткаченко Артём Алексеевич. Запись и бронирование места через сайт.",
    verifiedAt:"2026-10-18",nameSource:"owner:2026-10-18",
    campuses:{"bm-base-moscow":{contactNote:"Набор открыт. Первое занятие — 25 октября 2026 года. Бронирование через сайт.",address:"Рязанский проспект, 38",latitude:55.71729,longitude:37.78857,district:"Рязанский",mapUrl:"https://yandex.ru/maps/?pt=37.78857,55.71729&z=17&l=map"}},
  },
  "school-1383": {
    name:"ГБОУ города Москвы «Школа № 1383»",website:"https://sch1383.mskobr.ru/",logoUrl:"/sites/school-1383/logo-original.jpg",
    description:"Корпус № 1 школы № 1383 находится на Дубнинской улице, 7. Здесь представлены годовые группы BrainMaster. Выберите программу и год обучения, затем сравните дни и время; точный адрес и ссылка на запись указаны у каждой группы.",
    verifiedAt:"2026-09-09",nameSource:"https://www.mos.ru/upload/documents/files/8595/Prikaz2405202327-08-28523.pdf",
    campuses:{"school-1383-verkhnie-likhobory":{address:"Дубнинская ул., 7",latitude:55.857830,longitude:37.566231,metro:"Верхние Лихоборы",mapUrl:"https://yandex.com/maps/org/shkola_1383_nachalnoye_obrazovaniye_korpus_1/1252310753/",photoUrl:"/sites/school-1383/dubninskaya-7-original.jpg"}},
  },
  "school-1517": {
    name:"ГБОУ города Москвы «Школа № 1517»",website:"https://1517.mskobr.ru/",logoUrl:"/sites/school-1517/logo-original.jpg",
    description:"Корпус № 4 школы № 1517 расположен на улице Тухачевского, 58, корп. 2. Годовые группы BrainMaster на этой странице относятся именно к этому адресу. Сравните доступные дни и время, а перед первым занятием уточните вход и кабинет у организатора.",
    verifiedAt:"2026-09-09",nameSource:"https://www.mos.ru/upload/documents/files/8595/Prikaz2405202327-08-28523.pdf",
    campuses:{"school-1517-narodnoe-opolchenie":{address:"ул. Тухачевского, 58, корп. 2",latitude:55.785725,longitude:37.457653,metro:"Народное Ополчение",mapUrl:"https://yandex.com/maps/org/shkola_1517_korpus_4/114546843084/",photoUrl:"/sites/school-1517/tukhachevskogo-58k2-original.jpg"}},
  },
  "school-2103": {
    name:"ГБОУ города Москвы «Школа № 2103»",website:"https://sch2103uz.mskobr.ru/",logoUrl:"/sites/school-2103/logo-original.jpg",
    description:"Годовые занятия Школы Молодого IT-Инженера BrainMaster проходят в двух корпусах школы № 2103 в Ясеневе. На Голубинской улице, 13, корп. 2 — ШМИ-1; на Голубинской улице, 5, корп. 4 — ШМИ-1, ШМИ-2 и ШМИ-3. Переключайте корпуса, чтобы сравнить дни и время. Одно занятие длится 45 минут (1 академический час) и стоит 1 000 ₽.",
    verifiedAt:"2026-09-21",nameSource:"https://t.me/school2103",
    campuses:{"school-2103-yasenevo":{address:"Голубинская ул., 13, корп. 2",latitude:55.602950,longitude:37.517538,metro:"Ясенево",district:"Ясенево",mapUrl:"https://yandex.com/maps/org/shkola_2103_shkolnoye_otdeleniye_korpus_4/1021683301/",photoUrl:"/sites/school-2103/golubinskaya-13k2-original.jpg",photoAlt:"Подход к территории корпуса: Голубинская ул., 13, корп. 2"},
      "school-2103-golubinskaya-5k4":{address:"Голубинская ул., 5, корп. 4",latitude:55.604812,longitude:37.517989,metro:"Ясенево",district:"Ясенево",mapUrl:"https://yandex.com/maps/org/shkola_2103_shkolnoye_otdeleniye_korpus_3/1379658584/"}},
  },
  "school-937": {
    name:"ГБОУ города Москвы «Школа № 937 имени Героя Российской Федерации А. В. Перова»",website:"https://sch937u.mskobr.ru/",logoUrl:"/sites/school-937/logo-original.jpg",
    description:"ШМИ-2 — второй год Школы Молодого IT-Инженера — на улице Маршала Захарова, 25. Четыре группы по пятницам: 14:00, 15:00, 16:00 и 17:00; занятие длится 45 минут и стоит 1 000 ₽. Каждая группа занимается один раз в неделю. Для детей 6–13 лет, преподаватель — Локтеева Ирина Дмитриевна. Не перепутайте: дом 25 и дом 25, корпус 2 — разные здания.",
    verifiedAt:"2026-09-22",nameSource:"https://www.mos.ru/pgu2/activity/card/1049854",
    campuses:{
      "school-937-marshala-zakharova-25":{address:"ул. Маршала Захарова, 25",latitude:55.619040,longitude:37.699562,metro:"Орехово",district:"Орехово-Борисово Северное",mapUrl:"https://yandex.com/maps/213/moscow/house/ulitsa_marshala_zakharova_25/Z04YcA5pTEMFQFtvfXpweHxnZA==/",photoUrl:"/sites/school-937/zakharova-25-original.jpg",photoAlt:"Здание школы № 937: ул. Маршала Захарова, 25 — не корпус 2",photoSource:"https://yandex.com/maps/org/shkola_937_imeni_geroya_rossiyskoy_federatsii_a_v_perova_zdaniye_1/1349921670/",
        entranceNote:"ШМИ-2 проходит в доме 25, кабинет 103. Не выбирайте в навигаторе соседний дом 25, корпус 2.",
        directions:["Постройте маршрут до ул. Маршала Захарова, 25; ближайшее метро — «Орехово».","Кабинет 103 указан организатором. Перед первым визитом уточните у BrainMaster вход и правила прохода."],
        contactNote:"Преподаватель — Локтеева Ирина Дмитриевна. Возраст 6–13 лет и преподаватель подтверждены BrainMaster; технические поля mos.ru могут отличаться."},
      "school-937-orekhovo":{address:"ул. Маршала Захарова, 25, корп. 2",latitude:55.619313,longitude:37.701485,metro:"Орехово",district:"Орехово-Борисово Северное",mapUrl:"https://yandex.com/maps/org/shkola_937_imeni_geroya_rossiyskoy_federatsii_a_v_perova_korpus_3/123788032512/",photoUrl:"/sites/school-937/zakharova-25k2-original.jpg",photoAlt:"Другой корпус школы № 937: ул. Маршала Захарова, 25, корп. 2",
        entranceNote:"Этот корпус сохранён в каталоге площадки. Четыре пятничные группы ШМИ-2 относятся к дому 25 без корпуса.",
        directions:["Для пятничных занятий ШМИ-2 выберите адрес «ул. Маршала Захарова, 25».","Наличие других занятий в этом корпусе проверяйте по расписанию."]}},
  },
  "mduc-ekt": {
    name:"Московский детско-юношеский центр экологии, краеведения и туризма",website:"https://mducekt.mskobr.ru/",logoUrl:"/sites/mduc-ekt/logo-original.jpg",
    description:"Центр дополнительного образования Москвы. На странице представлены площадки на Одесской, Мосфильмовской и Чертановской улицах. Перед поездкой обязательно сверьте корпус; наличие групп BrainMaster указано в расписании, а не определяется по профилю учреждения.",
    verifiedAt:"2026-09-09",nameSource:"https://prodod.moscow/archives/35478",
    campuses:{
      "mduc-ekt-odesskaya":{address:"Одесская ул., 12А",latitude:55.657700,longitude:37.590437,mapUrl:"https://yandex.com/maps/org/moskovskiy_detsko_yunosheskiy_tsentr_ekologii_krayevedeniya_i_turizma/1001378586/",photoUrl:"/sites/mduc-ekt/odesskaya-12a-original.jpg"},
      "mduc-ekt-mosfilmovskaya":{address:"Мосфильмовская ул., 55, корп. 1",latitude:55.702513,longitude:37.495523,mapUrl:"https://yandex.com/maps/org/moskovskiy_detsko_yunosheskiy_tsentr_ekologii_krayevedeniya_i_turizma/144348903354/",photoUrl:"/sites/mduc-ekt/mosfilmovskaya-55k1-original.jpg"},
    },
  },
  "school-17": {
    name: "ГБОУ города Москвы «Школа № 17»", website:"https://sch17uz.mskobr.ru/", telegram:"https://t.me/school17_moscow", logoUrl:"/sites/school-17/logo-original.jpg",
    description:"Образовательный комплекс в районе Коньково. На улице Введенского находятся школьное здание № 2 и отдельный блок начальных классов. Годовые группы BrainMaster из текущего расписания проходят по адресу Введенского, 28, стр. 1. Перед визитом сверьте корпус в карточке группы.",
    verifiedAt:"2026-09-09", nameSource:"https://www.mos.ru/upload/documents/files/5378/1201ot20122023PPEGIA-9.pdf",
    campuses: {
      "school-17-belyaevo":{address:"ул. Введенского, 27А",latitude:55.634305,longitude:37.534509,metro:"Беляево",district:"Коньково",mapUrl:"https://yandex.com/maps/org/shkola_17_shkolnoye_zdaniye_2/1005692174/",photoUrl:"/sites/school-17/vvedenskogo-27a-facade-original.jpg"},
      "school-17-vvedenskogo-28s1":{address:"ул. Введенского, 28, стр. 1",latitude:55.636719,longitude:37.531463,metro:"Беляево",district:"Коньково",mapUrl:"https://yandex.com/maps/org/shkola_17_blok_nachalnykh_klassov/20294205930/",photoUrl:"/sites/school-17/vvedenskogo-28s1-original.jpg"},
    },
  },
  "school-875": {
    name:"ГБОУ города Москвы «Школа № 875»", website:"https://sch875.mskobr.ru/", telegram:"https://t.me/sch_875",logoUrl:"/sites/school-875/logo-original.jpg",
    description:"Образовательный комплекс района Тропарёво-Никулино со школьными и дошкольными корпусами. Адрес годовой группы BrainMaster в текущем расписании — проспект Вернадского, 99, корп. 2. Школьный корпус № 6 по адресу 101, корп. 6 — другой адрес; проверьте место занятия до поездки.",
    verifiedAt:"2026-09-09",nameSource:"https://www.mos.ru/upload/documents/files/9423/232r.pdf",
    campuses:{
      "school-875-yugo-zapadnaya":{address:"проспект Вернадского, 101, корп. 6",latitude:55.663480,longitude:37.489953,metro:"Юго-Западная",district:"Тропарёво-Никулино",mapUrl:"https://yandex.com/maps/org/shkola_875_nachalnoye_osnovnoye_i_sredneye_obrazovaniye_korpus_6/237774459716/",photoUrl:"/sites/school-875/vernadskogo-101k6-original.jpg"},
      "school-875-vernadskogo-99k2":{address:"проспект Вернадского, 99, корп. 2",latitude:55.665473,longitude:37.491217,metro:"Юго-Западная",district:"Тропарёво-Никулино",mapUrl:"https://yandex.com/maps/org/shkola_875_doshkolnyye_gruppy_mir_detstva/1127751671/",photoUrl:"/sites/school-875/vernadskogo-99k2-original.jpg",photoAlt:"Вход на территорию корпуса: проспект Вернадского, 99, корп. 2"},
    },
  },
  "school-1212": {
    name:"ГБОУ города Москвы «Школа № 1212»",website:"https://sch1212.mskobr.ru/",telegram:"https://t.me/mos_sch1212",logoUrl:"/sites/school-1212/logo-original.jpg",
    description:"Образовательный комплекс в районе Ясенево. На странице собраны корпуса на Вильнюсской и Голубинской улицах и Новоясеневском проспекте. Годовые занятия BrainMaster представлены в корпусах на Вильнюсской, 14 и Голубинской, 21, корп. 3: сравните дни и время по каждому адресу.",
    verifiedAt:"2026-09-09",nameSource:"https://www.mos.ru/upload/documents/files/9423/232r.pdf",
    campuses:{
      "school-1212-yasenevo":{address:"Новоясеневский проспект, 24, корп. 3",latitude:55.603857,longitude:37.528669,metro:"Ясенево",district:"Ясенево",mapUrl:"https://yandex.com/maps/org/shkola_1212_korpus_4/1094327654/",photoUrl:"/sites/school-1212/novoyasenevsky-24k3-original.jpg"},
      "school-1212-vilnyusskaya-14":{address:"Вильнюсская ул., 14",latitude:55.598175,longitude:37.516499,metro:"Ясенево",district:"Ясенево",mapUrl:"https://yandex.com/maps/org/shkola_1212_korpus_1/1379281054/",photoUrl:"/sites/school-1212/vilnyusskaya-14-original.jpg"},
      "school-1212-golubinskaya-21k3":{address:"Голубинская ул., 21, корп. 3",latitude:55.601513,longitude:37.527067,metro:"Ясенево",district:"Ясенево",mapUrl:"https://yandex.com/maps/org/shkola_1212_korpus_3/14003409762/",photoUrl:"/sites/school-1212/golubinskaya-21k3-facade-original.jpg"},
    },
  },
  "school-2044": {
    name: "Школа № 2044 имени Героя Советского Союза А. М. Серебрякова",
    website: "https://sch2044sv-new.mskobr.ru/",
    telegram: "https://t.me/sch2044",
    logoUrl: "/sites/school-2044/logo-original.jpg",
    description: "Занятия BrainMaster в двух корпусах на Дмитровском шоссе. Все представленные группы — ШМИ-1, первый год обучения в Школе Молодого IT-Инженера. Сравните дни и время в обоих корпусах и выберите удобный адрес.",
    verifiedAt: "2026-09-09",
    nameSource: "https://www.mos.ru/upload/documents/files/5016/PRIKAZDLYaPYBLIKACIIPr-848.pdf",
    campuses: {
      "autumn-2026-2044-dolgoprudnaya-16-venue": {
        address: "Долгопрудная аллея, 16", metro: "Долгопрудная", district: "Северный",
        mapUrl: "https://yandex.com/maps/?text=Москва%2C%20Долгопрудная%20аллея%2C%2016",
        entranceNote: "Вход и кабинет уточните у организатора перед первым занятием.",
        contactNote: "Преподаватель годовых групп — Локтеева Ирина Дмитриевна. Подтверждено BrainMaster 10.10.2026.",
      },
      "school-2044-dmitrovskoe-169b": {
        latitude: 55.932261, longitude: 37.541054,
        address: "Дмитровское шоссе, 169Б", metro: "Физтех", district: "Северный",
        mapUrl: "https://yandex.com/maps/org/school_2044_named_after_a_m_serebryakov/219472700553/",
        photoUrl: "/sites/school-2044/dmitrovskoe-169b-original.jpg",
      },
      "school-2044-dmitrovskoe-165e-k8": {
        latitude: 55.927015, longitude: 37.542641,
        address: "Дмитровское шоссе, 165Е, корп. 8", metro: "Физтех", district: "Северный",
        mapUrl: "https://yandex.com/maps/org/shkola_2044_imeni_geroya_sovetskogo_soyuza_a_m_serebryakova_nachalnoye_obshcheye_obrazovaniye/1115783609/",
        photoUrl: "/sites/school-2044/dmitrovskoe-165e-k8-original.jpg",
      },
    },
  },
};

export function getSchoolProfile(slug: string) {
  return schoolProfiles[slug];
}

export function reviewedCampusProfile(schoolSlug: string, campusSlug: string) {
  const school = getSchoolProfile(schoolSlug);
  if (!school) return {};
  const campus = Object.entries(school.campuses).find(([slug]) => slug === campusSlug)?.[1];
  if (!campus) throw Error(`Unknown reviewed campus: ${campusSlug}`);
  return {
    name: school.name, displayName: school.name, logoUrl: school.logoUrl,
    address: campus.address,
    ...(campus.metro === undefined ? {} : {metro:campus.metro}),
    ...(campus.district === undefined ? {} : {district:campus.district}),
    latitude: campus.latitude, longitude: campus.longitude,
    ...(campus.photoUrl ? {photos:[{ url: campus.photoUrl, alt: campus.photoAlt ?? `${school.name}. ${campus.address}` }]} : school.preparing ? {photos:[]} : {}),
    entranceNote: school.preparing ? "Площадка ещё не открыта: идёт ремонт. Занятий пока нет, посещение не предусмотрено." : campus.entranceNote ?? "Точка на карте показывает расположение здания. Перед первым занятием уточните у организатора вход и кабинет.",
    directions: school.preparing ? ["Следите за объявлением об открытии Мехвариума в каналах BrainMaster."] : campus.directions ?? ["Выберите корпус и откройте маршрут по его адресу.", "Уточните вход и кабинет у организатора перед первым занятием."],
    ...(school.preparing ? {contactNote:"О дате открытия и начале занятий сообщим отдельно."} : campus.contactNote ? {contactNote:campus.contactNote} : {}),
  };
}
