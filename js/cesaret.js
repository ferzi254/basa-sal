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
      Buradakılardan kim kosmosa getsə, Yer kürəsi rahat nəfəs alar?`),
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
      Gözünü qırpmadan durduğun müddətdə qalanlar sənə gülməli üz göstərsin.`)
  };
})(typeof window !== 'undefined' ? window : globalThis);
