# Bilik Party

## Başlamaq üçün

1. ZIP arxivini tam çıxarın. Windows kompüterində Node.js 24 quraşdırılıbsa, BASLA.cmd faylını açın. Əlavə paket tələb olunmur. Digər sistemlərdə qovluqda `node local.mjs` əmrini işlədin.
2. Terminal açıq qalsın. Brauzerdə “Otaq yarat” düyməsinə basın. Bir neçə ünvan çıxsa, Wi-Fi şəbəkənizin IP ünvanı ilə başlayan linki seçin.
3. Telefonları kompüterlə eyni Wi-Fi şəbəkəsinə qoşun. QR kodu oxudun və ya terminaldakı ünvanı açıb PIN-i yazın. Hər oyunçu ad və avatar seçir. Qonaq şəbəkələrində cihazlararası əlaqə bağlı ola bilər.
4. Oyunçular istədikləri oyuna səs verir. Aparıcı oyunun kartına toxunanda tur başlayır. Yeni oyunçular oyun seçimi ekranında qoşula bilirlər. İştirakçılar eyni brauzer vərəqini açıq saxlamalıdır.
5. Aparıcı cavabları gözləyə, mərhələni erkən bağlaya və ya turu dayandıra bilər. Oyun seçiminə qayıdanda ümumi xal saxlanılır. Yeni yarış üçün ayrıca otaq yaradın. Otaq son aktiv əməliyyatdan altı saat sonra bağlanır.

## Oyunlar

- Kim yalan deyir? (3–15 nəfər). Hər kəs inandırıcı yanlış cavab yazır. Düzgün cavabı seçən 1000, öz yalanına inandırdığı hər oyunçu üçün müəllif 500 xal alır.
- Casus (4–15 nəfər). Hər kəs rolunu öz telefonunda açıb gizlədir. Hər kəs növbə ilə başqasına sual verir. Aparıcı səsverməni başladır. Casus təkbaşına ən çox səs toplasa, onu tapanlar 1000 xal alır. Əks halda casus 1000 xal qazanır.
- Ən yaxın (2–15 nəfər). Ən yaxın təxminə 1000 xal verilir. Eyni fərqlə qalib gələnlərin hamısı xal alır.
- Aramızda kim? (3–15 nəfər). Özündən başqa bir oyunçuya səs ver. Nəticələr anonimdir. Əyləncə turudur, xala təsir etmir.
- Bilik oyunu (1–15 nəfər). Növbəsi gələn iştirakçı mövzu seçir, aparıcı START düyməsini basır. Üçüncü səhvdə və ya 20-ci sualdan sonra növbə keçir. Tamamlanmış turda hər düzgün cavaba 100 xal verilir.

## İnternetdə yayım

Faylları ayrıca repoya yerləşdirin. Render-də repodan Blueprint yaradıb render.yaml faylını seçin. Alternativ olaraq Node 24 ilə bir Web Service yaradın. Build əmri `node build.mjs`, start əmri `node local.mjs`. Bir instansiya işlədin. Müvəqqəti disk yenilənəndə oyunlar silinir. Daimi disk istifadə edirsinizsə DB_PATH dəyişənini həmin diskdəki game.sqlite yoluna təyin edin. Oyun bazasını paylaşmayın.

## Redaktə

bank.json viktorina suallarını, party.js yeni oyunların məzmununu saxlayır. Redaktədən sonra `node build.mjs`, `node test.mjs` və `node party-test.mjs` əmrlərini işlədin. Suallar ayrıca fakt yoxlamasından keçirilməyib.