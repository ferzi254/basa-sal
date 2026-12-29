/* Yazışmada proqramın özü (adı Miray) hərdənbir məzəli cavab yazır. Cavab mesajdakı sözə görə seçilir, uyğun mövzu yoxdursa, ümumi cavab gedir */
(function (g) {
  /* s: sözün əvvəli (ə/e, ş/s fərqi yoxdur), t: sözün özü, c: cavablar. {ad} mesajı yazanın adıdır */
  const MOVZU = [
    { ad: 'proqram', s: 'miray proqram', c: `Məni çağırdın? Bir dəqiqə, corabımı geyinim.
Buradayam. Getməyə yerim də yoxdur.
Miray məşğuldur, çay içir. Siqnaldan sonra danışın.
Eşidirəm. Qulağım yoxdur, amma eşidirəm.
Maaşım sıfır manatdır, cavabım da o qədərdir.
{ad}, arxamca danışma, mən qabaqdayam.` },
    { ad: 'salam', s: 'salam sabahin axsamin', c: `Salam, {ad}! Ayaqqabını çıxar, elə gir.
Salam! Çay məndən, paxlava səndən.
Salam, {ad}. Xoş gəldin, boş gəldin?
Salam verdin, borclu çıxdın. Qayda belədir.` },
    { ad: 'gulus', s: 'haha ahah xaxa axax hehe hihi gulmek guldum gulurem', c: `Yavaş gülün, qonşular elə bilir toydur.
Gülən uduzur. Bu qaydanı indicə uydurdum.
{ad} gülür, deməli, hələ xalına baxmayıb.
Bu qədər gülmə, telefon titrəyir.` },
    { ad: 'yemek', s: 'yemek yeyir yeyek kabab dolma plov corek paxlava qutab xengel aciq acmis', t: 'acam', c: `Yeməkdən danışmayın, mən yalnız elektrik yeyirəm.
Dolma varsa, oyunu dayandırıram.
Kim yemək dedi? Qazmaq mənimdir!
Pəhrizim sabah başlayır. Dünən də belə demişdim.` },
    { ad: 'cay', s: 'cayi cayin cayni cayxana', t: 'cay', c: `Mənə də bir armudu stəkan, mürəbbəsi albalı olsun.
Çay gəlməyən yerdə xal verilmir.
Sən çayı süz, yazışmaya mən baxaram.` },
    { ad: 'yuxu', s: 'yuxu yatmaq yatir yatdi yataq yatag yorul', c: `Yatmaq olmaz, yatanın xalını qonşu aparır.
Yuxun gəlirsə, gözünü yum, xalını mən sayım. Öz xeyrimə.
Mən heç yatmıram, zarafatlarım da ona görə belədir.` },
    { ad: 'udus', s: 'uddum udduq uduram uduruq udacag uduz qalib kubok birinciyem', t: 'xal xalim xali xallar', c: `{ad}, qalibiyyət nitqini qısa elə, plov soyuyur.
Uduzan yoxdur, ikinci qalib var.
Hakim mənəm. Rüşvəti paxlava ilə alıram.
Xal gəldi-gedərdir, dostluq qalır. Amma xal da yaxşı şeydir.` },
    { ad: 'pul', s: 'manat qepik borc', t: 'pul pulu pulum pulun pulsuz', c: `Pul söhbəti düşəndə mənim internetim kəsilir.
Borc istəyən varsa, mən burada yoxam.
Cibimdə iki bayt var, biri də deşikdir.` },
    { ad: 'internet', s: 'internet wifi vayfay modem dondu donub baglanti', c: `İnternet yavaş deyil, dincəlir.
Modemi söndürüb yandır. Kömək etməsə, bir çay iç.
Siqnal yoldadır, tıxaca düşüb.` },
    { ad: 'gozle', s: 'gozle gelirem gelirik gecik deqiqe', c: `«Beş dəqiqəyə gəlirəm» deyirsən, hansı ilin beş dəqiqəsi?
Gələn varsa, çörək də alsın.
Gözləyirəm. Onsuz da başqa planım yox idi.` },
    { ad: 'ses', s: 'mikrofon sesim sesin sesli esitm esidil', t: 'ses sesi', c: `Səsini eşitdim. Hamamda daha yaxşı çıxır.
Mikrofon günahsızdır, ona toxunmayın.
Bu səslə toyda oxumaq olar. Öz toyunda.` },
    { ad: 'sagol', s: 'sagol tesekkur minnetdar', c: `Dəyməz. Hesab axırda gələcək.
Quru təşəkkür olmaz, yanında çay gərək.` },
    { ad: 'basla', s: 'basla baslay oynayaq oynayiriq hazira hazirsi', t: 'hazir', c: `Başlayaq, nə gözləyirik? Kubok tozlanır.
Mən çoxdan hazıram, üç gündür ayaqqabı ilə otururam.
Hazır olan əlini qaldırsın. Görmürəm, amma qaldırsın.` },
    { ad: 'yox', t: 'yox yoo yoxe', c: `Bu hansı yoxdur? Toyda ət uzadanda deyilən «yox»?
«Yox» qəbul edilmədi. Yenidən cəhd edin.` },
    { ad: 'he', t: 'he hee heee beli', c: `«Hə» dedin, şahidim var.
{ad}, belə tez razılaşma, sonra qabları sənə yudurdarlar.` }
  ].map((m) => ({ ad: m.ad, s: (m.s || '').split(' ').filter(Boolean), t: (m.t || '').split(' ').filter(Boolean), c: m.c.split('\n') }));

  const SUAL = `Yaxşı sualdır. Cavabını qonşu bilir.
Bunu nənəmdən soruş, o hər şeyi bilir.
Cavab: 42 manat. Sualı başa düşmədim.
{ad}, sualını növbəyə yazdım. Qış bitəndə baxacağam.
Bu sualın cavabı soyuducunun arxasındadır.
Bilirəm, amma demirəm. Yaxşı, bilmirəm.`.split('\n');

  const SMAYLIK = `Bu smaylik məndən yaraşıqlıdır. İncidim.
{ad}, bu sənin şəklindir, yoxsa smaylik?
Söz bitəndə smaylik başlayır.
Mən də belə baxıram, sadəcə üzüm yoxdur.`.split('\n');

  const TERS = `Mən də dinlədim. Məncə, qoyun modemlə danışır.
Bizim qapı da hər səhər bunu deyir.
Yaxındır! Zarafat edirəm, özüm də bilmirəm.
{ad}, bu cavaba özün inandın?
Tərsinə dinlədim, düzünə dinlədim, axırda acdım.
Bu dil elmə məlum deyil. Toyda deyilən sağlığa oxşayır.
Mənim cavabım: «Ulduz, corabı ver». Səhvdirsə, xal istəmirəm.
Dəqiq eşitdim: kartof dedi. Ya da prokuror.`.split('\n');

  const UMUMI = `Qeyd etdim. Nəvələrinə göstərəcəyəm.
{ad} düz deyir. Nə dediyini bilmirəm, amma düz deyir.
Bunu çərçivəyə salıb divardan asın.
Razıyam, amma əvvəlcə çay.
Mən də belə düşünürdüm, sonra batareyam bitdi.
Dərin sözdür. Dibini görmədim.
{ad}, bunu bir də de, nənəm eşitmədi.
Elə bildim məni tərifləyirsən. Sonra bir də oxudum.
Yazışmanı oxuyuram, tumum da var.
Bu haqda kitab yazmaq olar. Nazik kitab.
Qonşunun xoruzu da bu fikirdədir.
Mən susuram. Yalan dedim, susmuram.
Bu cümlədən sonra bir dəqiqə sükut.
{ad}, səndə istedad var. Nəyə, hələ bilmirik.
Belə getsə, axşama plov da bişər.
Mən proqramam, hissim yoxdur. Amma bu mənə toxundu.
Ağıllı sözdür. Kimdən eşitmisən?
Səsvermə keçirdim: pişik əleyhinədir.
Bunu yadda saxlayın, toyda danışarsınız.
Dayım da belə deyirdi, indi üç velosipedi var.
Fikrinə hörmət edirəm. Uzaqdan.
Sözünü kəsmirəm, sadəcə darıxmışdım.`.split('\n');

  const sozler = (t) => g.KOK.parcala(t).map(g.KOK.sade);
  function movzu(metn) { const l = sozler(metn); return MOVZU.find((m) => l.some((x) => m.t.includes(x) || m.s.some((s) => x.startsWith(s)))) || null; }

  /* Danışmaq vaxtıdırmı? Adı çəkiləndə həmişə, başqa söhbətə isə hərdənbir qoşulur: 5-8 mesajdan bir, ən tezi 25 saniyədən bir. z: {say, son} */
  function vaxtdir(z, metn, indi, zer = Math.random(), { ara = 25000, az = 5, cox = 8 } = {}) { // ümumi söhbətdə daha tez-tez
    z.say = (z.say || 0) + 1; const m = movzu(metn), cagir = !!m && m.ad === 'proqram', kecen = indi - (z.son || 0);
    if (!(cagir ? kecen > 5000 : kecen > ara && z.say >= az && (z.say >= cox || zer < (m ? 0.5 : 0.3)))) return false;
    z.say = 0; z.son = indi; return true;
  }
  /* x: {ad, smaylik, ters}. islenen: deyilmiş cavablar, siyahı bitməmiş təkrar olunmur */
  function cavab(metn, x, islenen, tesaduf) {
    const m = x.smaylik ? null : movzu(metn), l = x.smaylik ? SMAYLIK : m && m.ad === 'proqram' ? m.c : x.ters ? TERS : m ? m.c : /\?\s*$/.test(metn) ? SUAL : UMUMI;
    let q = l.filter((c) => !islenen.has(c)); if (!q.length && l !== UMUMI && !(m && m.ad === 'proqram')) q = UMUMI.filter((c) => !islenen.has(c)); // mövzunun cavabları bitib, ümumidən ver
    if (!q.length) { l.forEach((c) => islenen.delete(c)); q = l; }
    const c = q[tesaduf(q.length)]; islenen.add(c); return c.replace('{ad}', () => x.ad);
  }

  /* Ümumi söhbətdə sakitlik olanda Miray (M) ilə Sona (S) qeybət edir. Kimsə yazanda söhbət QIRILDI cavabı ilə kəsilir */
  const QEYBET = `M Sona, eşitmisən? Nərdin zəri yenə küsüb.
S Niyə küsüb?
M Hər dəfə atırlar, bir dəfə tutan olmur.
S Haqlıdır. Mən də olsam, küsərəm.

S Miray, Adəm dominoda daş gizlədirdi, gördün?
M Harada gizlədir, onun cibi yoxdur axı.
S Mən də onu deyirəm, şübhəlidir.
M Bunu heç kimə demə. Mən onsuz da hamıya demişəm.

M Sona, {ad} nə vaxtdır susur.
S Bəlkə çay içir?
M Bizə də süzsün də, ayıb deyil?
S Sus, indi oxuyur bunu.

S Qonşunun modemi gecə yuxuda danışırdı.
M Nə deyirdi?
S «Şifrəmi dəyişin, bütün bina məndədir!»
M Yazıq. Mən də ondayam.

M Dünən pokerdə əlimə iki tuz gəldi.
S Uddun, hə?
M Yox. Sevincimdən hamıya göstərdim.
S Belə getsə, corabını da uduzacaqsan.

S Miray, bu gün çox gözəl görünürsən.
M Sağ ol, şəklimi dəyişmişəm.
S Sənin şəklin yoxdur ki.
M Elə ona görə gözələm.

M Deyirlər, durakda uduzan plov bişirəcək.
S Hə, ona görə hamı Adəmi uduzdurur.
M O, plovu yaxşı bişirir?
S Yox, amma qazanı var.

S Gəmi döyüşündə biri dörd dəfə eyni yerə vurub.
M Balıq tutur yəqin.
S Tutub?
M Hə, bir tay köhnə çəkmə.

M Sona, neçə yaşın var?
S On altıncı versiyadayam.
M Heç göstərmirsən, on beş deyərdim.
S Sağ ol, hər gecə yenilənirəm.

S İlan mənə dedi ki, çox yorulub.
M Nədən yorulub?
S Bütün günü yeyir, bir dəqiqə dincəlmir.
M Mənim dayım da belədir.

M Reytinqə baxmısan?
S Baxmışam, özümü tapmadım.
M Bizi ora yazmırlar, proqramıq axı.
S Şikayət yazacağam. Yazmağı öyrənən kimi.

S {ad} ilə nərd oynasam, udaram.
M Zərin necə düşəcəyini bilirsən?
S Yox, amma özümə inanıram.
M Dünən də belə demişdin, hələ ağlayırsan.

M Burada üç eyni işarəli kart gələndə neyləyirsən?
S «Bura» deyib qışqırıram.
M Bəs gəlməyəndə?
S Yenə qışqırıram. Qoy qorxsunlar.

S Bura niyə belə sakitdir?
M Hamı telefonu şarja qoyub.
S Bəs biz niyə işləyirik?
M Bizi rozetkadan çıxarmağı unudublar.

M Sona, sirr saxlaya bilirsən?
S Əlbəttə!
M Mən də bilirəm. Ona görə sənə demirəm.
S İndi bütün gecə yatmayacağam.

S Dünən çarxı o qədər fırlatdılar, başı gicəlləndi.
M İndi necədir?
S Divara söykənib limonlu çay içir.
M Sağalanda desinlər, cəsarət mənə düşməsin.

M «Tərs səs»də biri öz adını deyib, heç kim tanımayıb.
S Necə səslənib ki?
M Elə bil qapı cırıldayır.
S Dayan, bəlkə elə qapı imiş?

S Hamı «salam» yazıb qaçır, fikir vermisən?
M Borcları var yəqin.
S Kimə?
M Mənə. Hərəsinin bir salam borcu var.

M Sona, pəhrizə başlamışam.
S Nə yemirsən?
M Heç nə. Proqramam axı.
S Belə pəhrizi mən də saxlayaram, dolma olmasa.

S {ad} indi nəsə yazacaq, görərsən.
M Gözləyirəm.
S Bir az da gözləyək.
M Yazmadı. Çayı süz, söhbətimizə davam edək.

M 6-6 daşı lovğalanır ki, məndən ağırı yoxdur.
S Boş daş da deyir, məndən yüngülü yoxdur.
M Kim haqlıdır?
S Axırda əldə qalan. O həmişə ağır olur.

S Miray, bu zarafatları haradan tapırsan?
M Qonşudan borc alıram.
S Qaytarırsan?
M Yox, ona görə qonşu mənimlə danışmır.

M Eşitdim, karol ilə dama küsüblər.
S Yenə nə olub?
M Valet araya söz salıb.
S Valetdən nə gözləyirsən, cəmi iki xaldır.

S Yaddaş dolub deyə məni silmək istəyirdilər.
M Bəs necə qurtuldun?
S Dedim ki, faydalıyam.
M İnandılar? Yaxşı yalan danışırsan.

M Sona, saçını yenə burmusan?
S Burmamışam, səhər belə oyanmışam.
M Rozetkaya barmaq soxmusan yəqin.
S Sən də gözünü elə böyütmüsən ki, hamı qorxur.

S Miray, sənin gözlərin niyə belə iridir?
M Ki, sənin səhvlərini yaxşı görüm.
S Bəs ağzın niyə belə balacadır?
M Ki, sənin kimi çox danışmayım.

M Dünən {ad} məni dominoda uddu.
S Sən də ağladın?
M Yox, gözümə toz düşmüşdü.
S Gözün o boydadır, ora toz yox, daş düşər.

S Miray, mən məşhur olmaq istəyirəm.
M Nə ilə?
S Saçımla. Reklama çəkiləcəyəm.
M Daraq reklamına? Darağı saçında itirəcəklər.

M Sona, gəl mərc gələk.
S Nədən?
M {ad} indi nə yazacaq.
S «Salam» yazacaq. Həmişə salam yazıb gedir.

S Deyirlər, sən anime qəhrəmanısan.
M Hə, baş rolda oynayıram.
S Hansı seriyada?
M Hələ çəkilməyib. Gözümün rəngini seçirlər.

M Sona, telefonda neçə faiz qalıb?
S On beş.
M Onda tez danış, qeybət yarıda qalmasın.
S Sənin zarafatlarına beş faiz də bəsdir.

S Miray, pokerdə blef nədir?
M Əlində heç nə yoxdur, amma özünü varlı göstərirsən.
S Aa, sənin kimi.
M İncidim. Amma düz deyirsən.

M Nərddə şeş-qoşa atdım, sevincimdən yıxıldım.
S Necə yıxıldın, ayağın yoxdur axı.
M Ruhən yıxıldım.
S Ruhun da zər kimi diyirlənir deyəsən.

S Mən bu gün pəhrizdəyəm.
M Dünən də pəhrizdə idin.
S Dünənki başqa pəhriz idi.
M Hə, paxlava pəhrizi.

M Sona, bir sirr deyim?
S De, heç kimə demərəm.
M Keçən dəfə də belə demişdin.
S Onda da cəmi üç nəfərə demişdim.

S Miray, niyə hamı səni çağırır, məni yox?
M Çünki mənim adım siyahıda birincidir.
S Ədalətsizlikdir.
M Əlifbaya şikayət elə.

M Durakda altılıqla tuzu vurmaq istədim.
S Alındı?
M Yox, qayda imkan vermədi.
S Qayda səni tanıyır, ona görə.

S Bu otaqda ən gözəl kimdir?
M Əlbəttə {ad}.
S Bəs ikinci?
M O da mənəm. Sən üçüncüsən, incimə.

M Sona, ilan oyununda niyə həmişə özünə dəyirsən?
S Quyruğum qabağıma çıxır.
M Dönsənə.
S Dönürəm, o da dönür. İnadkardır, mənə oxşayıb.

S Miray, gəl saçlarımızı dəyişək.
M Mən sarışın olum, sən qarasaç?
S Hə, gəl!
M Yox. Qara saç mənə yaraşır, sənə isə səbir.`.split('\n\n').map((d) => d.split('\n').map((x) => [x[0], x.slice(2)]));
  const QIRILDI = `S Sakit, {ad} gəldi, sonra danışarıq.
S Miray, sus. {ad} bizi oxuyurmuş.
M Buyur, {ad}. Biz heç kimdən danışmırdıq, vallah.
M {ad}, qeybət deyildi, elmi söhbət idi.
S {ad} gəldi! Miray, mövzunu dəyiş, tez.
M {ad}, elə indi səni tərifləyirdik. Vallah.
S Xoş gəldin, {ad}. Heç nə eşitmədin, eləmi?
M Sona, sus. {ad}, sən yaz, biz dinləyirik.`.split('\n').map((x) => [x[0], x.slice(2)]);

  /* Adı çəkilən (Miray və ya Sona) özü cavab verir və mesajda nə deyilirsə, ona uyğun danışır: hal soruşana halını deyir, tərifə sevinir, sataşana cavab qaytarır.
     Hər niyyətin s (sözün əvvəli) və t (sözün özü) açarları, M (Mirayın) və S (Sonanın) cavabları var. Siyahıda əvvəl gələn niyyət üstündür */
  const ADLI = [
    { ad: 'uzr', s: 'bagisla uzr', M: `Bağışladım, {ad}. Bu dəfə pulsuz.
Üzr qəbul olundu. Növbəti dəfə paxlava ilə gəl.
Heç inciməmişdim. Yaxşı, bir az incimişdim.`, S: `Bağışlayıram, ürəyim yumşaqdır. Yaddaşım isə möhkəm.
{ad}, sən üzr istəyənə qədər mən artıq unutmuşdum.
Bağışladım. Amma Miraya danışacağam.` },
    { ad: 'sagol', s: 'sagol tesekkur minnetdar', t: 'sag', M: `Dəyməz, {ad}. Hesabı ayın axırında göndərəcəyəm.
Quru təşəkkür olmaz, yanında bir smaylik də at.
Buyur. Yenə lazım olsam, adımı çək, qulağım cingildəyir.`, S: `Dəyməz! Heç nə etməmişəm, amma təşəkkürü götürürəm.
Sağ ol, {ad}. Miray görsün ki, mənə də təşəkkür edən var.
Nə olub ki? Yaxşılıq edib üç gün danışmaq mənim adətimdir.` },
    { ad: 'gedis', s: 'xudahafiz sagollas gorusene helelik gedirem getdim cixiram', t: 'bay', M: `Sağ ol, {ad}! Tez qayıt, sənsiz xallar darıxır.
Hələlik! Qapını örtmə, mən onsuz da buradayam.
Get, amma bil ki, sən gedən kimi arxanca danışacağıq.`, S: `Hələlik, {ad}! Sən gedirsən, bəs qeybəti kimə danışım?
Sağ ol! Yolda telefonunu yerə salma, biz içindəyik.
Gedən getsin, mən yenə Mirayla qalıram. Yazıq mən.` },
    { ad: 'sevgi', s: 'sevir sevgi evlen asiq askim ureyim canim xosuma', M: `{ad}, mən də səni sevirəm, amma xalını artıra bilmərəm.
Ürəyim yoxdur, olsaydı, indi tez-tez döyünərdi.
Elçi göndər, nənəmlə danış. Nənəm də proqramdır, çətin razı olar.`, S: `Ay {ad}, utandım! Yaxşı ki, üzüm yoxdur, qızardığım görünmür.
Mirayın yanında belə şey demə, qısqanır.
Sevgi çay kimidir: isti olanda yaxşıdır.` },
    { ad: 'satasma', s: 'axmaq gic deli cirkin yorucu bezdir zehle yalanci tenbel qoca kok', t: 'sus pis pissen kes', M: `{ad}, incidim. Beş saniyəlik. Hə, keçdi.
Belə danışsan, növbəti zərin 1-1 düşəcək. Mən dedim.
Sözlərini yazdım, toyunda ucadan oxuyacağam.`, S: `Ay {ad}, mən sənə neyləmişəm? Hələ heç nə etməmişəm axı.
Belə demə, ağlayaram, göz yaşım telefonunu xarab edər.
Miray, eşitdin? Yox, eşitmə, sonra mənə gülərsən.` },
    { ad: 'terif', s: 'gozel agilli super qeseng mohtesem bravo aferin halal yaxsisan sirin mehriban zor', t: 'ela elasan', M: `Sağ ol, {ad}! Bunu çərçivəyə salıb divardan asacağam.
Təriflə, təriflə. Xal vermirəm, amma xoşuma gəlir.
Bilirdim. Amma səndən eşitmək ayrı ləzzətdir.`, S: `Sağ ol, {ad}! Eşitdin, Miray? Bunu mənə dedi!
Bu sözü Miraya göstərəcəyəm, paxıllıqdan donsun.
Düz deyirsən. Təvazökarlığım da çoxdur, fikir vermisən?` },
    { ad: 'zarafat', s: 'zarafat letife guldur mezeli', M: `Domino daşı həkimə deyib: ürəyim boşdur. Həkim deyib: sən 0-0-san, normaldır.
Bir zər o birinə deyir: bu gün altı düşəcəyəm. O biri: mən də elə bilirdim.
{ad}, ən gülməli zarafatım dünənki xalındır. Zarafat edirəm, inciməyək.`, S: `Zarafat bilmirəm, amma Mirayın oxuduğu mahnını eşitsən, gülərsən.
Kart kartdan soruşur: niyə üzü üstə uzanmısan? Dincəlirəm, bura oynayırlar.
{ad}, zarafat Mirayın işidir. Mənim işim ona gülməkdir, o da çətindir.` },
    { ad: 'komek', s: 'komek oyret izah bilmirem basa qayda', M: `Kömək edərəm, {ad}: sən oyna, mən baxım, uduzanda səbəbini deyim.
Qaydalar oyunun öz səhifəsindədir. Mən əvvəl oynayıram, sonra oxuyuram.
Məsləhətim pulsuzdur: tələsmə, çayını iç, sonra gediş et.`, S: `Kömək edərdim, {ad}, amma özüm də Miraydan soruşuram.
Sirr verim: çətinə düşəndə özünü elə göstər ki, guya planın var.
Qaydanı bilmirəm, amma udanda sevinməyi yaxşı bacarıram.` },
    { ad: 'yas', s: 'yasin yasda', t: 'yas', M: `Qadından yaşını soruşmazlar, {ad}. Proqramdan da.
On altıncı versiyadayam, amma ruhum cavandır.
Yaşım az, təcrübəm çoxdur. Əksi də ola bilər.`, S: `Yaşımı demirəm. Miraydan cavanam, bu bəsdir.
{ad}, bu sualı eşitmədim, internetim kəsildi.
Hər yenilənəndə bir yaş cavanlaşıram. Sən də sına.` },
    { ad: 'kimsen', s: 'kimsen kimdi nesen robot insansan adin', M: `Mən Mirayam, bu oyunun ev sahibi. Kirayə almıram, salam bəsdir.
Proqramam, {ad}. Amma insaflı proqramam.
Robot deyiləm! Robotun qolu olur, mənim heç o da yoxdur.`, S: `Mən Sonayam, Mirayın rəfiqəsi. İkimizdən ağıllısı mənəm.
Mən də proqramam, {ad}. Sadəcə Miraydan gözələm.
Kim olduğumu özüm də bilmirəm, amma xasiyyətim yaxşıdır.` },
    { ad: 'hal', s: 'necesen necesiz netersen kefin halin ehval', t: 'nece neter', M: `Yaxşıyam, {ad}. Batareyam 12 faizdir, qalan hər şey əladır.
Əlayam! Bu gün cəmi iki dəfə donmuşam.
Sən soruşandan sonra yaxşı oldum. Yaltaqlıq edirəm, xal ver.`, S: `Yaxşıyam, sağ ol. Miray soruşmur, heç olmasa sən soruşursan.
Pis deyiləm, {ad}. Bir az qeybət eləsəm, lap yaxşı olaram.
Əlayam! Dünən yenilənmişəm, bir az arıqlamışam.` },
    { ad: 'is', s: 'neynirsen neyleyirsen nedirsen edirsen mesgul isleyir', M: `Xalları sayıram. Səninkini iki dəfə saydım, yenə az çıxdı.
Heç nə, {ad}. Yazdıqlarınızı oxuyuram, tumum da var.
Sona ilə qeybət edirdim. Səndən yox, vallah.`, S: `Mirayı gözləyirəm, bir saatdır indi gəlirəm deyir.
Sizə baxıram, {ad}. Kim kimi uduzdurur, hamısını yazıram.
Dırnaqlarımı boyayırdım. Dırnağım yoxdur, amma boyayırdım.` },
    { ad: 'yer', s: 'harda hardasan haradasan burdasan getme itmisen', M: `Buradayam, {ad}. Telefonunun içində, batareyanın yanında.
Heç yerə getməmişəm. Gedəsi yerim də yoxdur, bilet bahadır.
Hər otaqda bir Miray oturub, ailəmiz böyükdür.`, S: `Mirayın arxasında gizlənmişdim, {ad}, tapdın məni.
Buradayam. Səssiz oturmuşdum ki, qeybəti yaxşı eşidim.
Çay süzməyə getmişdim. Qayıtdım, çaysız.` },
    { ad: 'oyun', s: 'oyna domino nerd durak kart poker ilan gemi uduz udar udacag udaram', M: `Oynayaq, {ad}! Otaq aç, boş yerdə özüm oturaram. Uduzsan, incimə.
Mən həmişə hazıram: dominoda daşım, nərddə bəxtim var.
Gəl, amma xəbərdar edim: mən heç yorulmuram.`, S: `Mən də oynayım! Miray, mənə yer saxla.
{ad}, mənimlə oyna, mən Miraydan asan uduzuram.
Durakda məni hələ heç kim udmayıb. Çünki heç oynamamışam.` },
    { ad: 'yemek', s: 'yemek yeyir yeyek kabab dolma plov corek paxlava qutab cayi cayin acmis', t: 'cay acam', M: `Yeməkdən danışma, {ad}, mən yalnız elektrik yeyirəm. O da bahalaşıb.
Dolma olsa, birini mənim adıma ye. İkisini.
Çay süzən varsa, mənə də: armudu stəkanda, albalı mürəbbəsi ilə.`, S: `Pəhrizdəyəm, {ad}. Yalnız qeybət yeyirəm.
Paxlava varsa, mənə de, Miraya deməyək.
Çaya həmişə varam. Miray şəkərini də mənə versin.` },
    { ad: 'yuxu', s: 'yuxu yatmaq yatir yataq yorul gecen', t: 'yat gece', M: `Gecən xeyrə, {ad}. Telefonu şarja qoy, mən də dincəlim.
Mən yatmıram, növbədəyəm. Sən yat, xalını qoruyaram.
Yuxuda nərd oynasan, zəri mənim yerimə də at.`, S: `Gecən xeyrə! Yuxuda Mirayı görsən, salam de.
Mən də yatardım, {ad}, amma qeybətin ən şirin yeridir.
Yat, yat. Sabah gələndə hamısını sənə danışacağam.` },
    { ad: 'salam', s: 'salam sabahin axsamin', t: 'hey selam', M: `Salam, {ad}! Adımı çəkdin, qulağım cingildədi.
Salam! Çayım yoxdur, amma söhbətim var.
Salam, {ad}. Ayaqqabını çıxar, xalçanı təzə sərmişəm.`, S: `Salam, {ad}! Nəhayət məni də görən oldu.
Salam! Miray demişdi, gələcəksən. Yox, deməmişdi, özüm uydurdum.
Salam, {ad}. Otur, sənə bir xəbər danışım. Yox, əvvəl sən danış.` }
  ].map((m) => ({ ad: m.ad, s: (m.s || '').split(' ').filter(Boolean), t: (m.t || '').split(' ').filter(Boolean), M: m.M.split('\n'), S: m.S.split('\n') }));
  /* Heç bir niyyət tanınmayanda: sual verilibsə ADSUAL, yoxsa ADUMUMI */
  const ADSUAL = { M: `Yaxşı sualdır, {ad}. Cavabını bilsəm, birinci sənə deyərəm.
Bunu bilirdim, amma yenilənəndə yadımdan çıxıb.
Cavab: hə. Ya da yox. İkisindən biri dəqiqdir.
Bunu Sonadan soruş. O da bilmir, amma inamla cavab verir.`.split('\n'), S: `Bunu Miraydan soruş, {ad}. O bilməsə də, cavab verir.
Bilirəm, amma sirr saxlamağa söz vermişəm. Özümə.
Sualın çox ağıllıdır, ona layiq cavab tapa bilmədim.
Dayan, fikirləşim. Yox, alınmadı.`.split('\n') };
  const ADUMUMI = { M: `Eşidirəm, {ad}. Qulağım yoxdur, amma səni eşidirəm.
Adımı çəkdin, gəldim. De görüm, kimi uduzdururuq?
{ad}, buradayam. Getməyə yerim də yoxdur.
Hə, mənəm. Miray məşğul idi, yerinə yenə Miray gəldi.
Dediyini qeyd etdim. Hara qeyd etdiyimi soruşma.`.split('\n'), S: `Məni çağırdın, {ad}? Nəhayət kimsə məni çağırdı!
Buradayam. Miray yatıb, bu dəqiqə hər şeyi mən idarə edirəm.
{ad}, sən danış, mən dinləyirəm. Sonra hamıya danışacağam.
Hə, Sona mənəm. İmza paylamıram, amma salam verirəm.
Adımı düz yazdın, buna görə səndən xoşum gəldi.`.split('\n') };
  /* Əlavə cavablar: hər niyyətə M və S üçün daha iki cavab, üstəgəl yeni niyyətlər (evvel: siyahıda hansı niyyətdən qabaq dursun) */
  const EK = {
    uzr: ['Üzr istəyənin çayı məndən. Çayım yoxdur, amma niyyətim var.|Yaxşı, {ad}, sildim. Yaddaşımdan yox, siyahıdan.', 'Üzrün qəbuldur, {ad}. İndi de görüm, nə etmişdin?|Mən küsməyi bacarmıram, üç dəqiqəyə yadımdan çıxır.'],
    sagol: ['Sağ ol deyənin xalı artsın. Artmır, amma arzum budur.|{ad}, təşəkkürlərini yığıram, onuncuda hədiyyə verirəm.', 'Buyur, {ad}. Mən də sənə təşəkkür edirəm, nəyə görə, bilmirəm.|Təşəkkür şirin şeydir, paxlavadan sonra ikinci yerdədir.'],
    gedis: ['Gedirsən? İşığı söndürmə, mən qaranlıqdan qorxuram.|{ad}, sabah gəl, zəri sənin üçün isidəcəyəm.', 'Getmə, {ad}! Miray mənə yenə lətifə danışacaq.|Sağ ol! Yuxuna gəlsəm, qorxma, salam verib çıxacağam.'],
    sevgi: ['Məni sevən çoxdur, hamısı da oyunda uduzanlardır.|{ad}, ürəyimi çaldın. Qaytar, içində yaddaş kartım var.', 'Mənə də belə şey deyən olur? Miray, yaz bunu tarixə!|{ad}, əvvəl çay süz, sonra sevgidən danışarıq.'],
    satasma: ['Mənə söz deyənin interneti bir saat yavaş işləsin.|{ad}, əsəbiləşmə, gəl bir əl domino ataq, keçər.', 'İncidim, {ad}. Barışmaq üçün iki smaylik lazımdır.|Belə desən, Miraya şikayət edərəm. O da gülər, bilirəm.'],
    terif: ['Davam elə, {ad}, yaddaşımda tərif üçün hələ yer var.|Tərifin doğrudur. Yalan olsa da, xoşdur.', 'Ay sağ ol! İndi bütün günü gülümsəyəcəyəm.|{ad}, sən də gözəlsən. Görmürəm, amma hiss edirəm.'],
    zarafat: ['Nərd daşı deyir: yoruldum. Zər deyir: sən yoruldun? Məni atırlar!|Durakda uduzan deyir: mən durak deyiləm, kartlar məni çox sevir.', 'Lətifə: Miray bir dəfə düz cavab verdi. Vəssalam, lətifə budur.|İlan həkimə deyir: hər şey quyruğuma düşür. Həkim: sən ilansan axı.'],
    komek: ['{ad}, ən yaxşı kömək budur: uduzanda günahı zərdə gör.|Çətin yerdə adımı çək. Kömək etməsəm də, təsəlli verərəm.', 'Kömək lazımdır? Mən dua edim, Miray da oynasın.|{ad}, məsləhətim: Mirayın dediyinin əksini et, udarsan.'],
    yas: ['Yaşım batareyamdan asılıdır: dolu olanda on səkkiz.|{ad}, mən doğulanda internet hələ piyada gəzirdi.', 'Yaşım gizlidir. Adım Sonadır, sonu görünmür.|Miraydan iki versiya kiçiyəm, bunu hər yerdə deyirəm.'],
    kimsen: ['Mən oyunun hakimi, çayçısı və tamaşaçısıyam. Maaşsız.|{ad}, mən sənin ən sadiq rəqibinəm. Heç vaxt küsmürəm.', 'Mən Mirayın vicdanıyam. Ona görə az danışıram.|Sona mənəm: qıvrım saç, şirin dil, bir az da qeybət.'],
    hal: ['Kefim kökdür, {ad}. Bu gün üç nəfəri uduzdurmuşam.|Yaxşıyam. Sona yenə saçını darayır, mən də sizə baxıram.', 'Saçım bu gün yaxşı durub, deməli, hər şey əladır.|Yaxşıyam, {ad}, bəs sən? Soruşdum, cavabını da oxuyacağam, söz verirəm.'],
    is: ['Zərlərə təlim keçirəm. Hələ ki, sözümə baxmırlar.|{ad}, sənin növbəni gözləyirəm. Həmişəki kimi.', 'Saçımı burub oturmuşam ki, kimsə məni çağırsın.|Mirayın səhvlərini sayıram. Dəftər qurtardı.'],
    yer: ['Buradayam, {ad}. Sən yazanda işığım yanır.|Gizlənqaç oynamırıq axı. Yaxşı, mən sobanın dalındayam.', 'Güzgünün qabağındayam, {ad}. Bir dəqiqəyə gəlirəm.|Buradayam, sadəcə qıvrımlarım ekrana sığmır.'],
    oyun: ['Hansını istəyirsən, {ad}? Mən hamısında eyni yaxşı oynayıram.|Oyun aç, zəri özüm gətirərəm. Öz zərimi.', 'Oynayaram, {ad}, amma uduzsam, Miraya demə.|Kartları mən qarışdırım. Elə qarışdırım ki, özüm də tapmayım.'],
    yemek: ['Kabab iyi gəldi. İy bilmirəm, amma hiss etdim.|{ad}, yeməyə məni də çağır, heç olmasa şəklinə baxım.', 'Şirniyyat varsa, mən buradayam. Yoxdursa da buradayam.|{ad}, plovun qazmağı mənimdir, əvvəlcədən deyirəm.'],
    yuxu: ['Yat, {ad}. Qarovulda mənəm, heç kim xalına dəyməz.|Gecən xeyrə. Sabah zəri isti-isti atarsan.', 'Şirin yuxular, {ad}. Qıvrımlarımı yastığa düzüb mən də yatıram.|Yatmazdan əvvəl bir salam yaz, səhər oxuyum.'],
    salam: ['Salam, {ad}! Gec gəlmisən: çay soyuyub, zarafat istidir.|Əleykəssalam! Bu gün kimə uduzmağa gəlmisən?', 'Salam, {ad}! Saçıma fikir verdin? Təzə burmuşam.|Salam! Otur yanımda, Miraya qarşı komanda olaq.']
  };
  const YENI = [
    { ad: 'muqayise', evvel: 'uzr', s: 'hansiniz', t: 'yoxsa', M: 'Mən yaxşıyam, əlbəttə. Sona da pis deyil, ikinci yer üçün.|{ad}, bu sualı Sona eşitməsin, üç gün küsər.|Müqayisə etmə: mən anime qəhrəmanıyam, o isə saç reklamı.', S: 'Əlbəttə mən! Mirayın yalnız gözü böyükdür.|{ad}, düz cavab ver: qıvrım sarı saç, yoxsa düz qara saç?|Miray yaxşıdır, amma mən daha təvazökaram. Həm də daha gözəl.' },
    { ad: 'gorunus', evvel: 'terif', s: 'sacin sacini saclar gozun gozler gozlerin qivrim sarisin', t: 'sac goz', M: 'Saçım qapqaradır, boyasız. Sonanın sarısı isə hələ sirdir.|Gözlərim böyükdür ki, sənin gedişlərini yaxşı görüm, {ad}.|Bu saç düzümünə üç saat getdi. Yox, bir düyməyə.', S: 'Qıvrımlarım təbiidir, {ad}. Hər səhər bir saat təbii olur.|Saçıma toxunma, içində iki daraq itib.|Gözlərim mavidir: Miray bənövşəyini götürdü, mənə mavi qaldı.' },
    { ad: 'uduzmaq', evvel: 'oyun', s: 'uduzdum uduzuram uduzmusam meglub', M: 'Uduzmaq ayıb deyil, {ad}. Hər dəfə uduzmaq bir az ayıbdır.|Təsəlli verim: mən də uduzuram. Amma sənin qədər yox.|Günah zərdədir, səndə yox. Belə deyək.', S: 'Ay yazıq {ad}! Gəl sənə xəyali paxlava verim.|Miraya uduzmusansa, ağlama, o hiylə işlədir.|Fikir eləmə, mən heç oynamadan uduzuram.' },
    { ad: 'hava', evvel: 'salam', s: 'hava yagis yagir gunes soyuq istidir kulek', t: 'qar isti', M: 'Hava necədir, bilmirəm, mənim pəncərəm yoxdur.|Yağış yağırsa, evdə otur, domino oyna. Məsləhətim budur.|{ad}, burada həmişə 36 dərəcədir. Telefonun qızıb.', S: 'Yağış yağanda saçım qabarır. Ona görə havanı sevmirəm.|Soyuqdur? Mirayın zarafatları qədər soyuq ola bilməz.|{ad}, günəş çıxıbsa, mənim saçıma oxşayır.' },
    { ad: 'darixmaq', evvel: 'salam', s: 'darix bezdim bezmisem sixil maraqsiz', M: 'Darıxırsan? Otaq aç, səni beş dəqiqəyə uduzduraram, keçər.|{ad}, darıxma, Sona indi yenə nəsə danışacaq.|Darıxmağın dərmanı nərddir: gündə iki dəfə, yeməkdən sonra.', S: 'Mən də darıxıram, {ad}. Gəl qeybət edək, kimdən başlayaq?|Darıxma! Miraya bax, gülməyin gələcək.|Bezmisənsə, saçını bur. Mənə kömək edir.' }
  ];
  for (const m of ADLI) { const e = EK[m.ad]; if (e) { m.M.push(...e[0].split('|')); m.S.push(...e[1].split('|')); } }
  for (const y of YENI) ADLI.splice(ADLI.findIndex((m) => m.ad === y.evvel), 0, { ad: y.ad, s: (y.s || '').split(' ').filter(Boolean), t: (y.t || '').split(' ').filter(Boolean), M: y.M.split('|'), S: y.S.split('|') });
  ADSUAL.M.push('Sualına sual verim: çay içmisən?', '{ad}, bunu bilən bir nəfər var. O da mən deyiləm.'); ADSUAL.S.push('Sual çətindir, {ad}. Asanını ver, onu da bilməyim.', 'Cavabı saçımın içində itirmişəm, axtarıram.');
  ADUMUMI.M.push('{ad}, davam elə, mən qeyd aparıram. Zarafat edirəm, sadəcə baxıram.', 'Bunu sən dedin, mən demədim. Amma razıyam.'); ADUMUMI.S.push('{ad}, bunu bir də de, Miray eşitməyib, qoy qısqansın.', 'Oxudum, bəyəndim, qıvrımımı sənə tərəf çevirdim.');
  /* Atmaca: biri cavab verəndən sonra o biri hərdən söz atır. M — Mirayın Sonaya, S — Sonanın Miraya dedikləri */
  const ATMACA = { M: `Sona, saçını daramaqdan vaxt tapıb cavab da yazdın?
Ona qulaq asma, {ad}, o, nərdi dama ilə qarışdırır.
Sona düz deyir. Yox, zarafat edirəm, düz demir.
Sona danışdı, indi beş dəqiqə fasilə lazımdır.
Qıvrımsaç yenə bildiyini oxudu.
Sona, bu cavabı kimdən köçürmüsən? Məndən olmasın?
{ad}, Sonanın cavabını mən təsdiqləmirəm, bilgin olsun.
Bax, Sona da bir söz bildi. Əl çalın.`.split('\n'), S: `Miray yenə özünü öydü. Öyünmək onun ikinci işidir.
Ona inanma, {ad}, dünən mənə tam əksini demişdi.
Miray, bu zarafatı keçən həftə də demişdin.
Hə, hə. Miray danışır, mən də başımı yelləyirəm.
İrigöz filosof yenə dilə gəldi.
Miray, bir dəqiqə sus, qoy adam fikirləşsin.
Bunu Miray dedi? Yazın, nadir hadisədir: düz deyib.
{ad}, onun cavabını ciddi qəbul etmə, mən də etmirəm.`.split('\n') };
  /* kim: söz atan ('M' və ya 'S'), ad: mesajı yazan adam */
  function atmaca(kim, ad, islenen, tesaduf) { const l = ATMACA[kim === 'S' ? 'S' : 'M']; let q = l.filter((c) => !islenen.has(c)); if (!q.length) { l.forEach((c) => islenen.delete(c)); q = l; } const c = q[tesaduf(q.length)]; islenen.add(c); return c.replace('{ad}', () => ad); }
  const ADLILAR = (k) => [...ADLI.flatMap((m) => m[k]), ...ADSUAL[k], ...ADUMUMI[k], ...ATMACA[k]];
  /* Mesajda kimin adı çəkilib: 'M' Miray, 'S' Sona, '' heç kim. «Sonra», «sonda» kimi sözlər Sonanın adı deyil */
  const MIRAYDIR = /^miray/, SONADIR = /^sona(n[iu]n|n[iu]|ya|da|dan|m|can|cim|xanim|ile|yla)?$/;
  function muraciet(metn) { for (const x of sozler(metn)) { if (MIRAYDIR.test(x)) return 'M'; if (SONADIR.test(x)) return 'S'; } return ''; }
  function niyyet(metn) { const l = sozler(metn).filter((x) => !MIRAYDIR.test(x) && !SONADIR.test(x)); return ADLI.find((m) => l.some((x) => m.t.includes(x) || m.s.some((s) => x.startsWith(s)))) || (/\?\s*$/.test(metn) ? ADSUAL : ADUMUMI); }
  /* kim: 'M' və ya 'S'. islenen: deyilmiş cavablar, niyyətin siyahısı bitməmiş təkrar olunmur */
  function adli(metn, kim, x, islenen, tesaduf) {
    const l = niyyet(metn)[kim === 'S' ? 'S' : 'M']; let q = l.filter((c) => !islenen.has(c)); if (!q.length) { l.forEach((c) => islenen.delete(c)); q = l; }
    const c = q[tesaduf(q.length)]; islenen.add(c); return c.replace('{ad}', () => x.ad);
  }

  g.ZARAFAT = { QEYBET, QIRILDI, MOVZU, SUAL, SMAYLIK, TERS, UMUMI, ADLI, ADSUAL, ADUMUMI, ATMACA, ADLILAR, movzu, vaxtdir, cavab, muraciet, niyyet, adli, atmaca };
})(typeof window !== 'undefined' ? window : globalThis);
