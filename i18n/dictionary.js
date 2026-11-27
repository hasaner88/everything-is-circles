// The one dictionary for all UI text and explanations.
// Format: key → { en, pl, tr }. English is the default and the fallback.
// Values marked as HTML (used with data-i18n-html) may contain <button class="term" data-tip="gloss.x">…</button>
// so that terms in the text open their glossary tooltip.
// Run `node tools/check-i18n.mjs` after editing: it reports any key that lacks a language.

const term = (key, text) => `<button type="button" class="term" data-tip="gloss.${key}" aria-expanded="false">${text}</button>`;

export const dict = {
  // ───────────── Page ─────────────
  'meta.title': {
    en: 'Everything Is Circles: Fourier from Ptolemy to your phone',
    pl: 'Wszystko to okręgi: Fourier od Ptolemeusza po twój telefon',
    tr: 'Her Şey Çemberdir: Batlamyus’tan telefonuna Fourier',
  },
  'meta.description': {
    en: 'An interactive explainer of Fourier analysis: epicycles, waves, drawing with circles, sound, JPEG compression and noise filtering.',
    pl: 'Interaktywne wprowadzenie do analizy Fouriera: epicykle, fale, rysowanie okręgami, dźwięk, kompresja JPEG i filtrowanie szumu.',
    tr: 'Fourier analizine etkileşimli bir giriş: episikller, dalgalar, çemberlerle çizim, ses, JPEG sıkıştırma ve gürültü filtreleme.',
  },

  // ───────────── Interface ─────────────
  'ui.brand': { en: 'Everything Is Circles', pl: 'Wszystko to okręgi', tr: 'Her Şey Çemberdir' },
  'ui.skip': { en: 'Skip to the first chapter', pl: 'Przejdź do pierwszego rozdziału', tr: 'İlk bölüme geç' },
  'ui.language': { en: 'Language', pl: 'Język', tr: 'Dil' },
  'ui.chapters': { en: 'Chapters', pl: 'Rozdziały', tr: 'Bölümler' },
  'ui.progress': { en: 'Reading progress', pl: 'Postęp czytania', tr: 'Okuma ilerlemesi' },
  'ui.sound': { en: 'Sound effects', pl: 'Efekty dźwiękowe', tr: 'Ses efektleri' },
  'ui.pauseAll': { en: 'Pause all animations', pl: 'Wstrzymaj wszystkie animacje', tr: 'Tüm animasyonları duraklat' },
  'ui.moreAbout': { en: 'More about {term}', pl: 'Więcej o: {term}', tr: '{term} hakkında daha fazla' },
  'ui.paused': { en: 'Animations paused', pl: 'Animacje wstrzymane', tr: 'Animasyonlar duraklatıldı' },
  'ui.resumed': { en: 'Animations running', pl: 'Animacje działają', tr: 'Animasyonlar çalışıyor' },

  // ───────────── Views (shared by every canvas / 3D view) ─────────────
  'ui.play': { en: 'Play', pl: 'Odtwórz', tr: 'Oynat' },
  'ui.pause': { en: 'Pause', pl: 'Pauza', tr: 'Duraklat' },
  'view.reset': { en: 'Reset view', pl: 'Resetuj widok', tr: 'Görünümü sıfırla' },
  'view.autorotate': { en: 'Auto-rotate', pl: 'Autoobrót', tr: 'Kendiliğinden dön' },
  'view.hintOrbit': {
    en: 'Drag to rotate. Click, then scroll or pinch to zoom.',
    pl: 'Przeciągnij, aby obrócić. Kliknij, a potem przewiń lub zsuń palce, aby przybliżyć.',
    tr: 'Döndürmek için sürükle. Yakınlaştırmak için tıkla, sonra kaydır ya da iki parmakla aç.',
  },
  'view.hintPan': {
    en: 'Drag to move. Click, then scroll or pinch to zoom.',
    pl: 'Przeciągnij, aby przesunąć. Kliknij, a potem przewiń lub zsuń palce, aby przybliżyć.',
    tr: 'Kaydırmak için sürükle. Yakınlaştırmak için tıkla, sonra tekerleği çevir ya da iki parmakla aç.',
  },
  'view.engageHint': {
    en: 'Click the view first, then scroll to zoom',
    pl: 'Najpierw kliknij widok, potem przewiń, aby przybliżyć',
    tr: 'Önce görünüme tıkla, sonra kaydırarak yakınlaştır',
  },

  // ───────────── Chapter names (navigation) ─────────────
  'nav.c1': { en: 'The orrery', pl: 'Planetarium', tr: 'Gezegen makinesi' },
  'nav.c2': { en: 'One circle, one wave', pl: 'Jeden okrąg, jedna fala', tr: 'Bir çember, bir dalga' },
  'nav.c3': { en: 'Building a square wave', pl: 'Fala prostokątna', tr: 'Kare dalga' },
  'nav.c4': { en: 'Draw anything', pl: 'Narysuj cokolwiek', tr: 'İstediğini çiz' },
  'nav.c5': { en: 'Hear it', pl: 'Posłuchaj', tr: 'Dinle' },
  'nav.c6': { en: 'Compress it', pl: 'Kompresja', tr: 'Sıkıştır' },
  'nav.c7': { en: 'Clean it', pl: 'Oczyść to', tr: 'Temizle' },
  'nav.c8': { en: 'Ten puzzles', pl: 'Dziesięć zagadek', tr: 'On bulmaca' },

  // ───────────── I. Hero ─────────────
  'hero.title1': { en: 'Everything', pl: 'Wszystko', tr: 'Her şey' },
  'hero.title2': { en: 'is circles', pl: 'to okręgi', tr: 'çemberdir' },
  'hero.sub': {
    en: 'Fourier, from Ptolemy to your phone',
    pl: 'Fourier od Ptolemeusza po twój telefon',
    tr: 'Batlamyus’tan telefonuna Fourier',
  },
  'hero.lede': {
    en: 'Ancient astronomers drew the planets with circles riding on circles. Fourier showed that every signal, whether a voice, a drawing or a photo, is built the same way. Spin the machine first, then take it apart.',
    pl: 'Starożytni astronomowie opisywali ruch planet okręgami, które krążą po innych okręgach. Fourier pokazał, że tak samo zbudowany jest każdy sygnał: głos, rysunek czy zdjęcie. Najpierw zakręć maszyną, potem rozłóż ją na części.',
    tr: 'Antik gökbilimciler gezegenleri, başka çemberlerin üzerinde dönen çemberlerle anlattı. Fourier ise her sinyalin, ister bir ses ister bir çizim ya da bir fotoğraf olsun, aynı şekilde kurulduğunu gösterdi. Önce makineyi çevir, sonra parçalarına ayır.',
  },
  'hero.start': { en: 'Start the story', pl: 'Zacznij opowieść', tr: 'Hikâyeye başla' },
  'hero.restore': { en: 'Back to the planet', pl: 'Wróć do planety', tr: 'Gezegene dön' },
  'hero.canvasLabel': {
    en: 'Three-dimensional orrery: a chain of brass arms on turning circles whose tip draws a glowing curve. Drag to rotate; click, then scroll or pinch to zoom; press 0 to reset the view.',
    pl: 'Trójwymiarowe planetarium: łańcuch mosiężnych ramion na obracających się okręgach, których koniec rysuje świecącą krzywą. Przeciągnij, aby obrócić; kliknij, a potem przewiń lub zsuń palce, aby przybliżyć; naciśnij 0, aby zresetować widok.',
    tr: 'Üç boyutlu gezegen makinesi: dönen çemberlere takılı pirinç kollardan oluşan bir zincir; zincirin ucu parlayan bir eğri çizer. Döndürmek için sürükle; yakınlaştırmak için tıkla, sonra kaydır ya da iki parmakla aç; görünümü sıfırlamak için 0’a bas.',
  },

  // ───────────── II. One circle, one wave ─────────────
  'c2.title': { en: 'One circle, one wave', pl: 'Jeden okrąg, jedna fala', tr: 'Bir çember, bir dalga' },
  'c2.lede': {
    en: `Put a dot on a turning wheel and watch only how high it is. Up, down, up again: that shadow is a ${term('sine', 'sine wave')}. Three numbers describe it completely: how fast the wheel turns, how big it is, and where the dot starts.`,
    pl: `Postaw kropkę na obracającym się kole i patrz tylko na jej wysokość. W górę, w dół i znowu w górę: ten cień to ${term('sine', 'sinusoida')}. Opisują ją w pełni trzy liczby: jak szybko kręci się koło, jak jest duże i w którym miejscu kropka zaczyna.`,
    tr: `Dönen bir tekerleğin üstüne bir nokta koy ve yalnızca ne kadar yüksekte olduğuna bak. Yukarı, aşağı, yine yukarı: bu gölge bir ${term('sine', 'sinüs dalgası')}. Onu tamamen üç sayı belirler: tekerleğin ne kadar hızlı döndüğü, ne kadar büyük olduğu ve noktanın nereden başladığı.`,
  },

  'c2.canvasLabel': {
    en: 'A brass arm turns on a circle; its height is drawn over time as a green wave to the right. Drag the brass dot to change size and starting angle.',
    pl: 'Mosiężne ramię obraca się po okręgu; jego wysokość w czasie rysuje po prawej zieloną falę. Przeciągnij mosiężną kropkę, aby zmienić wielkość i kąt początkowy.',
    tr: 'Pirinç bir kol bir çember üzerinde döner; yüksekliği zamanla sağda yeşil bir dalga olarak çizilir. Boyutu ve başlangıç açısını değiştirmek için pirinç noktayı sürükle.',
  },
  'c2.freq': { en: 'Frequency f', pl: 'Częstotliwość f', tr: 'Frekans f' },
  'c2.amp': { en: 'Amplitude A', pl: 'Amplituda A', tr: 'Genlik A' },
  'c2.phase': { en: 'Phase φ', pl: 'Faza φ', tr: 'Faz φ' },
  'c2.hint': {
    en: 'Drag the brass dot. Click the view, then scroll to zoom.',
    pl: 'Przeciągnij mosiężną kropkę. Kliknij widok i przewiń, aby przybliżyć.',
    tr: 'Pirinç noktayı sürükle. Yakınlaştırmak için görünüme tıkla, sonra kaydır.',
  },
  'c2.period': {
    en: 'One full turn takes {s} s. That is the period, 1 / f.',
    pl: 'Pełny obrót trwa {s} s. To jest okres, 1 / f.',
    tr: 'Tam bir tur {s} sn sürer. Buna periyot denir: 1 / f.',
  },
  'c2.ago': { en: '{s} s ago', pl: '{s} s temu', tr: '{s} sn önce' },

  // ───────────── III. Harmonics ─────────────
  'c3.title': { en: 'Add circles, get corners', pl: 'Więcej okręgów, ostrzejsze kanty', tr: 'Çember ekle, köşe çıksın' },
  'c3.lede': {
    en: `One circle only makes smooth waves. Hang a smaller, faster circle on the end of the first one, then another, and the tip starts to draw corners. With enough ${term('harmonic', 'harmonics')} you get as close to a square wave as you like, except for one stubborn spike at every jump.`,
    pl: `Jeden okrąg daje tylko gładkie fale. Zawieś na jego końcu mniejszy i szybszy okrąg, potem kolejny, a końcówka zacznie rysować kanty. Przy wystarczającej liczbie ${term('harmonic', 'harmonicznych')} zbliżysz się do fali prostokątnej tak bardzo, jak zechcesz. Zostanie tylko jeden uparty szpic przy każdym skoku.`,
    tr: `Tek bir çember yalnızca yumuşak dalgalar çizer. Ucuna daha küçük ve daha hızlı bir çember tak, sonra bir tane daha; uç köşeler çizmeye başlar. Yeterince ${term('harmonic', 'harmonik')} ile kare dalgaya istediğin kadar yaklaşırsın. Geriye her sıçramada inatla duran küçük bir sivri tepe kalır.`,
  },

  'c3.canvasLabel': {
    en: 'A chain of brass circles, each smaller and faster than the last. The tip’s height draws a green wave next to the ideal wave; where the sum overshoots, the line turns red.',
    pl: 'Łańcuch mosiężnych okręgów, każdy mniejszy i szybszy od poprzedniego. Wysokość końcówki rysuje zieloną falę obok fali idealnej; tam, gdzie suma przestrzeliwuje, linia robi się czerwona.',
    tr: 'Her biri bir öncekinden küçük ve hızlı pirinç çemberlerden bir zincir. Ucun yüksekliği, ideal dalganın yanında yeşil bir dalga çizer; toplamın hedefi aştığı yerlerde çizgi kırmızıya döner.',
  },
  'c3.shape': { en: 'Target wave', pl: 'Fala docelowa', tr: 'Hedef dalga' },
  'c3.square': { en: 'Square', pl: 'Prostokątna', tr: 'Kare' },
  'c3.sawtooth': { en: 'Sawtooth', pl: 'Piłokształtna', tr: 'Testere dişi' },
  'c3.triangle': { en: 'Triangle', pl: 'Trójkątna', tr: 'Üçgen' },
  'c3.circles': { en: 'Circles N', pl: 'Liczba okręgów N', tr: 'Çember sayısı N' },
  'c3.showEach': { en: 'Show each circle’s wave', pl: 'Pokaż falę każdego okręgu', tr: 'Her çemberin dalgasını göster' },
  'c3.peak': {
    en: 'Highest point of the sum: {v}. It overshoots the target by {p} % of the jump.',
    pl: 'Najwyższy punkt sumy: {v}. Przestrzeliwuje cel o {p} % wysokości skoku.',
    tr: 'Toplamın en yüksek noktası: {v}. Hedefi, sıçramanın %{p} kadarı aşıyor.',
  },
  'c3.peakSmooth': {
    en: 'Highest point of the sum: {v}. The triangle has no jumps, so nothing overshoots.',
    pl: 'Najwyższy punkt sumy: {v}. Fala trójkątna nie ma skoków, więc nic nie przestrzeliwuje.',
    tr: 'Toplamın en yüksek noktası: {v}. Üçgen dalgada sıçrama yok, bu yüzden hiçbir yer hedefi aşmıyor.',
  },

  // ───────────── IV. Draw anything ─────────────
  'c4.title': { en: 'Draw anything', pl: 'Narysuj cokolwiek', tr: 'İstediğini çiz' },
  'c4.lede': {
    en: `Now the real trick. Draw any closed shape and the computer finds the circles that redraw it, each with its own size, speed and starting angle. A handful of circles gives a blurry sketch; keep adding and your own line comes back.`,
    pl: `Teraz właściwa sztuczka. Narysuj dowolny zamknięty kształt, a komputer znajdzie okręgi, które go odtworzą, każdy z własną wielkością, prędkością i kątem początkowym. Kilka okręgów daje rozmyty szkic; dodawaj kolejne, a wróci twoja własna linia.`,
    tr: `Şimdi asıl numara. Kapalı herhangi bir şekil çiz; bilgisayar onu yeniden çizecek çemberleri bulur, her birinin kendi boyutu, hızı ve başlangıç açısıyla. Birkaç çember bulanık bir taslak verir; ekledikçe kendi çizgin geri gelir.`,
  },

  'c4.canvasLabel': {
    en: 'Drawing board. Your line is shown faintly; a chain of brass circles redraws it in green.',
    pl: 'Tablica do rysowania. Twoja linia jest blada; łańcuch mosiężnych okręgów rysuje ją na nowo na zielono.',
    tr: 'Çizim tahtası. Senin çizgin soluk görünür; pirinç çemberlerden bir zincir onu yeşille yeniden çizer.',
  },
  'c4.mode': { en: 'Your finger or mouse', pl: 'Palec lub mysz', tr: 'Parmağın ya da faren' },
  'c4.modeDraw': { en: 'Draws', pl: 'Rysuje', tr: 'Çizsin' },
  'c4.modeMove': { en: 'Moves the view', pl: 'Przesuwa widok', tr: 'Görünümü kaydırsın' },
  'c4.presets': { en: 'Or start from', pl: 'Albo zacznij od', tr: 'Ya da şuradan başla' },
  'c4.preset.star': { en: 'Star', pl: 'Gwiazda', tr: 'Yıldız' },
  'c4.preset.heart': { en: 'Heart', pl: 'Serce', tr: 'Kalp' },
  'c4.preset.cat': { en: 'Cat', pl: 'Kot', tr: 'Kedi' },
  'c4.preset.vizja': { en: 'VIZJA', pl: 'VIZJA', tr: 'VIZJA' },
  'c4.clear': { en: 'Clear', pl: 'Wyczyść', tr: 'Temizle' },
  'c4.circles': { en: 'Circles used', pl: 'Użyte okręgi', tr: 'Kullanılan çember' },
  'c4.sortBySize': { en: 'Largest circles first', pl: 'Najpierw największe okręgi', tr: 'Önce en büyük çemberler' },
  'c4.speed': { en: 'Speed', pl: 'Prędkość', tr: 'Hız' },
  'c4.send': { en: 'Send to the orrery', pl: 'Wyślij do planetarium', tr: 'Gezegen makinesine gönder' },
  'c4.sent': {
    en: 'Your drawing is now on the orrery’s arms.',
    pl: 'Twój rysunek jest teraz na ramionach planetarium.',
    tr: 'Çizimin artık gezegen makinesinin kollarında.',
  },
  'c4.noOrrery': {
    en: 'The 3D orrery is not available in this browser.',
    pl: 'Trójwymiarowe planetarium nie działa w tej przeglądarce.',
    tr: '3B gezegen makinesi bu tarayıcıda çalışmıyor.',
  },
  'c4.hintDraw': {
    en: 'Draw one line without lifting. Let go and the circles take over.',
    pl: 'Narysuj jedną linię bez odrywania. Puść, a okręgi przejmą rysowanie.',
    tr: 'Kaldırmadan tek bir çizgi çiz. Bırakınca çizimi çemberler devralır.',
  },
  'c4.tooShort': {
    en: 'That line is too short. Draw a bigger shape.',
    pl: 'Ta linia jest za krótka. Narysuj większy kształt.',
    tr: 'Bu çizgi çok kısa. Daha büyük bir şekil çiz.',
  },
  'c4.empty': { en: 'Draw something here', pl: 'Narysuj tu coś', tr: 'Buraya bir şey çiz' },
  'c4.kept': {
    en: '{n} of {total} circles. Together they carry {p} % of the drawing’s energy (the sum of squared radii).',
    pl: '{n} z {total} okręgów. Razem niosą {p} % energii rysunku (sumy kwadratów promieni).',
    tr: '{total} çemberden {n} tanesi. Birlikte çizimin enerjisinin %{p} kadarını taşıyorlar (yarıçap karelerinin toplamı).',
  },
  'c4.spectrumLabel': {
    en: 'Bar chart of circle sizes by speed. Circles in use are brass.',
    pl: 'Wykres słupkowy wielkości okręgów według prędkości. Użyte okręgi są mosiężne.',
    tr: 'Çember boyutlarının hıza göre çubuk grafiği. Kullanılan çemberler pirinç renginde.',
  },
  'c4.spectrumCaption': {
    en: 'Size of each circle (square-root scale) by turns per loop, from −48 to +48. Brass bars are in use.',
    pl: 'Wielkość każdego okręgu (skala pierwiastkowa) według liczby obrotów na pętlę, od −48 do +48. Mosiężne słupki są w użyciu.',
    tr: 'Her çemberin boyutu (karekök ölçeği), tur başına dönüş sayısına göre, −48’den +48’e. Pirinç çubuklar kullanımda.',
  },

  // ───────────── V. Hear it ─────────────
  'c5.title': { en: 'Hear it', pl: 'Posłuchaj', tr: 'Dinle' },
  'c5.lede': {
    en: `Sound is air pressure rising and falling, so it is a wave too, and therefore a sum of circles. Your inner ear does something similar: different places in it respond to different pitches. Mix harmonics by hand, watch the wave and its ${term('spectrum', 'spectrum')} side by side, then let your own whistle draw a peak.`,
    pl: `Dźwięk to ciśnienie powietrza, które rośnie i spada, więc też jest falą, a zatem sumą okręgów. Twoje ucho wewnętrzne robi coś podobnego: różne jego miejsca reagują na różne wysokości dźwięku. Zmieszaj harmoniczne ręcznie, oglądaj falę i jej ${term('spectrum', 'widmo')} obok siebie, a potem pozwól, by twój gwizd narysował szczyt.`,
    tr: `Ses, havanın basıncının yükselip alçalmasıdır; yani o da bir dalga, dolayısıyla çemberlerin toplamıdır. İç kulağın da benzer bir şey yapar: farklı bölgeleri farklı ses perdelerine tepki verir. Harmonikleri elle karıştır, dalgayı ve ${term('spectrum', 'spektrumunu')} yan yana izle, sonra ıslığının bir tepe çizmesine izin ver.`,
  },

  'c5.canvasLabel': {
    en: 'Top: the sound wave (oscilloscope). Bottom: its spectrum, the strength of each frequency on a logarithmic axis from 40 Hz to 8 kHz.',
    pl: 'U góry: fala dźwiękowa (oscyloskop). Na dole: jej widmo, czyli siła każdej częstotliwości na osi logarytmicznej od 40 Hz do 8 kHz.',
    tr: 'Üstte: ses dalgası (osiloskop). Altta: spektrumu, yani her frekansın gücü; eksen 40 Hz’den 8 kHz’e logaritmik.',
  },
  'c5.play': { en: 'Play the sound', pl: 'Włącz dźwięk', tr: 'Sesi çal' },
  'c5.stop': { en: 'Stop the sound', pl: 'Wyłącz dźwięk', tr: 'Sesi durdur' },
  'c5.f0': { en: 'Fundamental f₀', pl: 'Ton podstawowy f₀', tr: 'Temel frekans f₀' },
  'c5.drawbars': { en: 'Harmonics 1 to 8 (drawbars)', pl: 'Harmoniczne od 1 do 8 (suwaki rejestrowe)', tr: '1’den 8’e harmonikler (çekme kollar)' },
  'c5.barLabel': { en: 'Harmonic {h}, {f} Hz', pl: 'Harmoniczna {h}, {f} Hz', tr: '{h}. harmonik, {f} Hz' },
  'c5.preset.pure': { en: 'Pure tone', pl: 'Czysty ton', tr: 'Saf ton' },
  'c5.preset.odd': { en: 'Odd only (square)', pl: 'Tylko nieparzyste (prostokąt)', tr: 'Yalnız tekler (kare)' },
  'c5.preset.all': { en: 'All (sawtooth)', pl: 'Wszystkie (piła)', tr: 'Hepsi (testere)' },
  'c5.preset.soft': { en: 'Soft', pl: 'Miękki', tr: 'Yumuşak' },
  'c5.volume': { en: 'Volume', pl: 'Głośność', tr: 'Ses düzeyi' },
  'c5.mic': { en: 'Use the microphone', pl: 'Użyj mikrofonu', tr: 'Mikrofonu kullan' },
  'c5.micStop': { en: 'Stop the microphone', pl: 'Wyłącz mikrofon', tr: 'Mikrofonu kapat' },
  'c5.micExplain': {
    en: 'Your browser will now ask for permission to use the microphone. The sound is analysed live in this page only: nothing is recorded, saved or sent anywhere. Whistle a steady note and watch the peak.',
    pl: 'Przeglądarka zapyta teraz o dostęp do mikrofonu. Dźwięk jest analizowany na żywo tylko na tej stronie: nic nie jest nagrywane, zapisywane ani nigdzie wysyłane. Zagwiżdż równy dźwięk i obserwuj szczyt.',
    tr: 'Tarayıcın şimdi mikrofon izni isteyecek. Ses yalnızca bu sayfada, canlı olarak incelenir: hiçbir şey kaydedilmez, saklanmaz ya da bir yere gönderilmez. Sabit bir ıslık çal ve tepeyi izle.',
  },
  'c5.micAllow': { en: 'Continue', pl: 'Dalej', tr: 'Devam et' },
  'c5.micCancel': { en: 'Not now', pl: 'Nie teraz', tr: 'Şimdi değil' },
  'c5.micInsecure': {
    en: 'The microphone only works on a secure page (https or localhost).',
    pl: 'Mikrofon działa tylko na bezpiecznej stronie (https lub localhost).',
    tr: 'Mikrofon yalnızca güvenli bir sayfada çalışır (https ya da localhost).',
  },
  'c5.micDenied': {
    en: 'Microphone permission was refused. You can allow it in the browser’s site settings.',
    pl: 'Odmówiono dostępu do mikrofonu. Możesz go przyznać w ustawieniach strony w przeglądarce.',
    tr: 'Mikrofon izni verilmedi. Tarayıcının site ayarlarından izin verebilirsin.',
  },
  'c5.micNone': { en: 'No microphone was found.', pl: 'Nie znaleziono mikrofonu.', tr: 'Mikrofon bulunamadı.' },
  'c5.computed': {
    en: 'Silent: both traces are computed from the sliders. Play the sound to measure the real audio.',
    pl: 'Bez dźwięku: oba wykresy są obliczane z suwaków. Włącz dźwięk, aby zmierzyć prawdziwy sygnał.',
    tr: 'Sessiz: iki çizim de kaydırıcılardan hesaplanıyor. Gerçek sesi ölçmek için sesi çal.',
  },
  'c5.measuring': {
    en: 'Playing: both traces are measured from the sound itself, with an FFT.',
    pl: 'Gra: oba wykresy są mierzone z samego dźwięku, za pomocą FFT.',
    tr: 'Çalıyor: iki çizim de sesin kendisinden FFT ile ölçülüyor.',
  },
  'c5.listening': { en: 'Listening… whistle a steady note.', pl: 'Słucham… zagwiżdż równy dźwięk.', tr: 'Dinliyorum… sabit bir ıslık çal.' },
  'c5.peak': {
    en: 'Loudest frequency: {f} Hz, closest note {note} ({c} cents).',
    pl: 'Najgłośniejsza częstotliwość: {f} Hz, najbliższa nuta {note} ({c} centów).',
    tr: 'En güçlü frekans: {f} Hz, en yakın nota {note} ({c} sent).',
  },
  'c5.scope': { en: 'Wave', pl: 'Fala', tr: 'Dalga' },
  'c5.scopeMic': { en: 'Wave from the microphone', pl: 'Fala z mikrofonu', tr: 'Mikrofondan gelen dalga' },
  'c5.spectrum': { en: 'Spectrum', pl: 'Widmo', tr: 'Spektrum' },

  // ───────────── VI. Compress it ─────────────
  'c6.title': { en: 'Compress it', pl: 'Skompresuj to', tr: 'Sıkıştır' },
  'c6.lede': {
    en: `A photo is a grid of numbers, and every 8×8 patch of it can be written as a mix of 64 striped patterns using the ${term('dct', 'DCT')}. Most of that mix is tiny. Throw the tiny parts away and the picture barely changes: that is the core idea behind JPEG.`,
    pl: `Zdjęcie to siatka liczb, a każdy jej fragment 8×8 można zapisać za pomocą ${term('dct', 'DCT')} jako mieszankę 64 prążkowanych wzorów. Większość tej mieszanki jest znikoma. Odrzuć drobne składniki, a obraz prawie się nie zmieni: na tym opiera się JPEG.`,
    tr: `Bir fotoğraf sayılardan oluşan bir ızgaradır ve her 8×8’lik parçası ${term('dct', 'DCT')} ile 64 çizgili desenin karışımı olarak yazılabilir. Bu karışımın çoğu çok küçüktür. Küçük kısımları at, resim neredeyse hiç değişmez: JPEG’in temel fikri budur.`,
  },

  'c6.canvasLabel': {
    en: 'A grayscale picture of the orrery. Left of the brass divider: the original; right: rebuilt from the kept coefficients. Click a block to inspect it.',
    pl: 'Szare zdjęcie planetarium. Na lewo od mosiężnej linii: oryginał; na prawo: obraz odtworzony z zachowanych współczynników. Kliknij blok, aby go obejrzeć.',
    tr: 'Gezegen makinesinin gri tonlu bir resmi. Pirinç çizginin solunda: asıl resim; sağında: tutulan katsayılardan yeniden kurulmuş hali. İncelemek için bir bloğa tıkla.',
  },
  'c6.keep': { en: 'Numbers kept per 8×8 block', pl: 'Liczby zachowane w bloku 8×8', tr: '8×8 blok başına tutulan sayı' },
  'c6.keepValue': { en: '{k} of 64 ({p} %)', pl: '{k} z 64 ({p} %)', tr: '64’te {k} (%{p})' },
  'c6.compare': { en: 'Divider', pl: 'Linia podziału', tr: 'Ayırıcı' },
  'c6.compareValue': { en: '{p} % original', pl: '{p} % oryginału', tr: '%{p} asıl resim' },
  'c6.grid': { en: 'Show the 8×8 blocks', pl: 'Pokaż bloki 8×8', tr: '8×8 blokları göster' },
  'c6.psnr': {
    en: 'Difference from the original: PSNR {db} dB (higher = closer).',
    pl: 'Różnica względem oryginału: PSNR {db} dB (więcej = bliżej).',
    tr: 'Asıl resimden fark: PSNR {db} dB (yüksek = daha yakın).',
  },
  'c6.inspTitle': { en: 'Block {x}, {y}', pl: 'Blok {x}, {y}', tr: 'Blok {x}, {y}' },
  'c6.inspBlock': { en: 'The block', pl: 'Blok', tr: 'Blok' },
  'c6.inspCoef': { en: 'Its 64 numbers (brass = kept)', pl: 'Jego 64 liczby (mosiężne = zachowane)', tr: '64 sayısı (pirinç = tutulan)' },
  'c6.inspBack': { en: 'Rebuilt', pl: 'Odtworzony', tr: 'Yeniden kurulan' },
  'c6.note': {
    en: 'Real JPEG also rounds the numbers with a quantisation table, packs them with entropy coding and handles colour. This shows the idea, not the file size.',
    pl: 'Prawdziwy JPEG dodatkowo zaokrągla liczby według tablicy kwantyzacji, pakuje je kodowaniem entropijnym i obsługuje kolor. Tu widać sam pomysł, nie rozmiar pliku.',
    tr: 'Gerçek JPEG ayrıca sayıları bir niceleme tablosuyla yuvarlar, entropi kodlamasıyla paketler ve rengi de işler. Burada yalnızca fikir görünüyor, dosya boyutu değil.',
  },
  'c6.hint': {
    en: 'Drag the brass line to compare. Click a block to inspect it.',
    pl: 'Przeciągnij mosiężną linię, aby porównać. Kliknij blok, aby go obejrzeć.',
    tr: 'Karşılaştırmak için pirinç çizgiyi sürükle. İncelemek için bir bloğa tıkla.',
  },
  'c6.before': { en: 'original', pl: 'oryginał', tr: 'asıl' },
  'c6.after': { en: 'compressed', pl: 'skompresowany', tr: 'sıkıştırılmış' },

  // ───────────── VII. Clean it ─────────────


  'c7.title': { en: 'Clean it', pl: 'Oczyść to', tr: 'Temizle' },
  'c7.lede': {
    en: `A recording catches more than the music: the 50 Hz hum of the mains, a whine from some electronics, a hiss of noise. In the ${term('spectrum', 'spectrum')} each of them sits at its own frequencies, apart from the notes. Paint over them to switch them off, and the inverse Fourier transform builds the cleaned sound. This is a ${term('filter', 'filter')}; audio editors and phone calls use related ideas.`,
    pl: `Nagranie łapie więcej niż muzykę: brum sieci 50 Hz, pisk jakiejś elektroniki, syk szumu. W ${term('spectrum', 'widmie')} każdy z nich leży na własnych częstotliwościach, z dala od nut. Zamaluj je, aby je wyłączyć, a odwrotna transformata Fouriera zbuduje oczyszczony dźwięk. To jest ${term('filter', 'filtr')}; podobne pomysły wykorzystują edytory dźwięku i rozmowy telefoniczne.`,
    tr: `Bir kayıt müzikten fazlasını yakalar: şebekenin 50 Hz uğultusu, bir cihazın tiz ötüşü, cızırtı. ${term('spectrum', 'Spektrumda')} her biri notalardan ayrı, kendi frekanslarında durur. Üzerlerini boyayıp kapat; ters Fourier dönüşümü temizlenmiş sesi kurar. Buna ${term('filter', 'filtre')} denir; ses düzenleme programları ve telefon görüşmeleri de benzer fikirler kullanır.`,
  },
  'c7.canvasLabel': {
    en: 'Top: 60 milliseconds of the sound, noisy in grey and cleaned in green. Bottom: its spectrum from 20 Hz to 16 kHz; painted bands are switched off.',
    pl: 'U góry: 60 milisekund dźwięku, zaszumiony na szaro, oczyszczony na zielono. Na dole: jego widmo od 20 Hz do 16 kHz; zamalowane pasma są wyłączone.',
    tr: 'Üstte: sesin 60 milisaniyesi, gürültülü hali gri, temizlenmiş hali yeşil. Altta: 20 Hz’den 16 kHz’e spektrumu; boyanan bantlar kapalı.',
  },
  'c7.brush': { en: 'Brush', pl: 'Pędzel', tr: 'Fırça' },
  'c7.brushCut': { en: 'Switch off', pl: 'Wyłącza', tr: 'Kapatsın' },
  'c7.brushKeep': { en: 'Bring back', pl: 'Przywraca', tr: 'Geri getirsin' },
  'c7.presets': { en: 'Or try', pl: 'Albo spróbuj', tr: 'Ya da dene' },
  'c7.pHum': { en: 'Remove the hum', pl: 'Usuń brum', tr: 'Uğultuyu sil' },
  'c7.pWhine': { en: 'Remove the whine', pl: 'Usuń pisk', tr: 'Tiz sesi sil' },
  'c7.pHiss': { en: 'Cut everything above the tune', pl: 'Utnij wszystko nad melodią', tr: 'Melodinin üstünü kes' },
  'c7.pReset': { en: 'Start again', pl: 'Od nowa', tr: 'Baştan' },
  'c7.listen': { en: 'Listen to', pl: 'Posłuchaj', tr: 'Dinle' },
  'c7.listenNoisy': { en: 'Noisy', pl: 'Z szumem', tr: 'Gürültülü' },
  'c7.listenClean': { en: 'Cleaned', pl: 'Oczyszczone', tr: 'Temizlenmiş' },
  'c7.play': { en: 'Play', pl: 'Odtwórz', tr: 'Çal' },
  'c7.stop': { en: 'Stop', pl: 'Zatrzymaj', tr: 'Durdur' },
  'c7.hint': {
    en: 'Paint on the spectrum. Click, then scroll to zoom.',
    pl: 'Maluj po widmie. Kliknij i przewiń, aby przybliżyć.',
    tr: 'Spektrumun üstüne boya. Yakınlaştırmak için tıkla, sonra kaydır.',
  },
  'c7.snr': {
    en: 'How clean, compared with the tune alone (signal-to-noise ratio): {a} dB before, {b} dB now. Cutting the notes themselves lowers it again.',
    pl: 'Jak czysto w porównaniu z samą melodią (stosunek sygnału do szumu): {a} dB przedtem, {b} dB teraz. Wycięcie samych nut znów go obniża.',
    tr: 'Yalnız melodiye göre ne kadar temiz (sinyal-gürültü oranı): önce {a} dB, şimdi {b} dB. Notaların kendisini kesmek oranı yeniden düşürür.',
  },
  'c7.waveLabel': { en: 'Wave: noisy (grey) and cleaned (green)', pl: 'Fala: z szumem (szara) i oczyszczona (zielona)', tr: 'Dalga: gürültülü (gri) ve temizlenmiş (yeşil)' },
  'c7.tagHum': { en: 'hum', pl: 'brum', tr: 'uğultu' },
  'c7.tagTune': { en: 'tune', pl: 'melodia', tr: 'melodi' },
  'c7.tagWhine': { en: 'whine', pl: 'pisk', tr: 'tiz ses' },
  'c7.tagHiss': { en: 'hiss', pl: 'syk', tr: 'cızırtı' },

  // ───────────── VIII. Quiz ─────────────

  'c8.title': { en: 'Ten puzzles', pl: 'Dziesięć zagadek', tr: 'On bulmaca' },
  'c8.lede': {
    en: 'Ten short puzzles, at least one from every chapter. Most you solve by looking or by turning a dial. Each answer comes with a one-line explanation, and at the end you get a report of what is worth another look.',
    pl: 'Dziesięć krótkich zagadek, co najmniej jedna z każdego rozdziału. Większość rozwiążesz, patrząc albo kręcąc pokrętłem. Każda odpowiedź ma jednozdaniowe wyjaśnienie, a na końcu dostaniesz raport z tym, do czego warto wrócić.',
    tr: 'Her bölümden en az bir tane olmak üzere on kısa bulmaca. Çoğunu bakarak ya da bir düğmeyi çevirerek çözersin. Her cevabın tek satırlık bir açıklaması var; sonda da yeniden bakmaya değer konuları gösteren bir rapor alırsın.',
  },
  'quiz.progress': { en: 'Puzzle {n} of {total}', pl: 'Zagadka {n} z {total}', tr: 'Bulmaca {n} / {total}' },
  'quiz.options': { en: 'Answers', pl: 'Odpowiedzi', tr: 'Cevaplar' },
  'quiz.next': { en: 'Next puzzle', pl: 'Następna zagadka', tr: 'Sonraki bulmaca' },
  'quiz.finish': { en: 'See the report', pl: 'Zobacz raport', tr: 'Raporu gör' },
  'quiz.check': { en: 'Check', pl: 'Sprawdź', tr: 'Kontrol et' },
  'quiz.right': { en: 'Right.', pl: 'Dobrze.', tr: 'Doğru.' },
  'quiz.wrong': { en: 'Not quite.', pl: 'Nie całkiem.', tr: 'Tam değil.' },
  'quiz.score': { en: 'You solved {s} of {n}.', pl: 'Rozwiązano {s} z {n}.', tr: '{n} bulmacadan {s} tanesini çözdün.' },
  'quiz.missedTitle': { en: 'Worth another look:', pl: 'Warto wrócić do:', tr: 'Yeniden bakmaya değer:' },
  'quiz.allRight': { en: 'Every puzzle solved. Nothing to repeat.', pl: 'Wszystkie zagadki rozwiązane. Nie ma czego powtarzać.', tr: 'Bütün bulmacalar çözüldü. Tekrarlanacak bir şey yok.' },
  'quiz.retry': { en: 'Retry only the ones I missed', pl: 'Powtórz tylko te, które nie wyszły', tr: 'Yalnız kaçırdıklarımı tekrarla' },
  'quiz.restart': { en: 'A new set of puzzles', pl: 'Nowy zestaw zagadek', tr: 'Yeni bir bulmaca seti' },
  'quiz.phaseLabel': { en: 'Phase φ', pl: 'Faza φ', tr: 'Faz φ' },

  'quiz.epi.q': {
    en: 'In the epicycle model, why does a planet sometimes seem to move backwards?',
    pl: 'Dlaczego w modelu epicyklów planeta czasem zdaje się cofać?',
    tr: 'Episikl modelinde bir gezegen neden bazen geri gidiyormuş gibi görünür?',
  },
  'quiz.epi.o1': {
    en: 'Its small circle briefly carries it backwards faster than the big one carries it forwards',
    pl: 'Mały okrąg na chwilę niesie ją wstecz szybciej, niż duży niesie ją do przodu',
    tr: 'Küçük çember onu kısa bir süre, büyüğün ileri taşıdığından daha hızlı geri taşır',
  },
  'quiz.epi.o2': { en: 'The big circle stops for a while and then turns the other way round', pl: 'Duży okrąg na chwilę staje, a potem obraca się w przeciwną stronę', tr: 'Büyük çember bir süre durur, sonra ters yöne dönmeye başlar' },
  'quiz.epi.o3': { en: 'The planet slips from its small circle onto a slower one and back', pl: 'Planeta zsuwa się z małego okręgu na wolniejszy i z powrotem', tr: 'Gezegen küçük çemberinden daha yavaş bir çembere kayar ve geri döner' },
  'quiz.epi.why': {
    en: 'The two motions add up. For part of each turn the small circle’s backward speed wins.',
    pl: 'Oba ruchy się sumują. Przez część każdego obrotu wygrywa ruch wsteczny małego okręgu.',
    tr: 'İki hareket toplanır. Her turun bir bölümünde küçük çemberin geri hızı baskın gelir.',
  },
  'quiz.period.q': {
    en: 'A wheel now turns twice as often per second. What happens to the period of its wave?',
    pl: 'Koło obraca się teraz dwa razy częściej na sekundę. Co dzieje się z okresem jego fali?',
    tr: 'Bir tekerlek artık saniyede iki kat sık dönüyor. Dalgasının periyoduna ne olur?',
  },
  'quiz.period.o1': { en: 'It halves', pl: 'Maleje o połowę', tr: 'Yarıya iner' },
  'quiz.period.o2': { en: 'It doubles', pl: 'Rośnie dwukrotnie', tr: 'İki katına çıkar' },
  'quiz.period.o3': { en: 'It stays the same', pl: 'Pozostaje taki sam', tr: 'Aynı kalır' },
  'quiz.period.why': {
    en: 'The period is T = 1/f: twice the frequency means half the time for one turn.',
    pl: 'Okres to T = 1/f: dwa razy większa częstotliwość to o połowę krótszy obrót.',
    tr: 'Periyot T = 1/f’dir: iki kat frekans, bir turun yarı sürede bitmesi demektir.',
  },
  'quiz.phase.q': {
    en: 'Turn the phase until the green wave lies on the dashed one, then press Check.',
    pl: 'Kręć fazą, aż zielona fala położy się na przerywanej, a potem naciśnij Sprawdź.',
    tr: 'Yeşil dalga kesikli dalganın üstüne oturana kadar fazı çevir, sonra Kontrol et’e bas.',
  },
  'quiz.phase.why': {
    en: 'The phase only slides the wave sideways; its size and speed stay the same. Within 15° counts as a match.',
    pl: 'Faza tylko przesuwa falę w bok; jej wielkość i prędkość się nie zmieniają. Różnica do 15° się liczy.',
    tr: 'Faz dalgayı yalnızca yana kaydırır; boyutu ve hızı değişmez. 15°’ye kadar fark kabul edilir.',
  },
  'quiz.count.q': {
    en: 'A chain of circles from chapter III drew this square-ish wave. How many circles were in the chain?',
    pl: 'Łańcuch okręgów z rozdziału III narysował tę prawie prostokątną falę. Ile okręgów miał łańcuch?',
    tr: 'III. bölümdeki bir çember zinciri bu kareye benzeyen dalgayı çizdi. Zincirde kaç çember vardı?',
  },
  'quiz.count.why': {
    en: 'More circles give steeper edges and more, smaller ripples on the flat parts.',
    pl: 'Więcej okręgów to bardziej strome zbocza i więcej drobniejszych zmarszczek na płaskich odcinkach.',
    tr: 'Çember arttıkça kenarlar dikleşir, düz kısımlardaki dalgacıklar çoğalır ve küçülür.',
  },
  'quiz.gibbs.q': {
    en: 'You keep adding circles to a square wave. The spike next to each jump…',
    pl: 'Dokładasz kolejne okręgi do fali prostokątnej. Szpic przy każdym skoku…',
    tr: 'Kare dalgaya çember eklemeye devam ediyorsun. Her sıçramanın yanındaki sivri tepe…',
  },
  'quiz.gibbs.o1': { en: 'keeps about the same height and gets narrower', pl: 'ma mniej więcej tę samą wysokość i robi się węższy', tr: 'yaklaşık aynı yükseklikte kalır ve daralır' },
  'quiz.gibbs.o2': { en: 'shrinks until it disappears', pl: 'maleje, aż zniknie', tr: 'küçülüp kaybolur' },
  'quiz.gibbs.o3': { en: 'grows without limit', pl: 'rośnie bez końca', tr: 'sınırsız büyür' },
  'quiz.gibbs.why': {
    en: 'This is the Gibbs phenomenon: the peak tends to about 1.179, roughly 9 % of the jump.',
    pl: 'To zjawisko Gibbsa: szczyt dąży do około 1,179, czyli mniej więcej 9 % skoku.',
    tr: 'Bu Gibbs olayıdır: tepe yaklaşık 1,179’a, yani sıçramanın kabaca %9’una gider.',
  },
  'quiz.dft.q': {
    en: 'Chapter IV turns a drawing into 512 circles. With all 512 in use, the redrawn line…',
    pl: 'Rozdział IV zamienia rysunek na 512 okręgów. Gdy użyjesz wszystkich 512, odtworzona linia…',
    tr: 'IV. bölüm bir çizimi 512 çembere çevirir. 512’sinin hepsi kullanılınca yeniden çizilen çizgi…',
  },
  'quiz.dft.o1': { en: 'passes exactly through all 512 sample points', pl: 'przechodzi dokładnie przez wszystkie 512 punktów próbek', tr: '512 örnek noktasının hepsinden tam olarak geçer' },
  'quiz.dft.o2': { en: 'is still a blurry sketch', pl: 'wciąż jest rozmytym szkicem', tr: 'hâlâ bulanık bir taslaktır' },
  'quiz.dft.o3': { en: 'turns into a perfect circle', pl: 'zmienia się w idealny okrąg', tr: 'kusursuz bir çembere dönüşür' },
  'quiz.dft.why': {
    en: 'The DFT has an exact inverse: all the circles together give back every sample.',
    pl: 'DFT ma dokładną odwrotność: wszystkie okręgi razem oddają każdą próbkę.',
    tr: 'DFT’nin tam bir tersi vardır: bütün çemberler birlikte her örneği geri verir.',
  },
  'quiz.sizeOrder.q': {
    en: 'You may use only 10 circles to sketch a drawing. Which 10 give the closest sketch?',
    pl: 'Do szkicu możesz użyć tylko 10 okręgów. Które 10 da najbliższy szkic?',
    tr: 'Bir çizimi yalnızca 10 çemberle taslak olarak çizebilirsin. Hangi 10 tanesi en yakın taslağı verir?',
  },
  'quiz.sizeOrder.o1': { en: 'The 10 largest', pl: '10 największych', tr: 'En büyük 10 tanesi' },
  'quiz.sizeOrder.o2': { en: 'The 10 fastest', pl: '10 najszybszych', tr: 'En hızlı 10 tanesi' },
  'quiz.sizeOrder.o3': { en: 'Any 10, it makes no difference', pl: 'Dowolne 10, to bez znaczenia', tr: 'Herhangi 10 tanesi, fark etmez' },
  'quiz.sizeOrder.why': {
    en: 'The error equals the squared sizes of the circles you leave out, so leave out the smallest ones.',
    pl: 'Błąd równa się sumie kwadratów wielkości pominiętych okręgów, więc pomiń najmniejsze.',
    tr: 'Hata, dışarıda bıraktığın çemberlerin boyutlarının karelerinin toplamıdır; bu yüzden en küçükleri bırak.',
  },
  'quiz.specToWave.q': {
    en: 'The bars show how strong harmonics 1 to 8 are. Which wave has this recipe?',
    pl: 'Słupki pokazują siłę harmonicznych od 1 do 8. Która fala ma taki przepis?',
    tr: 'Çubuklar 1’den 8’e harmoniklerin gücünü gösteriyor. Bu tarif hangi dalganın?',
  },
  'quiz.specToWave.why': {
    en: 'One bar is a pure sine; odd harmonics falling as 1/k build the square; all harmonics as 1/k build the sawtooth.',
    pl: 'Jeden słupek to czysty sinus; nieparzyste harmoniczne malejące jak 1/k tworzą prostokąt; wszystkie jak 1/k tworzą piłę.',
    tr: 'Tek çubuk saf sinüstür; 1/k gibi azalan tek harmonikler kareyi, 1/k gibi azalan bütün harmonikler testereyi kurar.',
  },
  'quiz.waveToSpec.q': {
    en: 'Which bars (harmonics 1 to 8) make this wave?',
    pl: 'Które słupki (harmoniczne od 1 do 8) tworzą tę falę?',
    tr: 'Bu dalgayı hangi çubuklar (1’den 8’e harmonikler) oluşturur?',
  },
  'quiz.waveToSpec.why': {
    en: 'Sharp corners need many harmonics. A square wave uses only the odd ones; a sawtooth uses them all.',
    pl: 'Ostre kanty wymagają wielu harmonicznych. Prostokąt używa tylko nieparzystych; piła wszystkich.',
    tr: 'Keskin köşeler çok harmonik ister. Kare dalga yalnız tekleri, testere dalga hepsini kullanır.',
  },
  'quiz.jpegPick.q': {
    en: 'One picture kept 3 numbers per 8×8 block, the other kept 20. Which one kept only 3?',
    pl: 'Jeden obraz zachował 3 liczby na blok 8×8, drugi 20. Który zachował tylko 3?',
    tr: 'Resimlerden biri 8×8 blok başına 3 sayı, diğeri 20 sayı tuttu. Hangisi yalnızca 3 tuttu?',
  },
  'quiz.jpegPick.why': {
    en: 'With few numbers only the smooth parts survive; fine stripes turn into flat 8×8 squares.',
    pl: 'Przy kilku liczbach zostają tylko gładkie fragmenty; drobne prążki zmieniają się w płaskie kwadraty 8×8.',
    tr: 'Az sayıyla yalnızca düzgün kısımlar kalır; ince çizgiler düz 8×8 karelere dönüşür.',
  },
  'quiz.jpegWhat.q': {
    en: 'What does JPEG mostly throw away?',
    pl: 'Co JPEG głównie wyrzuca?',
    tr: 'JPEG çoğunlukla neyi atar?',
  },
  'quiz.jpegWhat.o1': { en: 'Weak, fine-detail patterns inside each 8×8 block', pl: 'Słabe wzory drobnych szczegółów w każdym bloku 8×8', tr: 'Her 8×8 bloğun içindeki zayıf, ince ayrıntı desenlerini' },
  'quiz.jpegWhat.o2': { en: 'Every second row of pixels', pl: 'Co drugi wiersz pikseli', tr: 'Her iki piksel satırından birini' },
  'quiz.jpegWhat.o3': { en: 'The brightest pixels', pl: 'Najjaśniejsze piksele', tr: 'En parlak pikselleri' },
  'quiz.jpegWhat.why': {
    en: 'Most of a block sits in a few strong, smooth patterns; the weak detailed ones can go with little visible loss.',
    pl: 'Większość bloku mieści się w kilku silnych, gładkich wzorach; słabe szczegółowe można usunąć prawie niezauważalnie.',
    tr: 'Bir bloğun çoğu birkaç güçlü, düzgün desende toplanır; zayıf ayrıntılı desenler az görünür kayıpla atılabilir.',
  },
  'quiz.hum.q': {
    en: 'Where is the mains hum in this spectrum? Click it, or choose below.',
    pl: 'Gdzie w tym widmie jest brum sieci? Kliknij go albo wybierz poniżej.',
    tr: 'Bu spektrumda şebeke uğultusu nerede? Üstüne tıkla ya da aşağıdan seç.',
  },
  'quiz.hum.o1': { en: 'The sharp peaks at 50, 100 and 150 Hz', pl: 'Ostre szczyty przy 50, 100 i 150 Hz', tr: '50, 100 ve 150 Hz’deki keskin tepeler' },
  'quiz.hum.o2': { en: 'The group of peaks between 400 Hz and 2.6 kHz', pl: 'Grupa szczytów między 400 Hz a 2,6 kHz', tr: '400 Hz ile 2,6 kHz arasındaki tepe grubu' },
  'quiz.hum.o3': { en: 'The flat floor above 5 kHz', pl: 'Płaskie tło powyżej 5 kHz', tr: '5 kHz’in üstündeki düz taban' },
  'quiz.hum.why': {
    en: 'Mains hum sits at 50 Hz in Europe (60 Hz in North America) and its multiples; the group in the middle is the tune.',
    pl: 'Brum sieci leży przy 50 Hz w Europie (60 Hz w Ameryce Północnej) i jego wielokrotnościach; grupa pośrodku to melodia.',
    tr: 'Şebeke uğultusu Avrupa’da 50 Hz’de (Kuzey Amerika’da 60 Hz) ve katlarındadır; ortadaki grup melodidir.',
  },

  // ───────────── Go deeper (one panel per chapter) ─────────────
  'deeper.summary': { en: 'Go deeper: the maths and further reading', pl: 'Głębiej: matematyka i dalsza lektura', tr: 'Daha derine: matematik ve ileri okuma' },
  'deeper.read': { en: 'Further reading', pl: 'Dalsza lektura', tr: 'İleri okuma' },
  'deep.c1': {
    en: String.raw`<p>In the deferent–epicycle model a planet rides on a small circle, the <em>epicycle</em>, whose centre travels around a large circle, the <em>deferent</em>. With complex numbers its position is \(z(t)=R\,e^{i\omega_1 t}+r\,e^{i\omega_2 t}\). When the epicycle turns fast enough, the planet seen from the centre stops and moves backwards for a while: this is how the model reproduced the <em>retrograde loops</em> of Mars, Jupiter and Saturn.</p><p>Ptolemy’s <em>Almagest</em> (about 150 CE) added refinements such as the eccentric and the equant. Adding further circles gives \(z(t)=\sum_k c_k\,e^{i\omega_k t}\): with enough terms such a sum can follow any periodic path, which is exactly the shape of a Fourier series.</p><p>The machine at the top has two large circles in the frequency ratio 15 : 8 and the radius ratio 1.52 : 1. That is close to Earth and Mars: their orbital periods, 365.25 and about 687 days, are in the ratio 1.88 : 1, and Mars orbits about 1.52 times as far from the Sun as Earth. Four small circles make the loops uneven.</p>`,
    pl: String.raw`<p>W modelu deferentu i epicyklu planeta porusza się po małym okręgu, <em>epicyklu</em>, którego środek wędruje po dużym okręgu, <em>deferencie</em>. Za pomocą liczb zespolonych jej położenie to \(z(t)=R\,e^{i\omega_1 t}+r\,e^{i\omega_2 t}\). Gdy epicykl obraca się dostatecznie szybko, planeta widziana ze środka na chwilę staje i cofa się: tak model odtwarzał <em>pętle ruchu wstecznego</em> Marsa, Jowisza i Saturna.</p><p><em>Almagest</em> Ptolemeusza (około 150 r. n.e.) dodał poprawki, takie jak ekscentryk i ekwant. Dokładając kolejne okręgi, dostajemy \(z(t)=\sum_k c_k\,e^{i\omega_k t}\): przy dostatecznie wielu składnikach taka suma może odtworzyć dowolną okresową drogę, a to jest właśnie postać szeregu Fouriera.</p><p>Maszyna na górze strony ma dwa duże okręgi o stosunku częstotliwości 15 : 8 i stosunku promieni 1,52 : 1. To blisko Ziemi i Marsa: ich okresy obiegu, 365,25 i około 687 dni, mają się jak 1,88 : 1, a Mars krąży mniej więcej 1,52 razy dalej od Słońca niż Ziemia. Cztery małe okręgi sprawiają, że pętle są nierówne.</p>`,
    tr: String.raw`<p>Deferent–episikl modelinde gezegen küçük bir çember olan <em>episikl</em> üzerinde döner; episiklin merkezi de büyük bir çember olan <em>deferent</em> boyunca ilerler. Karmaşık sayılarla konum \(z(t)=R\,e^{i\omega_1 t}+r\,e^{i\omega_2 t}\) olur. Episikl yeterince hızlı döndüğünde, merkezden bakınca gezegen bir süre durur ve geri gider: model Mars, Jüpiter ve Satürn’ün <em>geri hareket ilmeklerini</em> böyle açıklıyordu.</p><p>Batlamyus’un <em>Almagest</em>’i (MS 150 civarı) dış merkezli çember (eksantrik) ve ekuant gibi düzeltmeler ekledi. Yeni çemberler eklendikçe \(z(t)=\sum_k c_k\,e^{i\omega_k t}\) elde edilir: yeterince terimle böyle bir toplam herhangi bir periyodik yolu izleyebilir; bu da tam olarak bir Fourier serisinin biçimidir.</p><p>Sayfanın başındaki makinede iki büyük çemberin frekans oranı 15 : 8, yarıçap oranı 1,52 : 1’dir. Bu, Dünya ile Mars’a yakındır: yörünge süreleri 365,25 ve yaklaşık 687 gün olup oranları 1,88 : 1’dir; Mars da Güneş’e Dünya’nın yaklaşık 1,52 katı uzaklıkta döner. Dört küçük çember ilmekleri düzensiz yapar.</p>`,
  },
  'deep.c2': {
    en: String.raw`<p>Euler’s formula \(e^{i\theta}=\cos\theta+i\sin\theta\) says that a point turning on the unit circle has the cosine as its horizontal shadow and the sine as its vertical one. An arm of length \(A\), going round \(f\) times per second and starting at angle \(\varphi\), is \(A\,e^{i(2\pi f t+\varphi)}\), and its height is \(y(t)=A\sin(2\pi f t+\varphi)\).</p><p>\(\omega=2\pi f\) is the angular frequency in radians per second, and the period is \(T=1/f\). A phase \(\varphi\) is the same as a shift in time by \(\varphi/(2\pi f)\): changing it slides the wave sideways without changing its shape.</p><p>Engineers call this turning arrow a <em>phasor</em>. Adding two waves of the same frequency is just adding their arrows, which is why phasors are the everyday tool for alternating current.</p>`,
    pl: String.raw`<p>Wzór Eulera \(e^{i\theta}=\cos\theta+i\sin\theta\) mówi, że punkt obracający się po okręgu jednostkowym ma cosinus jako cień poziomy i sinus jako cień pionowy. Ramię o długości \(A\), wykonujące \(f\) obrotów na sekundę i zaczynające pod kątem \(\varphi\), to \(A\,e^{i(2\pi f t+\varphi)}\), a jego wysokość to \(y(t)=A\sin(2\pi f t+\varphi)\).</p><p>\(\omega=2\pi f\) to częstotliwość kątowa w radianach na sekundę, a okres wynosi \(T=1/f\). Faza \(\varphi\) to to samo co przesunięcie w czasie o \(\varphi/(2\pi f)\): jej zmiana przesuwa falę w bok, nie zmieniając jej kształtu.</p><p>Inżynierowie nazywają tę obracającą się strzałkę <em>wskazem</em> (fazorem). Dodawanie dwóch fal o tej samej częstotliwości to po prostu dodawanie strzałek, dlatego wskazy są codziennym narzędziem w obwodach prądu przemiennego.</p>`,
    tr: String.raw`<p>Euler formülü \(e^{i\theta}=\cos\theta+i\sin\theta\), birim çember üzerinde dönen bir noktanın yatay gölgesinin kosinüs, dikey gölgesinin sinüs olduğunu söyler. Uzunluğu \(A\) olan, saniyede \(f\) tur atan ve \(\varphi\) açısından başlayan bir kol \(A\,e^{i(2\pi f t+\varphi)}\) ile yazılır; yüksekliği de \(y(t)=A\sin(2\pi f t+\varphi)\) olur.</p><p>\(\omega=2\pi f\) saniyedeki radyan cinsinden açısal frekanstır, periyot ise \(T=1/f\). Bir \(\varphi\) fazı, zamanda \(\varphi/(2\pi f)\) kadar kaymayla aynıdır: onu değiştirmek dalganın biçimini bozmadan yana kaydırır.</p><p>Mühendisler bu dönen oka <em>fazör</em> der. Aynı frekanstaki iki dalgayı toplamak, oklarını toplamaktan ibarettir; fazörlerin alternatif akımda günlük araç olmasının nedeni budur.</p>`,
  },
  'deep.c3': {
    en: String.raw`<p>A function with period \(2\pi\) can be written as \[f(x)=\tfrac{a_0}{2}+\sum_{k\ge1}\big(a_k\cos kx+b_k\sin kx\big)\] with \(b_k=\tfrac1\pi\int_{-\pi}^{\pi}f(x)\sin kx\,dx\) (and \(a_k\) the same with cosine). For the square wave, \(+1\) on \((0,\pi)\) and \(-1\) on \((-\pi,0)\), every \(a_k\) is 0 and \(b_k=\tfrac{4}{\pi k}\) for odd \(k\), 0 for even \(k\).</p><p>The series converges to the wave everywhere except at the jumps, where it converges to the midpoint. Near each jump the partial sums overshoot: the peak tends to \(\tfrac{2}{\pi}\,\mathrm{Si}(\pi)\approx1.179\), about 9 % of the jump, however many terms you take; only the spike gets narrower. This is the <em>Gibbs phenomenon</em>.</p><p>The triangle wave has no jumps; its coefficients fall like \(1/k^2\) instead of \(1/k\), and its partial sums converge much faster. The smoother a signal, the faster its coefficients die away.</p>`,
    pl: String.raw`<p>Funkcję o okresie \(2\pi\) można zapisać jako \[f(x)=\tfrac{a_0}{2}+\sum_{k\ge1}\big(a_k\cos kx+b_k\sin kx\big)\], gdzie \(b_k=\tfrac1\pi\int_{-\pi}^{\pi}f(x)\sin kx\,dx\) (a \(a_k\) tak samo z cosinusem). Dla fali prostokątnej, równej \(+1\) na \((0,\pi)\) i \(-1\) na \((-\pi,0)\), wszystkie \(a_k\) są zerowe, a \(b_k=\tfrac{4}{\pi k}\) dla nieparzystych \(k\) i 0 dla parzystych.</p><p>Szereg zbiega do fali wszędzie poza skokami, gdzie zbiega do środka skoku. Przy każdym skoku sumy częściowe przestrzeliwują: szczyt dąży do \(\tfrac{2}{\pi}\,\mathrm{Si}(\pi)\approx1{,}179\), czyli około 9 % wysokości skoku, bez względu na liczbę składników; zwęża się tylko sam szpic. To <em>zjawisko Gibbsa</em>.</p><p>Fala trójkątna nie ma skoków; jej współczynniki maleją jak \(1/k^2\), a nie \(1/k\), więc sumy częściowe zbiegają dużo szybciej. Im gładszy sygnał, tym szybciej zanikają jego współczynniki.</p>`,
    tr: String.raw`<p>Periyodu \(2\pi\) olan bir fonksiyon \[f(x)=\tfrac{a_0}{2}+\sum_{k\ge1}\big(a_k\cos kx+b_k\sin kx\big)\] biçiminde yazılabilir; burada \(b_k=\tfrac1\pi\int_{-\pi}^{\pi}f(x)\sin kx\,dx\), \(a_k\) de kosinüsle aynı şekilde bulunur. \((0,\pi)\) aralığında \(+1\), \((-\pi,0)\) aralığında \(-1\) olan kare dalga için bütün \(a_k\) sıfırdır; tek \(k\) için \(b_k=\tfrac{4}{\pi k}\), çift \(k\) için 0’dır.</p><p>Seri, sıçramalar dışında her yerde dalgaya yakınsar; sıçramalarda ise orta noktaya yakınsar. Her sıçramanın yanında kısmi toplamlar hedefi aşar: tepe, kaç terim alınırsa alınsın \(\tfrac{2}{\pi}\,\mathrm{Si}(\pi)\approx1{,}179\) değerine, yani sıçramanın yaklaşık %9’una gider; yalnızca sivri tepe daralır. Buna <em>Gibbs olayı</em> denir.</p><p>Üçgen dalgada sıçrama yoktur; katsayıları \(1/k\) yerine \(1/k^2\) gibi küçülür ve kısmi toplamlar çok daha hızlı yakınsar. Sinyal ne kadar düzgünse katsayıları o kadar hızlı söner.</p>`,
  },
  'deep.c4': {
    en: String.raw`<p>The drawing is sampled at \(N=512\) points \(z_n\), evenly spaced along its length. The discrete Fourier transform \(X_k=\tfrac1N\sum_{n=0}^{N-1}z_n\,e^{-2\pi i kn/N}\) has an exact inverse, \(z_n=\sum_k X_k\,e^{2\pi i kn/N}\): with all 512 circles the samples come back exactly. Each \(X_k\) is one circle: radius \(|X_k|\), turning \(k\) times per loop (negative \(k\) turns clockwise), starting at angle \(\arg X_k\).</p><p>Keeping the largest circles is the best choice in a precise sense. By Parseval’s theorem the mean squared error equals the sum of \(|X_k|^2\) over the circles left out, so leaving out the smallest ones loses the least.</p><p>Computed directly, the DFT needs about \(N^2\) multiplications; the fast Fourier transform (FFT) needs about \(N\log_2 N\). For 512 points that is roughly 4 600 instead of 262 000. Cooley and Tukey published the FFT in 1965; Gauss had used a similar method around 1805 in work that was not published in his lifetime.</p>`,
    pl: String.raw`<p>Rysunek jest próbkowany w \(N=512\) punktach \(z_n\), równo rozłożonych wzdłuż jego długości. Dyskretna transformata Fouriera \(X_k=\tfrac1N\sum_{n=0}^{N-1}z_n\,e^{-2\pi i kn/N}\) ma dokładną odwrotność \(z_n=\sum_k X_k\,e^{2\pi i kn/N}\): przy wszystkich 512 okręgach próbki wracają dokładnie. Każde \(X_k\) to jeden okrąg: promień \(|X_k|\), \(k\) obrotów na pętlę (ujemne \(k\) kręci się zgodnie z ruchem wskazówek zegara), kąt początkowy \(\arg X_k\).</p><p>Zachowanie największych okręgów to w ścisłym sensie najlepszy wybór. Z twierdzenia Parsevala błąd średniokwadratowy równa się sumie \(|X_k|^2\) po pominiętych okręgach, więc pominięcie najmniejszych traci najmniej.</p><p>Liczona wprost DFT wymaga około \(N^2\) mnożeń, a szybka transformata Fouriera (FFT) około \(N\log_2 N\). Dla 512 punktów to mniej więcej 4 600 zamiast 262 000. Cooley i Tukey opublikowali FFT w 1965 roku; Gauss użył podobnej metody około 1805 roku w pracy, której nie opublikowano za jego życia.</p>`,
    tr: String.raw`<p>Çizim, uzunluğu boyunca eşit aralıklı \(N=512\) noktada \(z_n\) örneklenir. Ayrık Fourier dönüşümü \(X_k=\tfrac1N\sum_{n=0}^{N-1}z_n\,e^{-2\pi i kn/N}\)’nin tam bir tersi vardır: \(z_n=\sum_k X_k\,e^{2\pi i kn/N}\). 512 çemberin hepsiyle örnekler birebir geri gelir. Her \(X_k\) bir çemberdir: yarıçapı \(|X_k|\), tur başına \(k\) dönüş (negatif \(k\) saat yönünde döner), başlangıç açısı \(\arg X_k\).</p><p>En büyük çemberleri tutmak, kesin bir anlamda en iyi seçimdir. Parseval teoremine göre ortalama kare hata, dışarıda bırakılan çemberlerin \(|X_k|^2\) toplamına eşittir; bu yüzden en küçükleri atmak en az kaybı verir.</p><p>Doğrudan hesaplanan DFT yaklaşık \(N^2\) çarpma ister; hızlı Fourier dönüşümü (FFT) ise yaklaşık \(N\log_2 N\). 512 nokta için bu, 262 000 yerine kabaca 4 600 demektir. Cooley ve Tukey FFT’yi 1965’te yayımladı; Gauss benzer bir yöntemi 1805 civarında, sağlığında yayımlanmamış bir çalışmasında kullanmıştı.</p>`,
  },
  'deep.c5': {
    en: String.raw`<p>A sound sampled \(f_s\) times per second can only hold frequencies up to \(f_s/2\), the Nyquist frequency. That is why audio uses 44.1 or 48 kHz: a little more than twice the roughly 20 kHz limit of human hearing.</p><p>The measured spectrum comes from the Web Audio <code>AnalyserNode</code>: it takes the latest 8 192 samples, applies a Blackman window, runs an FFT and smooths the result over time. At 48 000 samples per second each FFT bin is \(48\,000/8\,192\approx5.9\) Hz wide. To place a whistle more precisely than one bin, a parabola is fitted through the strongest bin \(\beta\) and its neighbours \(\alpha,\gamma\): \(\delta=\tfrac12\,\tfrac{\alpha-\gamma}{\alpha-2\beta+\gamma}\), \(f=(k+\delta)\,f_s/N\).</p><p>Two instruments playing the same note differ in how strong their harmonics are, and that is a large part of what we hear as <em>timbre</em>. Organ drawbars mix harmonics by hand in much the same way as the eight sliders.</p>`,
    pl: String.raw`<p>Dźwięk próbkowany \(f_s\) razy na sekundę może zawierać tylko częstotliwości do \(f_s/2\), czyli częstotliwości Nyquista. Dlatego audio używa 44,1 lub 48 kHz: nieco ponad dwa razy więcej niż mniej więcej 20 kHz, granica ludzkiego słuchu.</p><p>Mierzone widmo pochodzi z węzła <code>AnalyserNode</code> w Web Audio: bierze on ostatnie 8 192 próbki, nakłada okno Blackmana, liczy FFT i wygładza wynik w czasie. Przy 48 000 próbek na sekundę każdy prążek FFT ma szerokość \(48\,000/8\,192\approx5{,}9\) Hz. Aby wskazać gwizd dokładniej niż jeden prążek, przez najsilniejszy prążek \(\beta\) i jego sąsiadów \(\alpha,\gamma\) prowadzi się parabolę: \(\delta=\tfrac12\,\tfrac{\alpha-\gamma}{\alpha-2\beta+\gamma}\), \(f=(k+\delta)\,f_s/N\).</p><p>Dwa instrumenty grające tę samą nutę różnią się siłą harmonicznych, a to w dużej mierze słyszymy jako <em>barwę dźwięku</em>. Suwaki rejestrowe w organach mieszają harmoniczne ręcznie, bardzo podobnie jak osiem suwaków tutaj.</p>`,
    tr: String.raw`<p>Saniyede \(f_s\) kez örneklenen bir ses, ancak \(f_s/2\)’ye kadar olan frekansları taşıyabilir; buna Nyquist frekansı denir. Ses kayıtlarının 44,1 ya da 48 kHz kullanmasının nedeni budur: insan kulağının yaklaşık 20 kHz’lik sınırının iki katından biraz fazlası.</p><p>Ölçülen spektrum Web Audio’nun <code>AnalyserNode</code> düğümünden gelir: son 8 192 örneği alır, Blackman penceresi uygular, FFT hesaplar ve sonucu zamanda yumuşatır. Saniyede 48 000 örnekte her FFT kutusu \(48\,000/8\,192\approx5{,}9\) Hz genişliğindedir. Bir ıslığı tek kutudan daha hassas bulmak için en güçlü kutu \(\beta\) ve komşuları \(\alpha,\gamma\) üzerinden bir parabol geçirilir: \(\delta=\tfrac12\,\tfrac{\alpha-\gamma}{\alpha-2\beta+\gamma}\), \(f=(k+\delta)\,f_s/N\).</p><p>Aynı notayı çalan iki çalgı, harmoniklerinin gücüyle ayrılır; <em>tını</em> diye duyduğumuz şeyin büyük kısmı budur. Orgdaki çekme kollar da harmonikleri buradaki sekiz kaydırıcıya çok benzer biçimde elle karıştırır.</p>`,
  },
  'deep.c6': {
    en: String.raw`<p>The 8×8 DCT writes a block as a mix of 64 cosine patterns, from flat (top left) to the finest checkerboard (bottom right). It uses cosines only because that version behaves as if the block were mirrored at its edges, so there is no artificial jump at the border; the energy of smooth areas then gathers in a few low-frequency coefficients.</p><p>A real baseline JPEG encoder (described by Wallace in 1991) converts colour into brightness and two colour-difference channels, often stores colour at a lower resolution, takes the 8×8 DCT, divides each coefficient by a step from a quantisation table and rounds it, then lists the coefficients in zig-zag order and packs them with run-length and Huffman coding. In common encoders the quality setting scales the quantisation table.</p><p>The quality number shown is \(\mathrm{PSNR}=10\log_{10}\!\big(255^2/\mathrm{MSE}\big)\) dB, where MSE is the mean squared pixel error. It is easy to compute but does not always match what eyes notice: blockiness along block edges is more visible than its PSNR suggests.</p>`,
    pl: String.raw`<p>DCT 8×8 zapisuje blok jako mieszankę 64 wzorów cosinusowych, od płaskiego (lewy górny róg) po najdrobniejszą szachownicę (prawy dolny). Używa samych cosinusów, bo taka wersja zachowuje się tak, jakby blok był odbity lustrzanie na brzegach, więc na granicy nie ma sztucznego skoku; energia gładkich obszarów skupia się wtedy w kilku współczynnikach niskich częstotliwości.</p><p>Prawdziwy koder JPEG w wersji podstawowej (opisany przez Wallace’a w 1991 roku) zamienia kolor na jasność i dwa kanały różnic koloru, często zapisuje kolor w niższej rozdzielczości, liczy DCT 8×8, dzieli każdy współczynnik przez krok z tablicy kwantyzacji i zaokrągla, a potem ustawia współczynniki zygzakiem i pakuje je kodowaniem długości serii i kodem Huffmana. W popularnych koderach ustawienie jakości skaluje tablicę kwantyzacji.</p><p>Pokazana miara jakości to \(\mathrm{PSNR}=10\log_{10}\!\big(255^2/\mathrm{MSE}\big)\) dB, gdzie MSE to średni kwadrat błędu piksela. Łatwo ją policzyć, ale nie zawsze odpowiada temu, co widzi oko: kanciastość na brzegach bloków jest bardziej widoczna, niż sugeruje PSNR.</p>`,
    tr: String.raw`<p>8×8 DCT, bir bloğu düz desenden (sol üst) en ince dama desenine (sağ alt) kadar 64 kosinüs deseninin karışımı olarak yazar. Yalnızca kosinüs kullanır, çünkü bu biçim bloğu kenarlarında aynalanmış gibi ele alır; böylece sınırda yapay bir sıçrama oluşmaz ve düzgün bölgelerin enerjisi birkaç düşük frekanslı katsayıda toplanır.</p><p>Gerçek bir temel JPEG kodlayıcısı (Wallace’ın 1991’de anlattığı biçimde) rengi parlaklığa ve iki renk farkı kanalına çevirir, rengi çoğu zaman daha düşük çözünürlükte saklar, 8×8 DCT alır, her katsayıyı niceleme tablosundaki bir adıma bölüp yuvarlar, sonra katsayıları zikzak sırasıyla dizip sıra uzunluğu ve Huffman kodlamasıyla paketler. Yaygın kodlayıcılarda kalite ayarı niceleme tablosunu ölçekler.</p><p>Gösterilen kalite sayısı \(\mathrm{PSNR}=10\log_{10}\!\big(255^2/\mathrm{MSE}\big)\) dB’dir; MSE, piksel hatasının karelerinin ortalamasıdır. Hesaplaması kolaydır ama gözün fark ettiğiyle her zaman örtüşmez: blok kenarlarındaki köşelilik, PSNR’nin düşündürdüğünden daha görünürdür.</p>`,
  },
  'deep.c7': {
    en: String.raw`<p>Multiplying the spectrum by \(H(f)\) is the same as convolving the signal with a short pattern \(h(t)\), the inverse transform of \(H\): \(y=h*x \iff Y=H\cdot X\). This is the convolution theorem, and it is why filters can be designed with frequencies and then run on the samples.</p><p>A hard on/off edge in \(H\) is a jump, and jumps bring the Gibbs effect back: the pattern \(h(t)\) rings, so a brick-wall filter adds faint echoes around sharp sounds. Practical filters use gentle slopes instead of vertical edges.</p><p>Here the whole four-second recording is transformed at once (\(2^{17}\) samples). Real-time systems such as phone calls work on short overlapping blocks, or use filters that run sample by sample. Mains hum sits at 50 Hz in Europe and 60 Hz in North America, plus its multiples.</p>`,
    pl: String.raw`<p>Mnożenie widma przez \(H(f)\) to to samo co splot sygnału z krótkim wzorem \(h(t)\), odwrotną transformatą \(H\): \(y=h*x \iff Y=H\cdot X\). To twierdzenie o splocie i dzięki niemu filtry można projektować w częstotliwościach, a uruchamiać na próbkach.</p><p>Twarda krawędź „włącz/wyłącz” w \(H\) to skok, a skoki przywracają zjawisko Gibbsa: wzór \(h(t)\) dzwoni, więc filtr „ceglany mur” dodaje słabe echa wokół ostrych dźwięków. Praktyczne filtry mają łagodne zbocza zamiast pionowych krawędzi.</p><p>Tutaj całe czterosekundowe nagranie jest przekształcane naraz (\(2^{17}\) próbek). Systemy czasu rzeczywistego, takie jak rozmowy telefoniczne, pracują na krótkich, zachodzących na siebie blokach albo używają filtrów działających próbka po próbce. Brum sieci leży przy 50 Hz w Europie i 60 Hz w Ameryce Północnej, plus jego wielokrotności.</p>`,
    tr: String.raw`<p>Spektrumu \(H(f)\) ile çarpmak, sinyali \(H\)’nin ters dönüşümü olan kısa bir \(h(t)\) deseniyle evrişime (konvolüsyona) sokmakla aynıdır: \(y=h*x \iff Y=H\cdot X\). Buna evrişim teoremi denir; filtrelerin frekanslarla tasarlanıp örnekler üzerinde çalıştırılabilmesinin nedeni budur.</p><p>\(H\)’deki sert bir aç/kapa kenarı bir sıçramadır ve sıçramalar Gibbs etkisini geri getirir: \(h(t)\) deseni çınlar, bu yüzden “tuğla duvar” bir filtre keskin seslerin çevresine hafif yankılar ekler. Gerçek filtreler dikey kenarlar yerine yumuşak eğimler kullanır.</p><p>Burada dört saniyelik kaydın tamamı tek seferde dönüştürülür (\(2^{17}\) örnek). Telefon görüşmeleri gibi gerçek zamanlı sistemler kısa, üst üste binen bloklarla çalışır ya da örnek örnek işleyen filtreler kullanır. Şebeke uğultusu Avrupa’da 50 Hz’de, Kuzey Amerika’da 60 Hz’dedir; katları da eklenir.</p>`,
  },

  // ───────────── Footer ─────────────
  'foot.title': { en: 'Glossary and sources', pl: 'Słowniczek i źródła', tr: 'Sözlük ve kaynaklar' },
  'foot.glossary': { en: 'Glossary', pl: 'Słowniczek', tr: 'Sözlük' },
  'foot.sources': { en: 'Sources and further reading', pl: 'Źródła i dalsza lektura', tr: 'Kaynaklar ve ileri okuma' },
  'foot.credit': {
    en: 'Made by <strong>Hasan Erdoğan</strong> for the Prompt Engineering course at VIZJA University, Warsaw. Built with Claude Code.',
    pl: 'Autor: <strong>Hasan Erdoğan</strong>, w ramach zajęć z Prompt Engineeringu na Uniwersytecie VIZJA w Warszawie. Zbudowano z pomocą Claude Code.',
    tr: '<strong>Hasan Erdoğan</strong> tarafından, Varşova’daki VIZJA Üniversitesi’nin Prompt Engineering dersi için hazırlandı. Claude Code ile geliştirildi.',
  },
  'foot.libs': {
    en: 'Built with three.js, GSAP, Lenis and KaTeX; exact versions and licences are listed in <code>vendor/VERSIONS.md</code>. Typefaces: Spectral and Atkinson Hyperlegible Next (SIL Open Font License).',
    pl: 'Zbudowano z użyciem three.js, GSAP, Lenis i KaTeX; dokładne wersje i licencje są w pliku <code>vendor/VERSIONS.md</code>. Kroje pisma: Spectral i Atkinson Hyperlegible Next (SIL Open Font License).',
    tr: 'three.js, GSAP, Lenis ve KaTeX ile yapıldı; tam sürümler ve lisanslar <code>vendor/VERSIONS.md</code> dosyasında. Yazı tipleri: Spectral ve Atkinson Hyperlegible Next (SIL Open Font License).',
  },

  // ───────────── Glossary (used by tooltips and the footer) ─────────────
  'gloss.epicycle.term': { en: 'Epicycle', pl: 'Epicykl', tr: 'Episikl' },
  'gloss.epicycle.def': {
    en: 'A small circle whose centre moves along a bigger circle. Greek astronomers used them to model the looping paths of the planets.',
    pl: 'Mały okrąg, którego środek porusza się po większym okręgu. Greccy astronomowie opisywali w ten sposób pętle w ruchu planet.',
    tr: 'Merkezi daha büyük bir çemberin üzerinde dolaşan küçük bir çember. Yunan gökbilimciler gezegenlerin ilmek çizen yollarını bununla modelledi.',
  },
  'gloss.sine.term': { en: 'Sine wave', pl: 'Sinusoida', tr: 'Sinüs dalgası' },
  'gloss.sine.def': {
    en: 'The smooth, endlessly repeating wave traced by the height of a point that turns steadily on a circle.',
    pl: 'Gładka, powtarzająca się bez końca fala, którą kreśli wysokość punktu obracającego się równomiernie po okręgu.',
    tr: 'Bir çember üzerinde düzgünce dönen bir noktanın yüksekliğinin çizdiği, yumuşak ve sonsuza dek tekrar eden dalga.',
  },
  'gloss.phasor.term': { en: 'Phasor', pl: 'Wskaz (fazor)', tr: 'Fazör' },
  'gloss.phasor.def': {
    en: 'A turning arrow that stands for a wave: its length is the amplitude, its starting angle is the phase, and its turning rate is the frequency.',
    pl: 'Obracająca się strzałka, która reprezentuje falę: jej długość to amplituda, kąt początkowy to faza, a tempo obrotu to częstotliwość.',
    tr: 'Bir dalgayı temsil eden dönen ok: uzunluğu genlik, başlangıç açısı faz, dönme hızı ise frekanstır.',
  },
  'gloss.frequency.term': { en: 'Frequency', pl: 'Częstotliwość', tr: 'Frekans' },
  'gloss.frequency.def': {
    en: 'How many full turns (cycles) happen each second, measured in hertz (Hz).',
    pl: 'Liczba pełnych obrotów (cykli) na sekundę, mierzona w hercach (Hz).',
    tr: 'Her saniyede kaç tam tur (devir) olduğu; hertz (Hz) ile ölçülür.',
  },
  'gloss.amplitude.term': { en: 'Amplitude', pl: 'Amplituda', tr: 'Genlik' },
  'gloss.amplitude.def': {
    en: 'The size of a wave: the radius of its circle, or how far the wave swings away from the middle.',
    pl: 'Wielkość fali: promień jej okręgu, czyli to, jak daleko fala wychyla się od środka.',
    tr: 'Dalganın büyüklüğü: çemberinin yarıçapı, yani dalganın ortadan ne kadar uzağa salındığı.',
  },
  'gloss.phase.term': { en: 'Phase', pl: 'Faza', tr: 'Faz' },
  'gloss.phase.def': {
    en: 'Where on the circle the point starts, given as an angle. Two waves with the same frequency can differ in phase alone.',
    pl: 'Miejsce na okręgu, z którego startuje punkt, podane jako kąt. Dwie fale o tej samej częstotliwości mogą różnić się wyłącznie fazą.',
    tr: 'Noktanın çember üzerinde nereden başladığı, açı olarak. Aynı frekanstaki iki dalga yalnızca fazları bakımından da farklı olabilir.',
  },
  'gloss.harmonic.term': { en: 'Harmonic', pl: 'Harmoniczna', tr: 'Harmonik' },
  'gloss.harmonic.def': {
    en: 'A wave whose frequency is a whole-number multiple of a base frequency: 2×, 3×, 4× and so on.',
    pl: 'Fala, której częstotliwość jest całkowitą wielokrotnością częstotliwości podstawowej: 2×, 3×, 4× i tak dalej.',
    tr: 'Frekansı bir temel frekansın tam sayı katı olan dalga: 2×, 3×, 4× ve böyle devam eder.',
  },
  'gloss.fourierSeries.term': { en: 'Fourier series', pl: 'Szereg Fouriera', tr: 'Fourier serisi' },
  'gloss.fourierSeries.def': {
    en: 'Writing a repeating signal as a sum of sines and cosines whose frequencies are multiples of one base frequency.',
    pl: 'Zapis sygnału okresowego jako sumy sinusów i cosinusów, których częstotliwości są wielokrotnościami jednej częstotliwości podstawowej.',
    tr: 'Tekrar eden bir sinyali, frekansları tek bir temel frekansın katları olan sinüs ve kosinüslerin toplamı olarak yazmak.',
  },
  'gloss.gibbs.term': { en: 'Gibbs phenomenon', pl: 'Zjawisko Gibbsa', tr: 'Gibbs olgusu' },
  'gloss.gibbs.def': {
    en: 'Next to a sudden jump, a sum of sine waves overshoots by about 9% of the jump. Adding more terms makes the spike narrower, but not lower.',
    pl: 'Przy nagłym skoku suma sinusoid przestrzeliwuje o około 9% wysokości skoku. Więcej składników zwęża ten szpic, ale go nie obniża.',
    tr: 'Ani bir sıçramanın yanında sinüs dalgalarının toplamı, sıçramanın yaklaşık %9’u kadar fazla çıkar. Daha çok terim eklemek bu sivriliği daraltır ama alçaltmaz.',
  },
  'gloss.dft.term': { en: 'DFT', pl: 'DFT', tr: 'DFT' },
  'gloss.dft.def': {
    en: 'Discrete Fourier transform: it takes N samples and returns N complex numbers, which give the size and starting angle of each circle.',
    pl: 'Dyskretna transformata Fouriera: z N próbek tworzy N liczb zespolonych, które określają wielkość i kąt początkowy każdego okręgu.',
    tr: 'Ayrık Fourier dönüşümü: N örnek alır ve N karmaşık sayı verir; bu sayılar her çemberin boyutunu ve başlangıç açısını belirler.',
  },
  'gloss.fft.term': { en: 'FFT', pl: 'FFT', tr: 'FFT' },
  'gloss.fft.def': {
    en: 'Fast Fourier transform: a clever way to compute the DFT in about N log N steps instead of N². It is the reason a phone can do this in real time.',
    pl: 'Szybka transformata Fouriera: sprytny sposób liczenia DFT w około N log N krokach zamiast N². Dzięki niej telefon robi to w czasie rzeczywistym.',
    tr: 'Hızlı Fourier dönüşümü: DFT’yi N² yerine yaklaşık N log N adımda hesaplamanın akıllıca bir yolu. Telefonların bunu gerçek zamanlı yapabilmesinin nedeni budur.',
  },
  'gloss.spectrum.term': { en: 'Spectrum', pl: 'Widmo', tr: 'Spektrum' },
  'gloss.spectrum.def': {
    en: 'A chart of how much of each frequency a signal contains.',
    pl: 'Wykres pokazujący, ile każdej częstotliwości zawiera sygnał.',
    tr: 'Bir sinyalin her frekanstan ne kadar içerdiğini gösteren grafik.',
  },
  'gloss.dct.term': { en: 'DCT', pl: 'DCT', tr: 'DCT' },
  'gloss.dct.def': {
    en: 'Discrete cosine transform: a relative of the DFT that uses only cosines, which suits image blocks well. JPEG applies it to blocks of 8×8 pixels.',
    pl: 'Dyskretna transformata kosinusowa: krewna DFT, która używa wyłącznie kosinusów, co dobrze pasuje do bloków obrazu. JPEG stosuje ją do bloków 8×8 pikseli.',
    tr: 'Ayrık kosinüs dönüşümü: yalnızca kosinüs kullanan, DFT’nin bir akrabası; görüntü bloklarına çok uygundur. JPEG bunu 8×8 piksellik bloklara uygular.',
  },
  'gloss.filter.term': { en: 'Filter', pl: 'Filtr', tr: 'Filtre' },
  'gloss.filter.def': {
    en: 'Something that lets some frequencies through and holds others back. In the Fourier picture it is simple: multiply each frequency by a number between 0 (blocked) and 1 (passed), then transform back.',
    pl: 'Coś, co przepuszcza jedne częstotliwości, a zatrzymuje inne. W ujęciu Fouriera to proste: pomnóż każdą częstotliwość przez liczbę od 0 (zablokowana) do 1 (przepuszczona) i wróć transformatą odwrotną.',
    tr: 'Bazı frekansları geçirip bazılarını tutan şey. Fourier bakışıyla basittir: her frekansı 0 (engellendi) ile 1 (geçti) arasında bir sayıyla çarp, sonra geri dönüştür.',
  },
  'gloss.psnr.term': { en: 'PSNR', pl: 'PSNR', tr: 'PSNR' },
  'gloss.psnr.def': {
    en: 'Peak signal-to-noise ratio: how close a compressed picture is to the original, in decibels. It compares the pixel errors with the largest possible pixel value; higher means closer.',
    pl: 'Szczytowy stosunek sygnału do szumu: jak bardzo skompresowany obraz przypomina oryginał, w decybelach. Porównuje błędy pikseli z największą możliwą wartością piksela; więcej znaczy bliżej.',
    tr: 'Tepe sinyal-gürültü oranı: sıkıştırılmış bir resmin asıl resme ne kadar yakın olduğunu desibel olarak verir. Piksel hatalarını en büyük olası piksel değeriyle karşılaştırır; yüksek değer daha yakın demektir.',
  },
};

