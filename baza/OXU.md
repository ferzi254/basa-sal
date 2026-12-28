# Ümumi reytinqin bazasını açmaq

Reytinq bütün oyunçuların xalını bir yerdə saxlamalıdır, bunun üçün pulsuz bir baza lazımdır (Google-un Firebase xidməti). Bir dəfə qurulur, təxminən 10 dəqiqə çəkir. Bank kartı istənmir.

1. https://console.firebase.google.com ünvanını açın və Google hesabınızla girin.
2. «Create a project» düyməsini basın, ad yazın (məsələn: basa-sal). Google Analytics lazım deyil, söndürün.
3. Sol menyudan «Realtime Database» bölməsini tapın və «Create Database» basın. «Firestore Database» başqa şeydir, onu seçməyin.
4. Yer (location) kimi «Belgium (europe-west1)» seçin. Bunu sonra dəyişmək olmur.
5. «Start in locked mode» seçin və «Enable» basın.
6. Yuxarıda «Rules» vərəqini açın. Oradakı yazını tam silin, yerinə bu qovluqdakı `qaydalar.json` faylının içini tam yapışdırın və «Publish» basın.
7. «Data» vərəqinə qayıdın. Yuxarıda ünvan görünür, belədir:
   `https://basa-sal-default-rtdb.europe-west1.firebasedatabase.app`
8. Bu ünvanı `js/unvan.js` faylında dırnaqların arasına yazın:
   `window.REYTINQ_UNVAN = 'https://...firebasedatabase.app';`

Bundan sonra ana səhifədə «Reytinq» düyməsi görünür. Ünvan boş olanda düymə yoxdur.

## Bilmək yaxşıdır

- Hər nikneym bir nəfərindir, bunu baza özü yoxlayır. Böyük-kiçik hərf fərqi sayılmır: «Leyla» varsa, «LEYLA» götürmək olmur.
- Ünvan gizli deyil, onu hamı görə bilər. Bazanı `qaydalar.json` qoruyur, ona görə 6-cı addımı buraxmayın.
- Oyunçular xal qazandıqca reytinqə özləri düşür. İstəməyən reytinq səhifəsində «Məni reytinqdə göstərmə» seçir. Bazaya yalnız nikneym, rəng və xal yazılır. Gizlənənin nikneymi onun üçün saxlanır ki, başqası götürməsin.
- Bir oyunçunun xalı bazada gündə ən çox 1500 arta bilər, artığı sonrakı günlərə keçir.
- Pulsuz planın həddi: 1 GB yer, ayda 10 GB yükləmə.
- Kimisə reytinqdən silmək üçün «Data» vərəqində `siyahi` içində həmin sətri silin. Oyunçu yenidən xal qazansa, sətir qayıdır.
