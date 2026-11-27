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
    en: 'An interactive explainer of Fourier analysis: epicycles, waves, drawing with circles, sound, JPEG compression and Doppler radar.',
    pl: 'Interaktywne wprowadzenie do analizy Fouriera: epicykle, fale, rysowanie okręgami, dźwięk, kompresja JPEG i radar dopplerowski.',
    tr: 'Fourier analizine etkileşimli bir giriş: episikller, dalgalar, çemberlerle çizim, ses, JPEG sıkıştırma ve Doppler radarı.',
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
  'nav.c7': { en: 'Radar', pl: 'Radar', tr: 'Radar' },
  'nav.c8': { en: 'Challenge arena', pl: 'Sprawdź się', tr: 'Kendini sına' },

  // ───────────── I. Hero ─────────────
  'hero.title1': { en: 'Everything', pl: 'Wszystko', tr: 'Her şey' },
  'hero.title2': { en: 'is circles', pl: 'to okręgi', tr: 'çemberdir' },
  'hero.sub': {
    en: 'Fourier, from Ptolemy to your phone',
    pl: 'Fourier od Ptolemeusza po twój telefon',
    tr: 'Batlamyus’tan telefonuna Fourier',
  },
  'hero.lede': {
    en: 'Ancient astronomers drew the planets with circles riding on circles. Fourier showed that every signal, whether a voice, a drawing or a radar echo, is built the same way. Spin the machine first, then take it apart.',
    pl: 'Starożytni astronomowie opisywali ruch planet okręgami, które krążą po innych okręgach. Fourier pokazał, że tak samo zbudowany jest każdy sygnał: głos, rysunek czy echo radaru. Najpierw zakręć maszyną, potem rozłóż ją na części.',
    tr: 'Antik gökbilimciler gezegenleri, başka çemberlerin üzerinde dönen çemberlerle anlattı. Fourier ise her sinyalin, ister bir ses ister bir çizim ya da bir radar yankısı olsun, aynı şekilde kurulduğunu gösterdi. Önce makineyi çevir, sonra parçalarına ayır.',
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

  // ───────────── VII. Radar ─────────────
  'c7.title': { en: 'Radar: hearing motion', pl: 'Radar: słyszeć ruch', tr: 'Radar: hareketi duymak' },
  'c7.lede': {
    en: `Send a wave at something that moves and the echo comes back at a slightly different frequency: higher if it approaches, lower if it moves away. This is the ${term('doppler', 'Doppler effect')}. A Fourier transform finds the shift, and the shift gives the speed. Traffic speed radars and weather radars work this way.`,
    pl: `Wyślij falę w stronę czegoś, co się porusza, a echo wróci z nieco inną częstotliwością: wyższą, gdy obiekt się zbliża, i niższą, gdy się oddala. To ${term('doppler', 'efekt Dopplera')}. Transformata Fouriera znajduje to przesunięcie, a z przesunięcia wynika prędkość. Tak działają radarowe mierniki prędkości i radary pogodowe.`,
    tr: `Hareket eden bir şeye dalga gönder; yankı biraz farklı bir frekansla geri döner: yaklaşıyorsa daha yüksek, uzaklaşıyorsa daha düşük. Buna ${term('doppler', 'Doppler etkisi')} denir. Fourier dönüşümü bu kaymayı bulur, kayma da hızı verir. Trafik hız radarları ve hava durumu radarları böyle çalışır.`,
  },

  'c7.canvasLabel': {
    en: 'Top: a radar sends waves at a target and the echo returns squeezed or stretched (not to scale). Bottom: the spectrum of the radar signal; the peak sits at the Doppler shift.',
    pl: 'U góry: radar wysyła fale w stronę celu, a echo wraca ściśnięte lub rozciągnięte (nie w skali). Na dole: widmo sygnału radaru; szczyt leży na przesunięciu Dopplera.',
    tr: 'Üstte: radar hedefe dalga gönderir, yankı sıkışmış ya da gerilmiş olarak döner (ölçekli değil). Altta: radar sinyalinin spektrumu; tepe Doppler kaymasının olduğu yerde.',
  },
  'c7.target': { en: 'Target', pl: 'Cel', tr: 'Hedef' },
  'c7.car': { en: 'Car, traffic radar', pl: 'Samochód, radar drogowy', tr: 'Araba, trafik radarı' },
  'c7.rain': { en: 'Rain, weather radar', pl: 'Deszcz, radar pogodowy', tr: 'Yağmur, hava radarı' },
  'c7.speed': { en: 'Speed toward the radar', pl: 'Prędkość w stronę radaru', tr: 'Radara doğru hız' },
  'c7.listen': { en: 'Listen to the shift', pl: 'Posłuchaj przesunięcia', tr: 'Kaymayı dinle' },
  'c7.listenStop': { en: 'Stop listening', pl: 'Przestań słuchać', tr: 'Dinlemeyi bırak' },
  'c7.now': {
    en: '<i>v</i> = {v} m/s, <i>f</i><sub>0</sub> = {f0} GHz → <i>f</i><sub>D</sub> = {fd} Hz',
    pl: '<i>v</i> = {v} m/s, <i>f</i><sub>0</sub> = {f0} GHz → <i>f</i><sub>D</sub> = {fd} Hz',
    tr: '<i>v</i> = {v} m/s, <i>f</i><sub>0</sub> = {f0} GHz → <i>f</i><sub>D</sub> = {fd} Hz',
  },
  'c7.measured': {
    en: 'The FFT finds the peak at {fd} Hz, which gives back a speed of {v} km/h.',
    pl: 'FFT znajduje szczyt przy {fd} Hz, co daje z powrotem prędkość {v} km/h.',
    tr: 'FFT tepeyi {fd} Hz’de buluyor; bu da geriye {v} km/h hız veriyor.',
  },
  'c7.measuredStill': {
    en: 'Standing still: no shift, the echo sits at 0 Hz with everything else that does not move.',
    pl: 'Bez ruchu: brak przesunięcia, echo leży przy 0 Hz razem ze wszystkim, co stoi w miejscu.',
    tr: 'Hareketsiz: kayma yok, yankı hareket etmeyen her şeyle birlikte 0 Hz’de duruyor.',
  },
  'c7.note': {
    en: 'Traffic speed radars often use the K band near 24 GHz; weather radars in Europe commonly use the C band near 5.6 GHz. The same speed gives a smaller shift at the lower frequency.',
    pl: 'Radarowe mierniki prędkości często pracują w paśmie K, w okolicach 24 GHz; radary pogodowe w Europie zwykle w paśmie C, w okolicach 5,6 GHz. Ta sama prędkość daje mniejsze przesunięcie przy niższej częstotliwości.',
    tr: 'Trafik hız radarları çoğunlukla 24 GHz civarındaki K bandını, Avrupa’daki hava radarları ise genellikle 5,6 GHz civarındaki C bandını kullanır. Aynı hız, daha düşük frekansta daha küçük bir kayma verir.',
  },
  'c7.notToScale': { en: 'not to scale', pl: 'nie w skali', tr: 'ölçekli değil' },
  'c7.radar': { en: 'radar', pl: 'radar', tr: 'radar' },
  'c7.approaching': { en: 'approaching', pl: 'zbliża się', tr: 'yaklaşıyor' },
  'c7.leaving': { en: 'moving away', pl: 'oddala się', tr: 'uzaklaşıyor' },
  'c7.still': { en: 'standing still', pl: 'stoi', tr: 'duruyor' },
  'c7.spectrum': { en: 'Spectrum of the simulated radar signal', pl: 'Widmo symulowanego sygnału radaru', tr: 'Simüle edilmiş radar sinyalinin spektrumu' },
  'c7.clutter': { en: 'things that do not move', pl: 'to, co stoi w miejscu', tr: 'hareket etmeyenler' },

  // ───────────── VIII. Quiz ─────────────
  'c8.title': { en: 'Challenge arena', pl: 'Sprawdź się', tr: 'Kendini sına' },
  'c8.lede': {
    en: 'Ten questions from all chapters. After each one you get a one-line explanation, and at the end a short report of what is worth another look.',
    pl: 'Dziesięć pytań ze wszystkich rozdziałów. Po każdym zobaczysz krótkie wyjaśnienie, a na końcu raport z tym, do czego warto wrócić.',
    tr: 'Tüm bölümlerden on soru. Her birinin ardından tek satırlık bir açıklama, sonunda da yeniden bakmaya değer konuları gösteren kısa bir rapor göreceksin.',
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
  'gloss.psnr.term': { en: 'PSNR', pl: 'PSNR', tr: 'PSNR' },
  'gloss.psnr.def': {
    en: 'Peak signal-to-noise ratio: how close a compressed picture is to the original, in decibels. It compares the pixel errors with the largest possible pixel value; higher means closer.',
    pl: 'Szczytowy stosunek sygnału do szumu: jak bardzo skompresowany obraz przypomina oryginał, w decybelach. Porównuje błędy pikseli z największą możliwą wartością piksela; więcej znaczy bliżej.',
    tr: 'Tepe sinyal-gürültü oranı: sıkıştırılmış bir resmin asıl resme ne kadar yakın olduğunu desibel olarak verir. Piksel hatalarını en büyük olası piksel değeriyle karşılaştırır; yüksek değer daha yakın demektir.',
  },
  'gloss.doppler.term': { en: 'Doppler effect', pl: 'Efekt Dopplera', tr: 'Doppler etkisi' },
  'gloss.doppler.def': {
    en: 'The change in a wave’s frequency when its source or the object reflecting it moves: higher when it approaches, lower when it moves away.',
    pl: 'Zmiana częstotliwości fali, gdy porusza się jej źródło lub obiekt, od którego się odbija: wyższa przy zbliżaniu, niższa przy oddalaniu.',
    tr: 'Dalganın kaynağı ya da onu yansıtan cisim hareket ettiğinde frekansında oluşan değişim: yaklaşırken yükselir, uzaklaşırken düşer.',
  },
};

export const glossaryKeys = [
  'gloss.epicycle', 'gloss.sine', 'gloss.phasor', 'gloss.frequency', 'gloss.amplitude', 'gloss.phase',
  'gloss.harmonic', 'gloss.fourierSeries', 'gloss.gibbs', 'gloss.dft', 'gloss.fft', 'gloss.spectrum',
  'gloss.dct', 'gloss.psnr', 'gloss.doppler',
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
