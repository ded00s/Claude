// ===== Mashinalar: O'zbekiston bozoridagi elektromobil va gibridlar =====
// Bazadagi `cars` jadvali bilan birlashtiriladi (baza birinchi). seed.sql ham shu roʻyxatdan yasaladi.
const CARS=[
 ['BYD',['Song Plus','Han','Seal','Atto 3','Chazor','Song L','Seagull','Dolphin','Tang','Qin L','Sealion 07','Destroyer 05','e2']],
 ['Zeekr',['001','007','X','7X','009','Mix']],
 ['Li Auto',['L6','L7','L8','L9','Mega']],
 ['Leapmotor',['C10','C11','C16','T03','B10']],
 ['Chery',['eQ7','Tiggo 7 PHEV','Tiggo 8 Pro PHEV','eQ1']],
 ['GAC Aion',['i60','Y Plus','S','V']],
 ['Deepal',['S7','SL03','S05','G318']],
 ['Changan',['Qiyuan A07','Lumin','UNI-K iDD']],
 ['Geely',['Galaxy E5','Galaxy L7','Geometry C','Galaxy Starship 7']],
 ['Tesla',['Model 3','Model Y']],
 ['Volkswagen',['ID.3','ID.4','ID.6']],
 ['Xpeng',['G6','G9','P7']],
 ['Aito',['M5','M7','M9']],
 ['Voyah',['Free','Dreamer']],
 ['Hongqi',['E-HS9','EH7']],
 ['Avatr',['11','12']],
 ['ORA',['Good Cat','07']],
 ['Hyundai',['Ioniq 5','Ioniq 6','Kona Electric']],
 ['Kia',['EV5','EV6']],
 ['Toyota',['bZ3','bZ4X']]
];
const POPULAR=['BYD','Zeekr','Li Auto','Leapmotor','Chery','Tesla'];

