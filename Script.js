const yemekler = [
    {
        id: 1,
        ad: "İskender Kebap",
        ulke: "Türkiye",
        mutfak: "Türk Mutfağı",
        kategori: "Ana Yemekler",
        sure: "45 dk",
        zorluk: "Orta",
        etiket: "etli-sicak",
        aciklama: "Küp doğranmış tırnak pidelerin üzerine yaprak döner, özel domates sosu ve kızgın tereyağı gezdirilerek sunulan Bursa klasiği.",
        malzemeler: ["500 gr yaprak et döner", "2 adet tırnak pide", "2 yemek kaşığı domates salçası", "3 yemek kaşığı tereyağı", "1 kase yoğurt"],
        yapilis: ["Pideleri küp küp doğrayıp tereyağında hafifçe kızartın.", "Salçayı tereyağı ve sıcak su ile pişirip sos hazırlayın.", "Pidelerin üzerine sosu ve ısıtılmış döneri yerleştirin.", "Kızgın tereyağı gezdirip yoğurtla servis edin."],
        youtube: "https://www.youtube.com/results?search_query=iskender+tarifi",
        resim:"iskender.jpeg.jpg"
    },
    {
        id: 2,
        ad: "Mercimek Çorbası",
        ulke: "Türkiye",
        mutfak: "Türk Mutfağı",
        kategori: "Çorbalar",
        sure: "30 dk",
        zorluk: "Kolay",
        etiket: "hafif-sicak",
        aciklama: "Kırmızı mercimek ve sebzelerin yumuşayana kadar pişirilip pürüzsüz hale getirildiği geleneksel Türk çorbası.",
        malzemeler: ["1 su bardağı kırmızı mercimek", "1 adet soğan", "1 adet havuç", "1 yemek kaşığı tereyağı", "6 su bardağı sıcak su", "Tuz, kimyon, kırmızı toz biber"],
        yapilis: ["Soğan ve havucu yağda kavurun.", "Yıkanmış mercimek ve sıcak suyu ekleyip yumuşayana kadar pişirin.", "Blenderdan geçirip üzerine kırmızı biberli tereyağı gezdirin."],
        youtube: "https://www.youtube.com/results?search_query=mercimek+%C3%A7orbas%C4%B1",
        resim:"mercimek.jpeg.webp"
    },
    {
        id: 3,
        ad: "Baklava",
        ulke: "Türkiye",
        mutfak: "Türk Mutfağı",
        kategori: "Tatlılar",
        sure: "120 dk",
        zorluk: "Zor",
        etiket: "tatli",
        aciklama: "İncecik açılan kat kat yufkanın arasına bol Antep fıstığı serpilip şerbetle buluşturulan çıtır Türk tatlısı.",
        malzemeler: ["40 kat baklavalık yufka", "300 gr çekilmiş Antep fıstığı", "250 gr eritilmiş tereyağı", "3 su bardağı şeker", "3,5 su bardağı su"],
        yapilis: ["Yufkaların arasına tereyağı sürerek tepsiye dizin.", "Orta kata bolca Antep fıstığı serpin.", "Dilimleyip 180 derece fırında kızartın ve önceden hazırlanmış ılık şerbeti dökün."],
        youtube: "https://www.youtube.com/results?search_query=baklava+tarifi",
        resim:"baklava.jpeg.jpg"
    },
    {
        id: 4,
        ad: "İçli Köfte",
        ulke: "Türkiye",
        mutfak: "Türk Mutfağı",
        kategori: "Ara Sıcaklar",
        sure: "75 dk",
        zorluk: "Zor",
        etiket: "etli-sicak",
        aciklama: "İnce bulgur hamurunun içine cevizli ve baharatlı kıyma harcı doldurularak kızartılan veya haşlanan geleneksel ara sıcak.",
        malzemeler: ["2 su bardağı ince bulgur", "1 su bardağı irmik", "300 gr kıyma", "2 adet soğan", "1 çay bardağı ceviz içi", "Biber salçası, kimyon"],
        yapilis: ["Kıyma, soğan ve cevizi kavurup soğutun.", "Islatılmış bulgur ve irmiği macun kıvamına gelene kadar yoğurun.", "Hamuru oyup harcı doldurun, kapatın ve kızgın yağda kızartın."],
        youtube: "https://www.youtube.com/results?search_query=icli+kofte+tarifi",
        resim:"icliköfte.jpeg.jpg"
    },
    {
        id: 5,
        ad: "Humus",
        ulke: "Türkiye",
        mutfak: "Türk Mutfağı",
        kategori: "Soğuk & Sıcak Mezeler",
        sure: "15 dk",
        zorluk: "Kolay",
        etiket: "hafif-soguk",
        aciklama: "Haşlanmış nohut, tahin, limon suyu ve sarımsağın pürüzsüz kıvamda ezilmesiyle yapılan zeytinyağlı meze.",
        malzemeler: ["2 su bardağı haşlanmış nohut", "Yarım su bardağı tahin", "1 limonun suyu", "2 diş sarımsak", "Zeytinyağı, kimyon, sumak"],
        yapilis: ["Kabukları soyulmuş nohutları tahin, limon ve sarımsakla robottan geçirin.", "Kıvam almak için azar azar soğuk su ekleyin.", "Tabağa yayıp üzerine zeytinyağı ve sumak gezdirin."],
        youtube: "https://www.youtube.com/results?search_query=humus+tarifi",
        resim:"humus.jpeg.webp"
    },
    {
        id: 6,
        ad: "Lazanya",
        ulke: "İtalya",
        mutfak: "Dünya Mutfağı",
        kategori: "Ana Yemekler",
        sure: "60 dk",
        zorluk: "zor",
        etiket: "etli-sicak",
        aciklama: "Geniş makarna yapraklarının arasına kıymalı bolonez sos ve beşamel sosun kat kat dizilip fırınlandığı İtalyan yemeği.",
        malzemeler: ["12 yaprak lazanya", "400 gr kıyma", "2 domates", "2 yemek kaşığı tereyağı", "2 yemek kaşığı un", "3 su bardağı süt", "Kaşar peyniri"],
        yapilis: ["Kıymalı domates sosunu ve sütlü beşamel sosu ayrı tencerelerde pişirin.", "Fırın kabına sırasıyla sos, lazanya yaprağı ve peynir dizin.", "180 derecede üzeri kızarana kadar 30 dakika pişirin."],
        youtube: "https://www.youtube.com/results?search_query=lazanya+tarifi",
        resim:"lazanya.jpeg.jpg"
    },
    {
        id: 7,
        ad: "Suşi (Sushi)",
        ulke: "Japonya",
        mutfak: "Dünya Mutfağı",
        kategori: "Başlangıçlar",
        sure: "45 dk",
        zorluk: "Orta",
        etiket: "hafif-soguk",
        aciklama: "Pirinç sirkesi ile tatlandırılmış pirincin deniz yosunu (nori) ve somon/avokado ile rulo yapıldığı Japon lezzeti.",
        malzemeler: ["2 su bardağı suşi pirinci", "3 yemek kaşığı pirinç sirkesi", "4 yaprak nori yosunu", "Somon dilimleri, avokado, salatalık", "Soya sosu"],
        yapilis: ["Haşlanan pirinci sirke, şeker ve tuz karışımıyla harmanlayın.", "Nori yaprağına pirinci yayıp iç malzemeleri dizin.", "Bambu mat ile sıkıca rulo yapıp dilimleyin."],
        youtube: "https://www.youtube.com/results?search_query=sushi+tarifi",
        resim:"susi.jpeg.avif"
    },
    {
        id: 8,
        ad: "Taco",
        ulke: "Meksika",
        mutfak: "Dünya Mutfağı",
        kategori: "Ara Sıcaklar",
        sure: "25 dk",
        zorluk: "Kolay",
        etiket: "etli-sicak",
        aciklama: "Küçük mısır veya buğday tortillalarının içine baharatlı et, taze sebzeler ve salsa eklenerek sunulan Meksika sokak lezzeti.",
        malzemeler: ["8 adet küçük tortilla ekmeği", "400 gr kıyma veya tavuk", "1 kırmızı biber", "1 soğan", "Meksika baharatları, marul, domates"],
        yapilis: ["Etleri soğan, biber ve baharatlarla soteleyin.", "Isıtılmış tortillaların içine harcı paylaştırın.", "Üzerine taze doğranmış sebzeler ekleyip servis edin."],
        youtube: "https://www.youtube.com/results?search_query=taco+tarifi",
        resim:"taco.jpeg.jpg"
    },
    {
        id: 9,
        ad: "Tiramisu",
        ulke: "İtalya",
        mutfak: "Dünya Mutfağı",
        kategori: "Tatlılar",
        sure: "25 dk",
        zorluk: "Kolay",
        etiket: "tatli",
        aciklama: "Kahve ile ıslatılmış kedidili bisküvilerin mascarpone peynirli krema ve kakao ile buluştuğu meşhur İtalyan tatlısı.",
        malzemeler: ["1 paket kedidili bisküvi", "400 gr labne veya mascarpone", "1 su bardağı süt", "2 yemek kaşığı granül kahve", "Kakao"],
        yapilis: ["Kremayı pürüzsüz olana dek çırpın.", "Bisküvileri kahveli suya batırıp kaba dizin.", "Üzerine krema sürüp bol kakao eleyin ve soğutun."],
        youtube: "https://www.youtube.com/results?search_query=tiramisu+tarifi",
        resim:"tiramisu.jpeg.avif"
    },
    {
        id: 10,
        ad: "Osmanlı Şerbeti",
        ulke: "Türkiye",
        mutfak: "Türk Mutfağı",
        kategori: "İçecekler",
        sure: "20 dk",
        zorluk: "Kolay",
        etiket: "icecek",
        aciklama: "Hibiskus, tarçın, karanfil ve meyve özlerinin kaynatılıp soğutulmasıyla hazırlanan ferahlatıcı geleneksel içecek.",
        malzemeler: ["1 tutam hibiskus", "2 çubuk tarçın", "5 adet karanfil", "1 su bardağı şeker", "1,5 litre su"],
        yapilis: ["Su, şeker ve baharatları 15 dakika kaynatın.", "Ocaktan alıp hibiskusu ekleyin ve rengini verene dek demleyin.", "Süzüp buzdolabında soğuttuktan sonra servis edin."],
        youtube: "https://www.youtube.com/results?search_query=osmanli+serbeti+tarifi",
        resim:"osmanli.jpeg.avif"
    },
    {
        id: 11,
        ad: "Yayla Çorbası",
        ulke: "Türkiye",
        mutfak: "Türk Mutfağı",
        kategori: "Çorbalar",
        sure: "35 dk",
        zorluk: "Kolay",
        etiket: "hafif-sicak",
        aciklama: "Pirinç, yoğurt ve naneli sosla hazırlanan geleneksel, hafif ve besleyici Türk çorbası.",
        malzemeler: ["Yarım su bardağı pirinç", "1,5 su bardağı yoğurt", "1 yemek kaşığı un", "1 yumurta sarısı", "6 su bardağı su", "1,5 yemek kaşığı tereyağı", "1,5 yemek kaşığı kuru nane", "Tuz"],
        yapilis: ["Pirinçleri su ve tuzla yumuşayana kadar haşlayın.", "Yoğurt, un ve yumurta sarısını çırpıp ılıtmak için çorba suyundan ekleyerek tencereye aktarın.", "Kaynayana kadar karıştırıp tereyağında yakılmış nane ile servis edin."],
        youtube: "https://www.youtube.com/results?search_query=yayla+corbasi+tarifi",
        resim:"yayla.jpeg.jpg"
    },
    {
        id: 12,
        ad: "Pide",
        ulke: "Türkiye",
        mutfak: "Türk Mutfağı",
        kategori: "Ana Yemekler",
        sure: "60 dk",
        zorluk: "Orta",
        etiket: "etli-sicak",
        aciklama: "Mayalı hamurun kayık şeklinde açılıp kıymalı veya peynirli harçla fırında pişirildiği geleneksel lezzet.",
        malzemeler: ["3 su bardağı un", "1 paket kuru maya", "1 su bardağı ılık su", "250 gr kıyma", "1 soğan", "1 domates", "Tuz, karabiber"],
        yapilis: ["Hamuru yoğurup mayalanmaya bırakın ve kıymalı harcı hazırlayın.", "Hamuru oval açıp harcı üzerine yayın ve kenarlarını içe katlayın.", "Önceden ısıtılmış 220 derece fırında kenarları kızarana kadar pişirin."],
        youtube: "https://www.youtube.com/results?search_query=kiymali+pide+tarifi",
        resim:"pide.jpeg.jpg"
    },
    {
        id: 13,
        ad: "Mantı",
        ulke: "Türkiye (Kayseri)",
        mutfak: "Türk Mutfağı",
        kategori: "Ana Yemekler",
        sure: "90 dk",
        zorluk: "Zor",
        etiket: "etli-sicak",
        aciklama: "Küçük hamur bohçalarının içine kıymalı harç konularak haşlanan, sarımsaklı yoğurt ve sosla sunulan klasik yemek.",
        malzemeler: ["3 su bardağı un", "1 yumurta", "250 gr kıyma", "1 soğan", "1 kase sarımsaklı yoğurt", "Tereyağı, salça, nane"],
        yapilis: ["Hamuru yoğurup açın ve küçük kareler kesip kıymalı harçla kapatın.", "Kaynar suda haşlayıp süzün ve servis tabağına alın.", "Üzerine sarımsaklı yoğurt ile tereyağlı salça ve nane sosu gezdirin."],
        youtube: "https://www.youtube.com/results?search_query=manti+tarifi",
        resim:"manti.jpeg.avif"
    },
    {
        id: 14,
        ad: "Tarhana Çorbası",
        ulke: "Türkiye",
        mutfak: "Türk Mutfağı",
        kategori: "Çorbalar",
        sure: "25 dk",
        zorluk: "Kolay",
        etiket: "hafif-sicak",
        aciklama: "Kurutulmuş tarhananın su, salça ve yağ ile pişirilmesiyle hazırlanan yoğun kıvamlı geleneksel çorba.",
        malzemeler: ["4 yemek kaşığı tarhana", "1 yemek kaşığı tereyağı", "1 yemek kaşığı domates salçası", "6 su bardağı su", "Tuz, nane"],
        yapilis: ["Tarhanayı 1 su bardağı soğuk su ile ezerek açın.", "Tereyağı ve salçayı kavurup tarhana karışımı ile kalan suyu ekleyin.", "Karıştırarak kaynatıp kısık ateşte 10 dakika pişirin."],
        youtube: "https://www.youtube.com/results?search_query=tarhana+corbasi+tarifi",
        resim:"tarhana.jpeg.avif"
    },
    {
        id: 15,
        ad: "Fırın Sütlaç",
        ulke: "Türkiye",
        mutfak: "Türk Mutfağı",
        kategori: "Tatlılar",
        sure: "45 dk",
        zorluk: "Kolay",
        etiket: "tatli",
        aciklama: "Süt, pirinç ve nişastanın kıvam alana kadar pişirilip fırın kaplarında üzeri kızarana kadar fırınlandığı tatlı.",
        malzemeler: ["1 litre süt", "Yarım su bardağı pirinç", "1 su bardağı şeker", "2 yemek kaşığı nişasta", "1 paket vanilin"],
        yapilis: ["Haşlanan pirinçlere süt, şeker ve nişasta karışımını ekleyip koyulaştırın.", "Tatlıyı fırın kaplarına paylaştırıp tepsiye biraz su koyun.", "200 derece fırında üzeri kızarana kadar pişirip soğutun."],
        youtube: "https://www.youtube.com/results?search_query=firin+sutlac+tarifi",
        resim:"sütlac.jpeg.jpg"
    },
    {
        id: 16,
        ad: "Paçanga Böreği",
        ulke: "Türkiye",
        mutfak: "Türk Mutfağı",
        kategori: "Ara Sıcaklar",
        sure: "30 dk",
        zorluk: "Kolay",
        etiket: "etli-sicak",
        aciklama: "Pastırma, biber ve domates harcının yufkaya sarılıp altın sarısı olana kadar kızartıldığı sıcak börek.",
        malzemeler: ["2 adet yufka", "100 gr çemensiz pastırma", "1 domates", "2 sivri biber", "Sıvı yağ"],
        yapilis: ["Küçük doğranmış domates, biber ve pastırmayı karıştırın.", "Yufkaları üçgen kesip içlerine harç koyarak sigara böreği gibi sarın.", "Kızgın sıvı yağda nar gibi kızarana kadar kızartın."],
        youtube: "https://www.youtube.com/results?search_query=pacanga+boregi+tarifi",
        resim:"pacanga.jpeg.webp"
    },
    {
        id: 17,
        ad: "Naneli Limonata",
        ulke: "Türkiye",
        mutfak: "Türk Mutfağı",
        kategori: "İçecekler",
        sure: "15 dk",
        zorluk: "Kolay",
        etiket: "icecek",
        aciklama: "Taze sıkılmış limon suyu, şeker ve nane yapraklarının suyla harmanlanıp soğutulmasıyla yapılan ferah içecek.",
        malzemeler: ["4 adet limon", "1 su bardağı toz şeker", "1 demet taze nane", "1,5 litre soğuk su", "Buz"],
        yapilis: ["Limon kabuklarını rendeleyip limon suyu ve şekerle ovalayın.", "Nane yaprakları ve soğuk suyu ekleyip şeker eriyene kadar karıştırın.", "Süzüp buz ekleyerek soğuk servis edin."],
        youtube: "https://www.youtube.com/results?search_query=naneli+limonata+tarifi",
        resim:"limonata.jpeg.webp"
    },
    {
        id: 18,
        ad: "Karnıyarık",
        ulke: "Türkiye",
        mutfak: "Türk Mutfağı",
        kategori: "Ana Yemekler",
        sure: "55 dk",
        zorluk: "Orta",
        etiket: "etli-sicak",
        aciklama: "Kızartılmış patlıcanların ortası yarılarak kıymalı, domatesli ve biberli harçla doldurulup fırınlandığı ana yemek.",
        malzemeler: ["6 adet kemer patlıcan", "300 gr kıyma", "1 soğan", "2 domates", "3 sivri biber", "Salça, sıvı yağ"],
        yapilis: ["Alacalı soyulan patlıcanları kızartıp ortalarını açın.", "Kıyma, soğan, biber ve domatesle iç harcı kavurup patlıcanlara doldurun.", "Üzerine salçalı su ekleyip 180 derece fırında 25 dakika pişirin."],
        youtube: "https://www.youtube.com/results?search_query=karniyarik+tarifi",
        resim:"karniyarik.jpeg.webp"
    },
    {
        id: 19,
        ad: "Tel Şehriye Çorbası",
        ulke: "Türkiye",
        mutfak: "Türk Mutfağı",
        kategori: "Çorbalar",
        sure: "25 dk",
        zorluk: "Kolay",
        etiket: "hafif-sicak",
        aciklama: "Salçalı ve domatesli et veya tavuk suyu içinde tel şehriyelerin yumuşamasıyla hazırlanan pratik çorba.",
        malzemeler: ["1 su bardağı tel şehriye", "1 yemek kaşığı tereyağı", "1 yemek kaşığı domates salçası", "1 domates rendesi", "6 su bardağı su veya et suyu", "Tuz, maydanoz"],
        yapilis: ["Tereyağında salça ve domates rendesini kavurun.", "Su veya et suyunu ekleyip kaynamaya bırakın.", "Tel şehriyeleri ekleyip yumuşayana kadar pişirin ve maydanozla servis edin."],
        youtube: "https://www.youtube.com/results?search_query=tel+sehriye+corbasi+tarifi",
        resim:"telsehriye.jpeg.webp"
    },
    {
        id: 20,
        ad: "Künefe",
        ulke: "Türkiye (Hatay)",
        mutfak: "Türk Mutfağı",
        kategori: "Tatlılar",
        sure: "30 dk",
        zorluk: "Orta",
        etiket: "tatli",
        aciklama: "Tel kadayıf arasına tuzsuz künefe peyniri konularak tereyağında kızartılan ve sıcak şerbetle buluşan tatlı.",
        malzemeler: ["250 gr tel kadayıf", "150 gr tuzsuz künefe peyniri", "3 yemek kaşığı tereyağı", "1,5 su bardağı şeker", "1,5 su bardağı su", "Antep fıstığı"],
        yapilis: ["Şerbeti kaynatıp soğumaya bırakın.", "Tereyağlı kadayıfın yarısını tepsiye bastırıp peyniri yayın ve kalan kadayıfla kapatın.", "İki yüzünü de kızartıp sıcak tatlıya ılık şerbet dökün."],
        youtube: "https://www.youtube.com/results?search_query=kunefe+tarifi",
        resim:"künefe.jpeg.jpg"
    },
    {
        id: 21,
        ad: "Sigara Böreği",
        ulke: "Türkiye",
        mutfak: "Türk Mutfağı",
        kategori: "Ara Sıcaklar",
        sure: "25 dk",
        zorluk: "Kolay",
        etiket: "hafif-sicak",
        aciklama: "Beyaz peynir ve maydanoz harcının ince yufkalara sarılıp çıtır olana kadar kızartıldığı popüler ara sıcak.",
        malzemeler: ["3 adet yufka", "200 gr beyaz peynir", "Yarım demet maydanoz", "Sıvı yağ"],
        yapilis: ["Peynir ve ince kıyılmış maydanozu karıştırın.", "Üçgen dilimlenen yufkaların geniş kısmına harç koyup rulo sarın.", "Kızgın yağda altın rengini alana kadar kızartın."],
        youtube: "https://www.youtube.com/results?search_query=sigara+boregi+tarifi",
        resim:""
    },
    {
        id: 22,
        ad: "Ayran",
        ulke: "Türkiye",
        mutfak: "Türk Mutfağı",
        kategori: "İçecekler",
        sure: "5 dk",
        zorluk: "Kolay",
        etiket: "icecek",
        aciklama: "Yoğurt, soğuk su ve tuzun köpüklü kıvama gelene kadar çırpılmasıyla hazırlanan geleneksel içecek.",
        malzemeler: ["1 su bardağı yoğurt", "1 su bardağı soğuk su", "Çay kaşığının ucuyla tuz"],
        yapilis: ["Yoğurt, soğuk su ve tuzu bir kaba alın.", "Mikser veya çırpıcı ile köpüklenene kadar çırpın.", "Soğuk olarak bekletmeden servis edin."],
        youtube: "https://www.youtube.com/results?search_query=kopuklu+ayran+tarifi",
        resim:"ayran.jpeg.jpg"
    },
    {
        id: 23,
        ad: "Kuzu Güveç",
        ulke: "Türkiye",
        mutfak: "Türk Mutfağı",
        kategori: "Ana Yemekler",
        sure: "110 dk",
        zorluk: "Orta",
        etiket: "etli-sicak",
        aciklama: "Kuzu kuşbaşı, arpacık soğan, sarımsak ve sebzelerin toprak kapta ağır ağır pişirilmesiyle hazırlanan yemek.",
        malzemeler: ["500 gr kuzu kuşbaşı", "15 adet arpacık soğan", "2 domates", "2 biber", "6 diş sarımsak", "Tereyağı, kekik, tuz"],
        yapilis: ["Kuzu etlerini yağda mühürleyin.", "Güveç kabına etleri, sebzeleri, sarımsağı ve baharatları katmanlar halinde yerleştirin.", "Kapağını kapatıp 180 derece fırında etler yumuşayana kadar pişirin."],
        youtube: "https://www.youtube.com/results?search_query=guvec+tarifi",
        resim:"kuzu.jpeg.jpg"
    },
    {
        id: 24,
        ad: "Kazandibi",
        ulke: "Türkiye",
        mutfak: "Türk Mutfağı",
        kategori: "Tatlılar",
        sure: "45 dk",
        zorluk: "Orta",
        etiket: "tatli",
        aciklama: "Muhallebinin tepsi tabanında şekerle karamelize edilip soğutularak rulo halinde servis edilen sütlü tatlı.",
        malzemeler: ["1 litre süt", "1 su bardağı şeker", "2,5 yemek kaşığı pirinç unu", "1 yemek kaşığı nişasta", "1 yemek kaşığı tereyağı", "2 yemek kaşığı toz şeker (taban için)"],
        yapilis: ["Tepsi tabanına şeker serpip kısık ateşte karamelize edin.", "Süt, şeker, pirinç unu ve nişastayı koyulaşana kadar pişirip tereyağı ekleyin.", "Muhallebiyi tepsiye döküp soğutun, dilimleyip rulo sararak servis edin."],
        youtube: "https://www.youtube.com/results?search_query=kazandibi+tarifi",
        resim:"kazandibi.jpeg.jpg"
    },
    {
        id: 25,
        ad: "Spaghetti Carbonara",
        ulke: "İtalya",
        mutfak: "Dünya Mutfağı",
        kategori: "Ana Yemekler",
        sure: "25 dk",
        zorluk: "Orta",
        etiket: "etli-sicak",
        aciklama: "Yumurta sarısı, parmesan/pecorino peyniri, guanciale veya pastırma/füme et ve karabiberle hazırlanan kremamsı İtalyan makarnası.",
        malzemeler: ["350 gr spagetti", "150 gr füme et veya pancetta", "3 adet yumurta sarısı", "80 gr rendelenmiş parmesan", "Karabiber, tuz"],
        yapilis: ["Spagettileri tuzlu suda haşlayıp bir miktar haşlama suyu ayırın.", "Etleri tavada yağını bırakana kadar kavurup ocaktan alın.", "Yumurta sarısı, parmesan ve karabiberi çırpıp sıcak makarna ve etlerle hızla karıştırarak sos kıvamı elde edin."],
        youtube: "https://www.youtube.com/results?search_query=spaghetti+carbonara+tarifi",
        resim:"carbonara.jpeg.avif"
    },
    {
        id: 26,
        ad: "Soğan Çorbası (Soupe à l'Oignon)",
        ulke: "Fransa",
        mutfak: "Dünya Mutfağı",
        kategori: "Çorbalar",
        sure: "50 dk",
        zorluk: "Orta",
        etiket: "hafif-sicak",
        aciklama: "Uzun sürede karamelize edilen soğanların et suyu ile pişirilip kızarmış ekmek ve erimiş peynirle fırınlandığı klasik Fransız çorbası.",
        malzemeler: ["4 adet büyük soğan", "2 yemek kaşığı tereyağı", "1 yemek kaşığı un", "6 su bardağı et suyu", "Baget ekmek dilimleri", "150 gr rendelenmiş gruyère veya kaşar"],
        yapilis: ["İnce doğranmış soğanları tereyağında kısık ateşte yavaşça karamelize edin.", "Unu ekleyip kavurduktan sonra et suyunu dökün ve 20 dakika kaynatın.", "Fırın kaplarına alıp üzerine ekmek ve peynir koyarak peynir eriyip kızarana kadar fırınlayın."],
        youtube: "https://www.youtube.com/results?search_query=fransiz+sogan+corbasi+tarifi",
        resim:"sogan.jpeg.jpg"
    },
    {
        id: 27,
        ad: "Crème Brûlée",
        ulke: "Fransa",
        mutfak: "Dünya Mutfağı",
        kategori: "Tatlılar",
        sure: "55 dk",
        zorluk: "Orta",
        etiket: "tatli",
        aciklama: "Vanilyalı krema tabanının üzerinde pürmüz veya fırın ızgarasıyla yakılarak oluşturulan kırılgan karamel tabakalı Fransız tatlısı.",
        malzemeler: ["500 ml sıvı krema", "5 adet yumurta sarısı", "80 gr toz şeker", "1 paket vanilin veya vanilya çubuğu", "Üzeri için 3 yemek kaşığı toz şeker"],
        yapilis: ["Kremayı vanilya ile ısıtıp yumurta sarısı ve şekerle çırpılmış karışıma yavaşça ekleyin.", "Karışımı kaplara paylaştırıp tepsiye sıcak su koyarak 150 derece fırında benmari usulü pişirin.", "Soğuyan tatlıların üzerine şeker serperek karamelize edin."],
        youtube: "https://www.youtube.com/results?search_query=creme+brulee+tarifi",
        resim:""
    },
    {
        id: 28,
        ad: "Gyoza",
        ulke: "Japonya",
        mutfak: "Dünya Mutfağı",
        kategori: "Ara Sıcaklar",
        sure: "40 dk",
        zorluk: "Orta",
        etiket: "etli-sicak",
        aciklama: "Kıyma, lahana, sarımsak ve zencefille doldurulup tabanı kızartılarak, üstü buharda pişirilen Japon mantısı.",
        malzemeler: ["20 adet gyoza hamuru", "200 gr kıyma", "1 su bardağı ince doğranmış beyaz lahana", "1 diş sarımsak", "1 çay kaşığı rendelenmiş zencefil", "Soya sosu, susam yağı"],
        yapilis: ["Kıyma, lahana, sarımsak, zencefil ve baharatları karıştırıp hamurların ortasına paylaştırın.", "Hamurların kenarlarını büzerek kapatın ve yağlı tavada altlarını kızartın.", "Tavaya biraz su ekleyip kapağını kapatarak buharda pişirin."],
        youtube: "https://www.youtube.com/results?search_query=gyoza+tarifi",
        resim:"gyoze.jpeg.jpg"
    },
    {
        id: 29,
        ad: "Guacamole",
        ulke: "Meksika",
        mutfak: "Dünya Mutfağı",
        kategori: "Ara Sıcaklar",
        sure: "15 dk",
        zorluk: "Kolay",
        etiket: "hafif-soguk",
        aciklama: "Olgun avokadoların lime/limon suyu, soğan, domates, kişniş ve acı biberle ezilerek hazırlanan Meksika dip sosu.",
        malzemeler: ["3 adet olgun avokado", "1 adet misket limonu veya yarım limonun suyu", "Yarım küçük kırmızı soğan", "1 adet domates", "Tuz, kişniş veya maydanoz"],
        yapilis: ["Avokadoları çatalla ezip limon suyunu ekleyerek kararmasını önleyin.", "İnce doğranmış soğan, domates ve yeşillikleri ekleyin.", "Tuzunu ayarlayıp mısır cipsi ile servis edin."],
        youtube: "https://www.youtube.com/results?search_query=guacamole+tarifi",
        resim:"guacamole.jpeg.jpeg"
    },
    {
        id: 30,
        ad: "Butter Chicken (Murgh Makhani)",
        ulke: "Hindistan",
        mutfak: "Dünya Mutfağı",
        kategori: "Ana Yemekler",
        sure: "45 dk",
        zorluk: "Orta",
        etiket: "etli-sicak",
        aciklama: "Baharatlarla marine edilmiş tavuk parçalarının tereyağlı, domatesli ve kremalı aromatik sos içinde pişirildiği Hint yemeği.",
        malzemeler: ["500 gr tavuk göğsü veya but", "3 yemek kaşığı tereyağı", "3 adet domates rendesi", "1 soğan", "100 ml krema", "Garam masala, zerdeçal, kimyon, sarımsak, zencefil"],
        yapilis: ["Tavukları baharatlarla harmanlayıp tereyağında mühürleyin.", "Soğan, sarımsak, zencefil ve domatesle baharatlı sosu pişirip blenderdan geçirin.", "Tavukları ve kremayı sosa ekleyip birkaç dakika daha kaynatarak servis edin."],
        youtube: "https://www.youtube.com/results?search_query=butter+chicken+tarifi",
        resim:"butter.jpeg.avif"
    },
    {
        id: 31,
        ad: "Ramen",
        ulke: "Japonya",
        mutfak: "Dünya Mutfağı",
        kategori: "Çorbalar",
        sure: "40 dk",
        zorluk: "Orta",
        etiket: "etli-sicak",
        aciklama: "Zengin aromalı et/tavuk veya sebze suyu içinde erişte, yumurta ve çeşitli garnitürlerle sunulan Japon çorba yemeği.",
        malzemeler: ["2 yumurta", "2 paket ramen eriştesi", "6 su bardağı tavuk veya sebze suyu", "1 yemek kaşığı soya sosu", "1 çay kaşığı susam yağı", "Taze soğan, mantar, mısır"],
        yapilis: ["Yumurtaları 6,5 dakika haşlayıp soğuk suya alın ve soyun.", "Et/sebze suyunu soya sosu, sarımsak ve zencefille kaynatın.", "Haşlanan eriyen erişteyi kaseye alıp sıcak suyu, yumurtayı ve garnitürleri ekleyin."],
        youtube: "https://www.youtube.com/results?search_query=ramen+tarifi",
        resim:"ramen.jpeg.avif"
    },
    {
        id: 32,
        ad: "Churros",
        ulke: "İspanya",
        mutfak: "Dünya Mutfağı",
        kategori: "Tatlılar",
        sure: "30 dk",
        zorluk: "Kolay",
        etiket: "tatli",
        aciklama: "Şeker ve tarçınla kaplanan, sıcak çikolata sosuna batırılarak yenen çıtır İspanyol hamur tatlısı.",
        malzemeler: ["1 su bardağı su", "1 su bardağı un", "2 yemek kaşığı tereyağı", "1 yemek kaşığı toz şeker", "1 yumurta", "Kızartmak için sıvı yağ, üzeri için tarçınlı şeker"],
        yapilis: ["Su, tereyağı ve şekeri kaynatıp unu ekleyerek hamur toparlayın ve soğutun.", "Yumurtayı yedirip sıkma torbasına alın.", "Kızgın yağa sıktığınız hamurları kızartıp tarçınlı şekere bulayın."],
        youtube: "https://www.youtube.com/results?search_query=churros+tarifi",
        resim:"churroz.jpeg.avif"
    },
    {
        id: 33,
        ad: "Pad Thai",
        ulke: "Tayland",
        mutfak: "Dünya Mutfağı",
        kategori: "Ana Yemekler",
        sure: "25 dk",
        zorluk: "Orta",
        etiket: "etli-sicak",
        aciklama: "Yassı pirinç eriştesinin tavuk veya karides, yumurta, yer fıstığı, lime ve ekşi-tatlı sosla wok tavada kavrulduğu yemek.",
        malzemeler: ["200 gr pirinç eriştesi", "250 gr tavuk veya karides", "2 adet yumurta", "2 yemek kaşığı soya sosu", "1 yemek kaşığı esmer şeker", "1 yemek kaşığı limon suyu", "Ezilmiş yer fıstığı, taze soğan"],
        yapilis: ["Pirinç eriştesini sıcak suda yumuşayana kadar bekletip süzün.", "Wok tavada eti soteleyip kenara alın, yumurtayı kırıp karıştırın.", "Erişteyi ve sos malzemelerini ekleyip kavurun; fıstık ve taze soğanla servis edin."],
        youtube: "https://www.youtube.com/results?search_query=pad+thai+tarifi",
        resim:"pad.jpeg.jpg"
    },
    {
        id: 34,
        ad: "Milkshake ",
        ulke: "ABD",
        mutfak: "Dünya Mutfağı",
        kategori: "İçecekler",
        sure: "10 dk",
        zorluk: "Kolay",
        etiket: "icecek",
        aciklama: "Vanilyalı veya çikolatalı dondurma, soğuk süt ve kakaolu sosun yoğun ve köpüklü kıvamda karıştırılmasıyla yapılan içecek.",
        malzemeler: ["3 top dondurma", "1 su bardağı soğuk süt", "2 yemek kaşığı çikolata sosu veya kakao", "İsteğe bağlı krem şanti"],
        yapilis: ["Dondurma, süt ve çikolata sosunu blender veya miksere alın.", "Pürüzsüz ve yoğun bir kıvam alana kadar karıştırın.", "Bardağa alıp isteğe bağlı krem şanti ile servis edin."],
        youtube: "https://www.youtube.com/results?search_query=cikolatali+milkshake+tarifi",
        resim:"milkshake.jpeg.avif"
    },
    {
        id: 35,
        ad: "Pho",
        ulke: "Vietnam",
        mutfak: "Dünya Mutfağı",
        kategori: "Çorbalar",
        sure: "45 dk",
        zorluk: "Orta",
        etiket: "etli-sicak",
        aciklama: "Yıldız anason, tarçın ve karanfille aromalandırılmış berrak et suyu, pirinç eriştesi ve taze otlarla sunulan Vietnam çorbası.",
        malzemeler: ["200 gr ince pirinç eriştesi", "6 su bardağı et veya tavuk suyu", "200 gr ince dilimlenmiş dana veya tavuk eti", "1 adet yıldız anason", "1 çubuk tarçın", "Taze fesleğen, kişniş, limon dilimleri"],
        yapilis: ["Et suyunu yıldız anason, tarçın, zencefil ve soğanla kaynatıp süzün.", "Haşlanmış pirinç eriştesini kaselere paylaştırın.", "Üzerine ince et dilimleri ve kaynar suyu döküp taze otlarla servis edin."],
        youtube: "https://www.youtube.com/results?search_query=pho+corbasi+tarifi",
        resim:""
    },
    {
        id: 36,
        ad: " Portokalopita",
        ulke: "Yunanistan",
        mutfak: "Dünya Mutfağı",
        kategori: "Tatlılar",
        sure: "50 dk",
        zorluk: "Kolay",
        etiket: "tatli",
        aciklama: "Kurumuş milföy veya yufka parçalarının portakal, yoğurt ve şekerli harçla fırınlanıp şerbetlendiği aromatik tatlı.",
        malzemeler: ["250 gr yufka veya milföy kırığı", "2 adet portakal", "1 su bardağı yoğurt", "1 su bardağı sıvı yağ", "3 adet yumurta", "Şerbet için 1,5 su bardağı şeker ve 1,5 su bardağı su"],
        yapilis: ["Şerbeti kaynatıp soğumaya bırakın.", "Yumurta, yoğurt, yağ, portakal suyu ve kabuğu rendesini çırpıp parçalanmış yufkalarla karıştırın.", "180 derece fırında kızarana kadar pişirip soğuk şerbeti üzerine dökün."],
        youtube: "https://www.youtube.com/results?search_query=portokalopita+tarifi"
    },
];
const tarifGrid = document.getElementById("tarif-grid");
const aktifBaslik = document.getElementById("aktif-baslik");
const tarifSayisi = document.getElementById("tarif-sayisi");
const aramaKutusu = document.getElementById("arama-kutusu");
const yanMenu = document.getElementById("yan-menu");
const menuArkaPlan = document.getElementById("menu-arka-plan");

