/* «Doğru, yoxsa cəsarət» — hər sətir bir sual / tapşırıq. */
(function (g) {
  const s = (t) => t.trim().split('\n').map((x) => x.trim()).filter(Boolean);
  g.CESARET = {
    dogru: s(`
      Axırıncı dəfə kimə yalan demisən? Nə idi?
      Uşaqlıqda ən böyük qorxun nə olub?
      Heç kimə demədiyin gizli istedadın varmı?
      Bu otaqda kimin yerinə bir günlük olmaq istərdin?
      Ən utandığın anını danış.
      Telefonunda ən çox kimə yazırsan?
      Bəyənmədiyin hədiyyəni bəyənmiş kimi etmisənmi? Nə idi?
      Ən axmaq sayılan qorxun nədir?
      Bir milyon manat udsan, ilk nə alarsan?
      Ən son nə vaxt ağlamısan və niyə?
      Məktəbdə aldığın ən pis qiymət hansı fəndən olub?
      Heç köçürmüsənmi? Necə tutulmusan və ya necə canını qurtarmısan?
      Hansı mahnını sevdiyini deməyə utanırsan?
      Buradakılardan kimin gülüşü sənə ən gülməli gəlir?
      Özündə dəyişmək istədiyin bir xasiyyət hansıdır?
      Telefonunu bir həftəlik kiməsə verərsən? Nədən qorxarsan?
      Güzgü qarşısında özün-özünlə danışırsanmı? Nə deyirsən?
      Valideynlərindən gizlətdiyin ən gülməli əhvalat nədir?
      Səhvən kiməsə göndərdiyin ən pis mesaj nə olub?
      Hansı yeməyi heç vaxt yeməzsən?
      Buradakı hansı adama sirrini etibar edərdin?
      Uşaqlıqda böyüyəndə kim olmaq istəyirdin?
      Son dəfə kimdən üzr istəmisən və nəyə görə?
      Görünməz olsan, ilk nə edərdin?
      Yuxuda gördüyün ən qəribə şey nə olub?
      Ən pis yemək bişirdiyin gün necə keçib?
      İnternetdə son axtardığın şey nədir?
      Kiməsə qoyduğun ən gülməli ləqəb hansıdır?
      Sənin haqqında hamının səhv bildiyi bir şey nədir?
      Ən çox pul xərclədiyin lazımsız əşya nədir?
      Heç kiminsə yeməyini gizlincə yemisənmi?
      Bir adəti həmişəlik tərgidə bilsəydin, hansı olardı?
      Bu günə qədər eşitdiyin ən yaxşı kompliment nə olub?
      Hansı filmdə ağlamısan?
      Geri qayıda bilsəydin, hansı günü yenidən yaşayardın?
      Gecikəndə ən çox işlətdiyin bəhanə nədir?
      Sənə görə bu otaqda ən cəsarətli kimdir? Niyə?
      Çimərkən mahnı oxuyursanmı? Hansını?
      Ən son kimi qısqanmısan və nəyə görə?
      Tənbəllikdən etdiyin ən gülməli şey nədir?
      Özünü üç sözlə təsvir et, amma biri mənfi olsun.
      Tanımadığın adamı tanış bilib salam vermisənmi? Sonra nə oldu?
      Hansı məşhurla bir gün keçirmək istərdin?
      Ən uzun müddət saxladığın sirr nə qədər çəkib?
      Dostunun geyimini bəyənməyəndə ona düzünü deyirsənmi?
      Evdə tək qalanda ən qəribə nə edirsən?
      Sənə verilən ən yaxşı məsləhət nə olub?
      Buradakılardan biri ilə boş adaya düşsən, kimi seçərdin?
      Ən böyük arzun nədir və ona çatmaq üçün bu il nə etmisən?
      Heç özünü xəstəliyə vurmusanmı? Nədən yayınmaq üçün?
      Bu gün etdiyin ən yaxşı iş nə olub?
      Uşaq vaxtı sındırıb heç kimə demədiyin bir əşya olubmu?
      Sənə qarşı edilən ən böyük haqsızlıq nə idi?
      Hansı emojini ən çox işlədirsən və niyə?
      Pulun qurtaranda ilk kimə zəng edirsən?
      Telefonunda neçə oxunmamış mesaj var? Kimdəndir?
      Ən qısa çəkən dostluğun niyə bitib?
      Hansı qoxu səni uşaqlığa qaytarır?
      Bir ay yalnız bir yemək yeməli olsan, hansını seçərsən?
      Restoranda hesabı ödəməmək üçün hansı hiyləni işlətmisən?
      Evdəkilər səndən ən çox nədən şikayətlənir?
      Hansı sözü və ya ifadəni həddən çox işlədirsən?
      Saç düzümündə peşman olduğun vaxt olubmu? Təsvir et.
      Kimin mesajını görüb bilərəkdən cavabsız qoymusan?
      Ən gülməli yıxıldığın yer hara olub?
      Hədiyyə gələn əşyanı başqasına hədiyyə vermisənmi?
      Hansı bacarığı bir gecədə öyrənmək istərdin?
      Birinci sevgin kim olub və necə bitib?
      Sosial şəbəkədə kimin səhifəsinə gizlincə baxırsan?
      Özünə aid hansı şəkli heç kim görməsin istəyirsən?
      Hansı cizgi filmi qəhrəmanı sənə oxşayır?
      Toyda özünü biabır etdiyin hadisə olubmu?
      Gecə yarısı soyuducunu açıb nə yeyirsən?
      Yalan danışanda səni nə ələ verir?
      Hansı qohumunla iki saat danışmaq sənə çətindir? Ad demə, səbəbini de.
      Heç xəritəyə baxa-baxa azmısanmı? Hara gedib çıxmısan?
      Ömründə aldığın ən ağıllı qərar hansıdır?
      Məktəb illərindən hansı müəllimi unutmursan və niyə?
      Bir qanun çıxara bilsən, hansı olar?
      İş və ya dərsdən qaçıb hara getmisən?
      Hansı məhsulun reklamına aldanıb peşman olmusan?
      Səni bir cümlə ilə necə əsəbiləşdirmək olar?
      Səncə insanlar səni ilk görəndə nə düşünür?
      Ən uzun müddət yuyunmadan neçə gün qalmısan?
      Keçmiş özünə bir dəqiqəlik zəng etsən, nə deyərdin?
      On ildən sonra harada olacaqsan?
      Kimin həyatını film kimi izləmək istərdin?
      Hansı qazancını heç kimə deməmisən?
      Birinə acığından etdiyin ən uşaq kimi hərəkət nədir?
      Valideynin olsan, özünə hansı qadağanı qoyardın?
      Hansı oyunda uduzanda dözə bilmirsən?
      Yad adamın yanında uydurduğun ən böyük hekayə nə olub?
      Hansı heyvandan iyrənirsən?
      Bir şeyi unudub sonra başqasını günahlandırmısanmı?
      Dostlarından kimin yeməyi ən dadsızdır?
      Hansı geyimini atmağa ürəyin gəlmir?
      Buradakılardan kimə borcun var?
      Ən qəribə qorxulu yuxun hansıdır?
      Heyvanların dilini bilsəydin, birinci kimdən nə soruşardın?
      Səni ən son nə ürəkdən güldürüb?
      İlk maaşını və ya ilk pulunu nəyə xərcləmisən?
      Birinin sirrini təsadüfən açmısanmı? Nəticəsi nə oldu?
      Hansı adəti olan adamla bir evdə yaşaya bilməzsən?
      Ad günündə səni ən çox məyus edən nə olub?
      Müəllim və ya müdirin haqqında dediyini o özü eşidibmi?
      Bu axşam buradan kimi evinə yeməyə dəvət edərdin?
      Zəngə cavab verməmək üçün nə uydurursan?
      Hansı yaşda qalmaq istərdin?
      Bacarmadığın, amma bacarıram dediyin iş nədir?
      Səncə bu oyunda ən çox kim yalan deyir?
      İndi cibində və ya çantanda olan ən qəribə şey nədir?
      Hansı filmi sevdiyini demirsən, çünki güləcəklər?
      Ən uğursuz görüşünü danış.
      Nəyi pulsuz versələr belə götürməzsən?
      Kiminlə barışmaq istəyirsən, amma birinci addımı atmırsan?
      Dünyanın sabah bitəcəyini bilsən, bu gecə nə edərdin?
      Uşaqlıqda inandığın ən gülməli yalan nə idi?
      Hansı sualı sənə verməyimizdən qorxursan?
      Ən çox kimin fikri sənin üçün önəmlidir?`),
    cesaret: s(`
      30 saniyə toyuq kimi gəz və qaqqılda.
      Sevdiyin mahnının nəqəratını ucadan oxu.
      Növbəti turun sonuna qədər yalnız pıçıltı ilə danış.
      Sağındakı oyunçuya üç səmimi kompliment de.
      10 dəfə oturub-dur və hər dəfə ucadan say.
      Musiqisiz 20 saniyə yallı get.
      Gözübağlı yanındakının üzünü təsvir et.
      Bir dəqiqə robot kimi danış və hərəkət et.
      Hava proqramının aparıcısı kimi bu otağın havasını elan et.
      Əlifbanı sondan əvvələ say, ən azı on hərf.
      Üzünü turşut və 20 saniyə gülmədən dayan. Hamı səni güldürməyə çalışsın.
      Buradakılardan birini təqlid et, qalanlar tapsın.
      Bir ayaq üstündə 30 saniyə dayan.
      Hansısa heyvanı səssiz göstər, tapılana qədər davam et.
      Stəkana sevgi elanı et.
      Futbol şərhçisi kimi otaqda baş verənləri şərh et.
      Hamıya su paylayan ofisiant ol.
      Solundakı oyunçunun seçdiyi mahnıya rəqs et.
      «Şüşə şüşəni sındırar» ifadəsini beş dəfə sürətlə de.
      Səhvsiz 30-dan geriyə üç-üç say.
      Telefonunda ən son çəkdiyin zərərsiz şəkli hamıya göstər.
      Körpə kimi ağla və səbəbini izah et.
      Növbən yenidən gələnə qədər hər cümləni «cənab hakim» ilə bitir.
      Bir əşya seç və onu 30 saniyə satmağa çalış.
      Yavaşıdılmış çəkilişdə qol vuran futbolçunu göstər.
      Yanındakı oyunçunun hərəkətlərini bir dəqiqə güzgü kimi təkrarla.
      Dırnaqlarını yeyə bilməyən vampiri göstər.
      Toy masabəyisi kimi buradakılara sağlıq de.
      Gözlərini yum, sənə verilən üç əşyanı əllə tanı.
      Beş dəqiqə «hə» və «yox» sözlərini işlətmə.
      Dilini çıxarıb adını və soyadını aydın deməyə çalış.
      Otaqdakı hər kəsi bir heyvana bənzət, amma tərifləyərək.
      15 saniyədə hərəkətsiz heykəl ol, qalanlar pozanı seçsin.
      Tapdığın üç əşya ilə moda nümayişi keçir.
      Ən yaxşı lətifəni danış. Heç kim gülməsə, birini də danış.
      Bir dostuna zəng et və ona «ad günün mübarək» mahnısını oxu.
      Ayaqyalın qaynar qumda gəzən adamı göstər.
      Görünməz divar arasında qalan mim ol.
      Adını havada başınla yaz, qalanlar hərfləri desin.
      Bir dəqiqə boyunca hər suala mahnı ilə cavab ver.
      Hamıya dalbadal əl ver və hər birinə yeni ləqəb qoy (xoş olsun).
      Super qəhrəman ol: adını, gücünü və zəif tərəfini elan et.
      Oturduğun yerdə 20 saniyə at çap.
      Sol əlinlə bir ev, bir ağac və bir pişik çək.
      Çay reklamı düşün və ifa et.
      Sağındakı oyunçu ilə 30 saniyə göz qırpmadan baxış yarışı keçir.
      Növbəti oyunçuya qədər əlini başının üstündə saxla.
      Qorxulu nağıl aparıcısı kimi soyuducunun içini təsvir et.
      Üç müxtəlif gülüş göstər: utancaq, pis qəhrəman və nənə.
      Hamının qarşısında özünü 20 saniyə təriflə.
      Burnunla stolun üstündə adını yaz.
      Dirsəyini yalamağa çalış, 15 saniyə təslim olma.
      Ağzına su al və gülmədən bir mahnını zümzümə et.
      Əyləşdiyin stulu dünyanın ən bahalı taxtı kimi təqdim et.
      Bir yarpaq kağızdan papaq düzəlt və üç növbə başında saxla.
      Təyyarə stüardı kimi təhlükəsizlik qaydalarını göstər.
      Pişik kimi miyoldayaraq bir hekayə danış.
      Yanındakının ovcuna baxıb gülməli fal aç.
      Gözünü qırpmadan bacardığın qədər dayan.
      Kitabdan və ya telefondan bir cümləni ağlaya-ağlaya oxu.
      Ağır atlet kimi görünməz ştanqı qaldır.
      Köhnə televizor kimi xışılda, qalanlar kanalını dəyişsin.
      Divara söykən və 30 saniyə görünməz stulda otur.
      Özün haqqında xəbər buraxılışı apar, sonunda idman xəbərləri də olsun.
      Bazarda pomidor satan kimi qışqır.
      Sevdiyin yeməyin reseptini reperlər kimi söylə.
      Ayaqqabını telefon kimi tut və müdirinə zəng et.
      Növbəti iki dəqiqə özündən üçüncü şəxsdə danış.
      Dostun üçün iki sətirlik gülməli şeir qoş.
      Yalnız «mı, mi, mu, mü» ilə bitən suallarla iki dəqiqə danış.
      Qarşındakına baxıb onun gününün necə keçdiyini uydur.
      Bir əlinlə ayaqqabının bağını bağla.
      Alnına peçenye qoy və əlsiz ağzına çatdır.
      Arxanı çevir, kiminsə səsini dəyişib dediyi sözdən onu tanı.
      Hər kəsə bir superqüvvə payla və səbəbini de.
      Kompüter oyununda donub qalan qəhrəmanı oyna.
      Başına kitab qoyub otağın o başına get.
      İki limon dilimini üzünü turşutmadan ye və ya bunu inandırıcı oyna.
      Barmaqlarından iki kukla düzəlt və dalaşdır.
      «Mən bu gün» sözləri ilə başlayan inanılmaz bir yalan danış, hamını inandır.
      Əllərini arxana al, yanındakı sənin əllərin olsun, birlikdə nitq söylə.
      Səssizcə ağır zərbə almış boksçunu göstər.
      Pəncərədən çölə bax və gördüklərini kosmonavt kimi bildir.
      Bir dəqiqəyə tapa bildiyin ən kiçik əşyanı gətir.
      Ən sevmədiyin mahnını sevə-sevə oxu.
      Qarşındakı ilə daş, qayçı, kağız oyna; uduzan on dəfə tullansın.
      Cır səslə bir dəqiqə danış.
      Donmuş küçə rəssamının modeli ol, qalanlar səni çəksin.
      Otaqdakı bir əşya barədə dəhşətli detektiv hekayə qur.
      Təklif olunan üç sözdən bir mahnı uydur və ifa et.
      Yırğalanan gəmidə çay paylayan matros ol.
      Dodaqlarını tərpətmədən bir cümlə de, qalanlar başa düşsün.
      Öz imzanı ayağınla kağıza çək.
      Hamı sənə eyni vaxtda sual versin, sən yalnız «ananas» cavabını ver, gülmə.
      Növbəti üç növbədə söz istəyəndə əl qaldır.
      Bir çimdik duzu bal kimi dadlı göstər.
      Dayanacaqda avtobusu qaçıran adamı ağır çəkilişdə oyna.
      Solundakı oyunçu üçün beş saniyəlik rəqs uydur, o da təkrarlasın.
      Qulağını tutub üç dəfə fırlan və düz xətt üzrə yeri.
      Mənzil satan agent kimi bu otağı tərifləyərək göstər.
      Ən yaxın yastığı itmiş dostun kimi qucaqla və ona dərdini danış.
      Otaqda qırmızı olan beş əşyanı on saniyədə tap.
      Çöldən gələn ilk səsi təqlid et.
      Bir şəkil çəkdir: hamı ciddi, sən isə ən gülməli üz ifadənlə.
      Növbəti sualı kim cavablandırsa, onun hər sözünü alqışla.
      Barmağınla qarşındakının kürəyində bir şəkil çək, o tapsın.
      Hamıya saxta mükafat ver və qısa təqdimat nitqi söylə.
      Üç dəqiqə sol əlini cibindən çıxarma.
      Uydurma bir dildə 30 saniyə nitq söylə, biri tərcümə etsin.
      Beş şəhərin adını bir nəfəsə de.`)
  };
})(typeof window !== 'undefined' ? window : globalThis);
