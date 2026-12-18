// ─────────────────────────────────────────────────────────────────────────────
// MachinePulseAI — Widget Catalog (bilingual content source of truth)
// ─────────────────────────────────────────────────────────────────────────────
//
// This file is the single source of truth for the public "Widgets" gallery page.
// It is intentionally kept OUT of i18n.js to keep that file readable.
//
// Each category:  { id, en, tr, accent, status, widgets: [...] }
//   status: 'available' | 'planned'   (planned = not shipped yet / future roadmap)
//
// Each widget:    { id, en:{name, summary, theory}, tr:{name, summary, theory} }
//   summary  = 1–2 sentence "what the widget does"
//   theory   = longer educational text shown under "Learn the theory".
//              May contain \n\n paragraph breaks; rendered as paragraphs.
//
// To add a widget: append an object to the relevant category's `widgets` array.
// To add a category: append a category object below and (optionally) give it a
// distinct accent color from the existing palette.
// ─────────────────────────────────────────────────────────────────────────────

export const CORE_CONTENT_CATEGORIES = [
    // ── 1. DATA I/O ─────────────────────────────────────────────────────────
    {
        id: 'data_io',
        accent: '#00f5ff',
        status: 'available',
        en: { name: 'Data I/O', blurb: 'Read, generate, merge and export measurement files.' },
        tr: { name: 'Veri Giriş/Çıkış', blurb: 'Ölçüm dosyalarını okuma, üretme, birleştirme ve dışa aktarma.' },
        widgets: [
            {
                id: 'file_reader',
                en: {
                    name: 'File Reader',
                    summary: 'Loads CSV, Excel, Parquet, MPAI, TDMS, DXD, MDF, WAV/FLAC, MATLAB, HDF5, UFF and CAN logs with a live preview and configurable parsing.',
                    theory: 'The File Reader is the entry point of almost every analysis pipeline. It memory-maps large files instead of loading them into RAM, so a 200 GB recording opens in seconds and stays well under 1 GB of memory. Industrial formats such as TDMS (National Instruments), MDF/MF4 (ASAM, used in automotive ECU logging) and the native MPAI container are read natively, alongside everyday CSV/Parquet/Excel. You can pick the delimiter, header row, decimal separator and time column before committing, and the preview shows you exactly how the data will be interpreted.',
                },
                tr: {
                    name: 'File Reader',
                    summary: 'CSV, Excel, Parquet, MPAI, TDMS, DXD, MDF, WAV/FLAC, MATLAB, HDF5, UFF ve CAN kayıtlarını canlı önizleme ve ayarlanabilir ayrıştırma ile yükler.',
                    theory: 'File Reader, neredeyse her analiz hattının giriş noktasıdır. Büyük dosyaları RAM\'e tümüyle yüklemek yerine bellek-eşlemli (memory-map) okur; böylece 200 GB\'lık bir kayıt saniyeler içinde açılır ve bellek kullanımı 1 GB\'ın çok altında kalır. TDMS (National Instruments), MDF/MF4 (otomotiv ECU kaydında kullanılan ASAM formatı) ve yerel MPAI konteyneri gibi endüstriyel formatlar; günlük CSV/Parquet/Excel ile birlikte doğal olarak okunur. Onaylamadan önce ayraç, başlık satırı, ondalık ayırıcı ve zaman sütununu seçebilirsiniz; önizleme verinin tam olarak nasıl yorumlanacağını gösterir.',
                },
            },
            {
                id: 'geometry_source',
                en: {
                    name: 'Geometry Source',
                    summary: 'Imports test-object geometry from UFF, Nastran, mesh and CAD files, or builds it from nodes, lines and parts, for ODS and modal displays.',
                    theory: 'Geometry Source publishes the 3D model that ODS and modal widgets animate. Node IDs from UFF, UNV and Nastran files let every measured channel land on the right point.',
                },
                tr: {
                    name: 'Geometry Source',
                    summary: 'ODS ve modal gösterimler için test nesnesi geometrisini UFF, Nastran, ağ ve CAD dosyalarından içe aktarır ya da düğüm, çizgi ve parçalardan oluşturur.',
                    theory: 'Geometry Source, ODS ve modal widget’larının canlandırdığı 3D modeli yayımlar. UFF, UNV ve Nastran dosyalarındaki düğüm kimlikleri her ölçüm kanalının doğru noktaya oturmasını sağlar.',
                },
            },
            {
                id: 'data_exporter',
                en: {
                    name: 'Data Exporter',
                    summary: 'Exports channels and analysis results to CSV, Parquet, MPAI, Excel or JSON.',
                    theory: 'After processing, results often need to leave the platform — for reporting, for a colleague\'s toolchain, or for archival. The Data Exporter streams data out in chunks so even very large result sets export without spiking memory. Parquet and MPAI preserve full float64 precision and metadata; CSV/Excel are offered for human-readable hand-off; JSON is useful for downstream software integration.',
                },
                tr: {
                    name: 'Veri Dışa Aktarıcı',
                    summary: 'Kanalları ve analiz sonuçlarını CSV, Parquet, MPAI, Excel veya JSON olarak dışa aktarır.',
                    theory: 'İşlemden sonra sonuçların çoğu zaman platformdan çıkması gerekir — raporlama için, bir meslektaşın araç zinciri için ya da arşivleme için. Veri Dışa Aktarıcı, veriyi parçalar halinde akıtır; böylece çok büyük sonuç kümeleri bile belleği şişirmeden dışa aktarılır. Parquet ve MPAI, tam float64 hassasiyetini ve meta verisini korur; CSV/Excel insan-okunur teslimat için sunulur; JSON ise alt-akış yazılım entegrasyonu için kullanışlıdır.',
                },
            },
            {
                id: 'data_merger',
                en: {
                    name: 'File Merger',
                    summary: 'Stack selected recordings by channel name or add sensor columns by row position.',
                    theory: 'Review the order, headers and time axes of selected files before merging. Compatible single-file MPAI recordings also support virtual analysis without copying samples.',
                },
                tr: {
                    name: 'File Merger',
                    summary: 'Seçili kayıtları kanal adına göre alt alta, sensör sütunlarını satır sırasına göre yan yana birleştirir.',
                    theory: 'Birleştirmeden önce dosya sırasını, başlıkları ve zaman eksenlerini kontrol edin. Uyumlu, tek dosyalı MPAI kayıtlarını örnekleri kopyalamadan birlikte analiz edebilirsiniz.',
                },
            },
            {
                id: 'random_generator',
                en: {
                    name: 'Signal Generator',
                    summary: 'Generates known test recordings from scenes or channels, with speed profiles, separate clocks, sensor faults and automatic checks.',
                    theory: 'A controlled, known-good signal is invaluable for validating a processing chain, demonstrating a widget, or building a test rig before real hardware arrives. The generator produces classic waveforms with configurable frequency, amplitude, phase and sample rate, including swept-frequency chirps (ideal for testing order-tracking and FRF widgets) and several noise colors. Because the math is known exactly, you can verify that an FFT, filter or RMS calculation returns precisely what theory predicts.',
                },
                tr: {
                    name: 'Sinyal Üreteci',
                    summary: 'Sahnelerden veya kanallardan, hız profilleri, ayrı saatler, sensör kusurları ve otomatik kontrollerle bilinen test kayıtları üretir.',
                    theory: 'Kontrollü ve doğruluğu bilinen bir sinyal; bir işlem zincirini doğrulamak, bir widget\'ı göstermek veya gerçek donanım gelmeden test düzeneği kurmak için paha biçilmezdir. Üreteç; frekans, genlik, faz ve örnekleme hızı ayarlanabilen klasik dalga formlarını üretir — order-tracking ve FRF widget\'larını test etmek için ideal olan taranan-frekans (chirp) ve çeşitli gürültü renkleri dahil. Matematik tam olarak bilindiğinden, bir FFT, filtre veya RMS hesabının teorinin öngördüğü değeri tam verip vermediğini doğrulayabilirsiniz.',
                },
            },
            {
                id: 'database_widget',
                en: {
                    name: 'Database Connector',
                    summary: 'Pulls measurement data directly from SQL / time-series databases.',
                    theory: 'When test data already lives in a historian or SQL database, exporting to files is wasteful. The Database Connector queries the source directly and streams the result into the analysis engine, keeping a single source of truth and avoiding stale CSV copies.',
                },
                tr: {
                    name: 'Veritabanı Bağlayıcısı',
                    summary: 'Ölçüm verisini doğrudan SQL / zaman-serisi veritabanlarından çeker.',
                    theory: 'Test verisi zaten bir historian veya SQL veritabanında yaşıyorsa, dosyaya dışa aktarmak israftır. Veritabanı Bağlayıcısı kaynağı doğrudan sorgular ve sonucu analiz motoruna akıtır; tek doğruluk kaynağını korur ve eskimiş CSV kopyalarından kaçınır.',
                },
            },
        ],
    },

    // ── 2. PREPROCESSING ──────────────────────────────────────────────────────
    {
        id: 'preprocessing',
        accent: '#3b82f6',
        status: 'available',
        en: { name: 'Preprocessing', blurb: 'Clean, reshape, normalize and compute new channels before analysis.' },
        tr: { name: 'Ön İşleme', blurb: 'Analiz öncesi veriyi temizleme, yeniden şekillendirme, normalleştirme ve yeni kanal hesaplama.' },
        widgets: [
            {
                id: 'channel_selector',
                en: { name: 'Channel Selector', summary: 'Selects channels by name, tag or regular expression from datasets with thousands of columns.', theory: 'Large DAQ files can hold thousands of channels. The Channel Selector lets you narrow to the handful you actually need using exact names, tag groups or regex patterns, which keeps every downstream operation fast and memory-light.' },
                tr: { name: 'Channel Selector', summary: 'Binlerce sütunlu veri kümelerinden kanalları ada, etikete veya düzenli ifadeye (regex) göre seçer.', theory: 'Büyük DAQ dosyaları binlerce kanal içerebilir. Channel Selector; tam adlar, etiket grupları veya regex desenleri kullanarak gerçekten ihtiyaç duyduğunuz birkaç kanala daralmanızı sağlar ve böylece sonraki tüm işlemler hızlı ve düşük bellekli kalır.' },
            },
            {
                id: 'groupby_aggregation',
                en: { name: 'Group By & Aggregation', summary: 'Groups rows by a key and reduces each group with mean, sum, min, max, std and more.', theory: 'Aggregation answers questions like "average temperature per test phase" or "peak vibration per RPM bin". You choose grouping keys and aggregation functions, and the engine performs the reduction with SIMD-accelerated passes over the data.' },
                tr: { name: 'Group By & Aggregation', summary: 'Satırları bir anahtara göre gruplar ve her grubu ortalama, toplam, min, max, std vb. ile özetler.', theory: 'Toplulaştırma "test fazı başına ortalama sıcaklık" ya da "RPM kutusu başına tepe titreşim" gibi soruları yanıtlar. Gruplama anahtarlarını ve toplulaştırma fonksiyonlarını seçersiniz; motor bu indirgemeyi veri üzerinde SIMD-hızlandırmalı geçişlerle yapar.' },
            },
            {
                id: 'normalization_scaling',
                en: { name: 'Normalization & Scaling', summary: 'Rescales channels: Z-score (standard), Min-Max, robust, log and calibration scaling.', theory: 'Channels measured in different units and ranges cannot be compared or fed to most ML models directly. Normalization brings them onto a common scale: Z-score centers to zero mean / unit variance, Min-Max maps to [0,1], robust scaling uses median/IQR to resist outliers, and calibration scaling applies an engineering gain/offset to convert raw counts into physical units.' },
                tr: { name: 'Normalization & Scaling', summary: 'Kanalları yeniden ölçekler: Z-skor (standart), Min-Max, robust, logaritmik ve kalibrasyon ölçekleme.', theory: 'Farklı birim ve aralıklarda ölçülen kanallar doğrudan karşılaştırılamaz veya çoğu ML modeline verilemez. Normalleştirme onları ortak bir ölçeğe getirir: Z-skor sıfır ortalama/birim varyansa merkezler, Min-Max [0,1] aralığına eşler, robust ölçekleme aykırılara dayanmak için medyan/IQR kullanır, kalibrasyon ölçekleme ise ham sayımları fiziksel birimlere çevirmek için mühendislik kazanç/ofset uygular.' },
            },
            {
                id: 'python_script',
                en: { name: 'Python Script', summary: 'Runs custom user Python (NumPy / Polars / PyArrow) for operations no built-in widget covers.', theory: 'No fixed widget set can cover every analysis. The Python Script node is the escape hatch: write a small vectorized script against the incoming data and return a new dataset. It is intended for genuinely custom logic — heavy data loops should still live in the C++ engine, but bespoke glue and one-off transforms belong here.' },
                tr: { name: 'Python Script', summary: 'Hazır widget\'ların kapsamadığı işlemler için özel kullanıcı Python\'u (NumPy / Polars / PyArrow) çalıştırır.', theory: 'Sabit bir widget kümesi her analizi kapsayamaz. Python Script düğümü kaçış kapısıdır: gelen veri üzerinde küçük, vektörleştirilmiş bir betik yazıp yeni bir veri kümesi döndürürsünüz. Gerçekten özel mantık içindir — ağır veri döngüleri yine C++ motorunda kalmalı, ama özel yapıştırıcı kod ve tek seferlik dönüşümler buraya aittir.' },
            },
            {
                id: 'rolling_window_stats',
                en: { name: 'Rolling / Window Stats', summary: 'Computes moving statistics (mean, std, RMS, min, max) over a sliding window.', theory: 'A rolling window turns a noisy raw signal into a trend you can read. Moving RMS, for example, tracks how vibration energy rises and falls over a test; a moving mean smooths drift. The window length sets the trade-off between responsiveness and smoothness.' },
                tr: { name: 'Kayan Pencere İstatistikleri', summary: 'Kayan bir pencere üzerinde hareketli istatistikler (ortalama, std, RMS, min, max) hesaplar.', theory: 'Kayan pencere, gürültülü ham bir sinyali okuyabileceğiniz bir eğilime dönüştürür. Örneğin hareketli RMS, titreşim enerjisinin test boyunca nasıl yükselip düştüğünü izler; hareketli ortalama sürüklenmeyi yumuşatır. Pencere uzunluğu, tepkisellik ile yumuşaklık arasındaki dengeyi belirler.' },
            },
            {
                id: 'table_edit',
                en: { name: 'Table Edit (Diff Layer)', summary: 'Spreadsheet-style cell editing with a non-destructive diff layer over the original data.', theory: 'Manual corrections — fixing a mislabeled channel, nulling a known-bad sample — should never silently overwrite raw data. Table Edit records your changes as a diff layer on top of the immutable source; small edit sets stay in the manifest while large ones materialize to a derived channel, so the original recording is always recoverable.' },
                tr: { name: 'Tablo Düzenleme (Diff Katmanı)', summary: 'Orijinal verinin üzerine tahribatsız bir diff katmanıyla elektronik tablo tarzı hücre düzenleme.', theory: 'Manuel düzeltmeler — yanlış etiketli bir kanalı düzeltmek, bilinen bozuk bir örneği boşaltmak — ham veriyi asla sessizce ezmemelidir. Tablo Düzenleme, değişikliklerinizi değişmez kaynağın üstünde bir diff katmanı olarak kaydeder; küçük düzenleme kümeleri manifestte kalır, büyük olanlar türetilmiş bir kanala maddeleştirilir, böylece orijinal kayıt her zaman geri alınabilir.' },
            },
        ],
    },

    // ── 3. SIGNAL FILTERS ──────────────────────────────────────────────────────
    {
        id: 'filters',
        accent: '#a855f7',
        status: 'available',
        en: { name: 'Signal Filters', blurb: 'Isolate frequency bands, smooth, differentiate and clean signals.' },
        tr: { name: 'Sinyal Filtreleri', blurb: 'Frekans bantlarını ayıklama, yumuşatma, türev alma ve sinyal temizleme.' },
        widgets: [
            {
                id: 'frequency_filter',
                en: { name: 'Frequency Filter', summary: 'IIR/FIR low-pass, high-pass, band-pass and band-stop filters (Butterworth, Bessel, Chebyshev, Elliptic, windowed-sinc).', theory: 'A frequency filter keeps the frequency bands you want and rejects the rest. Butterworth gives a maximally flat pass-band; Chebyshev and Elliptic trade ripple for a sharper cutoff; Bessel preserves wave shape (linear phase). Choosing the right family and order is a trade-off between roll-off steepness, phase distortion and ringing. The widget streams via overlap-save so the filter is mathematically correct even on 200 GB files, where naive per-chunk filtering would corrupt every chunk boundary.' },
                tr: { name: 'Frequency Filter', summary: 'IIR/FIR alçak-geçiren, yüksek-geçiren, bant-geçiren ve bant-durduran filtreler (Butterworth, Bessel, Chebyshev, Elliptik, pencereli-sinc).', theory: 'Frekans filtresi istediğiniz frekans bantlarını tutar, gerisini reddeder. Butterworth maksimum düz bir geçiş bandı verir; Chebyshev ve Elliptik daha keskin kesim için dalgalanma takas eder; Bessel dalga şeklini korur (doğrusal faz). Doğru aileyi ve dereceyi seçmek; kesim dikliği, faz bozulması ve çınlama arasında bir dengedir. Widget, overlap-save ile akıtır; böylece filtre 200 GB dosyalarda bile matematiksel olarak doğrudur — naif parça-başı filtreleme her parça sınırını bozardı.' },
            },
            {
                id: 'kalman_filter',
                en: { name: 'Kalman Filter', summary: 'Optimal recursive smoother that estimates true state from noisy measurements.', theory: 'The Kalman filter is the gold standard for estimating a hidden true value from noisy observations. It maintains a running estimate and its uncertainty, then optimally blends each new measurement against a prediction — trusting the sensor more when it is precise and the model more when it is noisy. It is ubiquitous in navigation, sensor fusion and tracking. The process- and measurement-noise settings tune how aggressively it smooths.' },
                tr: { name: 'Kalman Filter', summary: 'Gürültülü ölçümlerden gerçek durumu kestiren en iyi (optimal) özyinelemeli yumuşatıcı.', theory: 'Kalman filtresi, gürültülü gözlemlerden gizli gerçek değeri kestirmenin altın standardıdır. Bir çalışan tahmini ve onun belirsizliğini tutar, sonra her yeni ölçümü bir öngörüye karşı optimal biçimde harmanlar — sensör hassasken ona, gürültülüyken modele daha çok güvenir. Navigasyon, sensör füzyonu ve takipte her yerdedir. Süreç- ve ölçüm-gürültüsü ayarları, ne kadar agresif yumuşatacağını belirler.' },
            },
            {
                id: 'math_transform',
                en: { name: 'Math & Calculus', summary: 'Integration, differentiation and absolute-value transforms on signals.', theory: 'Many physical relationships are derivatives or integrals: velocity is the integral of acceleration, jerk is its derivative. This widget integrates (e.g. accel → velocity → displacement) and differentiates in the frequency domain, which is far more numerically stable than naive finite differences and avoids the drift that plagues time-domain integration.' },
                tr: { name: 'Math & Calculus', summary: 'Sinyaller üzerinde integral, türev ve mutlak-değer dönüşümleri.', theory: 'Birçok fiziksel ilişki türev veya integraldir: hız, ivmenin integralidir; jerk ise türevidir. Bu widget frekans düzleminde integral alır (örn. ivme → hız → yer değiştirme) ve türev alır; bu, naif sonlu farklardan çok daha kararlıdır ve zaman düzlemi integralini bozan sürüklenmeyi (drift) önler.' },
            },
            {
                id: 'range_filter',
                en: { name: 'Range Filter', summary: 'Keeps only samples whose value falls inside (or outside) a parameter range.', theory: 'Sometimes valid data only exists within an operating window — coolant temperature between two limits, RPM in a band of interest. The Range Filter gates the signal on amplitude, passing only samples inside the chosen bounds, which is handy for isolating steady-state segments from transients.' },
                tr: { name: 'Range Filter', summary: 'Yalnızca değeri bir parametre aralığının içinde (veya dışında) kalan örnekleri tutar.', theory: 'Bazen geçerli veri yalnızca bir çalışma penceresinde bulunur — iki limit arasındaki soğutucu sıcaklığı, ilgilenilen banttaki RPM. Range Filter sinyali genliğe göre kapılar; yalnızca seçilen sınırlar içindeki örnekleri geçirir. Bu, kalıcı-durum bölümlerini geçici rejimlerden ayırmak için kullanışlıdır.' },
            },
            {
                id: 'smoothing_filter',
                en: { name: 'Smoothing Filter', summary: 'Moving-average (SMA/EMA) and Savitzky-Golay smoothing.', theory: 'Smoothing reduces noise while preserving the underlying shape. Simple and exponential moving averages are fast but blur peaks; the Savitzky-Golay filter fits a local polynomial within the window, so it smooths noise while preserving peak height and width far better — important when the peaks themselves carry the information.' },
                tr: { name: 'Smoothing Filter', summary: 'Hareketli ortalama (SMA/EMA) ve Savitzky-Golay yumuşatma.', theory: 'Yumuşatma, alttaki şekli koruyarak gürültüyü azaltır. Basit ve üstel hareketli ortalamalar hızlıdır ama tepeleri bulanıklaştırır; Savitzky-Golay filtresi pencere içinde yerel bir polinom uydurur, böylece gürültüyü yumuşatırken tepe yüksekliğini ve genişliğini çok daha iyi korur — tepelerin kendisi bilgi taşıdığında önemlidir.' },
            },
            {
                id: 'spike_detection',
                en: { name: 'Spike Detection', summary: 'Detects and removes transient spike artifacts (Z-score, MAD, absolute threshold).', theory: 'Electrical interference and loose connections create single-sample spikes that ruin statistics and FFTs. Spike Detection flags samples that deviate too far from their neighbors — using robust MAD-based thresholds that are not themselves thrown off by the spikes — and replaces them, cleaning the signal without distorting genuine transients.' },
                tr: { name: 'Ani Sıçrama (Spike) Tespiti', summary: 'Geçici sıçrama bozucularını tespit eder ve kaldırır (Z-skor, MAD, mutlak eşik).', theory: 'Elektriksel girişim ve gevşek bağlantılar, istatistikleri ve FFT\'leri bozan tek-örneklik sıçramalar oluşturur. Sıçrama Tespiti, komşularından çok uzağa sapan örnekleri işaretler — sıçramalardan kendisi etkilenmeyen robust, MAD-tabanlı eşikler kullanarak — ve onları değiştirir; gerçek geçici rejimleri bozmadan sinyali temizler.' },
            },
            {
                id: 'advanced_diagnostics',
                en: { name: 'Advanced Diagnostics', summary: 'Envelope detection (Hilbert), order tracking and cepstrum building blocks for fault analysis.', theory: 'This widget bundles the demodulation primitives that machinery diagnostics rely on: the Hilbert transform extracts a signal\'s envelope (revealing repetitive impacts buried under structural resonance), and cepstrum analysis exposes periodic families of harmonics and sidebands. These are the same techniques the dedicated bearing- and gear-fault modules use, available here as a general-purpose stage.' },
                tr: { name: 'Advanced Diagnostics', summary: 'Arıza analizi için zarf tespiti (Hilbert), order takibi ve cepstrum yapı taşları.', theory: 'Bu widget, makine tanılamasının dayandığı demodülasyon ilkellerini bir araya getirir: Hilbert dönüşümü bir sinyalin zarfını çıkarır (yapısal rezonans altında gizli tekrarlayan darbeleri ortaya çıkarır) ve cepstrum analizi periyodik harmonik ve yan-bant ailelerini açığa çıkarır. Bunlar, özel rulman ve dişli arıza modüllerinin kullandığı tekniklerle aynıdır; burada genel amaçlı bir aşama olarak sunulur.' },
            },
        ],
    },

    // ── FFT AND STATISTICS CONTENT ─────────────────────────────────────────────
    {
        id: 'frequency_statistics_content',
        accent: '#3b82f6',
        status: 'available',
        en: { name: 'FFT and statistics content', blurb: '' },
        tr: { name: 'FFT ve istatistik içeriği', blurb: '' },
        widgets: [
            {
                id: 'fft_spectrum',
                en: { name: 'FFT / Spectrum Analysis', summary: 'FFT, Welch PSD and phase spectrum with selectable windows and averaging.', theory: 'The Fast Fourier Transform converts a time signal into its frequency content, revealing resonances, harmonics and faults invisible in the raw trace. Welch\'s method averages many overlapping segments to produce a smooth Power Spectral Density (PSD) with low variance — the standard for random/vibration data. Window choice (Hann, Flat-top, etc.) trades frequency resolution against amplitude accuracy and spectral leakage; the platform computes all of this in a C++ FFTW engine.' },
                tr: { name: 'FFT / Spectrum Analizi', summary: 'Seçilebilir pencere ve ortalama ile FFT, Welch PSD ve faz spektrumu.', theory: 'Hızlı Fourier Dönüşümü bir zaman sinyalini frekans içeriğine çevirir; ham izde görünmeyen rezonansları, harmonikleri ve arızaları ortaya çıkarır. Welch yöntemi, çok sayıda örtüşen bölümü ortalayarak düşük varyanslı düzgün bir Güç Spektral Yoğunluğu (PSD) üretir — rastgele/titreşim verisi için standarttır. Pencere seçimi (Hann, Flat-top vb.) frekans çözünürlüğünü genlik doğruluğu ve spektral sızıntıya karşı takas eder; platform tüm bunları C++ FFTW motorunda hesaplar.' },
            },
            {
                id: 'statistics_summary',
                en: { name: 'Statistics Summary', summary: 'Per-channel descriptive statistics: mean, RMS, std, min, max, kurtosis, skewness.', theory: 'Before any deep analysis, a statistical summary gives the lay of the land. RMS quantifies energy, kurtosis flags impulsiveness (a classic early-bearing-fault indicator), and min/max bound the operating range. The summary computes these in a single SIMD pass per channel and is the fastest way to triage a large dataset.' },
                tr: { name: 'İstatistik Özeti', summary: 'Kanal başına betimsel istatistikler: ortalama, RMS, std, min, max, basıklık, çarpıklık.', theory: 'Herhangi bir derin analizden önce, istatistiksel özet genel bir resim verir. RMS enerjiyi niceler, basıklık (kurtosis) darbeselliği işaret eder (klasik bir erken-rulman-arızası göstergesi) ve min/max çalışma aralığını sınırlar. Özet, bunları kanal başına tek bir SIMD geçişinde hesaplar ve büyük bir veri kümesini triyaj etmenin en hızlı yoludur.' },
            },
        ],
    },

    // ── 5. VISUALIZATION ───────────────────────────────────────────────────────
    {
        id: 'visualization',
        accent: '#10b981',
        status: 'available',
        en: { name: 'Visualization', blurb: 'High-performance interactive charts: time, frequency, distribution and 2D/3D.' },
        tr: { name: 'Görselleştirme', blurb: 'Yüksek performanslı etkileşimli grafikler: zaman, frekans, dağılım ve 2B/3B.' },
        widgets: [
            {
                id: 'time_graphics',
                en: { name: 'Time Graphics', summary: 'Multi-channel time-series viewer with synchronized cursors and LOD rendering.', theory: 'The workhorse plot for engineering data. It renders billions of samples at 60 FPS using a Level-of-Detail pyramid (min-max decimation that preserves every peak), so you can pan and zoom from the whole test down to a single cycle without ever loading the full channel into memory. Synchronized cursors read out exact values and deltas across all signals.' },
                tr: { name: 'Time Graphics', summary: 'Senkronize imleçler ve LOD render ile çok kanallı zaman serisi görüntüleyici.', theory: 'Mühendislik verisinin beygir-gücü grafiği. Bir Detay-Seviyesi (LOD) piramidi kullanarak milyarlarca örneği 60 FPS\'te çizer (her tepeyi koruyan min-max seyreltme); böylece tüm testten tek bir çevrime kadar, kanalın tamamını belleğe yüklemeden kaydırıp yakınlaşabilirsiniz. Senkronize imleçler tüm sinyallerde kesin değerleri ve farkları okur.' },
            },
            {
                id: 'line_chart',
                en: { name: 'Line Chart', summary: 'OpenGL-accelerated multi-signal line chart for general X-Y trends.', theory: 'A general-purpose line chart for plotting one or more series against a common axis. OpenGL acceleration keeps interaction smooth even with dense data, making it suitable for trends, comparisons and any continuous relationship.' },
                tr: { name: 'Line Chart', summary: 'Genel X-Y eğilimleri için OpenGL hızlandırmalı çok sinyalli çizgi grafiği.', theory: 'Bir veya daha çok seriyi ortak bir eksene karşı çizmek için genel amaçlı çizgi grafiği. OpenGL hızlandırma, yoğun veride bile etkileşimi akıcı tutar; eğilimler, karşılaştırmalar ve sürekli ilişkiler için uygundur.' },
            },
            {
                id: 'scatter_plot',
                en: { name: 'Scatter Plot', summary: 'X-Y scatter with reservoir sampling and OLS / Theil-Sen regression overlays.', theory: 'A scatter plot reveals the relationship between two variables. For huge datasets it uses reservoir sampling to draw a representative cloud without plotting every point, and overlays a regression line — ordinary least squares (OLS) for clean data, or robust Theil-Sen, which resists outliers — to quantify the trend and its strength.' },
                tr: { name: 'Scatter Plot', summary: 'Rezervuar örnekleme ve OLS / Theil-Sen regresyon katmanları ile X-Y saçılımı.', theory: 'Saçılım grafiği iki değişken arasındaki ilişkiyi ortaya koyar. Çok büyük veri kümeleri için, her noktayı çizmeden temsili bir bulut çizmek üzere rezervuar örnekleme kullanır ve eğilimi ile gücünü nicelemek için bir regresyon çizgisi ekler — temiz veri için en küçük kareler (OLS) ya da aykırılara dayanan robust Theil-Sen.' },
            },
            {
                id: 'histogram_widget',
                en: { name: 'Histogram', summary: 'Frequency distribution chart with KDE overlay and statistical markers.', theory: 'A histogram shows how often values fall into each bin, revealing the distribution\'s shape — normal, skewed, bimodal. A Kernel Density Estimate (KDE) overlays a smooth continuous estimate, and markers for mean, median and standard deviation put the descriptive statistics in visual context.' },
                tr: { name: 'Histogram', summary: 'KDE katmanı ve istatistiksel işaretleyicilerle frekans dağılımı grafiği.', theory: 'Histogram, değerlerin her kutuya ne sıklıkla düştüğünü gösterir ve dağılımın şeklini ortaya çıkarır — normal, çarpık, çift tepeli. Çekirdek Yoğunluk Tahmini (KDE) düzgün, sürekli bir tahmin ekler; ortalama, medyan ve standart sapma işaretleyicileri betimsel istatistikleri görsel bağlama oturtur.' },
            },
            {
                id: 'box_plot',
                en: { name: 'Box Plot', summary: 'Box-and-whisker chart with percentile whiskers, outliers and mean markers.', theory: 'The box plot is the compact way to compare distributions across groups. The box spans the interquartile range (IQR), the line is the median, whiskers reach to the data extent (or 1.5×IQR), and points beyond are flagged outliers. Side-by-side boxes make differences between test conditions immediately obvious.' },
                tr: { name: 'Box Plot', summary: 'Yüzdelik bıyıkları, aykırı değerleri ve ortalama işaretleyicileriyle kutu-bıyık grafiği.', theory: 'Kutu grafiği, gruplar arası dağılımları karşılaştırmanın derli toplu yoludur. Kutu çeyrekler-arası aralığı (IQR) kapsar, çizgi medyandır, bıyıklar veri kapsamına (veya 1,5×IQR\'ye) uzanır ve ötesindeki noktalar aykırı değer olarak işaretlenir. Yan yana kutular, test koşulları arasındaki farkları anında belirgin kılar.' },
            },
            {
                id: 'bar_plot',
                en: { name: 'Bar Plot (Grouped/Stacked)', summary: 'Categorical bar plot with grouping and stacking for multi-series comparison.', theory: 'When several series share the same categories, grouped bars place them side by side for direct comparison, while stacked bars show how each series contributes to a total. Useful for breaking down, say, energy or damage contributions per component across conditions.' },
                tr: { name: 'Bar Plot (Gruplu/Yığılı)', summary: 'Çok serili karşılaştırma için gruplama ve yığma destekli kategorik çubuk grafik.', theory: 'Birkaç seri aynı kategorileri paylaştığında, gruplu çubuklar doğrudan karşılaştırma için onları yan yana koyar; yığılı çubuklar ise her serinin toplama katkısını gösterir. Örneğin koşullar arası bileşen başına enerji veya hasar katkılarını ayrıştırmak için kullanışlıdır.' },
            },
            {
                id: 'frequency_domain',
                en: { name: 'Frequency Domain', summary: 'Spectrum viewer: magnitude, dB, PSD, phase and Bode presentation.', theory: 'A dedicated viewer for frequency-domain results. It can show linear magnitude, decibel scale, power spectral density, phase, or a combined Bode (magnitude + phase vs frequency) layout — the right presentation depending on whether you are reading resonance amplitudes, noise floors, or control-loop stability margins.' },
                tr: { name: 'Frequency Domain', summary: 'Spektrum görüntüleyici: genlik, dB, PSD, faz ve Bode sunumu.', theory: 'Frekans-düzlemi sonuçları için özel bir görüntüleyici. Doğrusal genlik, desibel ölçeği, güç spektral yoğunluğu, faz veya birleşik Bode (frekansa karşı genlik + faz) düzenini gösterebilir — rezonans genliklerini, gürültü tabanını ya da kontrol-döngüsü kararlılık paylarını okumanıza göre doğru sunum değişir.' },
            },
            {
                id: 'order_map_view',
                en: { name: 'Order / Color Map View', summary: '2D heatmap and 3D surface viewer for matrix results (spectrograms, order maps, Campbell).', theory: 'Many results are 2D matrices — frequency vs time (spectrogram), order vs RPM (order map), or a Campbell diagram. This viewer renders them as a color heatmap or a 3D waterfall surface, with the color axis revealing how spectral content evolves as a machine runs up or coasts down.' },
                tr: { name: 'Order / Renk Haritası', summary: 'Matris sonuçları için 2B ısı haritası ve 3B yüzey görüntüleyici (spektrogram, order haritası, Campbell).', theory: 'Birçok sonuç 2B matristir — zamana karşı frekans (spektrogram), RPM\'e karşı order (order haritası) veya Campbell diyagramı. Bu görüntüleyici onları renkli bir ısı haritası ya da 3B şelale yüzeyi olarak çizer; renk ekseni, bir makine hızlanırken veya yavaşlarken spektral içeriğin nasıl evrildiğini gösterir.' },
            },
            {
                id: 'chart_dashboard',
                en: { name: 'Chart Dashboard', summary: 'Free-layout dashboard hosting multiple resizable, linked charts.', theory: 'A dashboard composes several plots into one synchronized view — time trace, spectrum and statistics side by side, with linked cursors so moving the time cursor updates every panel. It is how you build a custom monitoring layout for a specific machine or test.' },
                tr: { name: 'Chart Dashboard', summary: 'Birden çok yeniden boyutlandırılabilir, bağlı grafiği barındıran serbest yerleşimli pano.', theory: 'Pano, birkaç grafiği tek senkronize görünümde birleştirir — zaman izi, spektrum ve istatistikler yan yana, bağlı imleçlerle; zaman imlecini oynatınca her panel güncellenir. Belirli bir makine veya test için özel izleme düzeni kurmanın yoludur.' },
            },
        ],
    },
]

// This module is a bilingual content reservoir. The public, application-aligned
// topology is assembled in widgetCatalog.js.
export default CORE_CONTENT_CATEGORIES