export const glossaryKeys = [
  'gloss.epicycle', 'gloss.sine', 'gloss.phasor', 'gloss.frequency', 'gloss.amplitude', 'gloss.phase',
  'gloss.harmonic', 'gloss.fourierSeries', 'gloss.gibbs', 'gloss.dft', 'gloss.fft', 'gloss.spectrum',
  'gloss.dct', 'gloss.psnr', 'gloss.filter',
];

// Sources keep their original titles (not translated).
export const sources = [
  { title: 'Ptolemy’s Almagest', by: 'translated by G. J. Toomer, Duckworth 1984' },
  { title: 'The Mathematical Power of Epicyclical Astronomy', by: 'N. R. Hanson, Isis 51(2), 1960' },
  { title: 'Théorie analytique de la chaleur', by: 'J. Fourier, 1822' },
  { title: 'The Gibbs–Wilbraham phenomenon: an episode in Fourier analysis', by: 'E. Hewitt and R. E. Hewitt, Archive for History of Exact Sciences 21, 1979' },
  { title: 'An algorithm for the machine calculation of complex Fourier series', by: 'J. W. Cooley and J. W. Tukey, Mathematics of Computation 19, 1965' },
  { title: 'The JPEG still picture compression standard', by: 'G. K. Wallace, Communications of the ACM 34(4), 1991' },
  { title: 'The Scientist and Engineer’s Guide to Digital Signal Processing', by: 'S. W. Smith', url: 'https://www.dspguide.com/' },
  { title: 'An Interactive Introduction to Fourier Transforms', by: 'J. Swanson', url: 'https://www.jezzamon.com/fourier/' },
  { title: 'But what is a Fourier series? From heat flow to drawing with circles', by: '3Blue1Brown', url: 'https://www.3blue1brown.com/lessons/fourier-series' },
  { title: 'Web Audio API', by: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API' },
];

// Further reading under each chapter (titles are the pages' own names, so they stay untranslated).
export const deeperLinks = {
  c1: [
    { title: 'Deferent and epicycle', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Deferent_and_epicycle' },
    { title: 'Equant', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Equant' },
    { title: 'Apparent retrograde motion', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Apparent_retrograde_motion' },
  ],
  c2: [
    { title: 'Euler’s formula', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Euler%27s_formula' },
    { title: 'Phasor', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Phasor' },
    { title: 'Circles, Sines and Signals', by: 'Jack Schaedler', url: 'https://jackschaedler.github.io/circles-sines-signals/' },
  ],
  c3: [
    { title: 'Fourier series', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Fourier_series' },
    { title: 'Gibbs phenomenon', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Gibbs_phenomenon' },
    { title: 'But what is a Fourier series?', by: '3Blue1Brown', url: 'https://www.3blue1brown.com/lessons/fourier-series' },
  ],
  c4: [
    { title: 'Discrete Fourier transform', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Discrete_Fourier_transform' },
    { title: 'Fast Fourier transform', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Fast_Fourier_transform' },
    { title: 'The Scientist and Engineer’s Guide to DSP, ch. 8 and 12', by: 'S. W. Smith', url: 'https://www.dspguide.com/ch8.htm' },
    { title: 'An Interactive Introduction to Fourier Transforms', by: 'Jez Swanson', url: 'https://www.jezzamon.com/fourier/' },
  ],
  c5: [
    { title: 'AnalyserNode', by: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/API/AnalyserNode' },
    { title: 'Harmonic series (music)', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Harmonic_series_(music)' },
    { title: 'Nyquist–Shannon sampling theorem', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Nyquist%E2%80%93Shannon_sampling_theorem' },
  ],
  c6: [
    { title: 'JPEG', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/JPEG' },
    { title: 'Discrete cosine transform', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Discrete_cosine_transform' },
    { title: 'The Scientist and Engineer’s Guide to DSP, ch. 27: Data compression', by: 'S. W. Smith', url: 'https://www.dspguide.com/ch27.htm' },
  ],
  c7: [
    { title: 'Convolution theorem', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Convolution_theorem' },
    { title: 'Mains hum', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Mains_hum' },
    { title: 'The Scientist and Engineer’s Guide to DSP, ch. 14: Introduction to digital filters', by: 'S. W. Smith', url: 'https://www.dspguide.com/ch14.htm' },
  ],
};
