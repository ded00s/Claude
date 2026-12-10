// ===== SOZLAMA: Supabase → Project Settings → API (Data API) =====
const SUPABASE_URL='https://fotpivhspeczgtkqvmkx.supabase.co';
const SUPABASE_KEY='sb_publishable_o1xr1JY2y9DnJd20m0gMXg_-T2_uNt1';   // publishable kalit — ochiq, sir emas. Himoya RLS siyosatlarida.
// ===================================================================
const SHOP={name:'Avaz Avto Parts',manager:'',show_prices:true,logo:'%%LOGO%%',phone:'',channel:'',addr:{uz:'',ru:''},hours:{uz:'',ru:''}};
const MAX_LINES=15,MAX_QTY=99;

// ---------- icons ----------
const SV=(d,w)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w||1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const HEART='<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>';
const I={
 bolt:SV('<path d="M13 3 5 13h6l-1 8 8-10h-6z"/>',2),
 car:SV('<path d="M3 15v-3l2-5h14l2 5v3a1 1 0 0 1-1 1h-1M3 15a1 1 0 0 0 1 1h1M5 16a2 2 0 1 0 4 0 2 2 0 1 0-4 0M15 16a2 2 0 1 0 4 0 2 2 0 1 0-4 0M9 16h6M3 12h18"/>'),
 search:SV('<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',2),
 home:SV('<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>'),
 grid:SV('<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>'),
 cart:SV('<path d="M3 4h2l2.4 11h10.2L20 7H6.2"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>'),
 bag:SV('<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>'),
 phone:SV('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/>'),
 chat:SV('<path d="M4 5h16v11H9l-5 4z"/>'),
 back:SV('<path d="M19 12H5M11 6l-6 6 6 6"/>',2),
 close:SV('<path d="M6 6l12 12M18 6 6 18"/>',2),
 chev:SV('<path d="m9 6 6 6-6 6"/>',2),
 check:SV('<path d="m5 12 5 5 9-10"/>',2.4),
 truck:SV('<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17" r="1.8"/><circle cx="17" cy="17" r="1.8"/>'),
 shield:SV('<path d="M12 3 5 6v6c0 4 3 7 7 9 4-2 7-5 7-9V6z"/><path d="m9 12 2 2 4-4"/>'),
 star:SV('<path d="m12 4 2.4 5 5.6.6-4.2 3.8 1.2 5.6L12 16.3 7 19l1.2-5.6L4 9.6 9.6 9z"/>'),
 pin:SV('<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>'),
 clock:SV('<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>'),
 tg:SV('<path d="m3 11 18-7-3 16-6-5-3 3v-5l9-7-11 6z"/>'),
 sun:SV('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
 moon:SV('<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>'),
 plus:SV('<path d="M12 5v14M5 12h14"/>',2.2),
 minus:SV('<path d="M5 12h14"/>',2.2),
 heart:SV(HEART),
 heartF:SV(HEART.replace('<path','<path fill="currentColor"')),
 share:SV('<path d="M12 15V4M8 8l4-4 4 4"/><path d="M5 12v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7"/>'),
 copy:SV('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/>'),
 sliders:SV('<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>'),
 sort:SV('<path d="M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4"/>'),
 trash:SV('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),
 alert:SV('<path d="M12 4 2.5 20h19z"/><path d="M12 10v4M12 17v.5"/>'),
 info:SV('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.5"/>'),
 history:SV('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>'),
 box:SV('<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>'),
 wrench:SV('<path d="M14.5 6.5a4 4 0 0 0-5.3 5.3L4 17l3 3 5.2-5.2a4 4 0 0 0 5.3-5.3l-2.5 2.5-2.3-.7-.7-2.3z"/>')
};
const CATS={
 brake:{uz:'Tormoz',ru:'Тормоза',c:'#e0533d',i:SV('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5"/><path d="M5.5 7.5A8 8 0 0 1 10 4.3" stroke-width="3.5"/>')},
 susp:{uz:'Podveska',ru:'Подвеска',c:'#1fa598',i:SV('<path d="M12 3v3M12 18v3M9 6h6v3H9zM9 15h6v3H9zM10 9l4 1.5-4 1.5 4 1.5-4 1.5"/>')},
 light:{uz:'Optika',ru:'Оптика',c:'#e8a91a',i:SV('<path d="M4 9c4-4 12-4 16 0v6c-4 4-12 4-16 0z"/><path d="M8 12h8M9 15h5"/>')},
 filter:{uz:'Filtrlar',ru:'Фильтры',c:'#3d9be0',i:SV('<rect x="4" y="6" width="16" height="12" rx="2"/><path d="M8 6v12M12 6v12M16 6v12"/>')},
 body:{uz:'Kuzov',ru:'Кузов',c:'#8a6be0',i:SV('<path d="M3 15v-3l2-5h14l2 5v3H3zM3 12h18"/><circle cx="7" cy="16" r="1.6"/><circle cx="17" cy="16" r="1.6"/>')},
 elec:{uz:'Elektrika',ru:'Электрика',c:'#2fb35a',i:SV('<rect x="5" y="7" width="14" height="12" rx="2"/><path d="M9 7V5M15 7V5M12 10l-2 3h4l-2 3"/>')},
 charge:{uz:'Zaryadlash',ru:'Зарядка',c:'#e0538f',i:SV('<path d="M7 3v5M13 3v5M5 8h10v4a5 5 0 0 1-10 0zM10 17v2a2 2 0 0 0 2 2h3a2 2 0 0 0 2-2v-6"/>')},
 tyre:{uz:'Shinalar',ru:'Шины',c:'#7d8da0',i:SV('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3"/><path d="M12 3.5V9M12 15v5.5M3.5 12H9M15 12h5.5"/>')},
 cool:{uz:'Sovutish',ru:'Климат',c:'#1bb8c9',i:SV('<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5"/>')},
 interior:{uz:'Salon',ru:'Салон',c:'#c0844a',i:SV('<path d="M8 4h5a2 2 0 0 1 2 2l-1 8H8.5a2 2 0 0 1-2-2.2z"/><path d="M6 14h11l1 4H7zM9 18v3M15 18v3"/>')},
 fluid:{uz:'Suyuqliklar',ru:'Жидкости',c:'#6f7bf7',i:SV('<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"/>')},
 other:{uz:'Boshqa',ru:'Другое',c:'#8e8e93',i:SV('<circle cx="6" cy="12" r="1.5" fill="currentColor"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/><circle cx="18" cy="12" r="1.5" fill="currentColor"/>')}
};

// ---------- texts [uz, ru] ----------
const W={
 sub:['Elektromobil ehtiyot qismlari','Запчасти для электромобилей'],
 home:['Asosiy','Главная'],tOrders:['Arizalar','Заказы'],catalog:['Katalog','Каталог'],cartT:['Savat','Корзина'],orders:['Buyurtmalar','Заказы'],contact:['Aloqa','Контакты'],
 pickCar:['Mashinangizni tanlang','Выберите свою машину'],pickCarS:['Faqat mos keladigan detallar koʻrinadi','Покажем только подходящие детали'],
 myCar:['Mening mashinam','Моя машина'],change:['oʻzgartirish','изменить'],
 search:['Detal nomi, artikul yoki model','Деталь, артикул или модель'],recent:['Yaqinda qidirilgan','Недавние запросы'],
 promoT:['Elektromobilingiz uchun barcha detallar','Все запчасти для вашего электромобиля'],promoS:['Original, 1-sort va analog. Narx va mavjudlikni menejer tasdiqlaydi.','Оригинал, 1-сорт и аналоги. Цену и наличие подтвердит менеджер.'],
 stParts:['detal','деталей'],stModels:['model','моделей'],stCats:['boʻlim','разделов'],
 cats:['Boʻlimlar','Разделы'],newA:['Yangi kelganlar','Новинки'],forCar:['{0} uchun','Для {0}'],univ:['Har qanday elektromobilga','Для любого электромобиля'],brandsT:['Mashhur brendlar','Популярные марки'],
 seeAll:['Barchasi','Все'],all:['Hammasi','Все'],
 pk1:['Sifat kafolati','Гарантия качества'],pk2:['Toshkentda shu kuni','По Ташкенту в тот же день'],pk3:['VIN boʻyicha tanlash','Подбор по VIN'],
 reqPart:['Detal soʻrash','Запросить деталь'],reqS:['Topa olmadingizmi? Yozing — topib beramiz','Не нашли? Напишите — найдём'],
 schemaT:['Mashinada tanlang','Выберите на машине'],schemaS:['Nuqtaga bosing — oʻsha joydagi detallar chiqadi','Нажмите на точку — покажем детали для этого места'],
 z_front:['Old qism','Перед'],z_rear:['Orqa qism','Зад'],z_side:['Kuzov va eshiklar','Кузов и двери'],z_wheel:['Gʻildirak va tormoz','Колёса и тормоза'],z_interior:['Salon','Салон'],z_under:['Batareya va elektrika','Батарея и электрика'],
 universal:['Barcha elektromobillar','Все электромобили'],
 ok:['Bor','В наличии'],low:['Oxirgi donalar','Последние штуки'],ord:['Buyurtma asosida','Под заказ'],
 ask:['Narxi soʻrov boʻyicha','Цена по запросу'],cur:['soʻm','сум'],
 found:['{0} ta detal','Найдено: {0}'],noneT:['Hech narsa topilmadi','Ничего не нашли'],noneS:['Filtrlarni oʻzgartiring yoki detalni soʻrang — topib beramiz','Измените фильтры или запросите деталь — найдём'],
 resetF:['Filtrlarni tozalash','Сбросить фильтры'],favs:['Saralanganlar','Избранное'],
 sortT:['Saralash','Сортировка'],s_def:['Tavsiya etilgan','Рекомендуемые'],s_cheap:['Avval arzonlari','Сначала дешевле'],s_exp:['Avval qimmatlari','Сначала дороже'],s_name:['Nomi boʻyicha','По названию'],s_new:['Avval yangilari','Сначала новинки'],
 filterT:['Filtrlar','Фильтры'],f_avT:['Mavjudlik','Наличие'],f_qT:['Sifat','Качество'],f_priced:['Faqat narxi koʻrsatilgan','Только с ценой'],apply:['Koʻrsatish ({0})','Показать ({0})'],
 q_o:['Original','Оригинал'],q_f:['1-sort','1-сорт'],q_a:['Analog','Аналог'],
 q_orig:['Sifati: original','Качество: оригинал'],q_first:['Sifati: birinchi sort','Качество: первый сорт'],q_analog:['Sifati: analog','Качество: аналог'],
 art:['Artikul','Артикул'],copied:['Nusxa olindi','Скопировано'],shareL:['Ulashish','Поделиться'],
 fits:['Mos keladi','Подходит'],fitsOk:['{0} ga mos keladi','Подходит к {0}'],fitsUni:['Barcha elektromobillarga mos','Подходит ко всем электромобилям'],fitsNo:['{0} ga mos kelmasligi mumkin. Menejerdan soʻrang.','Может не подойти к {0}. Уточните у менеджера.'],
 priceNote:['Yakuniy narxni menejer tasdiqlaydi','Итоговую цену подтвердит менеджер'],
 warranty:['Sifatiga kafolat beriladi','Гарантия на качество'],delivery:['Oʻzbekiston boʻylab yetkazib berish','Доставка по Узбекистану'],vinChk:['VIN boʻyicha moslikni tekshirib beramiz','Проверим совместимость по VIN'],
 similar:['Oʻxshash detallar','Похожие детали'],
 toCart:['Savatga','В корзину'],inCart:['Savatda · {0}','В корзине · {0}'],buyNow:['Buyurtma','Заказать'],call:['Qoʻngʻiroq','Позвонить'],
 added:['Savatga qoʻshildi','Добавлено в корзину'],addedN:['Savatda: {0} ta','В корзине: {0} шт.'],goCart:['Savat','Корзина'],cartFull:['Savat toʻldi: {0} xil detalgacha','Корзина заполнена: до {0} позиций'],
 cartEmpty:['Savat boʻsh','Корзина пуста'],cartEmptyS:['Katalogdan detal tanlang va «+» ni bosing','Выберите деталь в каталоге и нажмите «+»'],
 items:['{0} ta detal','{0} шт.'],total:['Jami','Итого'],plusAsk:['+ narxi soʻrov boʻyicha detallar','+ позиции с ценой по запросу'],checkout:['Rasmiylashtirish','Оформить'],clearCart:['Savatni tozalash','Очистить корзину'],cleared:['Savat tozalandi','Корзина очищена'],undo:['Qaytarish','Вернуть'],
 orderT:['Buyurtmani rasmiylashtirish','Оформление заказа'],orderS:['Menejer siz bilan bogʻlanib, narx va mavjudlikni tasdiqlaydi. Toʻlov — detalni olganda.','Менеджер свяжется и подтвердит цену и наличие. Оплата — при получении.'],
 name:['Ismingiz','Ваше имя'],phoneL:['Telefon raqam','Номер телефона'],phoneH:['Masalan: +998 90 123 45 67','Например: +998 90 123 45 67'],
 dlvT:['Qanday olasiz?','Как получить?'],pickup:['Doʻkondan olib ketish','Самовывоз'],dlvr:['Yetkazib berish','Доставка'],addrL:['Manzil','Адрес'],addrPh:['Shahar, koʻcha, uy','Город, улица, дом'],
 note:['Izoh (ixtiyoriy)','Комментарий (необязательно)'],notePh:['Masalan: VIN raqam yoki qulay vaqt','Например: VIN или удобное время'],
 partPh:['Qaysi detal kerak? Mashina, yil, VIN boʻlsa yozing','Какая деталь нужна? Машина, год, VIN если есть'],detail:['Detal','Деталь'],
 send:['Yuborish','Отправить'],sending:['Yuborilmoqda…','Отправка…'],
 needName:['Ismingizni yozing','Укажите имя'],needPhone:['Raqamni toʻliq yozing: +998 XX XXX XX XX','Укажите номер полностью: +998 XX XXX XX XX'],needPart:['Qaysi detal kerakligini yozing','Напишите, какая деталь нужна'],needAddr:['Yetkazish manzilini yozing','Укажите адрес доставки'],
 sendErr:['Yuborilmadi. Internetni tekshirib, qayta urinib koʻring','Не отправилось. Проверьте интернет и попробуйте снова'],tooMany:['Juda koʻp ariza. Birozdan soʻng urinib koʻring','Слишком много заявок. Попробуйте чуть позже'],
 sentT:['Ariza yuborildi!','Заявка отправлена!'],sentS:['Menejer tez orada siz bilan bogʻlanadi','Менеджер скоро с вами свяжется'],staffSee:['Doʻkon xodimlari Telegram guruhida koʻradi:','Сотрудники магазина увидят в Telegram-группе:'],okBtn:['Yaxshi','Хорошо'],
 msgOrder:['🛒 Yangi buyurtma','🛒 Новый заказ'],msgReq:['🔎 Detal soʻrovi','🔎 Запрос детали'],client:['Mijoz','Клиент'],tel:['Tel','Тел'],count:['Soni','Кол-во'],forCarL:['Mashina','Машина'],cmt:['Izoh','Комментарий'],basket:['Savat','Корзина'],
 noOrders:['Hali buyurtma yoʻq','Заказов пока нет'],noOrdersS:['Katalogdan detal tanlang va savat orqali buyurtma bering','Выберите детали в каталоге и оформите заказ из корзины'],
 stNew:['Yangi · menejer bogʻlanadi','Новый · менеджер свяжется'],partReq:['Detal soʻrovi','Запрос детали'],
 cancel:['Bekor qilish','Отменить'],cancelQ:['Arizani bekor qilasizmi?','Отменить заявку?'],cancelS:['Menejer bu ariza bekor qilinganini koʻradi','Менеджер увидит, что заявка отменена'],yesCancel:['Ha, bekor qilish','Да, отменить'],noBtn:['Yoʻq','Нет'],
 cancelledT:['Ariza bekor qilindi','Заявка отменена'],cantCancel:['Bekor qilib boʻlmadi: menejer arizani allaqachon koʻrib chiqqan','Не удалось отменить: менеджер уже взял заявку'],
 cst_called:['Menejer bogʻlandi','Менеджер связался'],cst_done:['Bajarildi','Выполнена'],cst_cancelled:['Bekor qilingan','Отменена'],removeL:['Oʻchirish','Удалить'],removedT:['Roʻyxatdan oʻchirildi','Удалено из списка'],
 addr:['Manzil','Адрес'],hours:['Ish vaqti','Часы работы'],chanS:['Yangi kelgan detallar har kuni','Новые поступления каждый день'],writeMgr:['Menejerga yozish','Написать менеджеру'],
 howT:['Qanday buyurtma beriladi','Как сделать заказ'],how1:['Mashinangizni tanlang — mos detallar koʻrinadi','Выберите машину — покажем подходящие детали'],how2:['Detallarni savatga qoʻshing','Добавьте детали в корзину'],how3:['Raqamingizni qoldiring — menejer qoʻngʻiroq qiladi','Оставьте номер — менеджер перезвонит'],
 telShow:['Raqam: {0}','Номер: {0}'],newL:['YANGI','NEW'],brand:['Marka','Марка'],model:['Model','Модель'],clearCar:['Barcha mashinalar','Все машины'],carSet:['Mashina: {0}','Машина: {0}'],carQ:['Model qidirish: Song, Zeekr, L9…','Поиск модели: Song, Zeekr, L9…'],popular:['Mashhur','Популярные'],allBrands:['Barcha markalar','Все марки'],noCar:['Bunday model topilmadi. Detal soʻrovida yozing.','Модель не найдена. Укажите её в запросе детали.'],
 langT:['Til: oʻzbekcha','Язык: русский'],
 loading:['Yuklanmoqda…','Загрузка…'],errT:['Maʼlumot yuklanmadi','Не удалось загрузить'],errS:['Internetni tekshirib, qayta urinib koʻring','Проверьте интернет и попробуйте снова'],retry:['Qayta urinish','Повторить'],
 demoN:['Namuna katalog koʻrsatilmoqda. Narxlar namuna uchun.','Показан пример каталога. Цены — для примера.'],
 // admin
 adminT:['Admin','Админ'],staffLogin:['Xodimlar uchun kirish','Вход для сотрудников'],loginHint:['Faqat doʻkon xodimlari uchun','Только для сотрудников магазина'],email:['Email','Email'],pass:['Parol','Пароль'],login:['Kirish','Войти'],logout:['Chiqish','Выйти'],
 badLogin:['Email yoki parol notoʻgʻri','Неверный email или пароль'],notAdmin:['Bu akkauntga admin huquqi berilmagan','У этого аккаунта нет прав админа'],loggedIn:['Admin rejimi yoqildi','Режим админа включён'],adminPanel:['Admin panel','Админ-панель'],
 aProducts:['Mahsulotlar','Товары'],aOrders:['Buyurtmalar','Заявки'],addProd:['Yangi mahsulot','Новый товар'],hiddenL:['yashirilgan','скрыт'],aFind:['Mahsulot qidirish','Поиск товара'],aEmptyDb:['Bazada mahsulot yoʻq. Mijozlarga namuna katalog koʻrsatilmoqda — supabase/seed.sql ni ishga tushiring yoki «Yangi mahsulot» qoʻshing.','В базе нет товаров. Покупателям показан пример каталога — запустите supabase/seed.sql или добавьте «Новый товар».'],
 f_photo:['Rasm qoʻshish','Добавить фото'],f_photoCh:['Almashtirish uchun rasmga bosing','Нажмите на фото, чтобы заменить'],f_nameUz:['Nomi (oʻzbekcha)','Название (узб.)'],f_nameRu:['Nomi (ruscha)','Название (рус.)'],f_cat:['Boʻlim','Раздел'],
 f_fits:['Qaysi mashinalarga mos','К каким машинам подходит'],f_fitsHint:['Hech biri tanlanmasa — barcha elektromobillarga','Ничего не выбрано — подходит ко всем'],f_sku:['Artikul','Артикул'],f_price:['Narx, soʻm','Цена, сум'],f_priceHint:['Boʻsh qoldirilsa — «narxi soʻrov boʻyicha»','Пусто — «цена по запросу»'],
 f_av:['Mavjudlik','Наличие'],f_q:['Sifat','Качество'],f_new:['«YANGI» belgisi','Значок «NEW»'],f_active:['Katalogda koʻrsatish','Показывать в каталоге'],saveBtn:['Saqlash','Сохранить'],saving:['Kuting…','Подождите…'],savedOk:['Saqlandi','Сохранено'],
 needNameUz:['Oʻzbekcha nomini yozing','Укажите название на узбекском'],saveErr:['Saqlanmadi. Qayta urinib koʻring','Не сохранилось. Попробуйте ещё раз'],
 zoneL:['Mashinadagi joyi','Место на машине'],zoneAuto:['Avto','Авто'],zoneHint:['«Avto» — boʻlimga qarab aniqlanadi','«Авто» — определяется по разделу'],
 delProd:['Mahsulotni oʻchirish','Удалить товар'],delQ:['Mahsulot butunlay oʻchirilsinmi?','Удалить товар навсегда?'],delS:['Katalogdan va bazadan oʻchadi, rasmi ham. Vaqtincha yashirish uchun «Katalogda koʻrsatish»ni oʻchiring.','Товар и фото удалятся из каталога и базы. Чтобы скрыть временно, выключите «Показывать в каталоге».'],
 yesDel:['Ha, oʻchirish','Да, удалить'],deletedT:['Mahsulot oʻchirildi','Товар удалён'],editL:['Tahrirlash','Изменить'],
 st_new:['Yangi','Новая'],st_called:['Qoʻngʻiroq qilindi','Позвонили'],st_done:['Bajarildi','Выполнена'],st_cancelled:['Bekor qilindi','Отменена'],setStatus:['Holatni tanlang','Выберите статус'],noAOrders:['Hali buyurtma yoʻq','Заявок пока нет'],aEmptyP:['Mahsulot yoʻq','Товаров нет']
};

// ---------- state & utils ----------
let lang='uz',theme='dark',car=null;
const ls={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
try{lang=localStorage.getItem('cat-lang')||'uz';theme=localStorage.getItem('cat-theme')||'dark';car=localStorage.getItem('cat-car')||null}catch(e){}
const saveRaw=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
const t=(k,...a)=>{let s=W[k]?W[k][lang==='uz'?0:1]:k;a.forEach((v,i)=>{s=s.split('{'+i+'}').join(v)});return s};
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=n=>Number(n).toLocaleString('ru-RU').replace(/[\s,  ]/g,' ');
const norm=s=>String(s||'').toLowerCase().replace(/[ʻʼ’‘`´']/g,"'").replace(/ё/g,'е');
const pn=p=>lang==='uz'?p.uz:p.ru;
const cn=k=>(CATS[k]||CATS.other)[lang];
const fitsCar=p=>!car||!p.m.length||p.m.includes(car);
const showP=p=>SHOP.show_prices&&p.price!=null;
const art=p=>{const c=CATS[p.cat]||CATS.other;return p.photo?`<img src="${esc(p.photo)}" alt="" loading="lazy" decoding="async">`:`<span style="color:${c.c};display:contents">${c.i}</span>`};
const artBg=p=>p.photo?'':`background:color-mix(in srgb,${(CATS[p.cat]||CATS.other).c} 14%,var(--tile))`;
const price=(p,cls)=>showP(p)?`<span class="${cls||'pr'}">${num(p.price)} ${t('cur')}</span>`:`<span class="${cls||'pr'} ask">${t('ask')}</span>`;
const avb=p=>`<span class="av a-${p.av}">${t(p.av)}</span>`;
const hm=()=>new Date().toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'});
const scr=$('#scr');

let MODELS={},P=[],demo=false,state='loading';
let view='home',stack=[],cur=null,q='',cat='all',zone=null,sortBy='def';
let filt={fav:false,av:[],q:[],priced:false};
let cart=ls.get('cat-cart',[]).filter(x=>x&&typeof x.id==='number'&&x.qty>0);
let favs=ls.get('cat-favs',[]);
let recent=ls.get('cat-recent',[]);
let orders=ls.get('cat-orders',[]);if(!Array.isArray(orders))orders=[];
let me=ls.get('cat-me',{});
let TG=null;

const byId=id=>P.find(x=>x.id===id);
const saveCart=()=>ls.set('cat-cart',cart);
const cartQty=id=>(cart.find(x=>x.id===id)||{}).qty||0;
const cartCount=()=>cart.reduce((s,x)=>s+(byId(x.id)?x.qty:0),0);
const cartItems=()=>cart.map(x=>({p:byId(x.id),qty:x.qty})).filter(x=>x.p);
const isFav=id=>favs.includes(id);

// ---------- data ----------
const API=()=>SUPABASE_URL.replace(/\/+$/,'')+'/rest/v1/';
const hdrs=()=>{const h={apikey:SUPABASE_KEY,'Content-Type':'application/json'};if(SUPABASE_KEY.startsWith('eyJ'))h.Authorization='Bearer '+SUPABASE_KEY;return h};
async function getJSON(path){const r=await fetch(API()+path,{headers:hdrs()});if(!r.ok)throw new Error(r.status);return r.json()}
function photoUrl(v){v=String(v||'').trim();if(!v)return null;if(/^https:\/\//.test(v))return v;if(/^[a-z]+:/i.test(v))return null;return SUPABASE_URL.replace(/\/+$/,'')+'/storage/v1/object/public/products/'+v.split('/').map(encodeURIComponent).join('/')}
const avMap=a=>a==='order'?'ord':(a==='low'?'low':'ok');
function mapRow(x,i){return {id:x.id,uz:x.name_uz||'',ru:x.name_ru||x.name_uz||'',cat:CATS[x.category]?x.category:'other',m:String(x.fits||'').split(',').map(v=>v.trim()).filter(Boolean),sku:x.sku||'',price:x.price,av:avMap(x.availability),q:x.quality,photo:photoUrl(x.photo_url),zone:x.zone||null,nw:!!x.is_new,o:i}}
function demoProducts(){return DEMO.map((d,i)=>({id:-(i+1),cat:d[0],uz:d[1],ru:d[2],sku:d[3],price:d[4],av:avMap(d[5]),q:d[6],m:d[7]?d[7].split(';'):[],nw:!!d[8],photo:null,zone:null,o:i,demo:true}))}
function buildModels(dbCars){
 const db={};(dbCars||[]).forEach(c=>{(db[c.brand]=db[c.brand]||[]).push(c.model)});
 const order=[...CARS.map(c=>c[0]),...Object.keys(db).filter(b=>!CARS.some(c=>c[0]===b))];
 MODELS={};order.forEach(b=>{const own=(CARS.find(c=>c[0]===b)||[0,[]])[1];MODELS[b]=[...new Set([...(db[b]||[]),...own])]});
}
const allModels=()=>Object.entries(MODELS).flatMap(([b,ms])=>ms.map(m=>b+' '+m));
async function loadAll(){
 state='loading';render();
 try{
  if(!SUPABASE_URL||!SUPABASE_KEY)throw new Error('noconfig');
  const [shop,cars,prods]=await Promise.all([getJSON('shop?select=*&id=eq.1'),getJSON('cars?select=brand,model&order=brand.asc,sort.asc'),getJSON('products?select=*&is_active=eq.true&order=sort.asc,created_at.desc')]);
  if(shop[0]){const x=shop[0];Object.assign(SHOP,{name:x.name||SHOP.name,phone:x.phone||'',channel:x.channel||'',manager:x.manager||'',show_prices:x.show_prices!==false,addr:{uz:x.address_uz||'',ru:x.address_ru||x.address_uz||''},hours:{uz:x.hours_uz||'',ru:x.hours_ru||x.hours_uz||''}})}
  buildModels(cars);
  demo=!prods.length;P=demo?demoProducts():prods.map(mapRow);
  state='ready';
 }catch(e){
  if(e.message==='noconfig'){buildModels([]);demo=true;P=demoProducts();state='ready'}else state='error';
 }
 if(state==='ready'){cart=cart.filter(x=>byId(x.id));saveCart()}
 render();
}

// ---------- search / filter ----------
function hay(p){return p._h||(p._h=norm([p.uz,p.ru,p.sku,p.m.join(' '),CATS[p.cat].uz,CATS[p.cat].ru].join(' ')))}
function matchQ(p,s){if(!s)return true;const h=hay(p);return norm(s).split(/\s+/).filter(Boolean).every(w=>h.includes(w))}
const ZONES=['front','interior','side','rear','wheel','under'];
const ZDEF={brake:'wheel',susp:'wheel',tyre:'wheel',light:'front',cool:'front',fluid:'front',filter:'interior',interior:'interior',body:'side',elec:'under',charge:'under'};
const zoneOf=p=>p.zone||ZDEF[p.cat]||null;
const ZPOS={front:[7.5,58],interior:[47,33],side:[69,56],rear:[94.5,52],wheel:[23.6,75],under:[47,75]};
const fCount=()=>filt.av.length+filt.q.length+(filt.priced?1:0)+(filt.fav?1:0);
function listItems(o={}){
 const s=q.trim(),f=o.filt||filt;
 let it=P.filter(p=>fitsCar(p)&&(!zone||zoneOf(p)===zone)&&(cat==='all'||p.cat===cat)&&matchQ(p,s)
  &&(!f.fav||isFav(p.id))&&(!f.av.length||f.av.includes(p.av))&&(!f.q.length||f.q.includes(p.q))&&(!f.priced||showP(p)));
 const pr=p=>showP(p)?p.price:null;
 const S={def:(a,b)=>(car?(b.m.includes(car)-a.m.includes(car)):0)||a.o-b.o,
  cheap:(a,b)=>(pr(a)==null)-(pr(b)==null)||pr(a)-pr(b),exp:(a,b)=>(pr(a)==null)-(pr(b)==null)||pr(b)-pr(a),
  name:(a,b)=>pn(a).localeCompare(pn(b)),new:(a,b)=>b.nw-a.nw||a.o-b.o};
 return it.sort(S[sortBy]||S.def);
}
function addRecent(s){s=s.trim();if(s.length<2)return;recent=[s,...recent.filter(x=>norm(x)!==norm(s))].slice(0,6);ls.set('cat-recent',recent)}

// ---------- theme / feedback ----------
const sysLight=()=>matchMedia('(prefers-color-scheme: light)').matches;
const mode=()=>theme==='auto'?(sysLight()?'light':'dark'):theme;
function applyTheme(){document.documentElement.dataset.mode=mode();const m=document.querySelector('meta[name=theme-color]');if(m)m.content=mode()==='dark'?'#131315':'#f5f5f2'}
applyTheme();document.documentElement.lang=lang;
function haptic(k){try{TG&&TG.HapticFeedback&&(k==='sel'?TG.HapticFeedback.selectionChanged():k?TG.HapticFeedback.notificationOccurred(k):TG.HapticFeedback.impactOccurred('light'))}catch(e){}}
function toast(x,act,fn){haptic();const el=$('#toast');el.innerHTML=`<span>${esc(x)}</span>${act?`<button type="button">${esc(act)}</button>`:''}`;const ft=$('#foot'),tb=$('#tabs');el.style.bottom=((ft.hidden?0:ft.offsetHeight)+(tb.hidden?0:tb.offsetHeight)+12)+'px';el.hidden=false;if(act)el.querySelector('button').onclick=()=>{el.hidden=true;fn()};clearTimeout(toast.h);toast.h=setTimeout(()=>el.hidden=true,act?4000:2400)}
let sheetClose=null;
function openSheet(html,bind,onClose){const bg=$('#sheetbg'),sh=$('#sheet');sh.innerHTML=html;bg.hidden=sh.hidden=false;bg.onclick=closeSheet;sh.scrollTop=0;sheetClose=onClose||null;bind&&bind();syncBack()}
function closeSheet(){$('#sheetbg').hidden=$('#sheet').hidden=true;const f=sheetClose;sheetClose=null;f&&f();syncBack()}
const sheetOpen=()=>!$('#sheet').hidden;
function copyText(s){const ok=()=>toast(t('copied'));try{navigator.clipboard.writeText(s).then(ok,()=>fb())}catch(e){fb()}function fb(){const a=document.createElement('textarea');a.value=s;document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(e){}a.remove()}}
const tme=h=>{h=String(h||'').trim();if(!h)return '';if(/^https:\/\//.test(h))return h;if(/^[a-z]+:/i.test(h))return '';return 'https://t.me/'+h.replace(/^@/,'')};
function openLink(u){if(!u||!/^https:\/\//.test(u))return;try{if(TG&&/^https:\/\/t\.me\//.test(u)){TG.openTelegramLink(u);return}}catch(e){}window.open(u,'_blank','noopener')}
function callShop(){const tel=String(SHOP.phone||'').replace(/[^\d+]/g,'');if(!tel){toast(t('telShow','—'));return}location.href='tel:'+tel}
function fmtPhone(v){let d=String(v||'').replace(/\D/g,'');if(d.startsWith('998'))d=d.slice(3);d=d.slice(0,9);return '+998'+(d?' '+[d.slice(0,2),d.slice(2,5),d.slice(5,7),d.slice(7,9)].filter(Boolean).join(' '):' ')}
const phoneOk=v=>String(v).replace(/\D/g,'').replace(/^998/,'').length===9;

// ---------- navigation ----------
const BACKV=['product','admin','aform'];
function go(v,opts={}){
 if(opts.push)stack.push({v:view,cur,top:scr.scrollTop});
 if(opts.reset)stack=[];
 view=v;render();scr.scrollTop=opts.top||0;
}
function goBack(){if(sheetOpen()){closeSheet();return}const s=stack.pop();if(!s){go('home');return}if(view==='aform')editing=null;cur=s.cur;go(s.v,{top:s.top})}
function syncBack(){if(!TG)return;try{(stack.length||sheetOpen())?TG.BackButton.show():TG.BackButton.hide()}catch(e){}}
function openProduct(id){cur=id;go('product',{push:true})}

// ---------- chrome ----------
function header(){
 const back=BACKV.includes(view)&&stack.length;
 $('#hd').innerHTML=`${back?`<button class="ib" id="hback" aria-label="Orqaga / Назад">${I.back}</button>`:`<span class="logo">${SHOP.logo?`<img src="${SHOP.logo}" alt="">`:I.bolt}</span>`}
  <span class="nm"><b>${esc(SHOP.name)}</b><small>${t('sub')}</small></span>
  ${isAdmin&&view!=='admin'&&view!=='aform'?`<button class="ib acc" id="hadm" aria-label="${t('adminPanel')}">${I.shield}</button>`:''}
  <button class="lb" id="lng" aria-label="Til / Язык"><span${lang==='uz'?' class="on"':''}>UZ</span><span${lang==='ru'?' class="on"':''}>RU</span></button>
  <button class="ib" id="thm" aria-label="${mode()==='dark'?'Light':'Dark'} theme">${mode()==='dark'?I.sun:I.moon}</button>`;
 if(back)$('#hback').onclick=goBack;
 const ha=$('#hadm');if(ha)ha.onclick=()=>go('admin',{push:true});
 $('#lng').onclick=()=>{lang=lang==='uz'?'ru':'uz';saveRaw('cat-lang',lang);document.documentElement.lang=lang;render();toast(t('langT'))};
 $('#thm').onclick=()=>{theme=mode()==='dark'?'light':'dark';saveRaw('cat-theme',theme);applyTheme();render()};
 if(TG){try{const bg=getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();TG.setHeaderColor(bg);TG.setBackgroundColor(bg);TG.setBottomBarColor&&TG.setBottomBarColor(bg)}catch(e){}}
 syncBack();
}
function tabs(bump){
 const T=[['home',t('home'),I.home],['catalog',t('catalog'),I.grid],['cart',t('cartT'),I.cart],['orders',t('tOrders'),I.bag],['contact',t('contact'),I.phone]];
 const act=view==='product'?((stack[0]||{}).v||'catalog'):view==='admin'||view==='aform'?'contact':view;
 const live=orders.filter(o=>!['done','cancelled'].includes(o.st)).length,cc=cartCount();
 $('#tabs').innerHTML=T.map(([v,l,ic])=>{const n=v==='cart'?cc:v==='orders'?live:0;return `<button class="tab${act===v?' on':''}" data-t="${v}"${act===v?' aria-current="page"':''}>${ic}${n?`<i${v==='cart'&&bump?' class="bump"':''}>${n>99?'99+':n}</i>`:''}<span>${l}</span></button>`}).join('');
 $('#tabs').querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const v=b.dataset.t;haptic('sel');if(v==='catalog'&&view==='catalog'){zone=null;q='';cat='all'}go(v,{reset:true})});
}
function render(){
 header();
 ({home,catalog,product,cart:cartV,orders:ordersV,contact,admin:adminV,aform:aformV})[view]();
 $('#foot').hidden=!$('#foot').innerHTML.trim()||!['product','aform','cart'].includes(view);
 $('#tabs').hidden=view==='aform';
 tabs();
}
scr.addEventListener('scroll',()=>$('#hd').classList.toggle('sh',scr.scrollTop>4),{passive:true});
function setFoot(html){$('#foot').innerHTML=html}

// ---------- shared pieces ----------
function stateBox(){
 if(state==='loading')return `<div class="sk" style="height:76px;border-radius:16px;margin-top:4px"></div><div class="sk" style="height:50px;border-radius:14px;margin-top:12px"></div><div class="grid">${Array(4).fill('<div class="skc"><div class="sk i"></div><div class="sk l"></div><div class="sk l s"></div></div>').join('')}</div>`;
 if(state==='error')return `<div class="empty" style="padding-top:60px"><div class="ei">${I.alert}</div><b>${t('errT')}</b>${t('errS')}</div><button class="btn pri full" id="retry">${t('retry')}</button>`;
 return '';
}
function notReady(){if(state==='ready')return false;scr.innerHTML=`<div class="pad">${stateBox()}</div>`;const r=$('#retry');if(r)r.onclick=loadAll;setFoot('');return true}
function card(p){
 const n=cartQty(p.id);
 return `<article class="pc"><button class="pm" data-id="${p.id}" aria-label="${esc(pn(p))}"><span class="im" style="${artBg(p)}">${art(p)}${p.nw?`<span class="new">${t('newL')}</span>`:''}</span>
  <span class="bd"><b>${esc(pn(p))}</b><small>${esc(p.m.length?p.m.join(', '):t('universal'))}</small>${avb(p)}</span></button>
  <button class="fav${isFav(p.id)?' on':''}" data-fv="${p.id}" aria-label="${t('favs')}" aria-pressed="${isFav(p.id)}">${isFav(p.id)?I.heartF:I.heart}</button>
  <div class="ft">${price(p)}<button class="add${n?' in':''}" data-ad="${p.id}" aria-label="${t('toCart')}">${n?I.check:I.plus}</button></div></article>`;
}
function bindCards(root,rerender){
 (root||scr).querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>openProduct(+b.dataset.id));
 (root||scr).querySelectorAll('[data-fv]').forEach(b=>b.onclick=()=>{toggleFav(+b.dataset.fv);const on=isFav(+b.dataset.fv);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.innerHTML=on?I.heartF:I.heart;if(rerender&&filt.fav)rerender()});
 (root||scr).querySelectorAll('[data-ad]').forEach(b=>b.onclick=()=>{if(addToCart(+b.dataset.ad,1)){b.classList.add('in');b.innerHTML=I.check}});
}
function toggleFav(id){favs=isFav(id)?favs.filter(x=>x!==id):[id,...favs];ls.set('cat-favs',favs);haptic('sel')}
function addToCart(id,n){
 const ex=cart.find(x=>x.id===id);
 if(!ex&&cart.length>=MAX_LINES){toast(t('cartFull',MAX_LINES));return false}
 if(ex)ex.qty=Math.min(MAX_QTY,ex.qty+n);else cart.push({id,qty:Math.min(MAX_QTY,n)});
 saveCart();haptic('success');tabs(true);
 const q2=cartQty(id);toast(q2>1?t('addedN',q2):t('added'),view==='cart'?null:t('goCart'),()=>go('cart',{reset:true}));
 return true;
}
function searchBox(id){return `<form class="search" id="${id}" role="search"><span class="sr">${t('search')}</span>${I.search}<input id="q" type="search" placeholder="${t('search')}" value="${esc(q)}" autocomplete="off" enterkeyhint="search" aria-label="${t('search')}">${q?`<button type="button" class="x" id="qx" aria-label="${t('resetF')}">${I.close}</button>`:''}</form>`}
function carBtn(){
 return car?`<button class="car set" id="carb"><span class="ci">${I.car}</span><span><small>${t('myCar')}</small><b>${esc(car)}</b></span><small style="color:var(--acc);font-weight:600">${t('change')}</small></button>`
  :`<button class="car" id="carb"><span class="ci">${I.car}</span><span><b>${t('pickCar')}</b><small>${t('pickCarS')}</small></span>${I.chev.replace('<svg','<svg width="22" height="22"')}</button>`;
}
const demoNote=()=>demo?`<div class="demo">${I.info}<span>${t('demoN')}</span></div>`:'';

// ---------- car schema ----------
function carSVG(){return `<svg viewBox="0 0 360 150" class="carsvg" aria-hidden="true">
 <ellipse cx="180" cy="138" rx="168" ry="7" fill="var(--ink)" opacity=".08"/>
 <path class="zr" data-z="front" d="M10 112 L8 96 Q8 84 22 82 L72 74 L72 112 Z"/>
 <path class="zr" data-z="rear" d="M300 58 L336 70 Q349 76 348 96 L345 112 L300 112 Z"/>
 <path class="zr" data-z="side" d="M118 72 L292 72 L292 108 L118 108 Z"/>
 <path class="zr" data-z="interior" d="M118 70 Q134 51 158 45 L246 43 Q274 45 294 62 L294 70 Z"/>
 <path class="carb" d="M18 112 L12 100 Q10 88 22 84 L108 70 Q128 50 156 42 L246 40 Q280 42 304 60 L336 70 Q348 76 347 96 L344 112 L305 112 A30 30 0 0 0 245 112 L115 112 A30 30 0 0 0 55 112 Z"/>
 <path class="carw" d="M122 70 Q137 54 160 48 L198 47 L198 70 Z"/><path class="carw" d="M204 47 L244 46 Q270 48 288 64 L288 70 L204 70 Z"/>
 <path class="carl" d="M200 72 L200 108 M120 74 Q118 92 122 106 M292 72 Q294 88 290 104 M210 86 L222 86 M128 86 L140 86"/>
 <path class="carhl" d="M15 89 Q30 84 46 84 L42 92 Q27 94 15 93 Z"/><path class="cartl" d="M331 72 L346 78 L346 86 L329 82 Z"/>
 <path class="carl" d="M104 68 L114 63 L118 70"/><rect x="306" y="76" width="9" height="7" rx="2" class="carl" fill="none"/>
 <rect x="120" y="108" width="122" height="6" rx="3" class="zr bat" data-z="under"/>
 ${[85,275].map(x=>`<g class="whl"><circle class="zr" data-z="wheel" cx="${x}" cy="112" r="26"/><circle cx="${x}" cy="112" r="22" class="tyre"/><circle cx="${x}" cy="112" r="13" class="rim"/><circle cx="${x}" cy="112" r="6" class="disc"/><circle cx="${x}" cy="112" r="2.5" class="hub"/></g>`).join('')}
</svg>`}
function schemaHTML(){
 const cnt=z=>P.filter(p=>fitsCar(p)&&zoneOf(p)===z).length;
 return `<div class="h2"><b>${t('schemaT')}</b></div>
 <div class="schema"><div class="carfig">${carSVG()}${ZONES.map(z=>`<button class="hot" data-hz="${z}" style="left:${ZPOS[z][0]}%;top:${ZPOS[z][1]}%" aria-label="${t('z_'+z)}"><i></i></button>`).join('')}</div>
 <div class="meta" style="text-align:center;font-size:13px;margin:2px 0 10px">${t('schemaS')}</div>
 <div class="zchips">${ZONES.map(z=>`<button class="chip" data-hz="${z}">${t('z_'+z)}<span class="zc">${cnt(z)}</span></button>`).join('')}</div></div>`;
}
function bindSchema(){
 scr.querySelectorAll('[data-hz]').forEach(b=>{
  const z=b.dataset.hz,rs=()=>scr.querySelectorAll(`.zr[data-z="${z}"]`);
  b.onpointerenter=()=>rs().forEach(r=>r.classList.add('on'));
  b.onpointerleave=()=>rs().forEach(r=>r.classList.remove('on'));
  b.onclick=()=>{rs().forEach(r=>r.classList.add('on'));haptic();setTimeout(()=>{zone=z;cat='all';q='';go('catalog',{reset:true})},200)};
 });
}

// ---------- views ----------
function home(){
 setFoot('');if(notReady())return;
 const forMe=car?P.filter(p=>p.m.includes(car)):[];
 const fresh=P.filter(p=>p.nw&&fitsCar(p));
 const uni=P.filter(p=>!p.m.length);
 const cnt=k=>P.filter(p=>p.cat===k&&fitsCar(p)).length;
 const hs=(title,items,act)=>items.length?`<div class="h2"><b>${title}</b>${act?`<button data-go="${act}">${t('seeAll')} ›</button>`:''}</div><div class="hs">${items.slice(0,10).map(card).join('')}</div>`:'';
 scr.innerHTML=`<div class="pad">
  ${carBtn()}
  ${searchBox('sf')}
  ${demoNote()}
  <div class="promo"><b>${t('promoT')}</b><p>${t('promoS')}</p>
   <div class="stats"><div><strong>${P.length}+</strong><small>${t('stParts')}</small></div><div><strong>${allModels().length}</strong><small>${t('stModels')}</small></div><div><strong>${Object.keys(CATS).length}</strong><small>${t('stCats')}</small></div></div></div>
  <div class="h2"><b>${t('cats')}</b></div>
  <div class="cats">${Object.keys(CATS).map(k=>`<button class="cat" data-c="${k}"><span class="ic" style="background:color-mix(in srgb,${CATS[k].c} 16%,transparent);color:${CATS[k].c}">${CATS[k].i}</span>${cn(k)}${cnt(k)?`<em>${cnt(k)}</em>`:''}</button>`).join('')}</div>
  ${car?hs(t('forCar',esc(car)),forMe,'all'):''}
  ${hs(t('newA'),fresh,'new')}
  ${schemaHTML()}
  ${!car?`<div class="h2"><b>${t('brandsT')}</b></div><div class="brandrow">${POPULAR.filter(b=>MODELS[b]).map(b=>`<button data-br="${esc(b)}">${esc(b)}<small>${MODELS[b].length}</small></button>`).join('')}</div>`:''}
  ${hs(t('univ'),uni)}
  <div class="perks"><div>${I.shield}${t('pk1')}</div><div>${I.truck}${t('pk2')}</div><div>${I.wrench}${t('pk3')}</div></div>
  <button class="cta" id="req0">${I.box}<span><b>${t('reqPart')}</b><small>${t('reqS')}</small></span>${I.chev.replace('<svg','<svg style="width:20px;height:20px;color:var(--muted)"')}</button>
 </div>`;
 $('#carb').onclick=()=>carSheet();bindSchema();bindSearch(()=>{cat='all';zone=null;go('catalog',{reset:true})});
 scr.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{cat=b.dataset.c;q='';zone=null;go('catalog',{reset:true})});
 scr.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{cat='all';q='';zone=null;sortBy=b.dataset.go==='new'?'new':'def';go('catalog',{reset:true})});
 scr.querySelectorAll('[data-br]').forEach(b=>b.onclick=()=>carSheet(b.dataset.br));
 $('#req0').onclick=()=>reqSheet();
 bindCards();
}
function bindSearch(onSubmit){
 const f=$('#sf'),qi=$('#q');
 f.onsubmit=e=>{e.preventDefault();q=qi.value;addRecent(q);qi.blur();onSubmit()};
 const x=$('#qx');if(x)x.onclick=()=>{q='';onSubmit(true)};
 return qi;
}
function catalog(){
 setFoot('');if(notReady())return;
 const items=listItems(),fc=fCount();
 scr.innerHTML=`<div class="pad">
  ${searchBox('sf')}
  ${!q&&recent.length?`<div class="recent" aria-label="${t('recent')}">${recent.map(r=>`<button data-rq="${esc(r)}">${I.history}${esc(r)}</button>`).join('')}</div>`:''}
  <div class="chips">${zone?`<button class="chip car2" id="zc">${t('z_'+zone)} ${I.close}</button>`:''}${car?`<button class="chip car2" id="carc">${I.car}${esc(car)} ${I.close}</button>`:`<button class="chip" id="carc">${I.car}${t('pickCar')}</button>`}<button class="chip${filt.fav?' on':''}" id="favc">${filt.fav?I.heartF:I.heart}${t('favs')}${favs.length?`<span class="zc">${favs.length}</span>`:''}</button></div>
  <div class="chips" style="padding-top:8px">${['all',...Object.keys(CATS)].map(k=>`<button class="chip${cat===k?' on':''}" data-c="${k}">${k==='all'?t('all'):cn(k)}</button>`).join('')}</div>
  <div class="tool"><div class="meta" aria-live="polite">${t('found',items.length)}</div>
   <button class="tbtn" id="srt" aria-label="${t('sortT')}">${I.sort}${t('s_'+sortBy)}</button>
   <button class="tbtn" id="flt" aria-label="${t('filterT')}">${I.sliders}${fc?`<i>${fc}</i>`:''}</button></div>
  ${items.length?`<div class="grid">${items.map(card).join('')}</div>`:`<div class="empty"><div class="ei">${I.search}</div><b>${t('noneT')}</b>${t('noneS')}</div>${fc||q||zone||cat!=='all'?`<button class="btn ghost full" id="rst">${t('resetF')}</button>`:''}`}
  <button class="cta" id="req">${I.box}<span><b>${t('reqPart')}</b><small>${t('reqS')}</small></span>${I.chev.replace('<svg','<svg style="width:20px;height:20px;color:var(--muted)"')}</button>
 </div>`;
 const qi=bindSearch(()=>catalog());
 let deb;qi.oninput=e=>{clearTimeout(deb);deb=setTimeout(()=>{q=e.target.value;const pos=e.target.selectionStart;catalog();const n=$('#q');n.focus();try{n.setSelectionRange(pos,pos)}catch(_){} },160)};
 scr.querySelectorAll('[data-rq]').forEach(b=>b.onclick=()=>{q=b.dataset.rq;catalog()});
 $('#carc').onclick=()=>{if(car){car=null;saveRaw('cat-car',null);catalog()}else carSheet()};
 $('#favc').onclick=()=>{filt.fav=!filt.fav;haptic('sel');catalog()};
 const zc=$('#zc');if(zc)zc.onclick=()=>{zone=null;catalog()};
 const rs=$('#rst');if(rs)rs.onclick=()=>{filt={fav:false,av:[],q:[],priced:false};q='';zone=null;cat='all';catalog()};
 scr.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{cat=b.dataset.c;haptic('sel');catalog()});
 $('#srt').onclick=sortSheet;$('#flt').onclick=filterSheet;
 $('#req').onclick=()=>reqSheet();
 bindCards(scr,catalog);
}
function sortSheet(){
 openSheet(`<h3>${t('sortT')}</h3><div class="optl">${['def','cheap','exp','new','name'].map(s=>`<button data-s="${s}">${t('s_'+s)}${s===sortBy?I.check:''}</button>`).join('')}</div>`,()=>{
  $('#sheet').querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{sortBy=b.dataset.s;closeSheet();catalog()});
 });
}
function filterSheet(){
 const f=JSON.parse(JSON.stringify(filt));
 const draw=()=>{const n=listItems({filt:f}).length;openSheet(`<h3>${t('filterT')}</h3>
  <div class="gl">${t('f_avT')}</div><div class="opt">${['ok','low','ord'].map(a=>`<button class="chip${f.av.includes(a)?' on':''}" data-fa="${a}">${t(a)}</button>`).join('')}</div>
  <div class="gl">${t('f_qT')}</div><div class="opt">${[['original','q_o'],['first','q_f'],['analog','q_a']].map(([v,l])=>`<button class="chip${f.q.includes(v)?' on':''}" data-fq="${v}">${t(l)}</button>`).join('')}</div>
  <div class="card" style="margin-top:16px"><div class="row"><span>${t('f_priced')}</span><button class="swt${f.priced?' on':''}" id="fpz" aria-label="${t('f_priced')}" aria-pressed="${f.priced}"></button></div>
  <div class="row"><span>${t('favs')}</span><button class="swt${f.fav?' on':''}" id="ffv" aria-label="${t('favs')}" aria-pressed="${f.fav}"></button></div></div>
  <div class="acts2" style="margin-top:16px"><button class="btn ghost" id="frs">${t('resetF')}</button><button class="btn pri" id="fap">${t('apply',n)}</button></div>`,()=>{
  const tg=(arr,v)=>{const i=arr.indexOf(v);i<0?arr.push(v):arr.splice(i,1);haptic('sel');draw()};
  $('#sheet').querySelectorAll('[data-fa]').forEach(b=>b.onclick=()=>tg(f.av,b.dataset.fa));
  $('#sheet').querySelectorAll('[data-fq]').forEach(b=>b.onclick=()=>tg(f.q,b.dataset.fq));
  $('#fpz').onclick=()=>{f.priced=!f.priced;draw()};$('#ffv').onclick=()=>{f.fav=!f.fav;draw()};
  $('#frs').onclick=()=>{f.av=[];f.q=[];f.priced=false;f.fav=false;draw()};
  $('#fap').onclick=()=>{filt=f;closeSheet();catalog()};
 })};
 draw();
}
function product(){
 const p=byId(cur);if(!p){go('catalog',{reset:true});return}
 const n=cartQty(p.id);
 let fitN='';
 if(car){fitN=!p.m.length?`<div class="warn okn">${I.check}<span>${t('fitsUni')}</span></div>`:p.m.includes(car)?`<div class="warn okn">${I.check}<span>${t('fitsOk',esc(car))}</span></div>`:`<div class="warn">${I.alert}<span>${t('fitsNo',esc(car))}</span></div>`}
 let sim=P.filter(x=>x.id!==p.id&&x.cat===p.cat&&fitsCar(x));
 if(sim.length<3)sim=sim.concat(P.filter(x=>x.id!==p.id&&x.cat!==p.cat&&p.m.some(m=>x.m.includes(m))));
 scr.innerHTML=`<div class="pad">
  <div class="hero" style="${artBg(p)}">${art(p)}${p.nw?`<span class="new">${t('newL')}</span>`:''}<button class="fav${isFav(p.id)?' on':''}" id="pfav" aria-label="${t('favs')}" aria-pressed="${isFav(p.id)}">${isFav(p.id)?I.heartF:I.heart}</button></div>
  ${isAdmin&&!p.demo?`<button class="btn full ghost" id="aedit" style="margin-top:12px;height:44px;border-style:dashed;border-color:var(--acc);color:var(--acc)">${I.wrench}${t('editL')} · ${t('adminT')}</button>`:''}
  <h1 class="pt">${esc(pn(p))}</h1>
  <div class="skur meta">${p.sku?`<span>${t('art')}: <b style="color:var(--ink)">${esc(p.sku)}</b></span><button class="copy" id="cpy">${I.copy}</button>`:''}<span>· ${cn(p.cat)}</span><button class="copy" id="shr" style="margin-left:auto">${I.share}${t('shareL')}</button></div>
  <div class="prbox"><div>${showP(p)?`<b>${num(p.price)} ${t('cur')}</b>`:`<b class="ask">${t('ask')}</b>`}<small>${t('priceNote')}</small></div>${avb(p)}</div>
  ${fitN}
  <p class="h3">${t('fits')}</p>
  <div class="fits">${p.m.length?p.m.map(m=>`<span${m===car?' class="me"':''}>${esc(m)}</span>`).join(''):`<span class="me">${t('universal')}</span>`}</div>
  <ul class="feat"><li>${I.star}${p.q==='first'?t('q_first'):p.q==='analog'?t('q_analog'):t('q_orig')}</li><li>${I.shield}${t('warranty')}</li><li>${I.truck}${t('delivery')}</li><li>${I.wrench}${t('vinChk')}</li></ul>
  ${sim.length?`<div class="h2"><b>${t('similar')}</b></div><div class="hs">${sim.slice(0,8).map(card).join('')}</div>`:''}
  <div style="height:8px"></div></div>`;
 setFoot(`<button class="btn sec" id="callb" aria-label="${t('call')}">${I.phone}</button><button class="btn alt" id="addb">${n?I.check+t('inCart',n):I.cart+t('toCart')}</button><button class="btn pri" id="ordb">${t('buyNow')}</button>`);
 $('#callb').onclick=callShop;
 $('#addb').onclick=()=>{if(cartQty(p.id)){go('cart',{reset:true});return}if(addToCart(p.id,1))product()};
 $('#ordb').onclick=()=>checkoutSheet([{p,qty:Math.max(1,cartQty(p.id)||1)}],false);
 $('#pfav').onclick=()=>{toggleFav(p.id);product()};
 const cp=$('#cpy');if(cp)cp.onclick=()=>copyText(p.sku);
 $('#shr').onclick=()=>shareProduct(p);
 const ae=$('#aedit');if(ae)ae.onclick=()=>adminEdit(p.id);
 bindCards(scr);
}
function shareProduct(p){
 const txt=`${pn(p)}${p.sku?`\n${t('art')}: ${p.sku}`:''}\n${showP(p)?num(p.price)+' '+t('cur'):t('ask')}\n${SHOP.name}`;
 const url=tme(SHOP.channel)||location.href.split('#')[0];
 const link='https://t.me/share/url?url='+encodeURIComponent(url)+'&text='+encodeURIComponent(txt);
 if(TG){openLink(link);return}
 if(navigator.share){navigator.share({title:pn(p),text:txt,url}).catch(()=>{});return}
 copyText(txt+'\n'+url);
}
function cartV(){
 if(notReady())return;
 const it=cartItems();
 if(!it.length){setFoot('');scr.innerHTML=`<div class="pad"><div class="empty" style="padding-top:70px"><div class="ei">${I.cart}</div><b>${t('cartEmpty')}</b>${t('cartEmptyS')}</div><button class="btn pri full" id="toCat">${t('catalog')}</button>${favs.length?`<div class="h2"><b>${t('favs')}</b></div><div class="hs">${favs.map(byId).filter(Boolean).map(card).join('')}</div>`:''}</div>`;$('#toCat').onclick=()=>go('catalog',{reset:true});bindCards(scr,cartV);return}
 const priced=it.filter(x=>showP(x.p)),sum=priced.reduce((s,x)=>s+x.p.price*x.qty,0),asks=it.length-priced.length,qty=it.reduce((s,x)=>s+x.qty,0);
 scr.innerHTML=`<div class="pad">${demoNote()}<div class="card">${it.map(({p,qty})=>`<div class="cl"><button class="th" data-id="${p.id}" style="${artBg(p)}" aria-label="${esc(pn(p))}">${art(p)}</button>
   <div class="tx"><b>${esc(pn(p))}</b><small>${esc(p.sku)}${p.m.length&&car&&!p.m.includes(car)?` · <span style="color:var(--low)">${t('fitsNo',esc(car)).split('.')[0]}</span>`:''}</small>${showP(p)?`<span class="pr">${num(p.price*qty)} ${t('cur')}</span>`:`<span class="pr ask">${t('ask')}</span>`}</div>
   <div class="qs"><button data-dec="${p.id}" aria-label="−">${qty>1?I.minus:I.trash}</button><span aria-live="polite">${qty}</span><button data-inc="${p.id}" aria-label="+">${I.plus}</button></div></div>`).join('')}</div>
  <div class="card"><div class="tot"><span>${t('items',qty)}</span><b>${num(sum)} ${t('cur')}</b></div>${asks?`<div class="meta" style="padding-bottom:10px">${t('plusAsk')}</div>`:''}</div>
  <button class="btn full" id="clr" style="margin-top:12px;background:transparent;color:var(--muted);height:44px">${I.trash}${t('clearCart')}</button></div>`;
 setFoot(`<div class="sum"><small>${t('total')}</small><b>${num(sum)} ${t('cur')}${asks?'+':''}</b></div><button class="btn pri" id="chk" style="flex:none;min-width:170px">${t('checkout')}</button>`);
 scr.querySelectorAll('[data-dec]').forEach(b=>b.onclick=()=>{const x=cart.find(c=>c.id===+b.dataset.dec);if(!x)return;x.qty--;if(x.qty<1)cart=cart.filter(c=>c!==x);saveCart();haptic('sel');cartV();tabs()});
 scr.querySelectorAll('[data-inc]').forEach(b=>b.onclick=()=>{const x=cart.find(c=>c.id===+b.dataset.inc);if(!x)return;x.qty=Math.min(MAX_QTY,x.qty+1);saveCart();haptic('sel');cartV();tabs()});
 scr.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>openProduct(+b.dataset.id));
 $('#clr').onclick=()=>{const bk=cart;cart=[];saveCart();cartV();tabs();toast(t('cleared'),t('undo'),()=>{cart=bk;saveCart();cartV();tabs()})};
 $('#chk').onclick=()=>checkoutSheet(it,true);
}

// ---------- car picker ----------
function carSheet(preBrand){
 let b=preBrand||(car?Object.keys(MODELS).find(k=>car.startsWith(k+' ')):null),s='';
 const pick=v=>{car=v;saveRaw('cat-car',car);closeSheet();haptic('success');render();toast(t('carSet',car))};
 const body=()=>{
  if(s.trim()){const r=allModels().filter(m=>norm(m).includes(norm(s.trim())));return r.length?`<div class="mres">${r.slice(0,30).map(v=>`<button data-m="${esc(v)}">${I.car}${esc(v)}${v===car?`<small>${I.check}</small>`:''}</button>`).join('')}</div>`:`<div class="empty">${t('noCar')}</div>`}
  const pop=POPULAR.filter(k=>MODELS[k]),rest=Object.keys(MODELS).filter(k=>!POPULAR.includes(k));
  const bb=k=>`<button class="brand${k===b?' on':''}${POPULAR.includes(k)?' pop':''}" data-b="${esc(k)}">${esc(k)}</button>`;
  return `<div class="gl">${t('popular')}</div><div class="brands">${pop.map(bb).join('')}</div>
   ${b?`<div class="gl">${t('model')} · ${esc(b)}</div><div class="models">${MODELS[b].map(m=>{const v=b+' '+m;return `<button class="chip${v===car?' on':''}" data-m="${esc(v)}">${esc(m)}</button>`}).join('')}</div>`:''}
   <div class="gl">${t('allBrands')}</div><div class="brands">${rest.map(bb).join('')}</div>`;
 };
 const bindBody=()=>{
  const sh=$('#sheet');
  sh.querySelectorAll('[data-b]').forEach(x=>x.onclick=()=>{b=x.dataset.b;haptic('sel');$('#cbody').innerHTML=body();bindBody();$('#cbody').querySelector('.models')?.scrollIntoView({block:'nearest',behavior:'smooth'})});
  sh.querySelectorAll('[data-m]').forEach(x=>x.onclick=()=>pick(x.dataset.m));
 };
 openSheet(`<h3>${t('pickCar')}</h3><p>${t('pickCarS')}</p>
  <div class="search" style="margin-top:4px">${I.search}<input id="cq" type="search" placeholder="${t('carQ')}" autocomplete="off" aria-label="${t('carQ')}"></div>
  <div id="cbody">${body()}</div>
  ${car?`<button class="btn full ghost" id="clr" style="margin-top:16px">${t('clearCar')}</button>`:''}`,()=>{
  bindBody();
  $('#cq').oninput=e=>{s=e.target.value;$('#cbody').innerHTML=body();bindBody()};
  const c=$('#clr');if(c)c.onclick=()=>{car=null;saveRaw('cat-car',null);closeSheet();render()};
 });
}

// ---------- checkout ----------
function custForm(f,extra){
 return `<div class="f">
  <label for="on">${t('name')}</label><input id="on" value="${esc(f.name)}" autocomplete="name" maxlength="80" enterkeyhint="next">
  <label for="op">${t('phoneL')}</label><input id="op" value="${esc(f.phone)}" inputmode="tel" type="tel" autocomplete="tel" maxlength="17"><div class="hint">${t('phoneH')}</div>
  ${extra||''}</div>`;
}
function bindCust(f){
 $('#on').oninput=e=>{f.name=e.target.value;e.target.classList.remove('err')};
 $('#op').oninput=e=>{const v=fmtPhone(e.target.value);e.target.value=v;f.phone=v;e.target.classList.remove('err')};
}
function validCust(f){
 if(!f.name.trim()){$('#on').classList.add('err');$('#on').focus();toast(t('needName'));return false}
 if(!phoneOk(f.phone)){$('#op').classList.add('err');$('#op').focus();toast(t('needPhone'));return false}
 return true;
}
function initCust(){const u=TG&&TG.initDataUnsafe&&TG.initDataUnsafe.user;return {name:me.n||(u?[u.first_name,u.last_name].filter(Boolean).join(' '):''),phone:me.p||'+998 '}}
function newToken(){try{if(crypto.randomUUID)return crypto.randomUUID()}catch(e){}const b=new Uint8Array(16);crypto.getRandomValues(b);b[6]=b[6]&15|64;b[8]=b[8]&63|128;const h=[...b].map(x=>x.toString(16).padStart(2,'0')).join('');return `${h.slice(0,8)}-${h.slice(8,12)}-${h.slice(12,16)}-${h.slice(16,20)}-${h.slice(20)}`}
async function postOrders(rows){
 const r=await fetch(API()+'orders',{method:'POST',headers:{...hdrs(),Prefer:'return=minimal'},body:JSON.stringify(rows)});
 if(!r.ok){const e=new Error(r.status);try{e.body=await r.text()}catch(_){}throw e}
}
const errMsg=e=>/rate_limit|too many/i.test(e&&e.body||'')?t('tooMany'):t('sendErr');
function checkoutSheet(items,fromCart){
 const f={...initCust(),dlv:me.d||'pickup',addr:me.a||'',note:''};
 const priced=items.filter(x=>showP(x.p)),sum=priced.reduce((s,x)=>s+x.p.price*x.qty,0);
 const draw=()=>openSheet(`<h3>${t('orderT')}</h3><p>${t('orderS')}</p>
  <div class="card" style="margin-top:0">${items.map(({p,qty})=>`<div class="cl" style="padding:8px 0"><span class="th" style="width:44px;height:44px;${artBg(p)}">${art(p)}</span><span class="tx"><b style="font-size:14px">${esc(pn(p))}</b><small>${qty} × ${showP(p)?num(p.price)+' '+t('cur'):t('ask')}</small></span></div>`).join('')}
   <div class="tot big"><span>${t('total')}</span><b>${num(sum)} ${t('cur')}${priced.length<items.length?'+':''}</b></div></div>
  ${custForm(f,`<label>${t('dlvT')}</label><div class="seg" style="margin-top:0"><button type="button" data-dl="pickup"${f.dlv==='pickup'?' class="on"':''}>${t('pickup')}</button><button type="button" data-dl="delivery"${f.dlv==='delivery'?' class="on"':''}>${t('dlvr')}</button></div>
   ${f.dlv==='delivery'?`<label for="oa">${t('addrL')}</label><input id="oa" value="${esc(f.addr)}" placeholder="${t('addrPh')}" autocomplete="street-address" maxlength="200">`:''}
   <label for="ot">${t('note')}</label><textarea id="ot" placeholder="${t('notePh')}" maxlength="500">${esc(f.note)}</textarea>`)}
  <button class="btn pri full" id="snd" style="margin-top:16px">${t('send')}</button>`,()=>{
  bindCust(f);
  $('#sheet').querySelectorAll('[data-dl]').forEach(b=>b.onclick=()=>{f.dlv=b.dataset.dl;haptic('sel');const top=$('#sheet').scrollTop;draw();$('#sheet').scrollTop=top});
  const oa=$('#oa');if(oa)oa.oninput=e=>{f.addr=e.target.value;e.target.classList.remove('err')};
  $('#ot').oninput=e=>{f.note=e.target.value};
  $('#snd').onclick=async()=>{
   if(!validCust(f))return;
   if(f.dlv==='delivery'&&!f.addr.trim()){$('#oa').classList.add('err');$('#oa').focus();toast(t('needAddr'));return}
   me={n:f.name.trim(),p:f.phone,d:f.dlv,a:f.addr.trim()};ls.set('cat-me',me);
   const btn=$('#snd');btn.disabled=true;btn.textContent=t('sending');
   const dl=f.dlv==='delivery'?`${t('dlvr')}: ${f.addr.trim()}`:t('pickup');
   const at=hm(),toks=items.map(()=>newToken());
   const rows=items.map(({p,qty},i)=>({cancel_token:toks[i],product_id:p.demo?null:p.id,product_name:`${p.uz}${p.sku?' ('+p.sku+')':''}`.slice(0,200),qty,customer_name:me.n.slice(0,80),phone:f.phone.slice(0,30),car:car||null,
    note:[items.length>1?`${t('basket')} ${i+1}/${items.length}`:'',dl,f.note.trim()].filter(Boolean).join(' · ').slice(0,1000),tg_user_id:TG&&TG.initDataUnsafe&&TG.initDataUnsafe.user?TG.initDataUnsafe.user.id:null}));
   try{
    await postOrders(rows);
    items.forEach(({p,qty},i)=>orders.unshift({tok:toks[i],st:'new',pid:p.id,pname:{uz:p.uz,ru:p.ru},cat:p.cat,qty,note:f.note.trim(),at}));
    orders=orders.slice(0,40);ls.set('cat-orders',orders);
    if(fromCart){cart=[];saveCart()}else{cart=cart.filter(c=>!items.some(x=>x.p.id===c.id));saveCart()}
    haptic('success');sent({items,name:me.n,phone:f.phone,dl,note:f.note.trim()});
   }catch(e){btn.disabled=false;btn.textContent=t('send');haptic('error');toast(errMsg(e))}
  };
 });
 draw();
}
function reqSheet(){
 const f={...initCust(),note:''};
 openSheet(`<h3>${t('reqPart')}</h3><p>${t('reqS')}</p>
  ${car?`<div class="mini">${I.car}<span><small>${t('forCarL')}</small><b>${esc(car)}</b></span></div>`:''}
  ${custForm(f,`<label for="ot">${t('detail')}</label><textarea id="ot" placeholder="${t('partPh')}" maxlength="1000"></textarea>`)}
  <button class="btn pri full" id="snd" style="margin-top:16px">${t('send')}</button>`,()=>{
  bindCust(f);$('#ot').oninput=e=>{f.note=e.target.value;e.target.classList.remove('err')};
  $('#snd').onclick=async()=>{
   if(!validCust(f))return;
   if(!f.note.trim()){$('#ot').classList.add('err');$('#ot').focus();toast(t('needPart'));return}
   me={...me,n:f.name.trim(),p:f.phone};ls.set('cat-me',me);
   const btn=$('#snd');btn.disabled=true;btn.textContent=t('sending');
   const tok=newToken();
   try{
    await postOrders([{cancel_token:tok,product_id:null,product_name:null,qty:1,customer_name:me.n.slice(0,80),phone:f.phone.slice(0,30),car:car||null,note:f.note.trim().slice(0,1000),tg_user_id:TG&&TG.initDataUnsafe&&TG.initDataUnsafe.user?TG.initDataUnsafe.user.id:null}]);
    orders.unshift({tok,st:'new',pid:null,pname:null,cat:null,qty:1,note:f.note.trim(),at:hm()});orders=orders.slice(0,40);ls.set('cat-orders',orders);
    haptic('success');sent({items:[],name:me.n,phone:f.phone,note:f.note.trim()});
   }catch(e){btn.disabled=false;btn.textContent=t('send');haptic('error');toast(errMsg(e))}
  };
 });
}
function staffMsg(o){
 const L=[o.items.length?t('msgOrder'):t('msgReq'),'',`${t('client')}: ${o.name}`,`${t('tel')}: ${o.phone}`];
 o.items.forEach(({p,qty})=>L.push(`• ${pn(p)}${p.sku?' ('+p.sku+')':''} × ${qty}`));
 if(car)L.push(`${t('forCarL')}: ${car}`);
 if(o.dl)L.push(o.dl);
 if(o.note)L.push(`${o.items.length?t('cmt'):t('detail')}: ${o.note}`);
 return L.join('\n');
}
function sent(o){
 openSheet(`<div class="done"><div class="ok">${I.check}</div><h3>${t('sentT')}</h3><p>${t('sentS')}</p></div>
  <div class="tgmsg"><div class="lbl">${t('staffSee')}</div><div class="who">${esc(SHOP.name)} · bot</div><div class="bub">${esc(staffMsg(o))}</div></div>
  <button class="btn pri full" id="okb" style="margin-top:16px">${t('okBtn')}</button>`,()=>{$('#okb').onclick=()=>{closeSheet();go('orders',{reset:true})}},()=>{if(view==='cart'||view==='product')render()});
}

// ---------- orders ----------
async function rpc(fn,args){const r=await fetch(API()+'rpc/'+fn,{method:'POST',headers:hdrs(),body:JSON.stringify(args)});if(!r.ok)throw new Error(r.status);return r.json()}
let stSynced=0;
async function syncStatuses(){
 const toks=orders.filter(o=>o.tok).map(o=>o.tok);if(!toks.length||!SUPABASE_URL)return;
 try{const rows=await rpc('my_order_status',{p_tokens:toks});let ch=false;rows.forEach(r=>{const o=orders.find(x=>x.tok===r.token);if(o&&o.st!==r.status){o.st=r.status;ch=true}});stSynced=Date.now();if(ch){ls.set('cat-orders',orders);if(view==='orders')ordersV();tabs()}}catch(e){}
}
function cancelSheet(o){
 openSheet(`<h3>${t('cancelQ')}</h3><p>${t('cancelS')}</p><div class="acts2"><button class="btn ghost" id="cn">${t('noBtn')}</button><button class="btn" id="cy" style="background:var(--red);color:#fff">${t('yesCancel')}</button></div>`,()=>{
  $('#cn').onclick=closeSheet;
  $('#cy').onclick=async()=>{const b=$('#cy');b.disabled=true;
   try{const ok=await rpc('cancel_my_order',{p_token:o.tok});closeSheet();
    if(ok){o.st='cancelled';ls.set('cat-orders',orders);haptic('success');toast(t('cancelledT'))}else{toast(t('cantCancel'));await syncStatuses()}
    ordersV();tabs()}catch(e){b.disabled=false;toast(t('sendErr'))}};
 });
}
function ordersV(){
 setFoot('');
 const nm=o=>o.pname?(lang==='uz'?o.pname.uz:o.pname.ru):t('partReq');
 const th=o=>o.cat&&CATS[o.cat]?`<span class="th" style="background:color-mix(in srgb,${CATS[o.cat].c} 14%,var(--tile));color:${CATS[o.cat].c}">${CATS[o.cat].i}</span>`:`<span class="th" style="background:var(--tile);color:var(--muted)">${I.search}</span>`;
 const chip=o=>{const s=o.st||'new';const cls=s==='done'?'background:var(--okb);color:var(--ok)':s==='cancelled'?'background:var(--tile);color:var(--muted)':s==='called'?'background:var(--lowb);color:var(--low)':'';return `<span class="st" style="${cls}">${s==='new'?t('stNew'):t('cst_'+s)}</span>`};
 scr.innerHTML=`<div class="pad">${orders.length?`<div class="card">${orders.map((o,i)=>`<div class="ord2${o.st==='cancelled'?' off':''}">
   <div class="ord2t"><span class="mini" style="padding:0;border:0;background:transparent">${th(o)}</span><span class="tx"><b>${esc(nm(o))}</b><small>${o.pname?`${o.qty} × · `:''}${o.note?esc(o.note)+' · ':''}${esc(o.at)}</small></span></div>
   <div class="ord2b">${chip(o)}${o.tok&&(o.st||'new')==='new'?`<button class="cbtn" data-cx="${i}">${t('cancel')}</button>`:`<button class="cbtn" data-rm="${i}" style="color:var(--muted)">${t('removeL')}</button>`}</div></div>`).join('')}</div>`
  :`<div class="empty" style="padding-top:70px"><div class="ei">${I.bag}</div><b>${t('noOrders')}</b>${t('noOrdersS')}</div><button class="btn pri full" id="toCat">${t('catalog')}</button>`}</div>`;
 const b=$('#toCat');if(b)b.onclick=()=>go('catalog',{reset:true});
 scr.querySelectorAll('[data-cx]').forEach(x=>x.onclick=()=>cancelSheet(orders[+x.dataset.cx]));
 scr.querySelectorAll('[data-rm]').forEach(x=>x.onclick=()=>{orders.splice(+x.dataset.rm,1);ls.set('cat-orders',orders);toast(t('removedT'));ordersV();tabs()});
 if(Date.now()-stSynced>15000)syncStatuses();
}

// ---------- contact ----------
function contact(){
 setFoot('');
 const tel=String(SHOP.phone||'').replace(/[^\d+]/g,'');
 scr.innerHTML=`<div class="pad">
  <div class="card">
   ${SHOP.phone?`<a class="row" href="tel:${esc(tel)}" style="color:inherit;text-decoration:none">${I.phone}<span>${esc(SHOP.phone)}<small>${t('call')}</small></span></a>`:''}
   ${SHOP.manager?`<button class="row" id="c2">${I.chat}<span>${t('writeMgr')}<small>${esc(SHOP.manager)}</small></span></button>`:''}
   ${SHOP.addr[lang]?`<div class="row">${I.pin}<span>${esc(SHOP.addr[lang])}<small>${t('addr')}</small></span></div>`:''}
   ${SHOP.hours[lang]?`<div class="row">${I.clock}<span>${esc(SHOP.hours[lang])}<small>${t('hours')}</small></span></div>`:''}
   ${SHOP.channel?`<button class="row" id="c3">${I.tg}<span>${esc(SHOP.channel)}<small>${t('chanS')}</small></span></button>`:''}
  </div>
  <div class="h2"><b>${t('howT')}</b></div>
  <div class="card">${[['how1',I.car],['how2',I.cart],['how3',I.phone]].map(([k,ic],i)=>`<div class="row"><span style="flex:none;width:28px;height:28px;border-radius:14px;background:var(--accb);color:var(--acc);display:grid;place-items:center;font-weight:800;font-size:14px">${i+1}</span><span>${t(k)}</span></div>`).join('')}</div>
  <button class="cta" id="c4">${I.box}<span><b>${t('reqPart')}</b><small>${t('reqS')}</small></span>${I.chev.replace('<svg','<svg style="width:20px;height:20px;color:var(--muted)"')}</button>
  ${demoNote()}
  <button class="btn full" id="c5" style="margin-top:18px;background:transparent;color:var(--muted);font-size:14px;height:44px">${isAdmin?t('adminPanel')+' ›':t('staffLogin')}</button></div>`;
 const c2=$('#c2');if(c2)c2.onclick=()=>openLink(tme(SHOP.manager));
 const c3=$('#c3');if(c3)c3.onclick=()=>openLink(tme(SHOP.channel));
 $('#c4').onclick=()=>reqSheet();
 $('#c5').onclick=()=>{if(isAdmin)go('admin',{push:true});else loginSheet()};
}

// ================= ADMIN =================
let AUTH=ls.get('cat-auth',null);
let isAdmin=false,aTab='p',aProds=[],aOrders=[],aLoad=false,editing=null,aQ='';
const BASE=()=>SUPABASE_URL.replace(/\/+$/,'');
function saveAuth(a){AUTH=a;ls.set('cat-auth',a)}
async function ensureToken(){
 if(!AUTH)throw new Error('noauth');
 if(Date.now()/1000<(AUTH.expires_at||0)-60)return;
 const r=await fetch(BASE()+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{apikey:SUPABASE_KEY,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:AUTH.refresh_token})});
 if(!r.ok){logout(true);throw new Error('expired')}
 saveAuth(await r.json());
}
async function aFetch(path,opts={}){
 await ensureToken();
 const h={apikey:SUPABASE_KEY,Authorization:'Bearer '+AUTH.access_token,...(opts.headers||{})};
 if(!(opts.body instanceof Blob)&&!h['Content-Type'])h['Content-Type']='application/json';
 const r=await fetch(BASE()+path,{...opts,headers:h});
 if(r.status===401){logout(true);throw new Error('401')}
 return r;
}
async function checkAdmin(){try{const r=await aFetch('/rest/v1/rpc/is_admin',{method:'POST',body:'{}'});isAdmin=r.ok&&(await r.json())===true}catch(e){isAdmin=false}return isAdmin}
function logout(silent){saveAuth(null);isAdmin=false;aProds=[];aOrders=[];if(['admin','aform'].includes(view)){stack=[];view='contact'}render();if(!silent)toast(t('logout'))}
function loginSheet(){
 const f={e:'',p:''};
 openSheet(`<h3>${t('staffLogin')}</h3><p>${t('loginHint')}</p><div class="f">
  <label for="le">${t('email')}</label><input id="le" type="email" autocomplete="username" inputmode="email">
  <label for="lp">${t('pass')}</label><input id="lp" type="password" autocomplete="current-password"></div>
  <button class="btn pri full" id="lgo" style="margin-top:16px">${t('login')}</button>`,()=>{
  $('#le').oninput=e=>f.e=e.target.value.trim();$('#lp').oninput=e=>f.p=e.target.value;
  $('#lgo').onclick=async()=>{
   const b=$('#lgo');b.disabled=true;b.textContent=t('saving');
   try{
    const r=await fetch(BASE()+'/auth/v1/token?grant_type=password',{method:'POST',headers:{apikey:SUPABASE_KEY,'Content-Type':'application/json'},body:JSON.stringify({email:f.e,password:f.p})});
    if(!r.ok)throw new Error('bad');
    saveAuth(await r.json());
    if(!(await checkAdmin())){saveAuth(null);throw new Error('notadmin')}
    closeSheet();toast(t('loggedIn'));loadAdmin();go('admin',{push:true});
   }catch(e){b.disabled=false;b.textContent=t('login');toast(e.message==='notadmin'?t('notAdmin'):t('badLogin'))}
  };
 });
}
async function loadAdmin(){
 aLoad=true;if(view==='admin')render();
 try{
  const [p,o]=await Promise.all([aFetch('/rest/v1/products?select=*&order=created_at.desc').then(r=>r.json()),aFetch('/rest/v1/orders?select=*&order=created_at.desc&limit=200').then(r=>r.json())]);
  aProds=Array.isArray(p)?p:[];aOrders=Array.isArray(o)?o:[];
 }catch(e){toast(t('errT'))}
 aLoad=false;if(view==='admin')render();
}
const STL={new:'st_new',called:'st_called',done:'st_done',cancelled:'st_cancelled'};
const dshortL=iso=>{const d=new Date(iso);return (lang==='uz'?d.getDate()+' '+['yan','fev','mar','apr','may','iyn','iyl','avg','sen','okt','noy','dek'][d.getMonth()]:d.toLocaleDateString('ru-RU',{day:'numeric',month:'short'}).replace('.',''))+', '+d.toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'})};
function adminV(){
 setFoot('');
 if(!isAdmin){go('contact',{reset:true});return}
 const pr=x=>x.price!=null?num(x.price)+' '+t('cur'):t('ask');
 const newCount=aOrders.filter(o=>o.status==='new').length;
 const ap=aProds.filter(x=>!aQ||norm([x.name_uz,x.name_ru,x.sku,x.fits].join(' ')).includes(norm(aQ)));
 scr.innerHTML=`<div class="pad">
  <div class="seg" style="margin-top:4px"><button data-at="p"${aTab==='p'?' class="on"':''}>${t('aProducts')} · ${aProds.length}</button><button data-at="o"${aTab==='o'?' class="on"':''}>${t('aOrders')}${newCount?` · ${newCount} ${t('st_new').toLowerCase()}`:''}</button></div>
  ${aLoad?`<div class="empty">${t('loading')}</div>`:aTab==='p'?`
   <button class="btn pri full" id="anew" style="margin-top:12px">${I.plus}${t('addProd')}</button>
   ${!aProds.length?`<div class="demo" style="margin-top:12px">${I.info}<span>${t('aEmptyDb')}</span></div>`:`<div class="search"><span class="sr">${t('aFind')}</span>${I.search}<input id="aq" type="search" value="${esc(aQ)}" placeholder="${t('aFind')}" aria-label="${t('aFind')}"></div>`}
   ${ap.length?`<div class="card">${ap.map(x=>{const p={cat:CATS[x.category]?x.category:'other',photo:photoUrl(x.photo_url)};return `<button class="row" data-ep="${x.id}" style="${x.is_active?'':'opacity:.5'}"><span class="th" style="width:48px;height:48px;border-radius:10px;display:grid;place-items:center;overflow:hidden;flex:none;${artBg(p)}">${art(p)}</span><span style="flex:1"><b style="display:block;font-weight:600">${esc(x.name_uz)}</b><small>${esc(x.fits||t('universal'))} · ${pr(x)}${x.is_active?'':' · '+t('hiddenL')}</small></span>${I.chev.replace('<svg','<svg style="color:var(--muted)"')}</button>`}).join('')}</div>`:aProds.length?`<div class="empty">${t('noneT')}</div>`:''}`
  :`${aOrders.length?`<div class="card">${aOrders.map(o=>`<div class="ord" style="align-items:flex-start"><span class="tx"><b>${esc(o.customer_name)} · <a href="tel:${esc(String(o.phone).replace(/[^\d+]/g,''))}" style="color:var(--acc)">${esc(o.phone)}</a></b>
    <small style="display:block">${o.product_name?esc(o.product_name)+' × '+esc(o.qty):t('partReq')}${o.car?' · '+esc(o.car):''}</small>${o.note?`<small style="display:block;color:var(--ink)">${esc(o.note)}</small>`:''}<small style="display:block">${esc(dshortL(o.created_at))}</small></span>
    <button class="st" data-os="${o.id}" style="border:0;${o.status==='new'?'':o.status==='done'?'background:var(--okb);color:var(--ok)':'background:var(--tile);color:var(--muted)'}">${t(STL[o.status]||'st_new')}</button></div>`).join('')}</div>`:`<div class="empty">${t('noAOrders')}</div>`}`}
  <button class="btn full ghost" id="aref" style="margin-top:12px">${t('retry')}</button>
  <button class="btn full" id="aout" style="margin-top:8px;background:transparent;color:var(--muted)">${t('logout')}</button></div>`;
 scr.querySelectorAll('[data-at]').forEach(b=>b.onclick=()=>{aTab=b.dataset.at;adminV()});
 const n=$('#anew');if(n)n.onclick=()=>openForm(null);
 const aq=$('#aq');if(aq)aq.oninput=e=>{aQ=e.target.value;const pos=e.target.selectionStart;adminV();const x=$('#aq');x.focus();try{x.setSelectionRange(pos,pos)}catch(_){}};
 scr.querySelectorAll('[data-ep]').forEach(b=>b.onclick=()=>openForm(aProds.find(x=>x.id===+b.dataset.ep)));
 scr.querySelectorAll('[data-os]').forEach(b=>b.onclick=()=>statusSheet(aOrders.find(x=>x.id===+b.dataset.os)));
 $('#aref').onclick=loadAdmin;$('#aout').onclick=()=>logout();
}
function statusSheet(o){
 openSheet(`<h3>${t('setStatus')}</h3><p>${esc(o.customer_name)} · ${esc(o.phone)}</p>
  <div class="optl">${Object.keys(STL).map(s=>`<button data-s="${s}">${t(STL[s])}${s===o.status?I.check:''}</button>`).join('')}</div>`,()=>{
  $('#sheet').querySelectorAll('[data-s]').forEach(b=>b.onclick=async()=>{
   try{const r=await aFetch('/rest/v1/orders?id=eq.'+encodeURIComponent(o.id),{method:'PATCH',headers:{Prefer:'return=minimal'},body:JSON.stringify({status:b.dataset.s})});if(!r.ok)throw 0;o.status=b.dataset.s;closeSheet();adminV()}catch(e){toast(t('saveErr'))}
  });
 });
}
function openForm(x){
 editing=x?{...x,_fits:String(x.fits||'').split(',').map(v=>v.trim()).filter(Boolean),price:x.price??''}
  :{zone:null,name_uz:'',name_ru:'',category:'other',_fits:car?[car]:[],sku:'',price:'',availability:'ok',quality:'original',photo_url:'',is_new:true,is_active:true};
 editing._fq='';
 go('aform',{push:true});
}
async function resizeImg(file){
 const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=URL.createObjectURL(file)});
 const s=Math.min(1,1400/Math.max(img.naturalWidth,img.naturalHeight)),c=document.createElement('canvas');
 c.width=Math.round(img.naturalWidth*s);c.height=Math.round(img.naturalHeight*s);
 const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(img,0,0,c.width,c.height);
 const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.85));
 return {blob,url:URL.createObjectURL(blob)};
}
function fitsChips(e){
 const fq=norm(e._fq);
 return Object.entries(MODELS).map(([b,ms])=>{const list=ms.filter(m=>!fq||norm(b+' '+m).includes(fq));return list.length?`<div class="gl" style="margin-top:8px">${esc(b)}</div><div class="models">${list.map(m=>{const v=b+' '+m;return `<button class="chip${e._fits.includes(v)?' on':''}" data-fit="${esc(v)}">${esc(m)}</button>`}).join('')}</div>`:''}).join('');
}
function aformV(){
 const e=editing;if(!e){go('admin');return}
 const prev=e._preview||photoUrl(e.photo_url);
 const seg=(k,opts)=>`<div class="seg" style="grid-template-columns:repeat(${opts.length},1fr)">${opts.map(([v,l])=>`<button data-${k}="${v}"${e[k]===v?' class="on"':''}>${l}</button>`).join('')}</div>`;
 scr.innerHTML=`<div class="pad f">
  <label class="aph" style="${prev?'':`background:var(--tile)`}">${prev?`<img src="${esc(prev)}" alt="">`:`<span>${I.plus}<br>${t('f_photo')}</span>`}<input type="file" accept="image/*" id="fph" hidden></label>
  ${prev?`<div class="meta" style="text-align:center;margin-top:6px">${t('f_photoCh')}</div>`:''}
  <label for="fnu">${t('f_nameUz')} *</label><input id="fnu" value="${esc(e.name_uz)}" maxlength="200">
  <label for="fnr">${t('f_nameRu')}</label><input id="fnr" value="${esc(e.name_ru||'')}" maxlength="200">
  <label>${t('f_cat')}</label><div class="models">${Object.keys(CATS).map(k=>`<button class="chip${e.category===k?' on':''}" data-cat="${k}">${cn(k)}</button>`).join('')}</div>
  <label>${t('zoneL')}</label><div class="models"><button class="chip${!e.zone?' on':''}" data-zone="">${t('zoneAuto')}</button>${ZONES.map(z=>`<button class="chip${e.zone===z?' on':''}" data-zone="${z}">${t('z_'+z)}</button>`).join('')}</div>
  <div class="hint">${t('zoneHint')}</div>
  <label for="ffq">${t('f_fits')} · ${e._fits.length||t('universal')}</label>
  <input id="ffq" type="search" value="${esc(e._fq)}" placeholder="${t('carQ')}" autocomplete="off">
  <div id="fitbox">${fitsChips(e)}</div>
  <div class="hint">${t('f_fitsHint')}</div>
  <label for="fsk">${t('f_sku')}</label><input id="fsk" value="${esc(e.sku||'')}" autocapitalize="characters" maxlength="60">
  <label for="fpr">${t('f_price')}</label><input id="fpr" value="${esc(e.price)}" inputmode="numeric" placeholder="${t('ask')}" maxlength="12">
  <div class="hint">${t('f_priceHint')}</div>
  <label>${t('f_av')}</label>${seg('availability',[['ok',t('ok')],['low',t('low')],['order',t('ord')]])}
  <label>${t('f_q')}</label>${seg('quality',[['original',t('q_o')],['first',t('q_f')],['analog',t('q_a')]])}
  <div class="card" style="margin-top:14px"><div class="row"><span>${t('f_new')}</span><button class="swt${e.is_new?' on':''}" id="fnw" aria-label="${t('f_new')}"></button></div>
   <div class="row"><span>${t('f_active')}</span><button class="swt${e.is_active?' on':''}" id="fac" aria-label="${t('f_active')}"></button></div></div>
  ${e.id?`<button class="btn full" id="fdel" style="margin-top:16px;background:transparent;border:1px solid var(--red);color:var(--red)">${I.trash}${t('delProd')}</button>`:''}
  <div style="height:10px"></div></div>`;
 setFoot(`<button class="btn pri" id="fsave">${t('saveBtn')}</button>`);
 $('#fph').onchange=async ev=>{const fl=ev.target.files[0];if(!fl)return;try{const r=await resizeImg(fl);e._blob=r.blob;e._preview=r.url;aformV()}catch(er){toast(t('saveErr'))}};
 $('#fnu').oninput=ev=>{e.name_uz=ev.target.value;ev.target.classList.remove('err')};
 $('#fnr').oninput=ev=>e.name_ru=ev.target.value;
 $('#fsk').oninput=ev=>e.sku=ev.target.value;
 $('#fpr').oninput=ev=>{e.price=ev.target.value.replace(/[^\d]/g,'');ev.target.value=e.price};
 const bindFits=()=>scr.querySelectorAll('[data-fit]').forEach(b=>b.onclick=()=>{const v=b.dataset.fit;e._fits=e._fits.includes(v)?e._fits.filter(x=>x!==v):[...e._fits,v];b.classList.toggle('on');$('label[for=ffq]').textContent=`${t('f_fits')} · ${e._fits.length||t('universal')}`});
 bindFits();
 $('#ffq').oninput=ev=>{e._fq=ev.target.value;$('#fitbox').innerHTML=fitsChips(e);bindFits()};
 const keep=fn=>()=>{const top=scr.scrollTop;fn();aformV();scr.scrollTop=top};
 scr.querySelectorAll('[data-cat]').forEach(b=>b.onclick=keep(()=>e.category=b.dataset.cat));
 scr.querySelectorAll('[data-zone]').forEach(b=>b.onclick=keep(()=>e.zone=b.dataset.zone||null));
 scr.querySelectorAll('[data-availability]').forEach(b=>b.onclick=keep(()=>e.availability=b.dataset.availability));
 scr.querySelectorAll('[data-quality]').forEach(b=>b.onclick=keep(()=>e.quality=b.dataset.quality));
 $('#fnw').onclick=()=>{e.is_new=!e.is_new;$('#fnw').classList.toggle('on')};
 $('#fac').onclick=()=>{e.is_active=!e.is_active;$('#fac').classList.toggle('on')};
 $('#fsave').onclick=saveProduct;
 const fd=$('#fdel');if(fd)fd.onclick=delSheet;
}
async function saveProduct(){
 const e=editing;
 if(!String(e.name_uz).trim()){$('#fnu').classList.add('err');$('#fnu').scrollIntoView({block:'center'});toast(t('needNameUz'));return}
 const b=$('#fsave');b.disabled=true;b.textContent=t('saving');
 try{
  let photo=e.photo_url||null;
  if(e._blob){
   const name=Date.now()+'-'+Math.random().toString(36).slice(2,8)+'.jpg';
   const r=await aFetch('/storage/v1/object/products/'+name,{method:'POST',headers:{'Content-Type':'image/jpeg','x-upsert':'false'},body:e._blob});
   if(!r.ok)throw new Error('upload');photo=name;
  }
  const body={name_uz:e.name_uz.trim(),name_ru:String(e.name_ru||'').trim()||null,category:e.category,fits:e._fits.join(', '),sku:String(e.sku||'').trim()||null,
   price:e.price===''?null:+e.price,zone:e.zone||null,availability:e.availability,quality:e.quality,photo_url:photo,is_new:!!e.is_new,is_active:!!e.is_active};
  const r=e.id?await aFetch('/rest/v1/products?id=eq.'+encodeURIComponent(e.id),{method:'PATCH',headers:{Prefer:'return=minimal'},body:JSON.stringify(body)})
   :await aFetch('/rest/v1/products',{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify(body)});
  if(!r.ok)throw new Error('save');
  editing=null;toast(t('savedOk'));haptic('success');
  await Promise.all([loadAdmin(),reloadPublic()]);stack=stack.filter(s=>s.v!=='aform'&&s.v!=='product');go('admin');
 }catch(er){b.disabled=false;b.textContent=t('saveBtn');haptic('error');toast(t('saveErr'))}
}
function delSheet(){
 const e=editing;
 openSheet(`<h3>${t('delQ')}</h3><p>${esc(e.name_uz)} — ${t('delS')}</p><div class="acts2"><button class="btn ghost" id="dn">${t('noBtn')}</button><button class="btn" id="dy" style="background:var(--red);color:#fff">${t('yesDel')}</button></div>`,()=>{
  $('#dn').onclick=closeSheet;
  $('#dy').onclick=async()=>{const b=$('#dy');b.disabled=true;
   try{
    const r=await aFetch('/rest/v1/products?id=eq.'+encodeURIComponent(e.id),{method:'DELETE',headers:{Prefer:'return=minimal'}});
    if(!r.ok)throw new Error('del');
    const ph=String(e.photo_url||'').trim();
    if(ph&&!/^https?:/.test(ph)){try{await aFetch('/storage/v1/object/products/'+ph.split('/').map(encodeURIComponent).join('/'),{method:'DELETE'})}catch(x){}}
    closeSheet();editing=null;haptic('success');toast(t('deletedT'));
    await Promise.all([loadAdmin(),reloadPublic()]);stack=stack.filter(s=>s.v!=='aform'&&s.v!=='product');go('admin');
   }catch(x){b.disabled=false;closeSheet();toast(t('saveErr'))}};
 });
}
async function adminEdit(id){
 let x=aProds.find(v=>v.id===id);
 if(!x){await loadAdmin();x=aProds.find(v=>v.id===id)}
 if(x)openForm(x);else toast(t('errT'));
}
async function reloadPublic(){const v=view;await loadAll();view=v}
// ================= /ADMIN =================

function initTG(){
 const w=window.Telegram&&window.Telegram.WebApp;if(!w||!w.initData||TG)return;TG=w;
 try{TG.ready();TG.expand();TG.disableVerticalSwipes&&TG.disableVerticalSwipes()}catch(e){}
 document.body.classList.add('tg');
 if(!localStorage.getItem('cat-theme')&&TG.colorScheme){theme=TG.colorScheme;applyTheme()}
 try{TG.BackButton.onClick(goBack)}catch(e){}
 render();
}
window.__tgInit=initTG;
// ---- klaviatura: Enter → keyingi maydon / yopish ----
const fieldsIn=el=>{const box=el.closest('.sheet,.scr')||document;return [...box.querySelectorAll('input:not([type=file]):not([type=search]):not([hidden]),textarea')].filter(x=>x.offsetParent!==null)};
function hideKb(){const a=document.activeElement;if(a&&a.matches&&a.matches('input,textarea'))a.blur();try{TG&&TG.hideKeyboard&&TG.hideKeyboard()}catch(e){}}
document.addEventListener('focusin',e=>{const el=e.target;if(!el.matches||!el.matches('input:not([type=file]),textarea'))return;if(el.type==='search'){el.setAttribute('enterkeyhint','search');return}const f=fieldsIn(el),i=f.indexOf(el);el.setAttribute('enterkeyhint',i>=0&&i<f.length-1?'next':'done')});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&sheetOpen()){closeSheet();return}
 const el=e.target;if(e.key!=='Enter'||e.isComposing||!el.matches||!el.matches('input:not([type=search]):not([type=file]),textarea'))return;e.preventDefault();const f=fieldsIn(el),i=f.indexOf(el);if(i>=0&&i<f.length-1)f[i+1].focus();else hideKb()});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('input,textarea,select,label,button,a'))hideKb()},true);

render();
initTG();
loadAll().then(()=>{if(AUTH)checkAdmin().then(ok=>{if(ok){render();loadAdmin()}})});
