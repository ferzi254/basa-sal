/* «Doğru, yoxsa cəsarət» — hər sətir bir sual / tapşırıq. */
(function (g) {
  const s = (t) => t.trim().split('\n').map((x) => x.trim()).filter(Boolean);
  g.CESARET = {
    dogru: s(`
      Tualetdə telefonla ən uzun neçə dəqiqə oturmusan? Orada nə edirdin?
      Axırıncı dəfə kimə yalan demisən? Nə idi?
      Buradakılardan kim zombi olsa, birinci onu qurban verərdin?
      Güzgü qarşısında özünə hansı pozaları verirsən? Birini göstər.
      Çimərkən konsert verirsənmi? Repertuarında nə var?
      Gecə yarısı soyuducunun qarşısında ayaqüstü nə yemisən ki, səhər inkar etmisən?
      Yad adamı tanış bilib salam vermisənmi? Sonra necə canını qurtarmısan?
      Səhvən kiməsə göndərdiyin ən biabırçı mesaj nə olub?
      Buradakılardan kimin gülüşü sənə ən gülməli gəlir? Təqlid et.
      Yerə düşən yeməyi götürüb yemisənmi? Neçə saniyə qaydası işlədirsən?
      Telefonda «yoldayam» deyəndə əslində harada olursan?
      Sənə bir gün padşahlıq versələr, buradakılara hansı vəzifələri verərdin?
      Uşaqlıqda inandığın ən gülməli yalan nə idi?
      İnternetdə son axtardığın şey nədir? Düzünü de, telefonuna baxa bilərik.
      Hansı mahnını sevdiyini deməyə utanırsan? İndi iki sətir oxu.
      Heç özünü xəstəliyə vurmusanmı? Aktyorluğun neçə bal idi?
      Kimin zəngini görüb «sonra yığaram» deyib heç vaxt yığmamısan?
      Hədiyyə aldığın əşyanı başqasına hədiyyə vermisənmi? Tutulmusanmı?
      Toyda ən biabırçı anın nə olub?
      Ən uzun müddət yuyunmadan neçə gün qalmısan? Şahid varmı?
      Saçınla bağlı ən böyük fəlakət nə vaxt olub? Kim günahkar idi?
      Buradakı kimin telefonunu bir saatlığa əlinə almaq istərdin? Nəyə baxardın?
      Yalan danışanda səni nə ələ verir? Göstər.
      Evdə tək qalanda ən qəribə nə edirsən?
      Kiməsə qoyduğun ən gülməli ləqəb hansıdır? Özü bilirmi?
      Heyvan olsaydın, hansı olardın və kimin evində yaşayardın?
      Ən gülməli yıxıldığın yer hara olub? Kim gördü?
      Pişiyin dilini bilsəydin, o sənin haqqında nə deyərdi?
      Şalvarın heç ən pis yerdə cırılıbmı? Necə gizlətmisən?
      Restoranda hesab gələndə hansı hiyləni işlədirsən?
      Dostunun bişirdiyi dadsız yeməyi tərifləmisənmi? Kimin yeməyi idi?
      Dərsdə və ya işdə yuxuya getmisənmi? Səni kim oyadıb?
      Buradakılardan biri ilə boş adaya düşsən, birinci həftə kim kimi yeyərdi?
      Öz-özünə danışanda özünə necə müraciət edirsən?
      Hansı cizgi filmi qəhrəmanı sənin gizli əkizindir?
      Telefon ekranını silmək əvəzinə kimin paltarına sürtmüsən?
      Bir milyon manat udsan, bizə neçə manat verərdin? Hər kəsə ayrıca de.
      Ən axmaq qorxun nədir? Hörümçək demə, onu hamı deyir.
      Kiminsə yeməyini gizlincə yeyib «mən deyiləm» demisənmi?
      Görünməz olsaydın, buradakılardan birincisi kimi qorxudardın?
      Ən qəribə yuxunu danış. İçində buradakılardan kim var idi?
      Hansı sözü elə çox işlədirsən ki, dostların səni onunla təqlid edir?
      Məktəbdən evə gələndə hansı qiyməti gizlətmisən? Harada?
      Sosial şəbəkədə kimin səhifəsinə gizlincə girib, səhvən köhnə şəklini bəyənmisən?
      Dondurmanı tək yemək üçün hansı yalanı danışmısan?
      Xəritəyə baxa-baxa azmısanmı? Hara gedib çıxmısan?
      Bir gün valideyninin yerinə keçsən, özünə hansı cəzanı verərdin?
      Gecikəndə ən çox işlətdiyin bəhanə nədir? İnandırıcı şəkildə indi de.
      Buradakılardan kim gizli agent ola bilməz? Niyə dərhal tutular?
      Ən çox pul verib heç istifadə etmədiyin əşya hansıdır?
      Telefonunda neçə şəklin var ki, eyni pozadadır? Hansı poza?
      Lətifəni başa düşmədən gülmüsənmi? Nə vaxt?
      Kiməsə əl edib sonra bilmisənmi ki, o sənə yox, arxandakına əl edirmiş?
      Uşaqlıqda böyüyəndə kim olmaq istəyirdin? Ən qəribə variantı de.
      Hansı filmdə ağlamısan, amma «gözümə toz düşdü» demisən?
      Adını unutduğun adamla necə yarım saat söhbət etmisən?
      Üç arzun olsa, birini mütləq buradakı kiməsə qarşı işlətməlisən. Nə olar?
      Səni ən tez nə ilə satın almaq olar: dönər, yuxu, yoxsa pul?
      Corabının təkini itirəndə nə edirsən? Düzünü de, indi corabların cütdürmü?
      Birinin dediyini üç dəfə eşitməyib axırda «hə, düzdür» demisənmi? Nəyə razı olmusan?
      Ən qısa pəhrizin neçə saat çəkib? Onu nə pozub?
      Dəvət olunduğun yerə getməmək üçün uydurduğun ən yaxşı səbəb nədir?
      Bu otaqda kim daha çox xoruldayır? Necə bilirsən?
      Hansı məhsulun reklamına aldanıb peşman olmusan?
      Əgər həyatın film olsaydı, adı nə olardı və səni kim oynayardı?
      Birinci sevgin üçün etdiyin ən gülünc hərəkət nə olub?
      Səsli mesajını göndərməzdən əvvəl neçə dəfə yenidən yazırsan?
      Heç bağlı qapını itələyib «çək» yazısını sonra görmüsənmi? Kim baxırdı?
      Ən son nə vaxt uşaq kimi inciyib küsmüsən? Nədən ötrü?
      Buradakılardan biri sənin müdirin olsa, kimdən dərhal işdən çıxardın?
      Hansı yeməyi görəndə tərbiyəni unudursan?
      Alış-verişdə qiyməti görüb «bir az da gəzim» deyib qaçdığın şey nə olub?
      Fikrində kiminlə mübahisə edib qalib gəlmisən? Son cümlən nə idi?
      Özünə aid hansı şəkli silmək üçün pul verərdin?
      Tanınmış adam olsan, hansı qalmaqalla xəbərlərə düşərdin?
      Paltarını tərs geyinib küçəyə çıxmısanmı? Kim xəbər verdi?
      Sənə hansı superqüvvəni versələr, onu yalnız tənbəlliyə işlədərdin?
      Buradakı hər kəsi bir yeməyə bənzət.
      Cibində və ya çantanda olan ən qəribə şey nədir? Göstər.
      Mağazada satıcı «kömək edim?» deyəndə niyə qaçırsan?
      Ən uğursuz görüşünü danış. Hansı dəqiqədə qaçmaq istədin?
      Birinin sirrini təsadüfən açmısanmı? Sonra necə düzəltdin?
      Qrup yazışmasında kimin mesajlarını oxumadan keçirsən?
      Dişini fırçalamadan yatdığın gecələr üçün bəhanən nədir?
      Səni gülməkdən yerə yıxan sonuncu şey nə olub?
      Evində kim qonaq gələcək deyə qutuya doldurub gizlətdiyin nə var?
      Müəllimin və ya müdirinin arxasınca danışanda arxanda dayanıbmı?
      Rəqs meydanında imza hərəkətin nədir? Bir dəfə göstər.
      Hansı yaşda olanda özünü ən «kruto» sayırdın? Necə geyinirdin?
      Otaqdakılardan kim gizlənqaçda birinci tapılar və niyə?
      Telefonun batareyası bir faiz qalanda kimə yazarsan?
      Heç divara, qapıya və ya şüşəyə dəymisənmi? Kimi günahlandırdın?
      Ən çox hansı reklam mahnısı beynində ilişib qalıb? Oxu.
      Yalandan «kitab oxuyuram» deyəndə əslində nə edirsən?
      Buradakılardan kimin geyimini bir gün geyinmək istərdin?
      Səncə bu oyunda ən çox kim yalan deyir? Sübut gətir.
      Uşaqlıqda etdiyin ən böyük dəcəllik hansıdır və kim cəzalandı?
      Hansı heyvandan qaçmısan, amma əslində o səndən qorxurdu?
      Taksidə sürücü ilə danışmamaq üçün nə edirsən?
      Məşhur olsan, imzan necə görünərdi? Havada çək.
      Bir həftə yalnız üç yemək yesən, hansılar olardı? Göyərti sayılmır.
      Ağlına gələn ən dəli biznes ideyası nə olub?
      Kiminsə uşağına və ya pişiyinə «çox qəşəngdir» deyib içində başqa şey düşünmüsənmi?
      Zəngli saatı neçə dəfə təxirə salırsan? Rekordun neçədir?
      Hansı sualı sənə verməyimizdən qorxursan? İndi cavab ver.
      Vaxt maşını olsa, hansı biabırçı anını silməyə gedərdin?
      Səni dostların polisə təsvir etsə, hansı üç əlaməti deyərdilər?
      Kiminsə mesajına «haha» yazanda üzün necə olur? Göstər.
      Hamının sevdiyi, sənin isə dözə bilmədiyin şey nədir?
      Buradakılardan kim qonaqlıqda ən çox yeyib ən az iş görür?
      Müsahibədə özün haqqında dediyin ən böyük şişirtmə nə olub?
      Ən son nəyi sındırıb yerinə səssizcə qoymusan?
      İki seçim: bir ay internetsiz, yoxsa bir ay duzsuz yemək? Niyə?
      Hansı qoxunu heç kim sevmir, amma sənin xoşuna gəlir?
      Evdən çıxanda ütünü söndürdüyünü neçə dəfə yoxlayırsan?
      Buradakılardan kim kosmosa getsə, Yer kürəsi rahat nəfəs alar?
      Ailə yazışma qrupunda ən çox kimin mesajından qaçırsan?
      Liftdə tanımadığın adamla qalanda gözünü hara zilləyirsən? Göstər.
      Kimin toyuna yalnız plov üçün getmisən?
      Pulqabında ən köhnə qəbz nəyin qəbzidir?
      Sənə «neçə kilosan?» deyəndə neçə kilo azaldırsan?
      Qonaqlıqda axırıncı tikəni götürməzdən əvvəl hansı taktikanı işlədirsən?
      Hansı məşhurla selfi çəkdirmək üçün növbədə beş saat durardın?
      Bərbər saçını korlayanda ona nə demisən, evdə nə demisən?
      Telefonunda neçə açıq vərəq var? İndi say.
      Müəllimə uydurduğun ən fantastik ev tapşırığı bəhanəsi nə olub?
      Bu otaqdakılardan hansı ilə bank yarmağa getməzdin?
      Bir günlük pişik olsan, ilk olaraq nəyi stoldan itələyib salardın?
      Yatanda ağzın açıq qalır? Bunu sənə kim deyib?
      Hansı sözü illərlə səhv tələffüz etmisən?
      Qonaq gələndə evdə yoxmuş kimi səssizcə gizlənmisənmi?
      Birinin adını səhv deyib düzəltmədən neçə vaxt davam etmisən?
      Uşaqlıq şəkillərindən hansını heç vaxt göstərməzsən? Təsvir et.
      Ən son kimin arxasınca «görən nə geyinib» demisən?
      Hansı oyuncağını hələ də atmağa qıymırsan?
      Anan sənə tam adınla səslənəndə nə etmiş olursan?
      İdman zalına aldığın abunəliklə neçə dəfə getmisən?
      Buradakılardan kim ən gec cavab yazır və sonda yalnız «hə» yazır?
      Avtobusda yatıb dayanacağını ötmüsənmi? Harada ayılmısan?
      Ən biabırçı elektron poçt ünvanın və ya istifadəçi adın nə olub?
      Nənənin hansı xörəyini yeməyib gizlicə nə etmisən?
      Özünü yemək menyusunda təsvir et: adın, tərkibin, qiymətin.
      Sənin haqqında çəkilən verilişin hansı bölümü qadağan edilərdi?
      Hansı qohumun «nə vaxt evlənirsən?» sualı səni qaçırdır? Nə cavab verirsən?
      Kino zalında ən səsli etdiyin şey nə olub?
      Bir düymə ilə buradakı birinin səsini söndürə bilsən, kimi seçərdin?
      Hansı işi «sabah edərəm» deyib ən uzun müddət uzatmısan?
      Birinin evində nəyi sındırıb yerini dəyişərək gizlətmisən?
      Ən son kimə qısqanclıqdan «mənə maraqlı deyil» demisən?
      Rəqs edən zaman özünü necə təsəvvür edirsən, əslində necə görünürsən?
      Şəklini neçə filtrdən keçirəndən sonra «filtrsiz» yazmısan?
      Yağışda çətiri olub açmayan, yoxsa çətirsiz qaçan adamsan? Niyə?
      Heç öz zarafatına hamıdan çox gülmüsənmi? Zarafatı danış.
      Hansı məktəb ləqəbini unutdurmağa çalışırsan?
      Buradakılardan kimin paroluna ən asan çatmaq olar? Nə olardı?
      Kiminsə pişiyi və ya iti səni daha çox sevsin deyə nə vermisən?
      Restoranda sifarişin səhv gələndə deyirsən, yoxsa sakitcə yeyirsən?
      Ən uzun neçə gün eyni şalvarı geyinmisən?
      Şəkil çəkiləndə qarnını içəri çəkirsənmi? İndi çək, görək.
      Hansı qeyri-adi hobbini gizlədirsən?
      Sənə tapşırılan gülün və ya balığın axırı necə olub?
      Telefonla danışa-danışa telefonunu axtarmısanmı?
      Bir gün buradakı biri ilə yerini dəyişsən, kimi seçərdin və ilk nə edərdin?
      Hədiyyəni bəyənməyəndə üzün hansı şəkli alır? Göstər.
      Ən qorxulu müəllimin kim idi və səni bu gün də qorxudurmu?
      Dostunun borcunu xatırlatmaq üçün hansı incə işarələri vermisən?
      Qar topu, su, yoxsa yastıq döyüşü: hansında buradakıların hamısını udarsan?
      Güzgüdə dişinin arasında göyərti görəndə neçə nəfərlə danışmış olmusan?
      Ən gülməli qorxudulduğun an hansıdır? Necə qışqırdın?
      Özünə məktub yazsan, ilk cümlədə özünü nəyə görə danlayardın?
      Hansı məişət cihazı ilə mübahisə edirsən?
      Buradakılar bir ailə olsa, kim ata, kim ana, kim ərköyün uşaq olar?
      Kiminsə doğum gününü unudub necə vəziyyətdən çıxmısan?
      Uşaqlıqda pul yığıb aldığın ən faydasız şey nə olub?
      Yolda özünə baxmaq üçün hansı vitrinləri güzgü kimi işlətmisən?
      Sənə qanad versələr, ilk hara uçardın və hara qonardın?
      Ən çox kimin yanında özünü ağıllı göstərməyə çalışırsan?
      İngiliscə mahnını sözlərini bilmədən necə oxuyursan? Nümunə göstər.
      Dönərçi səni görəndə sifarişini soruşmadan hazırlayırmı?
      Hansı serialı baxmadığın halda baxmış kimi danışmısan?
      Hamamda su birdən soyuyanda hansı sözləri deyirsən? Senzura ilə.
      Dostların sənə qarşı birləşsə, birinci kim satılar?
      Şəhərdə neçə nəfərdən gizlənmək üçün yolun o biri tərəfinə keçmisən?
      Yastığının altında, yatağının yanında nə saxlayırsan?
      Heç manikenə «bağışlayın» demisənmi?
      Ən son hansı videoya baxa-baxa gecənin üçünü etmisən?
      Əmin olmadığın halda mütəxəssis kimi hansı mövzuda danışırsan?
      Buradakılardan hansı reallıq şousuna düşsə, birinci gün evə qaytarılar?
      Hansı mövsümdə daha tənbəlsən və bunu kim ödəyir?
      Birinin danışdığı əhvalatı özünün başına gəlib kimi danışmısanmı?
      Sınaq otağında paltardan çıxa bilməyib ilişmisənmi?
      Tort kəsiləndə hansı tikəni gözünlə əvvəlcədən seçirsən?
      Bədənində ən qıdıqlanan yer haradır? Deməsən də, tapacağıq.
      Kiməsə səsli zəng etməmək üçün nə qədər yazı yazmısan?
      Marketdə pulun çatmayanda səbətdən birinci nəyi çıxarırsan?
      Sənə «sakit ol» deyəndə nə baş verir?
      Yanlış avtobusa, qatara və ya otağa girib nə qədər özünü sındırmamısan?
      Ən çox hansı emojini işlədirsən? Onu üzünlə göstər.
      Hansı uşaq mahnısını hələ də əzbər bilirsən? Birinci bəndi oxu.
      Valideynin telefonuna baxsa, ilk olaraq hansı proqramı silərdin?
      Öz xoruldamağına oyanmısanmı?
      Dünyanın sonuna bir saat qalıb: kimə zəng edirsən, nə yeyirsən?
      Kiminsə saçını və ya geyimini tərifləyib içindən «Allah saxlasın» demisən?
      Tədbirdə yemək masasının yanında neçə dəqiqə «təsadüfən» durursan?
      Ən qəribə allergiyan və ya «yemirəm» siyahın nədir?
      Hansı yalanı elə çox demisən ki, artıq özün də inanırsan?
      Buradakılardan kimin toyunda ən çox rəqs edərsən, kiminkində yalnız yeyərsən?
      Cizgi filmi personajlarından hansına uşaqlıqda aşiq olmusan?
      Evdəki hansı iş üçün «bacarmıram» deyib canını qurtarırsan?
      Nə vaxtsa kimisə səhvən ana, ata və ya müəllim deyə çağırmısanmı?
      Telefonunu bir gün itirsən, ən çox nə üçün darıxarsan: insanlar, yoxsa oyunlar?
      Hansı geyimini hamı atmaq istəyir, sən isə müdafiə edirsən?
      Çayı nəlbəkidən içəndə nə qədər səs çıxarırsan? Nümayiş etdir.
      Gülmək olmayan yerdə səni gülmək tutubmu? Harada idi?
      Buradakılardan kiminlə eyni evdə bir həftə qalsan, mühakiməlik olarsan?
      Özünə nə vaxt «mən dahiyəm» demisən və beş dəqiqə sonra peşman olmusan?
      Ən pis hədiyyəni kimdən almısan? Buradadırsa, gözünün içinə baxıb de.
      İş və ya dərs yerində özünü məşğul göstərmək üçün nə edirsən?
      Sirr saxlamaq bacarığına ondan neçə verərsən? Son açdığın sirr nə idi?
      Yemək bişirəndə ən böyük fəlakətin nə olub? Yanğınsöndürən gəldimi?
      Hansı bacarığın var ki, həyatda heç bir işə yaramır? Göstər.
      Pəncərədən qonşulara baxıb onlar haqqında nə nağıl uydurmusan?
      Bir ay ərzində yalnız bir mahnı dinləsən, hansı olardı?
      Kiminsə telefonundan özünə tərif mesajı yazmısanmı?
      Ayaqqabını hansı biabırçı vəziyyətdə çıxarmalı olmusan?
      Arzuladığın peşəyə keçsən, ilk günü necə korlayarsan?
      Üzünə qapı bağlananda, yaxud top dəyəndə necə reaksiya vermisən?
      Kompliment alanda nə edirsən: təşəkkür, inkar, yoxsa qaçış?
      Hansı oyunda uduzanda lövhəni dağıtmısan?
      Buradakılardan kimi yanına alıb yad planetə getsən, planet müharibə elan edər?
      Qulaqcığın batareyası bitəndə dinləyirmiş kimi davam etmisənmi?
      Heç mahnının sözlərini illərlə səhv oxumusanmı? Necə oxuyurdun?
      Səni kitab etsələr, arxa üzündə nə yazılardı?
      Ən böyük mübahisən hansı xırda şeyin üstündə olub?
      Həkimə gedəndə «idman edirəm» cavabın nə dərəcədə düzdür?
      Qonaq otağındakı hansı əşyaya heç kimin toxunmasına icazə verilmir?
      Ən sürətli qaçdığın an nə vaxt olub və səni nə qovurdu?
      Yeni il və ya bayram gecəsi verdiyin sözlərdən hansını elə həmin həftə pozmusan?
      Kiminlə barışmaq üçün ən gülməli yolu seçmisən?
      Sənə görə qonşular nəyə görə şikayət edib?
      Bir həftə telefonunu başqasına versən, kimə verməzdin? Səbəbini açıqla.
      Şəkil çəkdirəndə «hazırsan?» sualına neçə dəfə «bir dəqiqə» deyirsən?
      Uşaqlıqda hansı otu, boyanı və ya təbaşiri dadmısan?
      Paltaryuyan nəyini kiçildib, çəhrayı edib və ya udub?
      Hansı idman növündə yalnız geyimin peşəkardır?
      Buradakılardan kimə pul borc versən, onu bir daha görməzsən?
      Öz ad günündə «heç nə lazım deyil» deyib nə gözləmisən?
      Səhər güzgüyə baxanda ilk sözün nə olur?
      İndi bu otaqdan qaçmağın üçün bir bəhanə uydur. Biz inanaqmı?`),
    cesaret: s(`
      30 saniyə toyuq kimi gəz, qaqqılda və sonda görünməz yumurta yumurtla.
      Stəkana sevgi elan et. O səni rədd edir, reaksiyanı göstər.
      Sevdiyin mahnının nəqəratını opera müğənnisi kimi oxu.
      Bazarda pomidor satan kimi qışqıra-qışqıra yanındakı oyunçunu sat.
      Kompüter oyununda donub qalan qəhrəmanı oyna, kimsə səni «yenidən yükləsin».
      Bir dəqiqə robot kimi danış, axırda batareyan bitsin.
      Yastığı on ildir görmədiyin dostun kimi qucaqla və hal-əhval tut.
      Burnunla havada adını yaz, qalanlar hərfləri ucadan desin.
      Futbol şərhçisi kimi otaqdakıların oturuşunu həyəcanla şərh et.
      Dodaqlarını dişlərinin üstünə qatla və nənə kimi nağıl başla.
      Ayaqqabını telefon kimi tut və müdirinə niyə gecikdiyini izah et.
      Pişik kimi miyoldaya-miyoldaya kimdənsə yemək istə.
      Ağır atlet kimi görünməz ştanqı qaldır, üçüncü cəhddə rekord qır.
      Hava proqramının aparıcısı ol: sabah bu otaqda hansı hadisələr gözlənilir?
      Ağzına su al və gülmədən bir mahnını zümzümə et. Qalanlar səni güldürsün.
      Yavaşıdılmış çəkilişdə qol vur, sonra yavaş-yavaş sevin.
      Körpə kimi ağla, qalanlar səni nəyin sakitləşdirəcəyini tapsın.
      Qızartma tavasında olan yumurtanı göstər.
      Toy masabəyisi kimi yanındakına elə sağlıq de ki, hamı ağlasın.
      Alnına peçenye qoy və əl vurmadan ağzına çatdır.
      Üç dəqiqə hər cümləni «cənab hakim» ilə bitir.
      Əllərini arxana al, yanındakı sənin əllərin olsun, birlikdə nitq söylə.
      Yalnız «ananas» sözü ilə kiminləsə mübahisə et və qalib gəl.
      Gözübağlı kiminsə üzünə toxunub onun kim olduğunu tap.
      Qorxu filmi aparıcısı kimi soyuducunun içini təsvir et.
      Moda nümayişi keçir: evdə tapdığın üç əşya ən yeni kolleksiyadır.
      Bir limon dilimini üzünü turşutmadan ye. Limon yoxdursa, limonu üzünlə oyna.
      Barmaqlarından iki kukla düzəlt, bir-birinə elçilik etsinlər.
      Musiqisiz 20 saniyə yallı get, kimisə özünə qoş.
      Super qəhrəman ol: gücün tamamilə faydasız bir şey olsun. Elan et.
      Mənzil satan agent kimi stolun altını «dəniz mənzərəli studiya» kimi təriflə.
      «Şüşə şüşəni sındırar» ifadəsini beş dəfə sürətlə de. Səhv etsən, yenidən.
      Ayaqyalın qaynar qumda gəzən, sonra buza basan adamı göstər.
      Dilini çıxarıb ünvanını taksiyə deməyə çalış.
      Köhnə televizor kimi xışılda, qalanlar kanalını dəyişsin, hər kanalda başqa veriliş ol.
      Yanındakının hərəkətlərini bir dəqiqə güzgü kimi təkrarla.
      Uydurma dildə 30 saniyə prezident nitqi söylə, solundakı tərcümə etsin.
      Sevdiyin yeməyin reseptini rep kimi oxu.
      Oturduğun yerdə 20 saniyə at çap, sonda atın səndən inciyib getsin.
      Dirsəyini yalamağa çalış, 15 saniyə təslim olma.
      İlk dəfə telefon görən mağara adamını oyna.
      Kimisə seç və ona vəhşi təbiət verilişindəki kimi arxadan pıçıltı ilə şərh ver.
      Yırğalanan gəmidə dolu çay məcməyisi daşıyan ofisiant ol.
      Hamıya saxta «Oskar» payla, hər birinin nominasiyasını uydur.
      Görünməz divar arasında qal, axırda qapını tap, qapı isə kilidli olsun.
      Dodaqlarını tərpətmədən danış, sanki sən kuklasan və səni yanındakı oynadır.
      Paltar şkafında on il qalıb çıxan adam kimi dünyanı kəşf et.
      Başına kitab qoy, podiumda yeri, sonda poz ver.
      Qulağını tutub üç dəfə fırlan və düz xətt üzrə təyyarə kimi en.
      Kiçik uşaq kimi mağazada oyuncaq alınması üçün səhnə qur.
      Ayağınla kağıza öz portretini çək. Hamı qiymət versin.
      Pinqvin kimi otağı gəz və özünə daş hədiyyə edəcəyin birini tap.
      Bir cümləni əvvəl sevinclə, sonra hönkür-hönkür, sonra qəzəblə de: «Süd bitib».
      Təyyarə stüardı kimi bu evdən təcili çıxış qaydalarını göstər.
      Hər addımında özünə səs effekti ver: otağın o başına get və qayıt.
      Dostun üçün iki sətirlik gülməli şeir qoş, qafiyəsi «kələm» olsun.
      Yanındakının ovcuna baxıb gələn həftə üçün ən gülünc falı aç.
      Növbən gələnə qədər özündən üçüncü şəxsdə danış.
      Görünməz itini gəzdir, it isə səni dartıb aparsın.
      Tualet kağızının reklamını dünyanın ən lüks ətri kimi çək.
      Küləkli havada çətiri tərsinə çevrilən adamı göstər.
      Dedektiv ol və iki dəqiqəyə «axırıncı peçenyeni kim yeyib» işini aç.
      Yoqa müəllimi ol: üç yeni poza uydur, hamı təkrarlasın. Birinin adı «yorğun kartof» olsun.
      Bir dəqiqə boyunca hər suala mahnı oxuyaraq cavab ver.
      Qarşındakı ilə 30 saniyə göz qırpmadan baxış yarışı keçir. Güldürmək icazəlidir.
      Vampir ol, amma qandan qorx.
      Sürücülük imtahanı ver: stul maşın, solundakı isə çox əsəbi müəllimdir.
      Üç müxtəlif gülüş göstər: utancaq, cadugər və traktor kimi.
      Yumurtadan çıxan cücəni əvvəldən axıra qədər oyna.
      Hamı eyni vaxtda sənə sual versin, sən isə yalnız heyvan səsləri ilə cavab ver.
      Dırmaşdığın dağın zirvəsinə çat və zəfər nitqi söylə. Dağ divandır.
      Hər kəsə bir superqüvvə payla, amma hamısı gülməli olsun.
      İki dəqiqə danışanda «r» hərfini demə.
      Öz imzanı burnunla telefonun ekranında çək.
      Bişən popkorn ol: əvvəl tək-tək, sonra dayanmadan partla.
      Saçını və ya papağını elə düzəlt ki, hamı gülsün, üç növbə belə qal.
      Tamaşaçılara gülməli bir sehrbazlıq göstər və alınmasa da təzim et.
      Divara söykənib görünməz stulda otur və orada rahatca qəzet oxu.
      Bir əşya seç, 30 saniyəyə onu min manata sat.
      Paltaryuyan maşının sıxma rejimini bədəninlə göstər.
      Karate ustası kimi havada görünməz kərpicləri sındır, sonuncusu əlini ağrıtsın.
      Pıçıltı ilə qışqır: «Kömək edin, corabım qaçır!»
      Solundakı üçün beş saniyəlik rəqs uydur, hamı təkrarlasın.
      Özün haqqında təcili xəbər buraxılışı apar, sonunda idman xəbərləri də olsun.
      Yerdə görünməz lava var. Yalnız əşyalara toxunaraq otağı keç.
      Səssizcə acı bibər yemiş adamı oyna.
      Kosmonavt kimi pəncərədən baxıb Yerə hesabat ver: «Hyuston, burada qonşu var».
      Əlinə görünməz mikrofon al və buradakı birindən ulduz kimi müsahibə götür.
      Qalanların dediyi üç sözdən indi mahnı uydur və ifa et.
      Tıxacda qalan sürücünü oyna, qalanlar siqnal versin.
      Dişsiz aslan kimi nərildə, hamı qorxmuş kimi etsin.
      Bir çimdik duzu dünyanın ən dadlı yeməyi kimi dad və şərh ver.
      Yeriyərkən özünü qırmızı xalıda say, paparassilərdən gizlən.
      «Mən bu gün…» sözləri ilə inanılmaz bir yalan danış, heç kim gülməsə, qalibsən.
      Dayanacaqda avtobusu qaçıran, sonra dalınca qaçan adamı ağır çəkilişdə oyna.
      Növbən gələnə qədər sənə nə desələr, «əfsanəvi!» deyə cavab ver.
      Ən sevmədiyin mahnını gözlərini yumub ürəkdən oxu.
      Stol tennisi oyna: top yoxdur, raketka yoxdur, amma sən uduzursan və əsəbləşirsən.
      Xala, nənə və ya qonşu kimi buradakı birini «niyə belə arıqlamısan?» deyə sorğu-suala tut.
      Kiminsə çiynində oturan tutuquşu ol, onun hər sözünü təkrarla.
      Dörd ayaqlı stul olduğunu təsəvvür et, bir ayağın qısadır.
      Donmuş heykəl ol, qalanlar pozanı seçib üstünə gülməli ad qoysun.
      Əlifbanı sondan əvvələ say, hər səhvdə bir dəfə hoppan.
      Barmağınla kiminsə kürəyində bir heyvan çək, o tapsın.
      Bütün oyunçuların adını bir cümlədə işlədib qısa nağıl danış.
      Yuxuda gəzən adam kimi otağı dolaş, kimsə səni yavaşca «oyatsın».
      Süpürgə ilə vals oyna. Süpürgə yoxdursa, onu təsəvvür et.
      Qonşudan duz istəməyə gəl, amma otuz saniyə ərzində nə istədiyini deməyə utan.
      Hamının qarşısında özünü 20 saniyə reklam et: qiymət, endirim və zəmanət də olsun.
      Növbəti oyunçuya qədər bir əlini başının üstündə antena kimi saxla və «siqnal» tut.
      Yarış atının üstündəki çaparla eyni anda atın özünü də oyna.
      Hansısa heyvanı elə göstər ki, hamı səhv tapsın.
      Kiməsə çox ciddi üzlə tamamilə mənasız məsləhət ver.
      Gözünü qırpmadan durduğun müddətdə qalanlar sənə gülməli üz göstərsin.
      Buzxanadan indicə çıxmış donmuş balıq kimi yavaş-yavaş əri.
      Çaydan ol: qayna, fit çal və axırda sön.
      Naviqator səsi ilə yanındakını mətbəxə qədər apar, bir dəfə də «yolu yenidən hesablayıram» de.
      Kimyaçı kimi iki görünməz mayeni qarışdır, partlayışdan sonrakı üzünü göstər.
      Ağcaqanad ol, kiməsə yaxınlaş və gecə yuxusunu zəhər et.
      Bankomat ol: kimsə «kartını» versin, sən isə pul əvəzinə məsləhət çıxar.
      Sirkdə şirlərə əmr edən ram edici ol, şir isə solundakı oyunçudur.
      Uçuşdan qorxan sərnişinin təyyarə qalxanda etdiklərini göstər.
      Hamı üçün limuzin qapısı açan mühafizəçi ol, qulağındakı rabitəyə də danış.
      Dəniz kənarında ayağına ləpə dəyən, suyun soyuqluğundan qışqıran adamı oyna.
      Yuxulu xoruz ol: banlamağı unutmusan, indi yadına salırsan.
      Sosial şəbəkə ulduzu kimi bir stəkan suyun «qutu açılışı» videosunu çək.
      Buradakı ən ciddi adamı otuz saniyəyə güldür. Alınmasa, ona təzim et.
      Çəyirtkə kimi tullanaraq otağın ortasına gəl və konsert ver.
      Əsəbi aşpaz ol: solundakının görünməz şorbasını dad və hökm çıxar.
      Aeroportda çantası açılan və içindən qəribə şeylər çıxan sərnişini oyna.
      Futbolda yüngül toxunuşdan yıxılıb üç dəfə fırlanan oyunçunu göstər.
      Hamının ayaqqabısına qiymət verən ekspert ol, hər birinə bir cümlə.
      Səssiz film ulduzu kimi banan qabığında sürüş, sonra ləyaqətlə qalx.
      Yanındakı ilə bir-birinizə toxunmadan güləş tutun.
      Diş həkimindən qorxan adam kimi kresloda otur və həkimi fikrindən daşındır.
      Üç nəfəri heykəl kimi düz, muzey bələdçisi ol və əsərin mənasını izah et.
      Görünməz kəndirin üstündə çətirlə yeri, ortada asqırmaq istə.
      Məşhur bir filmin adını üzünlə və səslə göstər, amma söz işlətmə.
      Dəvə karvanını səhrada apar, birdən dondurma satan görünsün.
      Mikrofonsuz stendap et: mövzu «mənim corablarım».
      Qaşlarınla rəqs elə, bədənin tərpənməsin.
      Televiktorina aparıcısı ol və buradakı birinə absurd bir milyonluq sual ver.
      Növbəti iki turda hər danışandan əvvəl «diqqət, diqqət!» de.
      Elə əsnə ki, ən azı bir nəfər də əsnəsin.
      Köhnə traktoru işə sal: üç cəhd alınmasın, dördüncüdə getsin.
      Kiminsə saçında görünməz böcək tap və onu xilas et.
      Balet rəqqası kimi stoldan bir əşyanı götürüb kiməsə təqdim et.
      Üzünü mümkün qədər çox büz və bu üzlə hamıya «gözəl gün» arzula.
      Bir dəqiqə ərzində oturan hər kəsə yeni ad və peşə ver.
      Zürafə ol: hündür ağacdan yarpaq ye, sonra yerdəki sudan içməyə çalış.
      Kral kimi taxtına əyləş və üç gülünc fərman ver, hamı əməl etsin.
      Marafonun son yüz metrini qaç, finişdə lentin yerinə ipə ilişən paltar olsun.
      Yanındakının diktoru ol: o ağzını açsın, sən onun yerinə danış.
      Telefonunun səsli köməkçisi ol və bütün suallara səhv cavab ver.
      Qutudan çıxan yaylı təlxək ol, kimsə səni qutuya qaytarsın.
      Əlcəklə pianoda konsert ver: piano stolun kənarıdır, notlar isə küləkdən uçur.
      Zombinin səhər növbəsinə işə getməsini göstər.
      Eskalatora ilk dəfə minən və düşməyə ürək etməyən adamı oyna.
      Şaxta baba kimi hər kəsə görünməz hədiyyə ver, içində nə olduğunu de.
      Milyarder kimi buradakılardan bir qəpik istə və niyə lazım olduğunu izah et.
      Otaqdakı bir əşyaya «ad günün mübarək» mahnısını oxu.
      Qatardan əl edib vidalaşan adam ol, qatar isə geri qayıtsın.
      On saniyədə on heyvan adı de, hər birinin səsi ilə.
      Boulinq oyna: görünməz topu at, qalan oyunçular isə yıxılan fiqurlar olsun.
      Peşəkar masajçı kimi yastığa masaj et və onun dərdlərini dinlə.
      Fil ol, siçandan qorx və stulun arxasında gizlənməyə çalış.
      Telefon satıcısı kimi köhnə bir qaşığın yeni modelini təqdim et.
      Gözəllik yarışmasında qalib ol: ağla, tacını düzəlt və dünya sülhü dilə.
      Barmağını qapıya sıxıb söyməmək üçün özünü saxlayan adamı göstər.
      Pantomimaçı kimi görünməz ipi dart, o biri tərəfdə kimsə güclü olsun.
      Ovçu yox, qaçan dovşan ol: ziqzaq et və yalandan ölü kimi uzan.
      Oturduğun yerdən qalxmadan otaqdakı ən uzaq əşyaya çatmağa çalış.
      Oxuduğun mahnının sözlərini yalnız «la» və «bum» ilə əvəz et, qalanlar tapsın.
      Yarımçıq yüklənən video kimi ilişə-ilişə bir əhvalat danış.
      Dovşan, tısbağa və ilbizin qaçışını tək oyna və sonunda qalibi elan et.
      Solundakının tərifini ver, amma hər tərifi yemək adı ilə bitir.
      İlk dəfə konki sürən adamın buzda keçirdiyi 30 saniyəni göstər.
      Gizli kamera zarafatının qurbanı ol: əvvəl qorx, sonra «bilirdim» de.
      Hamının ən çox işlətdiyi sözləri birləşdirib şüar düzəlt və qışqır.
      Uçan xalçada otur, tıxaca düş və o biri xalça ilə mübahisə et.
      Sehrli lampadan çıxan cin ol, amma arzuları tərsinə yerinə yetir.
      Yanındakı üçün reklam jinqli bəstələ, məhsul onun gülüşüdür.
      Gecə yarısı səssizcə çips paketi açmağa çalışan adamı oyna.
      Kəpənəyin tırtıldan çıxmasını göstər, amma uçmağa tənbəllik etsin.
      Üç dəfə alqış istə, hər dəfə başqa səbəb göstər.
      Alver mərkəzində anasını itirən böyük adamı elan et.
      Sənə verilən ilk əşyanı sakitcə telefon, daraq və gitara kimi işlət.
      Hərbi parad keç: ayaqların bir taqım, əllərin başqa taqımdır.
      Özünü it sərgisində ən cins it kimi təqdim et, bir nəfər də sahibin olsun.
      Dəniz ulduzu kimi divara yapış və oradan söhbətə qatıl.
      Bir cümləlik dedi-qodunu solundakına pıçılda, dairə boyu gəlsin, sonuncu ucadan desin.
      Hamı musiqi aləti olsun, sən isə dirijor. Bir dəqiqəlik simfoniya ifa edin.
      Elə gül ki, səni yalnız çiyinlərindən anlamaq olsun, səs çıxmasın.
      Kofe içməmiş müəllim kimi dərsə başla, mövzu «niyə stul stuldur».
      Barmağınla stolda konki rəqsi göstər və xalları özün elan et.
      Uzun yolda «çatdıq?» deyən uşaq və səbri tükənən sürücünü təkbaşına oyna.
      Tarixi filmdəki kimi qılıncını çıxar, amma qında sosiska olsun.
      Növbən gələnə qədər ən yaxın adamın katibi ol: ona hər zəngi elan et.
      Pəncərə silən adamın hündür mərtəbədəki iş gününü göstər.
      Yanındakına görünməz qrim et və nəticəni hamıya təqdim et.
      Tərs dayan və arxanla danış: başını yox, kürəyini jestlərlə tərpət.
      Otaqdakı ən kiçik əşyanı tap və onu muzeyə satmağa çalış.
      Çiyninlə qulağını tutmağa cəhd et, 15 saniyə vaxtın var.
      Tapşırığı eşitməyən qoca kimi davran: hər sözü səhv eşit.
      Su altında yaşayan təhsil naziri kimi qabarcıqla çıxış et.
      Toyuq, inək və eşşəkdən ibarət xorun hər üç səsini növbə ilə oxu.
      Donmuş küçədə görüşən iki dostu oyna: çənələr açılmır.
      Bir oyunçunu seç, ona məktub diktə et: «Hörmətli soyuducu…»
      Görünməz tortu kəs, payla və özünə ən böyük tikəni saxladığını gizlət.
      İlan oynadan ol, ilan isə qurşaq, şarf və ya adaptor naqilidir.
      Kosmosda çəkisizlikdə çay içməyə çalış.
      Yastıqdan körpə düzəlt, onu yatır və kim səs salsa, «şşş» de.
      Hamıya bir sirr açacağını de, 20 saniyə gərginlik yarat və mənasız bir şey söylə.
      Qum saatı ol: əvvəl dolu, sonra yavaş-yavaş boşalan.
      Avtomobil siqnalizasiyasının bütün səslərini ardıcıl çıxar.
      Kimsə sənə üç rəng desin, sən onları üz ifadəsi ilə göstər.
      Dairə vur və hər kəsə fərqli salamlaşma göstər, heç biri təkrar olmasın.
      Kağız təyyarə düzəlt, uçur və qəzanın səbəbini araşdır.
      Bir ayaq üstündə dur və bu vəziyyətdə sevgi serialından səhnə oyna.
      Bəxtəvər dovşan kimi yerkökü tap, sonra onun plastik olduğunu anla.
      Qapının arxasına keç və içəri elə daxil ol ki, hamı alqışlasın.
      Musiqi qoyun: o dayananda donmalısan, tərpənsən, bir də başla.
      Kiçik parmağınla kiməsə and iç ki, bu gün bir dəfə daha gülünc olacaqsan.
      Görünməz piano daşıyan iki nəfərdən biri ol, ikincisini özün seç.
      Hər oyunçu üçün bir meyvə seç və niyə məhz o olduğunu izah et.
      Boş boşqabdan xəyali spagetti ye, sonuncu makaron bitməsin.
      Yuxudan təzə duran ayı ol, qış bitib, amma sən bunu qəbul etmirsən.
      Ofisdə stulun altından qəribə səs gəlir. Onu gizlətməyə çalış.
      Bir dəqiqə yalnız sualla danış. Təsdiq cümləsi işlətsən, yenidən başla.
      Kino bileti satan kassir ol, camın arxasından heç kim səni eşitmir.
      Hamının önündə özünə mükafat ver və «rəqiblərinə» təşəkkür et.
      Tikanlı kolun içindən keçib gül dərən romantik adamı oyna.
      Fotoqraf ol: iki nəfəri ən gülünc nişan şəklinə qur.
      Biri desin «ağac», sən ağac ol, sonra külək, payız və dələ gəlsin.
      Yanındakının ayağını qucaqlayıb «getmə!» səhnəsi oyna, o isə çörək almağa gedir.
      Dilini burnuna çatdırmağa çalış, hamı sənə azarkeşlik etsin.
      Kassada növbəsiz keçmək istəyənlə növbədəkiləri təkbaşına canlandır.
      Gözlərini yum, yerində beş addım at və harada olduğunu tap.
      Dünən aldığın diplomu göstərirmiş kimi peçenye və ya salfetlə fəxr et.
      İdman şəhərciyində olimpiada məşəlini yandır, məşəl isə qələmdir.
      Hər kəsin saatını soruş və «işə gecikdim» deyib otaqda qaç.
      Bir nəfər səni pultla idarə etsin: səs, sürət, geri və pauza düymələri var.
      Nağıldakı sehrli güzgü ol və sual verən hər kəsə acı həqiqəti gülməli de.
      Hamıdan bir hərf al və onlardan yeni söz uydurub mənasını izah et.
      Barmaq boyda balıq tutmusan. Bunu balina tutmuş kimi danış.
      Qonşudan top istəyən uşaqları və əsəbi qonşunu iki səslə oyna.
      Ciddi xəbər aparıcısı kimi son yediyin yeməyi elan et, birdən asqır.
      Otaqdakı ən hündür və ən alçaq səsi tap: növbə ilə çıxar.
      Səni gülməli bir şeylə sığortalatmaq istəyən agent ol və müqavilə bağla.`)
  };
})(typeof window !== 'undefined' ? window : globalThis);
