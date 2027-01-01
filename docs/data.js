const credits=["https://www.leboat.com/en/boating-holidays/england/thames/benson-return-via-oxford-3-night-itinerary","https://vacations.aircanada.com/en/all-destinations/europe/hungary/budapest","https://www.marriott.com/en-us/hotels/gvalc-hotel-president-wilson-a-luxury-collection-hotel-geneva/experiences/","https://www.sandiego.edu/business/admission-and-aid/military-resources.php","https://www.holidaycheck.de/magazin/urlaubstipps/teuerste-staedte","https://oae.stanford.edu/students/register-oae","https://www.timeout.com/london/news/will-the-thames-really-be-swimmable-by-2034-city-hall-has-issued-an-important-update-011025"];
const programs=[
{id:'stipendium',"poster":"assets/program-posters/stipendium-country3.png","photoKey":"budapest","photoLabel":"Budapest","photoLicense":"CC0","photoSources":["https://commons.wikimedia.org/wiki/File:Budapest_parliament_at_night.jpg"],title:'Stipendium Hungaricum 2027/28',org:'Tempus Public Foundation',country:'Vengriya',pic:'budapest',kind:'Grantlar',fund:'Grant',level:['Bakalavr','Magistratura','Doktorantura'],date:'2027-02-01',checked:'2027-01-01',fee:'Bepul',money:'Kontrakt, oylik stipendiya, turar joy uchun yordam va tibbiy sug‘urta. Yashash xarajatlarining hammasi qoplanmasligi mumkin.',text:'Vengriya universitetlarida o‘qish uchun davlat stipendiyasi. O‘zbekiston uchun ruxsat etilgan yo‘nalishni tanlang va milliy nominatsiya tartibini tekshiring.',note:'Rasmiy yangiliklar ro‘yxatida 1-fevralgacha uzaytirilgani e’lon qilingan; dastlabki e’londa 15-yanvar, 14:00 CET ko‘rsatilgan. Mamlakatdagi nominatsiya muddati ertaroq bo‘lishi mumkin; arizani kechiktirmang.',lang:'Talab universitet va yo‘nalishga bog‘liq.',docs:'Diplom yoki attestat, baholar ilovasi, motivatsion xat, til bo‘yicha hujjat.',url:'https://stipendiumhungaricum.hu/news/application-deadline-extended-to-1-february-2027-important-updates-for-applicants/',apply:'https://apply.stipendiumhungaricum.hu/',tags:'hungary universitet bakalavriat doktorant phd davlat stipendiya'},
{id:'hansen',"poster":"assets/program-posters/hansen-country3.png","photoKey":"sandiego","photoLabel":"San-Diyego","photoLicense":"CC0","photoSources":["https://commons.wikimedia.org/wiki/File:San_Diego_Skyline_Image.jpg"],title:'Hansen Leadership Institute 2027',org:'University of San Diego',country:'AQSh',pic:'sandiego',kind:'Yozgi maktablar',fund:'To‘liq qoplanadi',level:['Bakalavr','Magistratura','Bitiruvchi'],date:'2027-01-15',checked:'2027-01-01',end:'2027-01-15T23:55:00-08:00',time:'23:55, Kaliforniya vaqti',min:20,max:25,ageOn:'2027-07-01',noIELTS:true,money:'Xalqaro aviachipta, turar joy, ovqatlanish va mashg‘ulotlar qoplanadi. Pasport va shaxsiy xarajatlar ishtirokchiga tegishli.',text:'San-Diyegoda yetakchilik, muloqot va nizolarni hal etish bo‘yicha yozgi dastur. 2027-yil 1-iyulda 20–25 yoshda bo‘lish va kamida bir yil universitetda o‘qigan bo‘lish kerak. Hozir OTMda o‘qimayotganlar 2025 yoki 2026-yilda bitirgan bo‘lishlari kerak.',lang:'Ingliz tilini akademik tavsiya beruvchi tasdiqlaydi. IELTS shart emas.',docs:'Ariza, akademik va jamoat faoliyati bo‘yicha tavsiyalar.',url:'https://hansenleadershipinstitute.org/apply-now/',tags:'amerika usa liderlik yetakchilik tinchlik bepul grant leadership yozgi maktab'},
{id:'cern',"poster":"assets/program-posters/cern-country3.png","photoKey":"geneva","photoLabel":"Jeneva","photoLicense":"Public domain","photoSources":["https://commons.wikimedia.org/wiki/File:JetD'Eau_Geneva.jpg"],title:'CERN Openlab Summer Student 2027',org:'CERN',country:'Shveytsariya',pic:'geneva',kind:'Amaliyotlar',fund:'Stipendiya',level:['Bakalavr','Magistratura'],date:'2027-01-21',checked:'2027-01-01',end:'2027-01-21T23:59:00+01:00',time:'23:59, Jeneva vaqti',money:'Kuniga 94 CHF miqdorida nafaqa. Safar uchun yordam shartlarga bog‘liq. Turar joy topishga ko‘mak beriladi.',text:'Jenevada IT va ilmiy hisoblash bo‘yicha to‘qqiz haftalik amaliyot. Dastur boshlanguncha kamida olti semestrni yakunlash va amaliyot davomida kunduzgi talaba bo‘lib qolish talab etiladi. PhD nomzodlari, avval CERN Summer Student dasturida qatnashgan yoki CERNda uch oydan ortiq ishlaganlar mos kelmaydi.',lang:'Ingliz tilida erkin ishlay olish zarur.',docs:'CV, transkript, talabalik ma’lumotnomasi va akademik tavsiyanoma.',url:'https://careers.cern/jobs/cern-openlab-summer-student-programme-2027/',tags:'it dasturlash kompyuter dasturchi texnologiya internship ilmiy tadqiqot shveysariya'},
{id:'lse',"poster":"assets/program-posters/lse-country3.png","photoKey":"london2","photoLabel":"London","photoLicense":"CC0","photoSources":["https://commons.wikimedia.org/wiki/File:BigBenHDR.jpg"],title:'LSE Summer School 2027',org:'London School of Economics',country:'Buyuk Britaniya',pic:'london',kind:'Yozgi maktablar',fund:'Pullik',level:['Bakalavr','Magistratura','Bitiruvchi'],rolling:true,checked:'2027-01-01',fee:'£65',money:'Bir sessiya kunduzgi talaba uchun £3 480, standart narx £4 620. Turar joy va safar alohida. Ariza to‘lovi qaytarilmaydi.',text:'Londonda iqtisodiyot, moliya, huquq va ma’lumotlar tahlili bo‘yicha uch haftalik kurslar. Kurs darajasiga qarab oldindan o‘tilgan fanlar talab qilinadi.',lang:'Ingliz tili talabi kursga bog‘liq.',note:'Joylar to‘lishi bilan qabul tugaydi. Tanlangan kursda joy borligini rasmiy saytdan tekshiring.',docs:'Transkript yoki qabul xati, zarur hollarda til sertifikati va tarjima.',url:'https://www.lse.ac.uk/study-at-lse/summer-schools/summer-school/fees-and-payment',apply:'https://www.lse.ac.uk/study-at-lse/summer-schools/summer-school',tags:'angliya london biznes moliya iqtisod iqtisodiyot huquq data science'},
{id:'amgen',"poster":"assets/program-posters/amgen-country3.png","photoKey":"zurich","photoLabel":"Syurix","photoLicense":"CC0","photoSources":["https://commons.wikimedia.org/wiki/File:Zurich_city_center.jpg"],title:'ETH Zurich Amgen Scholars 2027',org:'ETH Zürich',country:'Shveytsariya',extra:['Buyuk Britaniya'],pic:'zurich',kind:'Tadqiqotlar',fund:'Stipendiya',level:['Bakalavr'],date:'2027-02-01',checked:'2027-01-01',end:'2027-02-01T12:00:00+01:00',time:'12:00, Syurix vaqti',noIELTS:true,money:'4 000 CHF stipendiya. Shaxsiy tibbiy va baxtsiz hodisa sug‘urtasi ishtirokchi zimmasida.',text:'ETH laboratoriyasida ilmiy loyiha va Kembrijda yakuniy anjuman. Yevropa oliy ta’lim hududidagi universitetda to‘liq bakalavriat dasturida o‘qiyotgan talabalar uchun. Faqat almashinuv semestri yetarli emas.',lang:'Ingliz tilini yaxshi bilish kerak. Rasmiy til sertifikati talab qilinmaydi.',docs:'CV, baholar ilovasi, talabalik ma’lumotnomasi, motivatsion xat va ikki tavsiya.',url:'https://ethz.ch/en/studies/non-degree-courses/summer-offers/summer-projects/amgen-scholars/apply.html',tags:'biologiya kimyo laboratoriya ilmiy tadqiqot grant shveysariya'},
{id:'sumac',"poster":"assets/program-posters/sumac-country3.png","photoKey":"stanford","photoLabel":"Stanford, Kaliforniya","photoLicense":"CC0","photoSources":["https://commons.wikimedia.org/wiki/File:Stanford_University_March_2012_17.jpg"],title:'Stanford Mathematics Camp 2027',org:'Stanford University',country:'AQSh',pic:'stanford',kind:'Yozgi maktablar',fund:'Pullik',level:['Maktab'],date:'2027-01-07',checked:'2027-01-01',end:'2027-01-07T23:59:00-08:00',time:'23:59, Kaliforniya vaqti',fee:'$65',money:'O‘qish narxi onlayn yoki kampus shakliga bog‘liq. Ayrim nomzodlar ariza to‘lovidan ozod etilishi mumkin.',text:'10–11-sinf o‘quvchilari uchun matematika dasturi. Algebra, geometriya va isbot yozish ko‘nikmalari zarur. Dastur paytida 18 yoshga to‘lganlar faqat onlayn qatnasha oladi.',lang:'Ingliz tilida o‘qish va muloqot qilish kerak.',docs:'Baholar, o‘qituvchi tavsiyasi, insholar va kirish topshiriqlari.',url:'https://sumac.spcs.stanford.edu/sumac-admissions',tags:'sumac amerika usa matematika onlayn maktab o‘quvchi'}
];
programs.find(p=>p.id==="hansen").categories=["Yetakchilik"];
programs.find(p=>p.id==="sumac").categories=["Camplar"];
programs.push(...[
  {
    "id": "wyc","poster":"assets/program-posters/wyc-country3.png","photoKey":"istanbul","photoLabel":"Istanbul","photoLicense":"CC0","photoSources":["https://commons.wikimedia.org/wiki/File:Historical_peninsula_and_modern_skyline_of_Istanbul.jpg"],
    "title": "World Youth Congress 2027",
    "org": "ICYF",
    "country": "Turkiya",
    "kind": "Kongresslar",
    "fund": "O‘z hisobidan",
    "level": [
      "Bakalavr",
      "Magistratura",
      "Doktorantura",
      "Bitiruvchi",
      "Mutaxassis"
    ],
    "date": "2027-01-17",
    "fee": "Bepul",
    "event": "4–5-fevral 2027, Istanbul",
    "money": "Ro‘yxatdan o‘tish bepul. Yo‘l, turar joy va boshqa xarajatlarni ishtirokchi to‘laydi.",
    "text": "Yoshlar yetakchiligi va kelajak ta’limiga bag‘ishlangan kongress. Interaktiv sessiyalar uchun alohida tanlov bor.",
    "note": "17-yanvar interaktiv sessiyalarga ariza muddati. Har sessiyada 50 o‘rin. Umumiy kongress registratsiyasi alohida.",
    "lang": "Interaktiv arizada ingliz tili darajasi so‘raladi.",
    "docs": "Ro‘yxatga olish formasi; interaktiv sessiya uchun universitet ma’lumotlari, 200 so‘zgacha motivatsiya, ijtimoiy profil.",
    "url": "https://worldyouthcongress.org/registration/",
    "tags": "istanbul congress forum anjuman leadership diplomatiya",
    "checked": "2027-01-01"
  },
  {
    "id": "youthmun","poster":"assets/program-posters/youthmun-country3.png","photoKey":"london","photoLabel":"London","photoLicense":"CC0","photoSources":["https://commons.wikimedia.org/wiki/File:Big_Ben_from_the_Westminster_Bridge.jpg"],
    "title": "London YouthMUN 2027",
    "org": "London Youth Diplomacy Foundation",
    "country": "Buyuk Britaniya",
    "kind": "Konferensiyalar",
    "fund": "Pullik",
    "level": [
      "Maktab"
    ],
    "date": "2027-01-15",
    "fee": "£68 / delegat",
    "event": "12–14-mart 2027, London",
    "money": "Standart delegat to‘lovi £68, kech ro‘yxatga olish £78 (20-yanvar–24-fevral, joy bo‘lsa). Safar va turar joy alohida; cheklangan yordam mavjud.",
    "text": "BMT simulyatsiyasi, diplomatiya va munozara. 9–13-o‘quv yili yoki unga teng bosqichdagi xorijiy va mahalliy maktab o‘quvchilari uchun.",
    "note": "Individual delegat maktab tavsiyasi va vasiy ruxsatiga ega bo‘lishi kerak; 16 yoshdan kichikka hamroh vasiy zarur. Joylar cheklangan.",
    "lang": "Munozara ingliz tilida.",
    "docs": "Maktab delegatsiyasi yoki individual forma, o‘qituvchi tavsiyasi, vasiy ruxsati.",
    "url": "https://www.lydf.org.uk/youthmun/2027",
    "apply": "https://www.lydf.org.uk/youthmun/registration",
    "tags": "mun conference konferensiya diplomatiya london debate",
    "checked": "2027-01-01"
  },
  {
    "id": "natsu","poster":"assets/program-posters/natsu-country3.png","photoKey":"japan","photoLabel":"Fuji, Yaponiya","photoLicense":"CC0","photoSources":["https://commons.wikimedia.org/wiki/File:Fuji_Kawaguchi_357.JPG"],
    "title": "Natsu Camp 2027",
    "org": "Natsu Project",
    "country": "Yaponiya",
    "kind": "Camplar",
    "fund": "Moliyaviy yordam",
    "level": [
      "Maktab",
      "Bitiruvchi"
    ],
    "date": "2027-01-15",
    "end": "2027-01-15T23:59:00+09:00",
    "time": "23:59, Yaponiya vaqti",
    "min": 16,
    "max": 19,
    "ageOn": "2027-08-02",
    "noIELTS": true,
    "event": "2–8-avgust 2027, Okinava; 25–29-iyul onlayn tayyorgarlik",
    "money": "Erta narx ¥458 000, odatiy ¥498 000; turar joy, ovqat va mashg‘ulotlar kiradi. Cheklangan yordam o‘quv to‘lovining bir qismini yoki hammasini qoplashi mumkin, safarni emas.",
    "text": "Dunyo bo‘ylab maktab yoki gap-year bosqichidagi, 2-avgustda 16–19 yoshli o‘quvchilar uchun loyiha asosidagi yozgi lager.",
    "note": "15-yanvar — erta va moliyaviy yordam arizasi; oddiy ariza 15-mart 23:59 JSTgacha. Yordam kafolatlanmaydi.",
    "lang": "Inglizcha suhbatlashish; IELTS/TOEFL talab qilinmaydi.",
    "docs": "Onlayn ariza; yordam so‘ralsa moliyaviy hujjatlar, insho va suhbat. Transkript yoki test natijasi shart emas.",
    "url": "https://www.natsuproject.org/",
    "tags": "camp lager yozgi oromgoh japan okinawa summer leadership stem",
    "checked": "2027-01-01"
  },
  {
    "id": "techyouth","poster":"assets/program-posters/techyouth-country3.png","photoKey":"usa","photoLabel":"Nyu-York, AQSh","photoLicense":"CC0","photoSources":["https://commons.wikimedia.org/wiki/File:Statue_of_Liberty-New_York_City.jpg"],
    "title": "Tech Youth Exchange 2027",
    "org": "U.S. Department of State / Legacy International",
    "country": "AQSh",
    "kind": "Almashinuv",
    "fund": "To‘liq qoplanadi",
    "level": [
      "Maktab"
    ],
    "date": "2027-01-12",
    "end": "2027-01-12T22:00:00+05:00",
    "time": "22:00, Toshkent vaqti",
    "min": 15,
    "max": 18,
    "ageOn": "2027-07-12",
    "noIELTS": true,
    "event": "12–31-iyul 2027, AQSh",
    "money": "Viza, borib-kelish aviachiptasi, turar joy, ovqat, dastur transporti, ta’lim va favqulodda tibbiy yordam qoplanadi.",
    "text": "Texnologiya va tadbirkorlik bo‘yicha 15–18 yoshli yoshlar almashinuvi. O‘zbekiston fuqarosi va rezidenti bo‘lish, dasturdan keyin o‘z maktabida kamida bir semestr davom ettirish, yetakchilik va texnologiyaga qiziqish kerak. Oxirgi uch yilda ECA dasturi orqali AQShga borganlar va AQSh fuqarolari mos emas.",
    "note": "Tug‘ilgan sana 2008-yil 13-iyul – 2012-yil 12-iyul. Dastur yakunida loyiha talab etiladi.",
    "lang": "Ingliz tilini yuqori o‘rta darajada bilish; sertifikat talab qilinmaydi, ariza inglizcha.",
    "docs": "Inglizcha ariza, maktab transkripti, rasmiy talablardagi qo‘shimcha hujjatlar.",
    "url": "https://uz.usembassy.gov/techyouth/",
    "apply": "https://techyouthglobal.org/apply/",
    "tags": "exchange almashinuv america usa texnologiya ai startup liderlik",
    "checked": "2027-01-01"
  },
  {
    "id": "comap","poster":"assets/program-posters/comap-country3.png","photoKey":"online","photoLabel":"Onlayn ta’lim","photoLicense":"CC0","photoSources":["https://commons.wikimedia.org/wiki/File:Laptop_on_a_desk.jpg"],
    "title": "COMAP MCM/ICM 2027",
    "org": "COMAP",
    "country": "Onlayn",
    "kind": "Tanlovlar",
    "fund": "Pullik",
    "level": [
      "Maktab",
      "Bakalavr"
    ],
    "date": "2027-01-28",
    "end": "2027-01-28T15:00:00-05:00",
    "time": "15:00, EST",
    "fee": "$100 / jamoa",
    "event": "28-yanvar – 1-fevral 2027, masofadan",
    "money": "Har jamoa uchun qaytarilmaydigan $100 ro‘yxat to‘lovi. Eng yaxshi jamoalarga mukofot va stipendiya tanlovi mavjud.",
    "text": "Matematik modellashtirish xalqaro tanlovi. Bir maktab yoki OTMdan 1–3 nafar bakalavr yoki undan quyi bosqichdagi o‘quvchi/talaba. Jamoani shu muassasadagi maslahatchi ro‘yxatdan o‘tkazadi.",
    "note": "Musobaqa paytida tashqi odamdan yordam olish taqiqlanadi; AI vositalari bo‘yicha rasmiy qoidalarga rioya qiling.",
    "lang": "Yechim hisobotini inglizcha, 25 sahifadan oshirmasdan PDF formatda yozish.",
    "docs": "Maslahatchi registratsiyasi, jamoa ishtirokchilari, yakunda PDF hisobot.",
    "url": "https://www.contest.comap.com/undergraduate/contests/mcm/instructions.html",
    "tags": "competition matematika modeling contest olimpiada tanlov hackathon",
    "checked": "2027-01-01"
  },
  {
    "id": "netzero","poster":"assets/program-posters/netzero-country3.png","photoKey":"climate","photoLabel":"Qayta tiklanuvchi energiya","photoLicense":"CC0","photoSources":["https://commons.wikimedia.org/wiki/File:Energy_from_the_sky.jpg"],
    "title": "Net Zero 101: What, Why and How",
    "org": "UNU-IAS / UN CC:Learn",
    "country": "Onlayn",
    "kind": "Trening va kurslar",
    "fund": "O‘qish bepul",
    "level": [
      "Maktab",
      "Bakalavr",
      "Magistratura",
      "Doktorantura",
      "Bitiruvchi",
      "Mutaxassis"
    ],
    "rolling": true,
    "ongoing": true,
    "fee": "Bepul",
    "event": "Mustaqil onlayn ta’lim; 3 modul, har biri 20–30 daqiqa",
    "money": "Kurs bepul. Ixtiyoriy raqamli sertifikat $15; testda kamida 75% olish kerak.",
    "text": "Iqlim o‘zgarishi va nol uglerod chiqindisi bo‘yicha boshlang‘ich kurs. Maxsus ilmiy tayyorgarlik kerak emas, barcha qiziquvchilar uchun.",
    "lang": "Ingliz tili.",
    "docs": "Platforma hisobi va kurs testlari.",
    "url": "https://unccelearn.org/course/view.php?id=185&lang=en&page=overview",
    "tags": "training workshop trening kurs sertifikat climate iqlim ekologiya online",
    "checked": "2027-01-01"
  },
  {
    "id": "millennium","poster":"assets/program-posters/millennium-country3.png","photoKey":"global","photoLabel":"Xalqaro manzaralar","photoLicense":"CC0","photoSources":["https://commons.wikimedia.org/wiki/File:Budapest_parliament_at_night.jpg","https://commons.wikimedia.org/wiki/File:Historical_peninsula_and_modern_skyline_of_Istanbul.jpg","https://commons.wikimedia.org/wiki/File:Fuji_Kawaguchi_357.JPG","https://commons.wikimedia.org/wiki/File:Statue_of_Liberty-New_York_City.jpg"],
    "title": "Millennium Fellowship 2027",
    "org": "UN Academic Impact / Millennium Campus Network",
    "country": "Xalqaro",
    "kind": "Fellowshiplar",
    "categories": [
      "Yetakchilik"
    ],
    "fund": "Bepul",
    "level": [
      "Bakalavr"
    ],
    "rolling": true,
    "ongoing": true,
    "fee": "Bepul",
    "event": "Avgust–noyabr 2027, o‘z universitetingizda",
    "money": "Dastur talabalar va universitetlar uchun bepul. Pul stipendiyasi kafolatlanmagan.",
    "text": "18 yoshdan boshlab dastur davrida bakalavriatda o‘qiydigan, ijtimoiy ta’sir loyihasiga qiziquvchi talabalar uchun. Universitetda kamida 8 nafar tanlangan fellow bo‘lishi lozim.",
    "note": "Avvalgi ustuvor muddat 31-dekabr 2026 edi. Rasmiy sahifada arizalar ketma-ket ko‘rib chiqilishi aytilgan; yangi ustuvor sana va forma ochiqligini tekshiring.",
    "lang": "Rasmiy ariza va dastur talablarini tekshiring.",
    "docs": "Motivatsiya; 2-bosqichda loyiha tafsiloti va bitta akademik yoki professional tavsiyanoma.",
    "url": "https://www.millenniumfellows.org/apply",
    "tags": "fellowship leadership liderlik volunteer ko‘ngilli sdg ijtimoiy loyiha",
    "checked": "2027-01-01"
  }
]);