document.getElementById("menu-ac-btn").addEventListener("click", () => {
    yanMenu.classList.add("acik");
    menuArkaPlan.classList.add("goster");
});

function menuyuKapat() {
    yanMenu.classList.remove("acik");
    menuArkaPlan.classList.remove("goster");
}

document.getElementById("menu-kapat-btn").addEventListener("click", menuyuKapat);
menuArkaPlan.addEventListener("click", menuyuKapat);

function kartlariGoster(liste) {
    tarifGrid.innerHTML = "";
    tarifSayisi.textContent = `${liste.length} tarif bulundu`;

    if (liste.length === 0) {
        tarifGrid.innerHTML = "<p>Aramanıza uygun tarif bulunamadı.</p>";
        return;
    }

    liste.forEach(yemek => {
        const kart = document.createElement("article");
        kart.className = "tarif-karti";
        kart.innerHTML = `
            <img src="${yemek.resim}" alt="${yemek.ad}" class="tarif-gorsel">
            <div class="kart-govde">
                <span class="ulke-rozet"> ${yemek.ulke}</span>
                <h3>${yemek.ad}</h3>
                <p class="sure">  ${yemek.sure} | Zorluk: ${yemek.zorluk}</p>
                <p class="aciklama">${yemek.aciklama}</p>
                <div class="kart-butonlar">
                    <button class="detay-btn" onclick="tarifAc(${yemek.id})">Tarifi Oku</button>
                    <a href="${yemek.youtube}" target="_blank" rel="noopener noreferrer" class="buton-link">Tarife Git</a>
                </div>
            </div>
        `;
        tarifGrid.appendChild(kart);
    });
}
document.querySelectorAll(".kat-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".kat-btn").forEach(b => b.classList.remove("aktif"));
        btn.classList.add("aktif");

        const secilen = btn.dataset.kategori;
        aktifBaslik.textContent = secilen;
        menuyuKapat();

        if (secilen === "Tümü") {
            kartlariGoster(yemekler);
        } else if (secilen === "Türk Mutfağı" || secilen === "Dünya Mutfağı") {
            kartlariGoster(yemekler.filter(y => y.mutfak === secilen));
        } else {
            kartlariGoster(yemekler.filter(y => y.kategori === secilen));
        }
    });
});
document.getElementById("ana-sayfa-link").addEventListener("click", () => {
    aktifBaslik.textContent = "Tüm Tarifler";
    aramaKutusu.value = "";
    kartlariGoster(yemekler);
});
aramaKutusu.addEventListener("input", (e) => {
    const aranan = e.target.value.toLowerCase().trim();
    aktifBaslik.textContent = aranan ? `"${e.target.value}" için sonuçlar` : "Tüm Tarifler";
    const sonuc = yemekler.filter(y =>
        y.ad.toLowerCase().includes(aranan) ||
        y.ulke.toLowerCase().includes(aranan) ||
        y.kategori.toLowerCase().includes(aranan)
    );
    kartlariGoster(sonuc);
});
function tarifAc(id) {
    const yemek = yemekler.find(y => y.id === id);
    if (!yemek) return;

    document.getElementById("modal-resim").src = yemek.resim;
    document.getElementById("modal-ulke").textContent = ` ${yemek.ulke} • ${yemek.kategori}`;
    document.getElementById("modal-baslik").textContent = yemek.ad;
    document.getElementById("modal-ozet").textContent = yemek.aciklama;

    document.getElementById("modal-malzemeler").innerHTML =
        yemek.malzemeler.map(m => `<li>${m}</li>`).join("");

    document.getElementById("modal-yapilis").innerHTML =
        yemek.yapilis.map(a => `<li>${a}</li>`).join("");

    document.getElementById("modal-youtube").href = yemek.youtube;
    document.getElementById("tarif-modal").classList.add("acik");
}