// ===== Namuna katalog: 12 boʻlim, har birida detallar =====
// [boʻlim, nomi uz, nomi ru, artikul, narx (soʻm | null), mavjudlik ok|low|order, sifat original|first|analog, mos mashinalar ("Marka Model;..." yoki "" = hammasiga), YANGI]
// Narxlar namuna — admin paneldan yoki bazadan oʻzgartiring.
const SP='BYD Song Plus',SL='BYD Song L',HN='BYD Han',SE='BYD Seal',AT='BYD Atto 3',CZ='BYD Chazor',TA='BYD Tang',QL='BYD Qin L',DS='BYD Destroyer 05',DL='BYD Dolphin',SG='BYD Seagull';
const Z1='Zeekr 001',Z7='Zeekr 007',ZX='Zeekr X',Z7X='Zeekr 7X',L6='Li Auto L6',L7='Li Auto L7',L8='Li Auto L8',L9='Li Auto L9';
const M3='Tesla Model 3',MY='Tesla Model Y',C10='Leapmotor C10',C11='Leapmotor C11',C16='Leapmotor C16',T7='Chery Tiggo 7 PHEV',T8='Chery Tiggo 8 Pro PHEV';
const j=(...a)=>a.join(';');
const DEMO=[
 // Tormoz
 ['brake','Old tormoz kolodkalari','Передние тормозные колодки','BYD-SP-BP-F',650000,'ok','original',j(SP,SL,TA),1],
 ['brake','Orqa tormoz kolodkalari','Задние тормозные колодки','BYD-SP-BP-R',520000,'ok','original',j(SP,SL),0],
 ['brake','Old tormoz disklari (juft)','Передние тормозные диски (пара)','BYD-HN-BD-F',1850000,'low','original',j(HN,SE),0],
 ['brake','Tormoz kolodkalari Zeekr','Тормозные колодки Zeekr','ZK-001-BP-F',980000,'ok','first',j(Z1,Z7),0],
 ['brake','Keramik tormoz kolodkalari','Керамические тормозные колодки','LI-L9-BP-C',1250000,'order','first',j(L7,L8,L9),1],
 ['brake','Kaliper taʼmirlash toʻplami','Ремкомплект суппорта','BYD-QN-CK',280000,'ok','analog',j(CZ,QL,DS),0],
 ['brake','Elektr qoʻl tormozi motori','Мотор электрического стояночного тормоза','TS-EPB-M',2400000,'order','original',j(M3,MY),0],
 ['brake','Tormoz kolodkalari Leapmotor','Тормозные колодки Leapmotor','LM-C11-BP-F',590000,'ok','first',j(C10,C11,C16),0],
 // Podveska
 ['susp','Old amortizator','Передний амортизатор','BYD-SP-SA-F',1450000,'ok','original',j(SP,AT),0],
 ['susp','Pnevmostoyka (havo yostigʻi)','Пневмостойка передняя','LI-L9-AS-F',8900000,'order','original',j(L9,L8),1],
 ['susp','Stabilizator tirgagi','Стойка стабилизатора','BYD-HN-SL',210000,'ok','first',j(HN,SE,TA),0],
 ['susp','Pastki richag (old)','Нижний рычаг передней подвески','ZK-001-LA',1650000,'low','original',j(Z1),0],
 ['susp','Stupitsa podshipnik bilan','Ступица с подшипником','BYD-QN-HB',780000,'ok','first',j(CZ,QL,DS,DL),0],
 ['susp','Rul tyagasi uchi','Наконечник рулевой тяги','CH-T7-TRE',180000,'ok','analog',j(T7,T8),0],
 ['susp','Silentblok toʻplami','Комплект сайлентблоков','TS-M3-BUSH',950000,'ok','first',j(M3,MY),0],
 // Optika
 ['light','Old LED fara (oʻng)','Передняя LED-фара (правая)','BYD-SP-HL-R',6900000,'order','original',j(SP),0],
 ['light','Orqa fonar (chap)','Задний фонарь (левый)','BYD-HN-TL-L',4200000,'low','original',j(HN),0],
 ['light','Tumanga qarshi fara','Противотуманная фара','BYD-AT3-FL',650000,'ok','first',j(AT,DL),0],
 ['light','LED fara Zeekr 001 (chap)','Фара LED Zeekr 001 (левая)','ZK-001-HL-L',9800000,'order','original',j(Z1),1],
 ['light','Orqa LED panel','Задняя LED-панель','LI-L7-TLB',5600000,'order','original',j(L7,L6),0],
 ['light','Salon LED lampalari toʻplami','Комплект LED-ламп салона','LED-INT-SET',150000,'ok','analog','',0],
 ['light','Oynadagi burilish chirogʻi','Повторитель поворота в зеркале','TS-MY-MRL',420000,'ok','first',j(MY,M3),0],
 // Filtrlar
 ['filter','Salon filtri (koʻmirli)','Салонный фильтр угольный','BYD-CF-C',95000,'ok','first',j(SP,SL,TA,HN),1],
 ['filter','Salon filtri HEPA','Салонный фильтр HEPA','TS-HEPA',350000,'ok','first',j(MY,M3),0],
 ['filter','Salon filtri Zeekr','Салонный фильтр Zeekr','ZK-CF',140000,'ok','original',j(Z1,Z7,ZX,Z7X),0],
 ['filter','Salon filtri PM2.5','Салонный фильтр PM2.5','LI-CF-PM25',180000,'ok','original',j(L6,L7,L8,L9),0],
 ['filter','Havo filtri (DM-i dvigatel)','Воздушный фильтр двигателя DM-i','BYD-DMI-AF',110000,'ok','first',j(CZ,SP,QL,DS),0],
 ['filter','Moy filtri (DM-i)','Масляный фильтр DM-i','BYD-DMI-OF',65000,'ok','original',j(CZ,SP,QL,DS,SL),0],
 ['filter','Salon filtri Leapmotor / Deepal','Салонный фильтр Leapmotor / Deepal','UNI-CF-01',85000,'ok','analog',j(C10,C11,C16,'Deepal S7','Deepal SL03'),0],
 // Kuzov
 ['body','Old bamper','Передний бампер','BYD-SP-FB',3200000,'order','original',j(SP),0],
 ['body','Yon oyna yigʻmasi (oʻng)','Зеркало боковое в сборе (правое)','BYD-AT3-MR-R',2100000,'low','original',j(AT),0],
 ['body','Kapot','Капот','BYD-CZ-HD',2800000,'order','first',j(CZ),0],
 ['body','Old qanot (chap)','Переднее крыло (левое)','TS-M3-FD-L',1900000,'order','first',j(M3),0],
 ['body','Chiqadigan eshik tutqichi','Выдвижная ручка двери','ZK-001-DH',1350000,'ok','original',j(Z1,Z7),1],
 ['body','Radiator panjarasi','Решётка радиатора','LI-L9-GR',2600000,'order','original',j(L9,L8),0],
 ['body','Loy toʻsgichlar toʻplami','Брызговики, комплект','BYD-MF-SET',240000,'ok','analog',j(SP,SL,SE,HN),0],
 // Elektrika
 ['elec','12V akkumulyator LiFePO4','Аккумулятор 12V LiFePO4','BYD-12V-LFP',1650000,'ok','original',j(SP,HN,SE,AT,DL),1],
 ['elec','12V akkumulyator AGM','Аккумулятор 12V AGM','AGM-60',1350000,'ok','first',j(Z1,Z7,L7,L9),0],
 ['elec','Parkovka datchigi','Датчик парковки','PDC-UNI',180000,'ok','analog','',0],
 ['elec','Old kamera 360°','Передняя камера 360°','BYD-360-FC',950000,'low','original',j(SP,TA),0],
 ['elec','DC-DC konverter','DC-DC преобразователь','BYD-DCDC',7800000,'order','original',j(HN,TA),0],
 ['elec','NFC kalit-karta','NFC-ключ-карта','BYD-NFC',320000,'ok','original',j(SP,HN,SE,AT,DL,SG),0],
 ['elec','Oyna koʻtargich motori','Мотор стеклоподъёмника','BYD-QN-WM',560000,'ok','first',j(CZ,QL),0],
 // Zaryadlash
 ['charge','Portativ zaryadlovchi GB/T 7 kVt','Переносная зарядка GB/T 7 кВт','EVSE-GBT-7',2900000,'ok','first','',1],
 ['charge','Uy zaryad stansiyasi 11 kVt','Домашняя зарядная станция 11 кВт','WB-11-GBT',5900000,'ok','first','',0],
 ['charge','Adapter Type 2 → GB/T','Переходник Type 2 → GB/T','AD-T2-GBT',950000,'ok','analog','',0],
 ['charge','V2L adapter (220 V rozetka)','V2L-адаптер (розетка 220 В)','BYD-V2L',750000,'ok','original',j(SP,AT,SE,HN,DL),0],
 ['charge','Zaryad porti qopqogʻi','Крышка зарядного порта','TS-CPD',680000,'low','original',j(MY,M3),0],
 ['charge','Zaryad kabeli Type 2, 5 m','Кабель Type 2, 5 м','T2-CBL-5',1400000,'ok','first',j('Volkswagen ID.4','Volkswagen ID.6','Hyundai Ioniq 5','Kia EV6',MY),0],
 ['charge','Zaryad porti GB/T AC','Зарядный порт GB/T AC','BYD-ACP',2300000,'order','original',j(CZ,SP),0],
 // Shinalar va disklar
 ['tyre','Shina 235/50 R19 (yozgi)','Шина 235/50 R19 летняя','TY-2355019',1450000,'ok','first',j(SP,AT,ZX),1],
 ['tyre','Shina 255/45 R20','Шина 255/45 R20','TY-2554520',2100000,'low','first',j(Z1,Z7,L7),0],
 ['tyre','Shina 265/45 R21','Шина 265/45 R21','TY-2654521',2600000,'order','first',j(L9,L8),0],
 ['tyre','Qishki shina 235/45 R18','Зимняя шина 235/45 R18','TY-W2354518',1650000,'ok','analog',j(M3,SE,HN),0],
 ['tyre','Gʻildirak boltlari toʻplami','Колёсные болты, комплект','LUG-SET',160000,'ok','analog','',0],
 ['tyre','Shina bosimi datchigi (TPMS)','Датчик давления в шинах (TPMS)','BYD-TPMS',380000,'ok','original',j(SP,HN,SE,AT),0],
 ['tyre','Avtokompressor 12 V','Автокомпрессор 12 В','CMP-12V',420000,'ok','analog','',0],
 // Sovutish va konditsioner
 ['cool','Elektr konditsioner kompressori','Электрический компрессор кондиционера','BYD-EAC',9800000,'order','original',j(SP,TA),0],
 ['cool','Batareya sovutish nasosi','Помпа охлаждения батареи','BYD-BCP',1650000,'low','original',j(HN,SE),0],
 ['cool','Konditsioner kondensatori','Конденсатор кондиционера','ZK-001-CND',2400000,'order','first',j(Z1),0],
 ['cool','Issiqlik nasosi klapani','Клапан теплового насоса','TS-OCTO',3900000,'order','original',j(MY),1],
 ['cool','Radiator ventilyatori','Вентилятор радиатора','BYD-QN-FAN',1250000,'ok','first',j(CZ,QL,DS),0],
 ['cool','Salon isitgichi (PTC)','Печка салона (PTC)','BYD-PTC',2700000,'order','original',j(AT,DL),0],
 ['cool','Kengaytirish bachogi','Расширительный бачок','LI-EXT',450000,'ok','first',j(L7,L9),0],
 // Salon
 ['interior','3D gilamchalar (EVA)','3D-коврики (EVA)','MAT-SP-EVA',450000,'ok','analog',j(SP,SL),1],
 ['interior','Ekran uchun himoya oynasi','Защитное стекло на экран','BYD-SCR-G',180000,'ok','analog',j(SP,HN,SE,AT),0],
 ['interior','Oʻrindiq gʻiloflari (eko-teri)','Чехлы сидений (экокожа)','CV-ZK-ECO',2900000,'order','first',j(Z1,Z7),0],
 ['interior','Simsiz zaryad paneli','Панель беспроводной зарядки','TS-WCP',650000,'ok','first',j(MY,M3),0],
 ['interior','Yukxona toʻshamasi','Коврик в багажник','MAT-LI-TR',380000,'ok','analog',j(L9,L8,L7),0],
 ['interior','Magnitli quyosh pardalari','Магнитные солнцезащитные шторки','SHD-QN',290000,'ok','analog',j(CZ,QL),0],
 ['interior','Rul gʻilofi','Оплётка руля','STW-CV',120000,'ok','analog','',0],
 // Moy va suyuqliklar
 ['fluid','Tormoz suyuqligi DOT 4, 1 l','Тормозная жидкость DOT 4, 1 л','DOT4-1L',95000,'ok','first','',0],
 ['fluid','Batareya antifrizi, 4 l','Антифриз для батареи, 4 л','CLT-LC-4',280000,'ok','first','',1],
 ['fluid','Motor moyi 0W-20, 4 l (PHEV)','Моторное масло 0W-20, 4 л (PHEV)','OIL-0W20-4',420000,'ok','original',j(CZ,SP,QL,L7,L9,T7),0],
 ['fluid','Reduktor moyi EV, 1 l','Масло для редуктора EV, 1 л','GEAR-EV-1',210000,'ok','first','',0],
 ['fluid','Qishki oyna yuvish suyuqligi, 4 l','Зимняя омывающая жидкость, 4 л','WSH-W-4',60000,'ok','analog','',0],
 ['fluid','Freon R1234yf','Хладагент R1234yf','R1234-500',350000,'low','analog','',0],
 ['fluid','Salon tozalash vositasi','Очиститель салона','CLN-INT',75000,'ok','analog','',0],
 // Boshqa
 ['other','Kalit gʻilofi (silikon)','Силиконовый чехол для ключа','KEY-CV-BYD',70000,'ok','analog',j(SP,HN,SE,CZ),0],
 ['other','Shatak trosi 5 t','Буксировочный трос 5 т','TOW-5T',110000,'ok','analog','',0],
 ['other','Avtoaptechka','Автоаптечка','AID-KIT',90000,'ok','analog','',0],
 ['other','Avariya toʻxtash belgisi','Знак аварийной остановки','WTR-SIGN',55000,'ok','analog','',0],
 ['other','Oyna tozalagich choʻtkalari (juft)','Щётки стеклоочистителя (пара)','WIP-PAIR',190000,'ok','first',j(SP,AT,Z1,MY),0],
 ['other','Asboblar toʻplami','Набор инструментов','TOOL-SET',350000,'ok','analog','',0],
 ['other','Yukxona organayzeri','Органайзер в багажник','ORG-TRK',160000,'ok','analog','',1]
];
