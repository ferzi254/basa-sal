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
M İnandılar? Yaxşı yalan danışırsan.`.split('\n\n').map((d) => d.split('\n').map((x) => [x[0], x.slice(2)]));
  const QIRILDI = `S Sakit, {ad} gəldi, sonra danışarıq.
S Miray, sus. {ad} bizi oxuyurmuş.
M Buyur, {ad}. Biz heç kimdən danışmırdıq, vallah.
M {ad}, qeybət deyildi, elmi söhbət idi.`.split('\n').map((x) => [x[0], x.slice(2)]);

  g.ZARAFAT = { QEYBET, QIRILDI, MOVZU, SUAL, SMAYLIK, TERS, UMUMI, movzu, vaxtdir, cavab };
})(typeof window !== 'undefined' ? window : globalThis);