document.getElementById("modal-kapat").addEventListener("click", () => {
    document.getElementById("tarif-modal").classList.remove("acik");
});
const sorular = [
    {
        soru: "1. Hangi mutfağı tercih edersiniz?",
        secenekler: [
            { metin: " Türk Mutfağı", deger: "Türk Mutfağı" },
            { metin: " Dünya  Mutfağı", deger: "Dünya Mutfağı" },
            { metin: " Fark Etmez", deger: "Hepsi" }
        ]
    },
    {
        soru: "2. Canınız nasıl bir lezzet çekiyor?",
        secenekler: [
            { metin: " Doyurucu & Etli", deger: "etli-sicak" },
            { metin: " Hafif & Ferah", deger: "hafif" },
            { metin: " Tatlı veya İçecek", deger: "tatli-icecek" }
        ]
    }
];

let anketAdim = 0;
let cevaplar = {};

function anketiCiz() {
    const anketDiv = document.getElementById("anket-icerik");

    if (anketAdim < sorular.length) {
        const mevcut = sorular[anketAdim];
        anketDiv.innerHTML = `
            <p class="soru-metni">${mevcut.soru}</p>
            <div class="secenekler">
                ${mevcut.secenekler.map(s => `
                    <button class="secenek-btn" onclick="cevapVer('${s.deger}')">${s.metin}</button>
                `).join("")}
            </div>
        `;
    } else {
        let adaylar = yemekler.filter(y => {
            const mutfakUygun = cevaplar.mutfak === "Hepsi" || y.mutfak === cevaplar.mutfak;
            let lezzetUygun = true;
            if (cevaplar.lezzet === "etli-sicak") lezzetUygun = y.etiket === "etli-sicak";
            if (cevaplar.lezzet === "hafif") lezzetUygun = y.etiket.includes("hafif");
            if (cevaplar.lezzet === "tatli-icecek") lezzetUygun = y.etiket === "tatli" || y.etiket === "icecek";
            return mutfakUygun && lezzetUygun;
        });

        if (adaylar.length === 0) adaylar = yemekler;
        const oneri = adaylar[Math.floor(Math.random() * adaylar.length)];

        anketDiv.innerHTML = `
            <div class="oneri-sonuc">
                <div>
                    <strong> Sana Özel Önerimiz: ${oneri.ad} (${oneri.ulke})</strong>
                    <p style="margin-top:4px; color:#555;">${oneri.aciklama}</p>
                </div>
                <div style="display:flex; gap:8px;">
                    <button class="detay-btn" onclick="tarifAc(${oneri.id})">Tarifi İncele</button>
                    <a href="${oneri.youtube}" target="_blank" class="buton-link">Tarife Git</a>
                    <button class="secenek-btn" onclick="anketiSifirla()">Tekrar Sor</button>
                </div>
            </div>
        `;
    }
}

 function cevapVer(deger) {
    if (anketAdim === 0) cevaplar.mutfak = deger;
    if (anketAdim === 1) cevaplar.lezzet = deger;
    anketAdim++;
    anketiCiz();
}
function anketiSifirla() {
    anketAdim = 0;
    cevaplar = {};
    anketiCiz();
}
kartlariGoster(yemekler);
anketiCiz();