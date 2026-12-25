/* «Doğru, yoxsa cəsarət» — hər sətir bir sual / tapşırıq.
   {o} yerinə başqa bir oyunçunun adı düşür (ona görə yalnız şəkilçisiz: «{o} ilə», «{o} üçün»). */
(function (g) {
  const s = (t) => t.trim().split('\n').map((x) => x.trim()).filter(Boolean);
  g.CESARET = {
    dogru: s(`
      Qonşunun toyundan gələn musiqiyə mətbəxdə oynamısan? Kim gördü?
      Hansı sadə işi YouTube-a baxa-baxa edib daha da korlamısan?
      Kiməsə yol göstərəndə bilmədiyini demək əvəzinə hara göndərmisən?
      Ayağına dəyən stulla necə söhbət edirsən? Senzura ilə de.
      Anan zəng edəndə səsin neçə yaş kiçilir? İndi göstər.
      Evdə «mən yemirəm» deyib sonra qazanın dibini kim sıyırıb?
      Kreditlə aldığın ən mənasız şey nədir?
      Toyda pul salanda zərfin içinə az qoyub adını yazmamısan?
      Qonaq gedəndə qapıda ən uzun neçə dəqiqə söhbət etmisən?
      Taksi sürücüsünə uydurduğun ən qəribə peşə hansı olub?
      Dolma, plov, kabab: birini ömürlük itirməlisən. Hansını və kim ağlayacaq?
      Heç yad adamın toyuna girib yemək yemisənmi? Bəy tərəfdən idin, yoxsa gəlin?
      Zəng gələndə telefona baxıb özü sönənə qədər gözləyirsən? Axırıncı kimi belə gözlədin?
      Ən son kimin statusuna baxıb «buna bax!» demisən?
      Sevgilinə və ya dostuna yazdığın mesajı ananın telefonuna göndərmisən?
      Hesabı ödəmək istəyirmiş kimi əlini cibinə neçə saniyə gec salırsan?
      Fotonu paylaşandan sonra bəyənmələri neçə dəqiqədən bir yoxlayırsan?
      Kimin adını telefonunda elə yazmısan ki, özü görsə inciyər?
      Dişini çəkdirməkdən qorxub həkimdən qaçmısan?
      Plovun qazmağı üçün ailədə kiminlə müharibə aparırsan?
      Heç toyuqdan, qazdan və ya xoruzdan qaçmısan? Kim qalib gəldi?
      Evdən zibili atmağa çıxıb zibillə birlikdə işə getmisən?
      Pijamada küçəyə çıxmağının ən uzaq məsafəsi neçə metrdir?
      Kiminsə pişiyinə salam verib sahibinə salam verməyi unutmusan?
      Ən son nə vaxt öz atdığın addımdan büdrəyib yerə günahkar kimi baxmısan?
      Duşda uydurduğun ən ağıllı cavab nə olub və kimə lazım idi?
      Bir manat üçün kiminləsə nə qədər mübahisə etmisən?
      Yeni ayaqqabı ayağını sıxanda «rahatdır» deyib neçə saat əzab çəkmisən?
      Qohumların arasında adını heç vaxt yadda saxlaya bilmədiyin kimdir?
      Hansı yeməyi bişirəndə qonşular pəncərəni bağlayır?
      Dostunla göz-gözə gəlib gülməmək üçün nə düşünürsən?
      Hansı mahnı çalanda ayaqların səndən icazə almadan oynayır?
      Uşaq vaxtı evdən qaçmaq qərarına gəlib hara qədər gedib çıxmısan?
      Televizora baxa-baxa futbolçuya məsləhət verirsən? Səni eşidirmi?
      Əl yazını özün oxuya bilməyəndə nə edirsən?
      Evdə pulta görə aparılan ən böyük savaş necə bitib?
      Mağazada endirimdən aldığın və hələ də etiketi üstündə qalan nədir?
      Nahar vaxtı «bir tikə dadım» deyib kimin boşqabını boşaltmısan?
      Heç güzgüdə özünə göz vurmusan? Güzgü nə cavab verdi?
      Xəstə olanda neçə dərəcə hərarətdə vəsiyyət yazmağa başlayırsan?
      Özün yıxılanda, yoxsa telefonun yerə düşəndə daha çox qışqırırsan?
      Görüşə gedəndə evdən gizlicə neçə dəfə ətir vurmusan? Taksiçi pəncərəni açdımı?
      Tostda «çox danışmayacağam» deyib neçə dəqiqə danışmısan?
      Yalandan ağlamağı bacarırsan? On saniyən var, sübut et.
      Ən son kimdən qisas almısan, özü də xırda-xırda?
      «Mən acmamışam» deyəndən neçə dəqiqə sonra yemisən?
      Heç kimsə görmədən tortun kremini barmaqla götürmüsən? İzini necə itirdin?
      Saç düzümünü hansı məşhura oxşatmaq istəyib kimə oxşamısan?
      Nərddə uduzanda zərləri günahlandırırsan, yoxsa stolu?
      Bir gecəlik qonşunun Wi-Fi şifrəsini necə ələ keçirərdin?
      Adın başqa olsaydı, hansı ad sənə heç yaraşmazdı? Hamı bir dəfə çağırsın.
      Hansı yaşa qədər qaranlıqdan qorxmusan? Düzünü de, dünən sayılır.
      Uşaq vaxtı kimi «böyüyəndə səninlə evlənəcəyəm» deyib aldatmısan?
      Özün haqqında uydurduğun ən qəhrəman əhvalat hansıdır?
      Səhər işə, dərsə getməmək üçün hava haqqında yalan demisən?
      Kimin bişirdiyi çay sənə su dadı verir?
      Hansı əşyanı itirmisən, üç gün axtarmısan və əlində tapmısan?
      İtə, pişiyə və ya balığa verdiyin ən gülünc ad nə olub?
      Heç eskalatorda, fırlanan qapıda və ya turniketdə ilişmisən? Kim xilas etdi?
      İdmana başladığın gün neçənci dəqiqədə peşman oldun?
      Kassada «paket lazımdır?» deyəndə iyirmi əşyanı qucağında aparmısan?
      Uşaqlıqda oğurladığın ən dadlı meyvə hansı ağacdan olub?
      Qrup şəklində yalnız özünə baxıb «əla çıxıb» demisən? Qalanların gözü açıq idimi?
      Hansı sualın cavabını bilmirsən, amma «əlbəttə bilirəm» deyirsən?
      Müəllimin «kim cavab verər?» deyəndə gözünü hara gizlədirdin? Göstər.
      Birinin yaşını səhv təxmin edib onu incitmisən? Neçə yaş artıq dedin?
      Səhər yuxudan duranda saçınla kimə oxşayırsan?
      Bərabər bölünmüş hesabda yalnız çay içib steyk pulu ödəmisən?
      Hansı qohumun gələndə telefonunu, konfetini və özünü gizlədirsən?
      Ən uzun neçə müddət WhatsApp-da mesajı oxumadığını göstərmisən, amma oxumusan?
      Hansı yeməyi yeyəndə mütləq üstünə tökürsən? Üstündəki ləkə nədəndir?
      Lətifə danışanda axırını unudub nə uydurmusan?
      Uşaq oyun meydançasında sürüşkəndə ilişmisən? Neçə yaşında?
      Ən çox nəyi «axırıncı dəfədir» deyib yenə etmisən?
      Yad adamın alış səbətini öz səbətin bilib aparmısan? İçində nə var idi?
      Səsini diktofonda eşidəndə özün haqqında nə düşünürsən?
      Bir gün buradakıların hamısının telefon parolu sənə açılsa, kimdən başlayardın?
      Hansı reklamdakı adama inanıb telefonla sifariş vermisən?
      Sənə görə buradakılardan kim zəngli saatla yox, yemək iyi ilə oyanır?
      Kimin çəkdiyi şəkildə həmişə başın və ya ayağın kəsilir?
      Buradakılardan kim maşında yatsa, onu evə qədər oyatmazdın?
      Bu otaqda kim çay süfrəsində ən çox konfet yeyib kağızını başqasının qabağına qoyur?
      Buradakılardan kim restoranda bir saat menyuya baxıb yenə eyni şeyi sifariş verir?
      Kim buradakılardan «on dəqiqəyə çatıram» deyəndə hələ yataqdadır?
      Buradakılardan kim yeddi nəfərlik sirri yeddi dəqiqəyə yayar?
      Bu otaqda kim borcunu unudur, sən unutmursan? Rəqəmi də de.
      Buradakılardan kim film boyu «bu kimdir, indi nə olacaq?» deyə soruşur?
      Kim buradakılardan qorxulu filmə baxanda əslində yastığa baxır?
      Hansınız selfi çəkəndə ən çox vaxt itirir? Barmaqla göstər.
      Buradakılardan kimi toyda sağlıq deməyə buraxmaq təhlükəlidir?
      Kim buradakılardan pişiklə danışır və cavab gözləyir?
      Buradakılardan kiminlə mebel yığsan, axırda üç vint artıq qalar və dost azalar?
      Səni on manata hansı biabırçı işə razı salmaq olar? Bəs yüz manata?
      Bir ay yalnız soğan yeyirsən, yoxsa bir ay yalnız pıçıltı ilə danışırsan?
      Hər dəfə güləndə at kimi kişnəyirsən, yoxsa hər asqıranda bir addım geri tullanırsan?
      Ayaqlarının yerinə əl, yoxsa əllərinin yerinə ayaq? Kababı necə yeyəcəksən?
      Ömürlük toy musiqisi ilə yeriyirsən, yoxsa ömürlük xoruz səsi ilə danışırsan?
      Hamı fikrini eşitsin, yoxsa hamı axtarış tarixçəni görsün? Niyə belə tez seçdin?
      Qaynanan ilə bir ay kosmosda, yoxsa bir həftə liftdə? Hələ yoxdursa, xəyal et.
      Bütün paltarların bir ölçü kiçik, yoxsa bütün ayaqqabıların iki ölçü böyük?
      Hər gün saat üçdə hönkür-hönkür ağlayırsan, yoxsa hər iclasda qəhqəhə çəkirsən?
      Barmaqların kolbasa, yoxsa saçın makaron? Hansını birinci yeyərdin?
      Bir günlük prezident olsan, ilk hansı axmaq qanunu verərdin?
      Sənin adına küçə versələr, o küçədə nə satılardı?
      Muzeydə mumdan heykəlin olsa, hansı pozada dayanardı? Göstər.
      Yadplanetlilər səni aparsa, neçə saatdan sonra geri qaytararlar və niyə?
      Sənin üçün hazırlanan təlimatın birinci bəndi nə olardı: «Diqqət!..»
      Qulluqçu robotun olsa, onun ilk istefa səbəbi nə olardı?
      Oğru evinə girsə, onu ən çox nə məyus edərdi?
      Telefonun danışa bilsəydi, sənin haqqında polisə nə deyərdi?
      Yastığın kitab yazsaydı, adı nə olardı?
      Soyuducun səni müzakirəyə çağırsa, ilk şikayəti nə olardı?
      Corabların həmkarlar ittifaqı qursa, səndən nə tələb edərdilər?
      Səni sirkə götürsələr, hansı nömrə ilə çıxış edərdin?
      Bir kəlmə ilə hamını evdən qova bilsən, o kəlmə nə olardı?
      Gələcəkdən gələn nəvən səndən nə üçün hesab istəyər?
      Sənin qəbul etdiyin qonaqlıqda qonaqlar neçənci dəqiqədə pizza sifariş verər?
      Yarışma olsa, hansı mənasız işdə dünya çempionu olardın?
      Sənin haqqında lətifə danışılsa, o nə ilə başlayar? İndi uydur.
      İtmiş adam elanında özünü necə təsvir edərdin?
      Bir heyvanın ağlını götürə bilsən, hansını alardın və kimə bağışlayardın?
      Sənin gülüşünü bir əşyanın səsi ilə müqayisə et. Hamı razıdırmı?
      Zalım padşah olsan, soğan doğrayanda ağlayanlara nə cəza verərdin?
      Növbəti həyatda hansı mətbəx əşyası olmaq istərdin? Səbəbini ciddi üzlə de.
      Hansı süni təbəssümün var: şəkil üçün, müdir üçün, qaynana üçün? Üçünü də göstər.
      Qorxanda çıxardığın səsi indi çıxar. Yenə. Kim gülmədi?
      Sevdiyin adamı görəndə ağlın hara gedir, ayaqların hara gedir?
      Ən romantik cəhdin necə komediyaya çevrilib?
      İlk qazandığın pulu hansı mənasız şeyə xərcləmisən?
      Birinə «səni görən kimi tanıdım» deyib başqasını qucaqlamısan?
      Marşrutda «saxla!» deməyə utanıb neçə dayanacaq artıq getmisən?
      Uşaqlıqda hansı həşəratı ev heyvanı kimi saxlamısan? Adı nə idi?
      Nənən səni qonşuya necə tərifləyir, əslində isə necəsən?
      Kiminsə evində ayaqqabını çıxaranda corabındakı deşiyi necə gizlətmisən?
      Çörək almağa gedib çörəkdən başqa hər şey alıb gəlmisən?
      Mikrodalğalı sobanı bitməyə bir saniyə qalmış dayandırırsan? Özünü qəhrəman sayırsan?
      Hansı yemək şəklini paylaşmısan, amma özün bişirməmisən?
      Ən son hansı mövzuda balaca uşaqla ciddi-ciddi mübahisə etmisən?
      Bağlamanı açanda təlimatı atıb sonra zibildən çıxarmısan?
      Bir dəfə də olsa «kamera açıq imiş» faciəsi yaşamısan? Nə görünürdü?
      Mikrofonun açıq qaldığını biləndə artıq nə demişdin?
      Səni ciddi adam sanıb ən çox kim aldanıb?
      Özündən razı olduğun, amma heç kimin fikir vermədiyi istedadın hansıdır?
      Kiminsə yazdığı uzun mesaja yalnız «ok» yazıb rahat yatmısan?
      Qonaqlıqda düşmüş tikəni ayağınla divanın altına itələmisən?
      Hansı dadsız şeyi «sağlamdır» deyə özünə sevdirməyə çalışmısan?
      İndiyə qədər eşitdiyin ən pis iltifat nə olub?
      Ən son nə vaxt boş yerə gülüb səbəbini deyə bilməmisən?
      {o} ilə boş adaya düşsən, üçüncü gün aranızda nə baş verər?
      {o} haqqında ilk fikrin nə olub? İndi dəyişibmi, yoxsa pisləşib?
      {o} üçün evlilik elanı yaz: üç üstün cəhət, bir gizli qüsur.
      {o} sənin həkimin olsa, birinci sualın nə olardı?
      {o} hansı heyvana oxşayır? Sübut da gətir.
      {o} məşhur olsa, jurnalistlərə hansı sirrini satardın? Əslini demə, uydur.
      {o} ilə yerini bir günlük dəyişsən, axşama nə sağ qalmazdı?
      {o} sənə min manat borclu qalsa, geri almaq planın nə olardı?
      {o} prezident olsa, ölkədə birinci nə bahalaşar?
      {o} səni kinoya aparsa, hansı filmin yarısında yatar?
      {o} haqqında film çəkilsə, janrı nə olardı və axırda kim sağ qalardı?
      {o} restoran açsa, menyuda nə olardı və sən ora girərdinmi?
      {o} ilə uzun yola çıxsan, neçənci kilometrdə maşından düşərdin?
      {o} gizli agent olsa, onu nə ələ verər?
      {o} sənin müəllimin olsa, dərsdən necə qaçardın?
      {o} üçün hansı yeni vəzifə uydurardın ki, həm vacib səslənsin, həm heç nə etməsin?
      {o} səhər yuxudan necə durur? Bilmirsənsə də, göstər.
      {o} ilə bank yarsan, sizi neçə dəqiqəyə tutarlar və kimin ucbatından?
      {o} üçün ən uyğun mahnı hansıdır? Bir sətir oxu.
      {o} telefonunu unudub getsə, birinci hansı şəkli çəkib ona saxlayardın?
      {o} nağıl qəhrəmanı olsa: şahzadə, div, yoxsa danışan eşşək? İzah et.
      {o} sənə hansı hədiyyəni versə, dostluğunuz bitər?
      {o} və sən ata-ana olsanız, uşaq kimdən qaçar?
      {o} xəbərlərə düşsə, başlıq nə olardı?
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
      Rəqs edən zaman özünü necə təsəvvür edirsən, əslində necə görünürsən?
      Şəklini neçə filtrdən keçirəndən sonra «filtrsiz» yazmısan?
      Heç öz zarafatına hamıdan çox gülmüsənmi? Zarafatı danış.
      Hansı məktəb ləqəbini unutdurmağa çalışırsan?
      Buradakılardan kimin paroluna ən asan çatmaq olar? Nə olardı?
      Kiminsə pişiyi və ya iti səni daha çox sevsin deyə nə vermisən?
      Restoranda sifarişin səhv gələndə deyirsən, yoxsa sakitcə yeyirsən?
      Ən uzun neçə gün eyni şalvarı geyinmisən?
      Şəkil çəkiləndə qarnını içəri çəkirsənmi? İndi çək, görək.
      Sənə tapşırılan gülün və ya balığın axırı necə olub?
      Telefonla danışa-danışa telefonunu axtarmısanmı?
      Bir gün buradakı biri ilə yerini dəyişsən, kimi seçərdin və ilk nə edərdin?
      Hədiyyəni bəyənməyəndə üzün hansı şəkli alır? Göstər.
      Dostunun borcunu xatırlatmaq üçün hansı incə işarələri vermisən?
      Güzgüdə dişinin arasında göyərti görəndə neçə nəfərlə danışmış olmusan?
      Ən gülməli qorxudulduğun an hansıdır? Necə qışqırdın?
      Hansı məişət cihazı ilə mübahisə edirsən?
      Buradakılar bir ailə olsa, kim ata, kim ana, kim ərköyün uşaq olar?
      Kiminsə doğum gününü unudub necə vəziyyətdən çıxmısan?
      Uşaqlıqda pul yığıb aldığın ən faydasız şey nə olub?
      Yolda özünə baxmaq üçün hansı vitrinləri güzgü kimi işlətmisən?
      Sənə qanad versələr, ilk hara uçardın və hara qonardın?
      Ən çox kimin yanında özünü ağıllı göstərməyə çalışırsan?
      İngiliscə mahnını sözlərini bilmədən necə oxuyursan? Nümunə göstər.
      Dönərçi səni görəndə sifarişini soruşmadan hazırlayırmı?
      Hamamda su birdən soyuyanda hansı sözləri deyirsən? Senzura ilə.
      Dostların sənə qarşı birləşsə, birinci kim satılar?
      Şəhərdə neçə nəfərdən gizlənmək üçün yolun o biri tərəfinə keçmisən?
      Yastığının altında, yatağının yanında nə saxlayırsan?
      Heç manikenə «bağışlayın» demisənmi?
      Ən son hansı videoya baxa-baxa gecənin üçünü etmisən?
      Buradakılardan hansı reallıq şousuna düşsə, birinci gün evə qaytarılar?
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
      Tədbirdə yemək masasının yanında neçə dəqiqə «təsadüfən» durursan?
      Hansı yalanı elə çox demisən ki, artıq özün də inanırsan?
      Buradakılardan kimin toyunda ən çox rəqs edərsən, kiminkində yalnız yeyərsən?
      Cizgi filmi personajlarından hansına uşaqlıqda aşiq olmusan?
      Evdəki hansı iş üçün «bacarmıram» deyib canını qurtarırsan?
      Nə vaxtsa kimisə səhvən ana, ata və ya müəllim deyə çağırmısanmı?
      Hansı geyimini hamı atmaq istəyir, sən isə müdafiə edirsən?
      Çayı nəlbəkidən içəndə nə qədər səs çıxarırsan? Nümayiş etdir.
      Gülmək olmayan yerdə səni gülmək tutubmu? Harada idi?
      Buradakılardan kiminlə eyni evdə bir həftə qalsan, mühakiməlik olarsan?
      Özünə nə vaxt «mən dahiyəm» demisən və beş dəqiqə sonra peşman olmusan?
      Ən pis hədiyyəni kimdən almısan? Buradadırsa, gözünün içinə baxıb de.
      İş və ya dərs yerində özünü məşğul göstərmək üçün nə edirsən?
      Yemək bişirəndə ən böyük fəlakətin nə olub? Yanğınsöndürən gəldimi?
      Hansı bacarığın var ki, həyatda heç bir işə yaramır? Göstər.
      Pəncərədən qonşulara baxıb onlar haqqında nə nağıl uydurmusan?
      Kiminsə telefonundan özünə tərif mesajı yazmısanmı?
      Ayaqqabını hansı biabırçı vəziyyətdə çıxarmalı olmusan?
      Hansı oyunda uduzanda lövhəni dağıtmısan?
      Buradakılardan kimi yanına alıb yad planetə getsən, planet müharibə elan edər?
      Qulaqcığın batareyası bitəndə dinləyirmiş kimi davam etmisənmi?
      Heç mahnının sözlərini illərlə səhv oxumusanmı? Necə oxuyurdun?
      Səni kitab etsələr, arxa üzündə nə yazılardı?
      Ən böyük mübahisən hansı xırda şeyin üstündə olub?
      Həkimə gedəndə «idman edirəm» cavabın nə dərəcədə düzdür?
      Ən sürətli qaçdığın an nə vaxt olub və səni nə qovurdu?
      Yeni il və ya bayram gecəsi verdiyin sözlərdən hansını elə həmin həftə pozmusan?
      Sənə görə qonşular nəyə görə şikayət edib?
      Şəkil çəkdirəndə «hazırsan?» sualına neçə dəfə «bir dəqiqə» deyirsən?
      Uşaqlıqda hansı otu, boyanı və ya təbaşiri dadmısan?
      Paltaryuyan nəyini kiçildib, çəhrayı edib və ya udub?
      Hansı idman növündə yalnız geyimin peşəkardır?
      Buradakılardan kimə pul borc versən, onu bir daha görməzsən?
      Öz ad günündə «heç nə lazım deyil» deyib nə gözləmisən?
      Səhər güzgüyə baxanda ilk sözün nə olur?
      İndi bu otaqdan qaçmağın üçün bir bəhanə uydur. Biz inanaqmı?`),
    cesaret: s(`
      Bayramda qapıya papaq atan, amma papağı geri qaytarmayan evə düşən uşağı oyna.
      Gəlin çantası bağışlanan bəy ol: qiyməti gör, gülümsə, içindən ağla.
      Dostunun yeni saç düzümünü gör. Çox pisdir, amma o səndən cavab gözləyir.
      Uşaqlıq fotosu çəkdirən körpə ol, fotoqraf da buradakılardan biri olsun.
      Köhnə lift operatoru kimi hər mərtəbədə nə satıldığını elan et.
      Danışan tərəzi ol: üstünə çıxan hər kəsə nəzakətli yalan de.
      Səhər saat altıda matkapla divar deşən qonşunu və oyanan binanı göstər.
      Yemək çəkilişinə başlayan bloger ol: hamı acdır, sən isə hələ işıq axtarırsan.
      Videozəngdə ekranı donan adam ol: ən çirkin üzündə qal, səsin isə gəlsin.
      Pulsuz dequstasiyadan üçüncü dəfə keçib özünü tanınmaz edən adamı göstər.
      Qarajda «iki dəqiqəlik işdir» deyən ustanı və altı saat sonrasını göstər.
      Televizor qarşısında yatan, pultu alanda isə «baxıram!» deyib oyanan atanı oyna.
      Telefonda anana danışırmış kimi niyə evə gec qalacağını izah et. Ana çox əsəbidir.
      Taksiçi ol: sərnişini gəzdir, həm siyasətdən, həm bibinin oğlundan danış.
      Toyda pul səpən dayını oyna. Pul yerinə salfet də olar.
      Bazarda qarpız seç: dinlə, döy, qoxla və satıcı ilə küs.
      Zurnaçı ol, heç bir alət olmadan. Hamı bir dəqiqə oynasın.
      «Marşrutda saxla» deməyə utanan adamı oyna, səsin üçüncü dəfədə çıxsın.
      Ən uzaq əmioğlu kimi hamı ilə öpüşüb görüş, heç kimin adını xatırlama.
      Səhər yuxudan duran atanı göstər: öskürək, çay, xəbərlər.
      Meyxana de: qafiyən «soyuducu» olsun, qalanlar «hə, hə» desin.
      Plov dəmləyən nənə ol, qazmağa toxunanı danla.
      Qonşu qadın kimi pəncərədən bütün məhləyə xəbər yay.
      Toyda ən axırda hələ də oynayan adamı göstər: ayaqqabı əlində, qalstuk başında.
      Kabab manqalının yanında hamıya ağıl verən, amma heç nə etməyən dayını oyna.
      Qaynana kimi evə gir, barmağınla toz yoxla və hökmünü çıxar.
      Televizor pultunu itirən atanı oyna, sonda pult əlində çıxsın.
      Eşşək ol, amma çox ağıllı eşşək. Hamıya məsləhət ver, axırda anqır.
      Üzünə baxanda hamının güldüyü bir üz tap və 15 saniyə saxla.
      Üç dodaq bükməsi, iki göz qırpması və bir qaşla sevgini elan et.
      Burnunu tutub himn kimi təntənəli bir uşaq mahnısı oxu.
      Dişini göstərmədən gül, danış və kiməsə iltifat et.
      Hər iki əlini cibinə qoy və çiyinlərinlə ləzginka oyna.
      Oturduğun yerdə yalnız ayaqlarınla rəqs et, üzün pasport şəklindəki kimi ciddi qalsın.
      Bir dəqiqə yalnız qulağına çatan sözün son hecasını təkrarla.
      Növbən gələnə qədər hər gülənə barmaq silkələyib «ayıbdır!» de.
      Növbən gələnə qədər hər cümlənin sonuna «nənəm canı» əlavə et.
      Növbəti iki turda yalnız pıçıltı ilə danış, sanki yatan pələngin yanındasan.
      Növbən gələnə qədər stulda tərsinə otur və bunu normal say.
      Növbən gələnə qədər çayı, suyu iki əllə, kral qədəhi kimi iç.
      Bir tur boyunca səninlə danışana əvvəl hərbi salam ver.
      Sağ əlin sol əlini tanımır. Onları tanış et, sonra dava etsinlər.
      Dirsəklərinlə alqışla, dizlərinlə salam ver, başınla «hə» de, ağzınla «yox».
      Yerə uzanıb tavada qızaran sosiska kimi üç dəfə yuvarlan.
      Divanı batan gəmi say, özünü qurtar, əvvəlcə isə yeməyi.
      Qapını döy, içəri gir və «pizza sifariş vermişdiniz?» deyib pulunu tələb et.
      Yanındakının saçını hörən məşhur bərbər ol, toxunmadan, amma çox danışaraq.
      Yastığı körpə say: qazını çıxar, altını dəyiş, axırda ona bənzəyən adamı tap.
      Telefonsuz selfi çək: on poza, hərəsində başqa üz.
      Zəncirvari asqırıq tutan, axırda asqıra bilməyən adamı oyna.
      Qulağına milçək girən dirijor kimi orkestri idarə et.
      Maşında yatan sərnişini göstər: başın düşsün, qalxsın, axırda yad adamın çiynində qalsın.
      Diş həkimindən çıxmısan, ağzın keyləşib. Telefonla ciddi iş danışığı apar.
      Dar şalvarı geyinməyə çalışan adamı göstər. Şalvar qalib gəlsin.
      Qaynar çaydan ağzı yanan, amma bunu gizlədən adamı oyna. Gözlərin yaşarsın.
      Soğan doğrayan aşpaz ol və ağlaya-ağlaya sevgi hekayəni danış.
      Yuxuda danışan adam kimi buradakı birinin «sirrini» aç. Sirr uydurma olsun.
      Şaxtada donmuş toyuq ol: dimdiyin titrəsin, amma yenə qaqqılda.
      İki addım irəli, bir addım geri get və bunu yeni idman növü kimi təqdim et.
      Uşaq bağçasında tərbiyəçi ol, buradakılar isə yatmaq istəməyən uşaqlardır.
      Kosmosda mətbəx: uçan küftələri ağzınla tut.
      Dələduz falçı ol: kiminsə stəkanına bax və dəhşətli dərəcədə xırda bir bədbəxtlik de.
      Kök salmış kartof ol. Səni yerdən çıxarmaq istəyəndə müqavimət göstər.
      Çox acmış xoruz ol və ən yaxın adamın düyməsini dən bil.
      Yaş xalçada sürüşən, amma hamıya «bilərəkdən etdim» deyən adamı göstər.
      Məktəb müdiri kimi hamını divarın yanına düz və saqqız axtar.
      Aptekdə utandığın dərmanı pıçıltı ilə istə. Aptekçi isə qışqıraraq təkrarlasın.
      İclasda mədən quruldayan adamı oyna. Səsi öskürəklə gizlət.
      Səhv otağa girib çıxmağa utanan və iclasda sona qədər oturan adamı göstər.
      Rus dilini, ingiliscəni və türkcəni qarışdırıb turistə yol göstər.
      Növbən bitənə qədər çox ağıllı professor kimi danış, amma heç nə bilmə.
      Mübahisə et: sən həm ərsən, həm arvad, mövzu isə açıq qalan işıqdır.
      Uşağının bütün qiymətlərini əla bilən, birdən gündəliyi açan valideyni oyna.
      Dondurman yerə düşdü. Onunla vidalaşma mərasimi keçir.
      Ayağı keyimiş adam kimi dur, yeri və heç nə olmamış kimi davran.
      Mağaza bağlanır, sən isə qapıdasan. Satıcıya yalvar, onu inandır, axırda ağla.
      Məşhur aşpaz kimi görünməz omlet bişir. Tava alışsın.
      Ağzınla baraban, burnunla gitara, əlinlə sintezator ol: tək adamlıq qrup.
      Görünməz hündür daban geyin və daş döşəmədə yeri.
      Görünməz ata min, amma at tənbəldir. Onu razı sal.
      Pişik olduğunu yenicə öyrənmisən. Yaxınlarına xəbər ver.
      Xoruzla toyuğun ailə davasını oyna: xoruz səhər yenə gec banlayıb.
      Balıq ol: hər üç saniyədən bir hər şeyi unut və yenidən tanış ol.
      Kirpi ol və kimisə qucaqlamağa icazə istə.
      Dəvəquşu ol: qorxulu xəbər eşit və başını yastığın altına sox.
      Otağın o başına xərçəng kimi yan-yan get və kimsə yolu kəssə, qısqaclarını göstər.
      Tənbəl aslan ol: ov səndən on addım o yandadır, çağır ki, özü gəlsin.
      Arı ol: çiçək axtar, tapmayanda ən ətirli adamı seç.
      Leylək ol, bir ayaq üstündə dur və kiməsə körpə gətirdiyini xəbər ver.
      Ördək ailəsi qur: üç nəfər arxanca düz düzülsün, otağı gəzin.
      Yorğanını heç kimə verməyən ayı ol, kimsə səni oyatmağa çalışsın.
      Mumiya ol: oyan, sarğını it, sonra telefonuna şəbəkə axtar.
      Drakula diş həkiminə gəlib. İkisini də sən oyna.
      Kloun ol, amma bu gün heç əhvalın yoxdur. Buna baxmayaraq çıxış et.
      Pis dublyaj olunmuş filmi göstər: ağzın bir şey desin, səsin beş saniyə gec gəlsin.
      Türk serialında maşının altından çıxan qəhrəman ol: yaddaşını itirmisən, amma sevgini yox.
      Hind filmində on nəfəri bir yumruqla yıx, sonra mahnı oxu.
      Kovboy ol: silahın banandır, atın stul, düşmənin isə solundakı.
      Aksiyon qəhrəmanı kimi arxana baxmadan partlayışdan uzaqlaş, sonra ora qayıt, açar qalıb.
      Futbolçu müsahibəsi ver: «komanda oynadı, üç xal vacibdir», amma mövzu şorba olsun.
      Hakim ol və kiməsə çox gülməyə görə qırmızı vərəqə göstər. O etiraz etsin.
      Şahmat oynayan boksçu ol: gediş et, sonra rəqibi yumruqla hədələ.
      Üzgüçü ol, hovuz isə xalçadır. Bir hovuz üz və medalını al.
      Divanın qırağından tutan alpinist kimi evə son sözünü çatdır.
      Gimnast kimi üç gülünc hərəkət et, hamı barmaqla bal göstərsin.
      Uzaq məsafəyə tullanma: qaçış böyük, tullanış beş santimetr, sevinc isə dünya rekordu kimi.
      Kağız parçasını saqqal, bığ və ya qaş kimi istifadə edib vacib elan ver.
      Kiminsə eynəyini tax və yaşını artır. Eynək yoxdursa, barmaqlarından düzəlt.
      Qaşığı burnunda saxlamağa çalış. Düşəndə qaşığı danla.
      Bir əlinlə başını döyəclə, o birisi ilə qarnını dairəvi ov. Sonra əlləri dəyiş.
      Dizlərini bir-birinə yapışdır və otaqda gəz, arada məktubu poçta çatdır.
      Barmaqlarınla burnunun ucunu tutub on saniyə fil səsi çıxar, sonra düz yeri.
      Dilini çıxarıb Azərbaycanın üç şəhərinin adını de, qalanlar tapsın.
      Yanaqlarını şişirt və bu vəziyyətdə uşaqlıq xatirəni danış.
      Dodağınla və burnunla qələmi bığ kimi saxla və ciddi polis protokolu yaz.
      Gözlərini yumub öz portretini çək. Hamı şəkildəki adama ad qoysun.
      Sol əlinlə solundakının portretini çək və onu min dollara satmağa çalış.
      Ən uzun «alooo» rekordunu qır. Kimsə saniyəni saysın.
      Nəfəs almadan ən çox yemək adı say. Növbəti oyunçu rekordunu qırsın.
      Bir nəfəsə «Qara qayada qarğa qaqqıldayır» cümləsini neçə dəfə deyə bilərsən? Say.
      «Getdim gördüm bir dərədə iki kar, kor, kürkü yırtıq kirpi var» — üç dəfə, hər dəfə daha sürətlə de.
      Əlifbanın hər beş hərfindən sonra bir dəfə çömbəl. «J»-yə çatsan, istirahət et.
      Hamı bir ağızdan on saysın, sən isə onları çaşdırmağa çalış.
      Hamıya üç saniyə sıra ilə bax və kimin birinci güləcəyini tap.
      Otaqda gizlən, hamı on saniyə gözünü yumsun. Çox pis gizlənməlisən.
      Üç nəfərə eyni vaxtda xala, dayı və qaynana rolu ver, süfrə söhbətini idarə et.
      Hamını bir sıraya düz və canlı domino kimi yavaşca «yıx».
      Hamı ilə birlikdə stadion dalğası düzəlt. Alınmayana qədər dayanma.
      Qrup şəkli çəkin: hamı ən çirkin üzünü göstərsin, sən rejissorsan.
      Bu otaqda canlı futbol yayımı apar: top yoxdur, qapıçı isə divandadır.
      Hamıdan bir söz al və həmin sözlərlə çox acıqlı üzrxahlıq məktubu oxu.
      Dairə ilə nağıl qurun: hər kəs bir cümlə, sən isə hər dəfə «birdən toyuq gəldi» de.
      Yanındakı ilə yer dəyiş və iki dəqiqə onun kimi danış, otur, gül.
      Yanındakı sənə hansı səsi desə, onu telefon zəngi kimi üç dəfə çal.
      Solundakı üz ifadəsi göstərsin, sən onu iki dəfə şişirt, sonra sağındakı üç dəfə.
      Sağındakı ilə kürək-kürəyə söykənin, əl işlətmədən yerdən qalxmağa çalışın.
      Birisi sənin arxanda durub qollarını sənin qolların kimi işlətsin: sən tort bişirirsən.
      Buradakı üç nəfərin yerişini göstər, hamı kim olduğunu tapsın.
      Buradakı birinin telefonla danışığını təqlid et. O özünü tanıyana qədər davam et.
      İki əşyanı danışdır: qaşıq çəngələ elçi gəlib, bıçaq isə atadır.
      Ayaqqabını körpə pişik kimi əzizlə və ona sahib axtar.
      Boş stula ən sərt müsahibəni ver, sonra stulu işə götür.
      Soyuducunun qapısını aç və onun qarşısında «sən məni başa düşmürsən» səhnəsi oyna.
      Güzgüyə və ya telefonun ekranına baxıb özünə elə tərif de ki, özün də utanasan.
      Çayın istidir, vaxtın yoxdur, söhbət isə vacibdir. Üçünü də eyni anda göstər.
      Xəyali yağışda oyna, birdən dayansın, sən isə çətiri indi tap.
      Yeni telefonunu yerə saldın. Ekranı çevirib baxmazdan əvvəlki on saniyəni göstər.
      Lift dayanıb, içəridə tək sən və asqırmaq üzrə olan görünməz bir dayı. Oyna.
      Qonaqlıqda kürsüyə gizli saqqız yapışdırmısan, indi ev sahibi ora əyləşir.
      Bağ evində ağcaqanadla gecə döyüşünü göstər. Yeganə silahın corabdır.
      Pəhriz saxlayan adamın gecə mətbəxə getməsini cinayət filmi kimi oyna.
      Bərbər saçını korlayıb, soruşur: «Bəyəndin?» Üzün bir şey desin, dilin başqa.
      Hamı «hə» desə, üç dəfə yerində fırlan. Hamı «yox» desə, beş dəfə fırlan.
      Hamıya qoşulub gülmə: 20 saniyə hamı gülsün, sən isə hesabat oxuyurmuş kimi dur.
      {o} üçün təntənəli ad günü tostu de. Ad günü olmasa da, hamı alqışlasın.
      {o} ilə tango oyna. Musiqini qalanlar ağızları ilə çalsın.
      {o} kimi otur, danış və gül. Özü qiymət versin.
      {o} haqqında gizli kamera reportajı çək: pıçılda, gizlən, sonda tutul.
      {o} üçün sevgi serenadası oxu, amma sözləri yalnız yemək adları olsun.
      {o} ilə bir-birinizin gözünə baxın. Birinci gülən hamıya su gətirsin.
      {o} ilə pıçıltı ilə mübahisə edin: mövzu axırıncı küftədir.
      {o} kral olsun, sən təlxək: otuz saniyəyə onu güldür.
      {o} haqqında üç cümləlik nağıl uydur, axırda o, balqabağa çevrilsin.
      {o} üçün reklam çək: «Yeni! Endirimdə! Batareyası daxildir!»
      {o} ilə tarixi barışıq səhnəsi oyna: iyirmi ildir küsülüsünüz, səbəb isə qaşıqdır.
      {o} sənə bir heyvan desin, sən onun kimi otağı gəz.
      {o} ilə əl-ələ tutub iki pinqvin kimi mətbəxə gedib qayıdın.
      {o} üçün gizli əlləşmə uydur: ən azı beş hərəkət olsun, birlikdə göstərin.
      {o} ilə eyni anda danışıb eyni cümləni deməyə çalışın. Üç cəhdiniz var.
      {o} haqqında rep de: dörd sətir, sonuncu söz «xiyar» olsun.
      {o} sənin uşağındır, konsertə çıxır. Zaldan ağlaya-ağlaya fəxr et.
      {o} üçün görünməz paltar tik: ölçünü götür, geyindir və podiuma çıxar.
      {o} ilə saat əqrəbi olun: hamı bir vaxt desin, siz onu göstərin.
      {o} heykəldir, sən göyərçin. Meydandakı günü göstərin.
      {o} ilə əllərinizi tutmadan stulda oturub «maşın» sürün, döngədə birlikdə əyilin.
      {o} üçün alqış yığ: hamını ayağa qaldır və səbəbini sonra uydur.
      {o} nə desə, on saniyə ərzində «bəli, kapitan!» deyib yerinə yetir. Əmrlər ağıllı olsun.
      {o} ilə yavaşıdılmış yastıq döyüşü keçirin. Zərbə yox, üz ifadəsi vacibdir.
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
      Donmuş heykəl ol, qalanlar pozanı seçib üstünə gülməli ad qoysun.
      Əlifbanı sondan əvvələ say, hər səhvdə bir dəfə hoppan.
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
      Məşhur bir filmin adını üzünlə və səslə göstər, amma söz işlətmə.
      Dəvə karvanını səhrada apar, birdən dondurma satan görünsün.
      Mikrofonsuz stendap et: mövzu «mənim corablarım».
      Qaşlarınla rəqs elə, bədənin tərpənməsin.
      Televiktorina aparıcısı ol və buradakı birinə absurd bir milyonluq sual ver.
      Növbəti iki turda hər danışandan əvvəl «diqqət, diqqət!» de.
      Elə əsnə ki, ən azı bir nəfər də əsnəsin.
      Köhnə traktoru işə sal: üç cəhd alınmasın, dördüncüdə getsin.
      Kiminsə saçında görünməz böcək tap və onu xilas et.
      Üzünü mümkün qədər çox büz və bu üzlə hamıya «gözəl gün» arzula.
      Bir dəqiqə ərzində oturan hər kəsə yeni ad və peşə ver.
      Zürafə ol: hündür ağacdan yarpaq ye, sonra yerdəki sudan içməyə çalış.
      Kral kimi taxtına əyləş və üç gülünc fərman ver, hamı əməl etsin.
      Marafonun son yüz metrini qaç, finişdə lentin yerinə ipə ilişən paltar olsun.
      Yanındakının diktoru ol: o ağzını açsın, sən onun yerinə danış.
      Telefonunun səsli köməkçisi ol və bütün suallara səhv cavab ver.
      Qutudan çıxan yaylı təlxək ol, kimsə səni qutuya qaytarsın.
      Zombinin səhər növbəsinə işə getməsini göstər.
      Eskalatora ilk dəfə minən və düşməyə ürək etməyən adamı oyna.
      Şaxta baba kimi hər kəsə görünməz hədiyyə ver, içində nə olduğunu de.
      Milyarder kimi buradakılardan bir qəpik istə və niyə lazım olduğunu izah et.
      Otaqdakı bir əşyaya «ad günün mübarək» mahnısını oxu.
      On saniyədə on heyvan adı de, hər birinin səsi ilə.
      Boulinq oyna: görünməz topu at, qalan oyunçular isə yıxılan fiqurlar olsun.
      Peşəkar masajçı kimi yastığa masaj et və onun dərdlərini dinlə.
      Fil ol, siçandan qorx və stulun arxasında gizlənməyə çalış.
      Telefon satıcısı kimi köhnə bir qaşığın yeni modelini təqdim et.
      Gözəllik yarışmasında qalib ol: ağla, tacını düzəlt və dünya sülhü dilə.
      Barmağını qapıya sıxıb söyməmək üçün özünü saxlayan adamı göstər.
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
      Özünü it sərgisində ən cins it kimi təqdim et, bir nəfər də sahibin olsun.
      Dəniz ulduzu kimi divara yapış və oradan söhbətə qatıl.
      Bir cümləlik dedi-qodunu solundakına pıçılda, dairə boyu gəlsin, sonuncu ucadan desin.
      Hamı musiqi aləti olsun, sən isə dirijor. Bir dəqiqəlik simfoniya ifa edin.
      Kofe içməmiş müəllim kimi dərsə başla, mövzu «niyə stul stuldur».
      Uzun yolda «çatdıq?» deyən uşaq və səbri tükənən sürücünü təkbaşına oyna.
      Növbən gələnə qədər ən yaxın adamın katibi ol: ona hər zəngi elan et.
      Yanındakına görünməz qrim et və nəticəni hamıya təqdim et.
      Tərs dayan və arxanla danış: başını yox, kürəyini jestlərlə tərpət.
      Otaqdakı ən kiçik əşyanı tap və onu muzeyə satmağa çalış.
      Çiyninlə qulağını tutmağa cəhd et, 15 saniyə vaxtın var.
      Tapşırığı eşitməyən qoca kimi davran: hər sözü səhv eşit.
      Toyuq, inək və eşşəkdən ibarət xorun hər üç səsini növbə ilə oxu.
      Bir oyunçunu seç, ona məktub diktə et: «Hörmətli soyuducu…»
      Görünməz tortu kəs, payla və özünə ən böyük tikəni saxladığını gizlət.
      Yastıqdan körpə düzəlt, onu yatır və kim səs salsa, «şşş» de.
      Hamıya bir sirr açacağını de, 20 saniyə gərginlik yarat və mənasız bir şey söylə.
      Avtomobil siqnalizasiyasının bütün səslərini ardıcıl çıxar.
      Dairə vur və hər kəsə fərqli salamlaşma göstər, heç biri təkrar olmasın.
      Kağız təyyarə düzəlt, uçur və qəzanın səbəbini araşdır.
      Bir ayaq üstündə dur və bu vəziyyətdə sevgi serialından səhnə oyna.
      Qapının arxasına keç və içəri elə daxil ol ki, hamı alqışlasın.
      Musiqi qoyun: o dayananda donmalısan, tərpənsən, bir də başla.
      Görünməz piano daşıyan iki nəfərdən biri ol, ikincisini özün seç.
      Hər oyunçu üçün bir meyvə seç və niyə məhz o olduğunu izah et.
      Boş boşqabdan xəyali spagetti ye, sonuncu makaron bitməsin.
      Yuxudan təzə duran ayı ol, qış bitib, amma sən bunu qəbul etmirsən.
      Ofisdə stulun altından qəribə səs gəlir. Onu gizlətməyə çalış.
      Bir dəqiqə yalnız sualla danış. Təsdiq cümləsi işlətsən, yenidən başla.
      Hamının önündə özünə mükafat ver və «rəqiblərinə» təşəkkür et.
      Fotoqraf ol: iki nəfəri ən gülünc nişan şəklinə qur.
      Biri desin «ağac», sən ağac ol, sonra külək, payız və dələ gəlsin.
      Yanındakının ayağını qucaqlayıb «getmə!» səhnəsi oyna, o isə çörək almağa gedir.
      Dilini burnuna çatdırmağa çalış, hamı sənə azarkeşlik etsin.
      Kassada növbəsiz keçmək istəyənlə növbədəkiləri təkbaşına canlandır.
      Gözlərini yum, yerində beş addım at və harada olduğunu tap.
      Dünən aldığın diplomu göstərirmiş kimi peçenye və ya salfetlə fəxr et.
      Hər kəsin saatını soruş və «işə gecikdim» deyib otaqda qaç.
      Bir nəfər səni pultla idarə etsin: səs, sürət, geri və pauza düymələri var.
      Nağıldakı sehrli güzgü ol və sual verən hər kəsə acı həqiqəti gülməli de.
      Hamıdan bir hərf al və onlardan yeni söz uydurub mənasını izah et.
      Barmaq boyda balıq tutmusan. Bunu balina tutmuş kimi danış.
      Qonşudan top istəyən uşaqları və əsəbi qonşunu iki səslə oyna.
      Ciddi xəbər aparıcısı kimi son yediyin yeməyi elan et, birdən asqır.
      Səni gülməli bir şeylə sığortalatmaq istəyən agent ol və müqavilə bağla.`)
  };
  g.CESARET_METN = (t, adlar = []) => { const ad = adlar[Math.floor(Math.random() * adlar.length)]; return t.replace(/\{o\}/g, (x, i) => ad || (i ? 'yanındakı' : 'Yanındakı')); };
})(typeof window !== 'undefined' ? window : globalThis);
