// Interface tours: Data I/O group. Every string pair is [en, tr].
// Hotspot positions come from tourAnchors.js (measured in the running app).
// `details` rows are [en name, tr name, en explanation, tr explanation] and
// list every option of the control the hotspot points at.

const pt = (id, title, desc, details) => ({ id, title, desc, ...(details && { details }) })

export default {
    file_reader: [
        {
            id: 'csv',
            tab: ['Text file settings', 'Metin dosyası ayarları'],
            summary: [
                'A bench recording with nine channels at 1 kHz, saved as a comma-separated file. The table on the left shows the first 100 rows exactly as they will be read; the groups on the right decide how the text becomes numbers. The file picker, Refresh and Import sit in the bottom row.',
                '1 kHz’de dokuz kanal içeren, virgülle ayrılmış bir test düzeneği kaydı. Soldaki tablo ilk 100 satırı tam okunacağı gibi gösterir; sağdaki gruplar metnin sayılara nasıl çevrileceğine karar verir. Dosya seçimi, Refresh ve Import alt satırdadır.',
            ],
            points: [
                pt('preview', ['Data preview (first 100 rows)', 'Veri önizlemesi (ilk 100 satır)'], [
                    'Read this table before changing anything. Each channel should sit in its own column, the names should come from the file’s header, and the time column should grow by a constant step: 0.000, 0.001, 0.002 … here, which matches a 1 kHz logger. Clicking a column header while “Use existing column” is selected makes that column the time axis.',
                    'Bir şeyi değiştirmeden önce bu tabloyu okuyun. Her kanal kendi sütununda olmalı, adlar dosyanın başlığından gelmeli ve zaman sütunu sabit adımla artmalıdır: burada 0,000, 0,001, 0,002 …; bu da 1 kHz’lik bir kaydediciye uyar. “Use existing column” seçiliyken bir sütun başlığına tıklamak o sütunu zaman ekseni yapar.',
                ]),
                pt('format', ['File format settings', 'Dosya biçimi ayarları'], [
                    'Encoding and Separator decide how the text is cut into values. Separator is the character between two values; Encoding only affects letters in names and units such as °, µ or ş, never the numbers.',
                    'Encoding ve Separator metnin değerlere nasıl bölüneceğine karar verir. Separator iki değer arasındaki karakterdir; Encoding yalnızca adlardaki ve birimlerdeki °, µ veya ş gibi harfleri etkiler, sayıları asla.',
                ], [
                    ['Separator', 'Separator (ayraç)', 'Comma, Semicolon, Tab, Pipe, Space or Dot. The box is editable, so a logger that writes another character can still be read. If a whole row lands in one column, the separator is wrong.', 'Comma, Semicolon, Tab, Pipe, Space veya Dot. Kutu düzenlenebilir; başka bir karakter yazan kaydedicinin dosyası da okunabilir. Satırın tamamı tek sütuna düşüyorsa ayraç yanlıştır.'],
                    ['Encoding', 'Encoding (kodlama)', 'latin-1, utf-8, utf-8-sig, cp1252, cp1254, utf-16, ascii, iso-8859-1 and iso-8859-9. Try utf-8 when “°C” appears as “Â°C”. Files from Turkish Windows programs are usually cp1254 or iso-8859-9.', 'latin-1, utf-8, utf-8-sig, cp1252, cp1254, utf-16, ascii, iso-8859-1 ve iso-8859-9. “°C” yerine “Â°C” görürseniz utf-8 deneyin. Türkçe Windows programlarının dosyaları genelde cp1254 veya iso-8859-9’dur.'],
                ]),
                pt('autodetect', ['Auto-detect', 'Auto-detect (otomatik algıla)'], [
                    'Reads the beginning of the file and sets the separator, the decimal mark and the encoding in one step. Press it first for a file from an unknown program, then confirm the result in the preview. Several lines of notes at the top can mislead it; set the header row first in that case and press it again.',
                    'Dosyanın başını okuyup ayracı, ondalık işaretini ve kodlamayı tek adımda ayarlar. Bilmediğiniz bir programdan gelen dosyada önce buna basın, sonra sonucu önizlemede doğrulayın. Üstteki birkaç satırlık not onu yanıltabilir; bu durumda önce başlık satırını ayarlayıp yeniden basın.',
                ]),
                pt('header', ['Header settings', 'Başlık ayarları'], [
                    'Header row # is the line that holds the channel names, counted from 0. “File has a header row” is ticked here because row 0 contains time, sine_10hz and so on. Untick it for a file that contains only numbers; the channels are then named automatically.',
                    'Header row #, kanal adlarının bulunduğu satırdır ve 0’dan sayılır. 0. satırda time, sine_10hz gibi adlar olduğu için burada “File has a header row” işaretlidir. Yalnızca sayı içeren bir dosyada işareti kaldırın; kanallar otomatik adlandırılır.',
                ]),
                pt('units', ['Channel units', 'Kanal birimleri'], [
                    'This file has no line of units, so “No unit row” is right. The same group also appears for Excel files.',
                    'Bu dosyada birim satırı yok; bu yüzden “No unit row” doğrudur. Aynı grup Excel dosyalarında da görünür.',
                ], [
                    ['No unit row', 'No unit row', 'The default. Channels get no unit from the file; you can still add one later with Sensor Calibration.', 'Varsayılan. Kanallar dosyadan birim almaz; sonradan Sensor Calibration ile birim verebilirsiniz.'],
                    ['Auto-detect', 'Auto-detect', 'Looks for a line of short unit texts such as s, g, bar or degC directly under the names.', 'Adların hemen altında s, g, bar veya degC gibi kısa birim metinlerinden oluşan bir satır arar.'],
                    ['Use row and Row index', 'Use row ve Row index', 'Takes the units from the row you enter, counted from 0. Use it when the unit line is further down, for example after a description line.', 'Birimleri girdiğiniz satırdan alır (0’dan sayılır). Birim satırı daha aşağıdaysa, örneğin bir açıklama satırından sonra geliyorsa kullanın.'],
                ]),
                pt('rows', ['Row settings: Data start row', 'Row settings: Data start row'], [
                    'The first line that contains numbers. Names on row 0 mean data starts on row 1. With a unit line in between it is 2. Set it too low and a text line is read as data; set it too high and real samples are skipped without warning.',
                    'Sayıların başladığı ilk satır. Adlar 0. satırdaysa veri 1. satırda başlar; arada bir birim satırı varsa 2 olur. Çok düşük verilirse metin satırı veri sanılır; çok yüksek verilirse gerçek örnekler uyarı vermeden atlanır.',
                ]),
                pt('time', ['Time column settings', 'Zaman sütunu ayarları'], [
                    'Mode “Use existing column” takes time from the file. Time column names it and Format says how it is written; Time unit says what one step of a numeric column means.',
                    '“Use existing column” modu zamanı dosyadan alır. Time column sütunu seçer, Format zamanın nasıl yazıldığını belirtir; Time unit sayısal bir sütundaki bir adımın ne anlama geldiğini söyler.',
                ], [
                    ['Format', 'Format', 'Automatic (auto-select) recognises most files. The fixed choices are 2024-01-15 14:30:45, 15/01/2024 14:30:45, 2024-01-15, 15/01/2024, Unix timestamp (seconds since 1970) and Evenly spaced index (0.0, 0.1, 0.2 …). Pick one explicitly when day and month could be swapped, for example 03/04/2024.', 'Automatic (auto-select) çoğu dosyayı tanır. Sabit seçenekler 2024-01-15 14:30:45, 15/01/2024 14:30:45, 2024-01-15, 15/01/2024, Unix timestamp (1970’ten beri saniye) ve Evenly spaced index’tir (0.0, 0.1, 0.2 …). Gün ve ayın karışabileceği durumlarda, örneğin 03/04/2024, birini açıkça seçin.'],
                    ['Time unit', 'Time unit (zaman birimi)', 'second, millisecond, microsecond or nanosecond. Quick check: a 10-second test that ends at 10,000 with “second” selected was written in milliseconds. A wrong unit scales every duration and frequency by 1,000.', 'second, millisecond, microsecond veya nanosecond. Hızlı kontrol: 10 saniyelik bir test “second” seçiliyken 10.000’de bitiyorsa milisaniye yazılmıştır. Yanlış birim her süreyi ve frekansı 1.000 kat kaydırır.'],
                ]),
                pt('select', ['Select file', 'Select file (dosya seç)'], [
                    'Opens the file browser; the name and size of the chosen file appear next to the button. Choosing another file reloads the preview with the current settings, which is handy for several files from the same logger.',
                    'Dosya seçme penceresini açar; seçilen dosyanın adı ve boyutu düğmenin yanında görünür. Başka bir dosya seçmek önizlemeyi mevcut ayarlarla yeniden yükler; aynı kaydediciden gelen birkaç dosya için pratiktir.',
                ]),
                pt('refresh', ['Refresh', 'Refresh (yenile)'], [
                    'Reads the preview again after you change a setting. Most changes refresh by themselves; press it when you want to be sure the table matches the settings.',
                    'Bir ayarı değiştirdikten sonra önizlemeyi yeniden okur. Çoğu değişiklik kendiliğinden yenilenir; tablonun ayarlarla uyuştuğundan emin olmak istediğinizde basın.',
                ]),
                pt('import', ['Import and Cancel', 'Import ve Cancel'], [
                    'Import reads the whole file with these settings in blocks, converts it to MPAI and makes it the data source on the canvas. A long import shows its progress and can be cancelled. If a few channels cannot be read, the import still completes and a warning names those channels. Cancel closes the window without importing.',
                    'Import tüm dosyayı bu ayarlarla bloklar halinde okur, MPAI’ye çevirir ve canvas’taki veri kaynağı yapar. Uzun bir içe aktarma ilerlemesini gösterir ve iptal edilebilir. Birkaç kanal okunamazsa içe aktarma yine tamamlanır ve bir uyarı bu kanalları adıyla bildirir. Cancel içe aktarmadan kapatır.',
                ]),
            ],
        },
        {
            id: 'units',
            tab: ['Semicolon file with units', 'Noktalı virgüllü, birimli dosya'],
            summary: [
                'A pump-loop log saved with Turkish regional settings: semicolons between values, commas as decimal marks and a second line with units (s, degC, bar, l/min). After Auto-detect, Unit row “Auto-detect” and Data start row 2, the value 21,500 in the file is read as 21.5.',
                'Türkçe bölge ayarlarıyla kaydedilmiş bir pompa devresi kaydı: değerler arasında noktalı virgül, ondalık işareti olarak virgül ve ikinci satırda birimler (s, degC, bar, l/min). Auto-detect, Unit row “Auto-detect” ve Data start row 2 ayarlarından sonra dosyadaki 21,500 değeri 21.5 olarak okunur.',
            ],
            points: [
                pt('separator', ['Separator found: semicolon', 'Bulunan ayraç: noktalı virgül'], [
                    'Auto-detect saw semicolons between the values and switched the separator. With a comma separator the value 21,500 would have been split into 21 and 500.',
                    'Auto-detect değerlerin arasında noktalı virgül gördü ve ayracı değiştirdi. Virgül ayraçla 21,500 değeri 21 ve 500 diye ikiye bölünürdü.',
                ]),
                pt('autodetect', ['Auto-detect', 'Auto-detect (otomatik algıla)'], [
                    'Also recognised the comma as the decimal mark and utf-8 as the encoding, which is why the preview shows 21.5 and 1.013 instead of text.',
                    'Virgülü ondalık işareti, utf-8’i de kodlama olarak tanıdı; önizlemede metin yerine 21.5 ve 1.013 görünmesinin nedeni budur.',
                ]),
                pt('unitrow', ['Unit row: Auto-detect', 'Unit row: Auto-detect'], [
                    'The second line holds units. They are stored with each channel inside MPAI, so later plots label the temperature axis degC and the pressure axis bar without any typing.',
                    'İkinci satır birimleri içerir. Birimler MPAI içinde her kanalla birlikte saklanır; böylece sonraki grafikler sıcaklık eksenini degC, basınç eksenini bar olarak siz yazmadan etiketler.',
                ]),
                pt('start', ['Data start row: 2', 'Veri başlangıç satırı: 2'], [
                    'Names are on row 0 and units on row 1, so numbers start on row 2. Left at 1, the unit line would be read as data and the columns could not be treated as numbers.',
                    'Adlar 0., birimler 1. satırda; bu yüzden sayılar 2. satırda başlar. 1’de bırakılsaydı birim satırı veri sanılır ve sütunlar sayı olarak işlenemezdi.',
                ]),
                pt('preview', ['Preview after the fix', 'Düzeltmeden sonra önizleme'], [
                    'Four clean numeric columns with a time step of 0.01 s (100 Hz). This is the picture to aim for before pressing Import.',
                    'Zaman adımı 0,01 s (100 Hz) olan dört temiz sayısal sütun. Import’a basmadan önce hedeflenecek görüntü budur.',
                ]),
            ],
        },
        {
            id: 'newtime',
            tab: ['Create a time column', 'Zaman sütunu oluşturma'],
            summary: [
                'An accelerometer export with three columns and no time. Mode is set to “Create new time column” and the logger’s rate of 2,000 Hz is entered, so the reader builds the time axis itself.',
                'Üç sütunlu, zamansız bir ivmeölçer dışa aktarımı. Mode “Create new time column” yapıldı ve kaydedicinin 2.000 Hz’lik hızı girildi; okuyucu zaman eksenini kendisi oluşturur.',
            ],
            points: [
                pt('mode', ['Mode: Create new time column', 'Mode: Create new time column'], [
                    'Use it only when the file has no reliable time column. A file’s own timestamps also show pauses and gaps; a generated clock assumes every sample is exactly one step after the previous one.',
                    'Yalnızca dosyada güvenilir bir zaman sütunu yoksa kullanın. Dosyanın kendi zaman damgaları duraklamaları ve boşlukları da gösterir; üretilen saat her örneğin bir öncekinden tam bir adım sonra geldiğini varsayar.',
                ]),
                pt('rate', ['Sampling rate (Hz)', 'Sampling rate (Hz) (örnekleme hızı)'], [
                    'Take it from the logger configuration or the test report, not from a guess. 20,000 rows at 2,000 Hz give 10 s; at 200 Hz the same rows would become 100 s and every frequency would be ten times too low. The tooltip shows the resulting sample period.',
                    'Tahminle değil, kaydedici ayarından veya test raporundan alın. 2.000 Hz’de 20.000 satır 10 s eder; 200 Hz girilseydi aynı satırlar 100 s olur ve her frekans on kat düşük çıkardı. İpucu kutusu ortaya çıkan örnekleme periyodunu gösterir.',
                ]),
                pt('start', ['Start time and Custom start', 'Start time ve Custom start'], [
                    'Where the new axis begins.',
                    'Yeni eksenin nereden başlayacağı.',
                ], [
                    ['0 (start from zero)', '0 (start from zero)', 'A relative axis from 0 s. Enough for most analysis.', '0 s’den başlayan göreli eksen. Çoğu analiz için yeterlidir.'],
                    ['Current time', 'Current time', 'Starts at the moment you import. Useful only as a label; it is not when the test happened.', 'İçe aktardığınız andan başlar. Yalnızca etiket olarak işe yarar; testin yapıldığı zaman değildir.'],
                    ['Custom time', 'Custom time', 'Type the real start in Custom start, for example 2024-01-15 14:30:45, when the data has to line up with another recording or a log book.', 'Veri başka bir kayıtla veya kayıt defteriyle eşleşecekse gerçek başlangıcı Custom start’a yazın, örneğin 2024-01-15 14:30:45.'],
                ]),
                pt('unit', ['Time unit', 'Time unit (zaman birimi)'], [
                    'The unit the new column is written in. Analysis widgets convert to seconds, so seconds is the simplest choice.',
                    'Yeni sütunun yazılacağı birim. Analiz widget’ları saniyeye çevirir; en basit seçim saniyedir.',
                ]),
                pt('name', ['New column name', 'New column name (yeni sütun adı)'], [
                    'time_generated by default. Keep a name that tells later readers the clock was generated, not recorded.',
                    'Varsayılanı time_generated. Sonraki okuyucuya saatin kaydedilmediğini, üretildiğini söyleyen bir ad kullanın.',
                ]),
            ],
        },
        {
            id: 'recording',
            tab: ['MATLAB / HDF5 recording', 'MATLAB / HDF5 kaydı'],
            summary: [
                'A gearbox test rig saved as HDF5 with two datasets: a three-axis vibration array and an oil temperature with far fewer samples. For MAT, HDF5, UFF and CAN logs the text settings disappear and Recording settings appear instead.',
                'İki veri kümesi içeren HDF5 biçiminde bir dişli kutusu test düzeneği kaydı: üç eksenli bir titreşim dizisi ve çok daha az örnekli bir yağ sıcaklığı. MAT, HDF5, UFF ve CAN kayıtlarında metin ayarları kaybolur, yerine Recording settings gelir.',
            ],
            points: [
                pt('recording', ['Recording settings', 'Recording settings (kayıt ayarları)'], [
                    'Only the rows that apply to the chosen file are shown. Dataset / function appears for MAT, HDF5 and UFF files, Sampling rate for MAT and HDF5, and CAN database for Vector BLF and ASC logs.',
                    'Yalnızca seçilen dosyaya uyan satırlar görünür. Dataset / function MAT, HDF5 ve UFF dosyalarında, Sampling rate MAT ve HDF5’te, CAN database ise Vector BLF ve ASC kayıtlarında görünür.',
                ], [
                    ['CAN database (BLF, ASC)', 'CAN database (BLF, ASC)', 'Optional DBC file chosen with Browse…. With it, raw CAN frames are decoded into physical signals such as engine speed or coolant temperature; without it you get the raw frame fields.', 'Browse… ile seçilen isteğe bağlı DBC dosyası. Seçilirse ham CAN çerçeveleri motor devri veya soğutma suyu sıcaklığı gibi fiziksel sinyallere çözülür; seçilmezse ham çerçeve alanlarını alırsınız.'],
                ]),
                pt('dataset', ['Dataset / function', 'Dataset / function (veri kümesi / fonksiyon)'], [
                    '“All compatible channels” reads every dataset that shares one sample count. Here the vibration array has 51,200 samples and the temperature only 100, so reading both together fails with a message asking you to choose; vibration/accel_xyz is selected instead. In a UFF file the list holds the stored functions.',
                    '“All compatible channels” aynı örnek sayısını paylaşan tüm veri kümelerini okur. Burada titreşim dizisinde 51.200, sıcaklıkta yalnızca 100 örnek var; ikisini birlikte okumak seçim yapmanızı isteyen bir mesajla durur. Bu yüzden vibration/accel_xyz seçildi. UFF dosyasında liste saklanan fonksiyonları içerir.',
                ]),
                pt('rate', ['Sampling rate (Hz)', 'Sampling rate (Hz)'], [
                    'MAT and HDF5 arrays often carry no clock. Enter the rate the data was recorded at, here 5,120 Hz, and the Time column starts at 0 with steps of 1/5,120 s. Left at “Use file clock or sample index”, a stored time vector is used when the file has one; otherwise the sample number becomes the axis.',
                    'MAT ve HDF5 dizileri çoğu zaman saat bilgisi taşımaz. Verinin kaydedildiği hızı girin, burada 5.120 Hz; Time sütunu 0’dan 1/5.120 s adımlarla başlar. “Use file clock or sample index” bırakılırsa dosyada zaman vektörü varsa o kullanılır; yoksa örnek numarası eksen olur.',
                ]),
                pt('preview', ['Preview of the array', 'Dizinin önizlemesi'], [
                    'Each column of the 51,200 × 3 array became a channel named after its dataset. Check the Time column: 0.000195 s is 1/5,120, so the rate is right.',
                    '51.200 × 3’lük dizinin her sütunu, veri kümesinin adını taşıyan bir kanal oldu. Time sütununu kontrol edin: 0,000195 s = 1/5.120; yani hız doğru.',
                ]),
                pt('select', ['Other recording formats', 'Diğer kayıt biçimleri'], [
                    'Select file also accepts Parquet, Excel, MPAI, NI TDMS, Dewesoft DXD, MDF/MF4, WAV/FLAC and UFF/UNV. Channels recorded at different rates in TDMS and MDF files keep their own time axes instead of being resampled to one. DXD files need the Dewesoft Data Reader Library installed on the computer.',
                    'Select file ayrıca Parquet, Excel, MPAI, NI TDMS, Dewesoft DXD, MDF/MF4, WAV/FLAC ve UFF/UNV dosyalarını da kabul eder. TDMS ve MDF dosyalarında farklı hızlarda kaydedilmiş kanallar tek bir hıza yeniden örneklenmez, kendi zaman eksenlerini korur. DXD dosyaları için bilgisayarda Dewesoft Data Reader Library kurulu olmalıdır.',
                ]),
            ],
        },
    ],
    geometry_source: [
        {
            id: 'import',
            tab: ['Import a geometry file', 'Geometri dosyası içe aktarma'],
            summary: [
                'An eight-hole flange (Ø240 mm) imported from a UFF file: 528 nodes joined by trace lines. The left side says what the file is and how its coordinates should be read; the right side shows the published model.',
                'UFF dosyasından içe aktarılmış sekiz delikli bir flanş (Ø240 mm): iz çizgileriyle bağlanmış 528 düğüm. Sol taraf dosyanın ne olduğunu ve koordinatlarının nasıl okunacağını söyler; sağ taraf yayımlanan modeli gösterir.',
            ],
            points: [
                pt('modes', ['Import and Build', 'Import ve Build'], [
                    'The two ways to supply geometry. Import reads a model made in another program; Build lets you author one in the widget. Whichever mode publishes last feeds the connected 3D widgets.',
                    'Geometri sağlamanın iki yolu. Import başka bir programda hazırlanmış modeli okur; Build widget içinde model çizmenizi sağlar. En son hangi mod yayımlarsa bağlı 3D widget’ları o besler.',
                ]),
                pt('file', ['File and Browse...', 'File ve Browse...'], [
                    'The model file. The line under the group lists what can be read: UFF/UNV (nodes, trace lines and beam, triangle and quad elements), Nastran BDF/DAT (GRID, CROD, CBAR, CBEAM, CTRIA3, CQUAD4), VTK/VTP/VTU, STL, OBJ, PLY, glTF/GLB and STEP/IGES CAD files. Nastran nodes in local coordinate systems and volume elements are refused with a message; export them as global Cartesian geometry instead.',
                    'Model dosyası. Grubun altındaki satır okunabilen biçimleri listeler: UFF/UNV (düğümler, iz çizgileri, kiriş, üçgen ve dörtgen elemanlar), Nastran BDF/DAT (GRID, CROD, CBAR, CBEAM, CTRIA3, CQUAD4), VTK/VTP/VTU, STL, OBJ, PLY, glTF/GLB ve STEP/IGES CAD dosyaları. Yerel koordinat sistemindeki Nastran düğümleri ve hacim elemanları bir mesajla reddedilir; bunları global Kartezyen geometri olarak dışa aktarın.',
                ]),
                pt('name', ['Geometry name', 'Geometry name (geometri adı)'], [
                    'The name downstream widgets show for this model. A clear name such as “flange_240” helps when a project holds several test objects.',
                    'Sonraki widget’ların bu model için gösterdiği ad. Bir projede birden fazla test nesnesi varsa “flange_240” gibi açık bir ad işinizi kolaylaştırır.',
                ]),
                pt('unit', ['Declared length unit', 'Declared length unit (beyan edilen uzunluk birimi)'], [
                    'm, mm, cm or in: the unit the file’s numbers are in. It is a declaration, not a conversion. If the CAD model was saved in millimetres and you declare metres, a 240 mm flange is labelled as 240 m.',
                    'm, mm, cm veya in: dosyadaki sayıların birimi. Bu bir dönüştürme değil, beyandır. CAD modeli milimetreyle kaydedildiyse ve siz metre beyan ederseniz 240 mm’lik flanş 240 m diye etiketlenir.',
                ]),
                pt('coord', ['Declared coordinate system', 'Declared coordinate system (beyan edilen koordinat sistemi)'], [
                    'Right-handed with Z up, right-handed with Y up, or left-handed with Z up. Like the unit, it states how the source axes are meant; coordinates are not rotated during import. glTF and GLB models are usually right-handed with Y up.',
                    'Sağ el Z yukarı, sağ el Y yukarı veya sol el Z yukarı. Birim gibi bu da kaynak eksenlerin nasıl kastedildiğini belirtir; içe aktarırken koordinatlar döndürülmez. glTF ve GLB modelleri genelde sağ el Y yukarıdır.',
                ]),
                pt('identity', ['Node identity', 'Node identity (düğüm kimliği)'], [
                    'Sensors are later mapped to node IDs, so the IDs must mean something. UFF, UNV and Nastran files carry the IDs the test engineer assigned. Surface formats such as STL or OBJ have none; tick “Assign sequential IDs” only if you need numbered points anyway, and remember that the numbers then follow the file’s point order.',
                    'Sensörler daha sonra düğüm kimliklerine eşlenir; bu yüzden kimliklerin bir anlamı olmalıdır. UFF, UNV ve Nastran dosyaları test mühendisinin verdiği kimlikleri taşır. STL veya OBJ gibi yüzey biçimlerinde kimlik yoktur; numaralı noktalara yine de ihtiyacınız varsa “Assign sequential IDs”i işaretleyin ve numaraların dosyanın nokta sırasını izlediğini unutmayın.',
                ]),
                pt('details', ['Selected file', 'Selected file (seçili dosya)'], [
                    'Name, size on disk, detected format and what to expect about node identity, filled in before you import. “File not found at this path” means the path is wrong and Import will fail.',
                    'İçe aktarmadan önce doldurulan ad, diskteki boyut, algılanan biçim ve düğüm kimliğiyle ilgili beklenti. “File not found at this path” yolun yanlış olduğunu ve Import’un başarısız olacağını gösterir.',
                ]),
                pt('import', ['Import Geometry', 'Import Geometry (geometriyi içe aktar)'], [
                    'Reads the file and publishes the model. Large files show progress, and Cancel stops the import. The status line at the bottom reports what was published, here 528 points and 1,616 cells.',
                    'Dosyayı okur ve modeli yayımlar. Büyük dosyalar ilerleme gösterir; Cancel içe aktarmayı durdurur. Alttaki durum satırı yayımlananı bildirir; burada 528 nokta ve 1.616 hücre.',
                ]),
                pt('view', ['3D Preview: view direction', '3D Preview: bakış yönü'], [
                    'Isometric, Front (-Y), Back (+Y), Right (+X), Left (-X), Top (+Z) or Bottom (-Z) aim the camera down a principal axis. In the view, drag with the left button to rotate, the middle button to pan, use the wheel to zoom and double-click to reset.',
                    'Isometric, Front (-Y), Back (+Y), Right (+X), Left (-X), Top (+Z) veya Bottom (-Z) kamerayı bir ana eksen boyunca çevirir. Görünümde sol tuşla sürükleyerek döndürün, orta tuşla kaydırın, tekerlekle yakınlaştırın, çift tıklayarak sıfırlayın.',
                ]),
                pt('toggles', ['Edges, Axes and Node IDs', 'Edges, Axes ve Node IDs'], [
                    'Edges draws the mesh lines over the shaded surface, Axes shows the bounding axes with their scale, and Node IDs writes each node’s number beside it. Node IDs are switched off automatically on very large models, where thousands of labels would hide the shape.',
                    'Edges gölgeli yüzeyin üzerine ağ çizgilerini çizer, Axes ölçekli sınır eksenlerini gösterir, Node IDs her düğümün numarasını yanına yazar. Binlerce etiketin şekli kapatacağı çok büyük modellerde Node IDs kendiliğinden kapanır.',
                ]),
                pt('fit', ['Fit', 'Fit (sığdır)'], [
                    'Brings the whole model back into view after zooming in on a detail.',
                    'Bir ayrıntıya yakınlaştıktan sonra modelin tamamını yeniden görünüme getirir.',
                ]),
                pt('preview', ['The published model', 'Yayımlanan model'], [
                    'The flange as connected widgets will receive it. Check the overall shape and that the holes sit where they should before mapping sensors.',
                    'Bağlı widget’ların alacağı haliyle flanş. Sensörleri eşlemeden önce genel şekli ve deliklerin olması gereken yerde olduğunu kontrol edin.',
                ]),
                pt('summary', ['Output summary', 'Output summary (çıktı özeti)'], [
                    'One line with the model’s name, drawing style, point and cell counts, overall size (240 × 240 × 48 mm) and node identity, here “Authored (528)”. “Show format, fields, and memory” opens the full details. “Authored node IDs are ready for downstream 3D consumers” means ODS and modal widgets can map sensors to these nodes.',
                    'Modelin adı, çizim biçimi, nokta ve hücre sayıları, toplam boyutu (240 × 240 × 48 mm) ve düğüm kimliğini, burada “Authored (528)”, tek satırda verir. “Show format, fields, and memory” ayrıntıların tamamını açar. “Authored node IDs are ready for downstream 3D consumers”, ODS ve modal widget’larının sensörleri bu düğümlere eşleyebileceği anlamına gelir.',
                ]),
            ],
        },
        {
            id: 'build',
            tab: ['Build: open and publish a design', 'Build: tasarımı açma ve yayımlama'],
            summary: [
                'The same flange opened as an editable MachinePulseAI design (.mpgeo) in Build mode: 528 nodes and 544 surfaces. The viewport is a direct 3D sketch; the right side holds the editors and the list of everything in the model.',
                'Aynı flanş, Build modunda düzenlenebilir bir MachinePulseAI tasarımı (.mpgeo) olarak açıldı: 528 düğüm ve 544 yüzey. Görüntü alanı doğrudan bir 3D çizim alanıdır; sağ taraf düzenleyicileri ve modeldeki her şeyin listesini tutar.',
            ],
            points: [
                pt('modes', ['Build mode', 'Build modu'], [
                    'For test objects that have no CAD model yet, or when a simple beam, plate or frame is enough for an ODS or modal display.',
                    'Henüz CAD modeli olmayan test nesneleri için ya da ODS veya modal gösterim için basit bir kiriş, plaka veya çerçevenin yettiği durumlar için.',
                ]),
                pt('sketch', ['Direct 3D sketch', 'Doğrudan 3D çizim'], [
                    'Tools above the viewport create geometry by clicking on the construction plane. View, the camera direction box and Fit View inspect the model without changing it.',
                    'Görüntü alanının üstündeki araçlar yapı düzlemine tıklayarak geometri oluşturur. View, kamera yönü kutusu ve Fit View modeli değiştirmeden incelemek içindir.',
                ], [
                    ['Edit Plane', 'Edit Plane', 'Drag the 3D handles to tilt or move the construction plane. The cyan arrow rotates it freely; its centre moves it.', 'Yapı düzlemini eğmek veya taşımak için 3D tutamaçları sürükleyin. Camgöbeği ok düzlemi serbestçe döndürür; merkezi taşır.'],
                    ['Node', 'Node', 'Click the plane to place a node at that point.', 'O noktaya düğüm koymak için düzleme tıklayın.'],
                    ['Polyline', 'Polyline', 'Keep clicking to extend one open chain of lines; Finish ends it.', 'Tek bir açık çizgi zincirini uzatmak için tıklamaya devam edin; Finish bitirir.'],
                    ['Surface', 'Surface', 'Pick three or more corners, then press Finish to close the surface.', 'Üç veya daha fazla köşe seçin, ardından yüzeyi kapatmak için Finish’e basın.'],
                    ['Rectangle and Circle', 'Rectangle ve Circle', 'Rectangle takes two opposite corners; Circle takes the centre and a point on the edge, divided into the Circle segments set on the Plane tab.', 'Rectangle iki karşı köşeyi alır; Circle merkezi ve kenardaki bir noktayı alır, Plane sekmesindeki Circle segments sayısına bölünür.'],
                ]),
                pt('editors', ['Editor tabs', 'Düzenleyici sekmeleri'], [
                    'Exact values instead of clicks. Plane chooses the construction plane: XY (top), XZ (front), YZ (side) or Free angle, with Offset along its normal, Snap step and Circle segments. Part, Node, Line and Surface add elements with typed coordinates.',
                    'Tıklama yerine kesin değerler. Plane yapı düzlemini seçer: XY (top), XZ (front), YZ (side) veya Free angle; normal yönünde Offset, Snap adımı ve Circle segments ile. Part, Node, Line ve Surface yazılan koordinatlarla eleman ekler.',
                ]),
                pt('contents', ['Model contents', 'Model contents (model içeriği)'], [
                    'Every node, line, surface and part with its coordinates; the count is shown below (1,072 items here). Selecting an item loads it into its editor for changes.',
                    'Her düğüm, çizgi, yüzey ve parça koordinatlarıyla; toplam sayı altta görünür (burada 1.072 öğe). Bir öğeyi seçmek onu değiştirmek üzere düzenleyicisine yükler.',
                ]),
                pt('listbuttons', ['Duplicate, Remove, Clear', 'Duplicate, Remove, Clear'], [
                    'Duplicate copies the selected item, Remove deletes it (also the Delete key) and Clear empties the model. Ctrl+Z undoes the last change.',
                    'Duplicate seçili öğeyi kopyalar, Remove siler (Delete tuşu da), Clear modeli boşaltır. Ctrl+Z son değişikliği geri alır.',
                ]),
                pt('build', ['Build / Publish Model', 'Build / Publish Model'], [
                    'Turns the recipe into a mesh and publishes it to the connected widgets. The status line reports the result, here “Published Flange 240 mm: 528 points, 1,072 cells”.',
                    'Tarifi bir ağa çevirir ve bağlı widget’lara yayımlar. Durum satırı sonucu bildirir; burada “Published Flange 240 mm: 528 points, 1,072 cells”.',
                ]),
                pt('design', ['Design', 'Design (tasarım)'], [
                    'Save Design... writes the model as a .mpgeo file; Open Design... loads one. A design keeps parts, nodes with their IDs, lines and surfaces, so it can be edited again later. An STL or OBJ export could not do that: it freezes the mesh and drops the node IDs that sensor mapping depends on.',
                    'Save Design... modeli .mpgeo dosyası olarak yazar; Open Design... bir tasarımı açar. Tasarım parçaları, kimlikleriyle düğümleri, çizgileri ve yüzeyleri saklar; böylece sonradan yeniden düzenlenebilir. STL veya OBJ dışa aktarımı bunu yapamaz: ağı dondurur ve sensör eşlemenin dayandığı düğüm kimliklerini kaybeder.',
                ]),
                pt('auto', ['Auto-build', 'Auto-build (otomatik yayımla)'], [
                    'Publishes again shortly after every edit. Leave it on for small models; turn it off while making many changes to a large one, then press Build / Publish Model once.',
                    'Her düzenlemeden kısa süre sonra yeniden yayımlar. Küçük modellerde açık bırakın; büyük bir modelde çok sayıda değişiklik yaparken kapatıp sonunda bir kez Build / Publish Model’e basın.',
                ]),
                pt('identity', ['Name, unit and coordinate system', 'Ad, birim ve koordinat sistemi'], [
                    'The published model’s name, its length unit (m, mm, cm, in) and coordinate system, with the same meaning as on the Import page.',
                    'Yayımlanan modelin adı, uzunluk birimi (m, mm, cm, in) ve koordinat sistemi; Import sayfasındakiyle aynı anlamdadır.',
                ]),
            ],
        },
        {
            id: 'part',
            tab: ['Build: add a primitive part', 'Build: temel parça ekleme'],
            summary: [
                'The Part tab with Box selected. Primitives are a quick way to represent a test object: a gearbox housing as a box, a shaft as a cylinder, a panel as a plate.',
                'Box seçili Part sekmesi. Temel parçalar bir test nesnesini hızla temsil etmenin yoludur: dişli kutusu gövdesi kutu, mil silindir, panel plaka olarak.',
            ],
            points: [
                pt('editors', ['Part tab', 'Part sekmesi'], [
                    'Node adds one node with a Node ID and X, Y, Z position; Line joins two existing nodes chosen by ID; Surface builds a face from nodes you select in the list. Part, shown here, adds a whole primitive.',
                    'Node, Node ID ve X, Y, Z konumuyla tek bir düğüm ekler; Line kimliğe göre seçilen mevcut iki düğümü birleştirir; Surface listede seçtiğiniz düğümlerden bir yüz oluşturur. Burada gösterilen Part ise bütün bir temel parça ekler.',
                ]),
                pt('kind', ['Primitive and Resolution', 'Primitive ve Resolution'], [
                    'The shape and how finely it is divided. Higher resolution gives smoother round parts but more cells to draw.',
                    'Şekil ve ne kadar ince bölüneceği. Yüksek çözünürlük yuvarlak parçaları daha düzgün yapar ama çizilecek hücre sayısını artırır.',
                ], [
                    ['Box', 'Box', 'Solid block centred at the origin; Length, Width, Height.', 'Orijinde ortalanmış dolu blok; Length, Width, Height.'],
                    ['Beam', 'Beam', 'Slender rectangular member along the X axis.', 'X ekseni boyunca uzanan ince dikdörtgen eleman.'],
                    ['Plate', 'Plate', 'Thin rectangular plate in the XY plane; Length, Width, Thickness.', 'XY düzleminde ince dikdörtgen plaka; Length, Width, Thickness.'],
                    ['Cylinder and Sphere', 'Cylinder ve Sphere', 'Capped cylinder along Z (Diameter, Height) and a closed sphere (Diameter).', 'Z boyunca kapaklı silindir (Diameter, Height) ve kapalı küre (Diameter).'],
                ]),
                pt('dims', ['Dimensions', 'Boyutlar'], [
                    'In the declared length unit. Measure the real object; an ODS animation on a box with the wrong proportions is hard to read.',
                    'Beyan edilen uzunluk biriminde. Gerçek nesneyi ölçün; yanlış oranlı bir kutu üzerindeki ODS animasyonunu okumak zordur.',
                ]),
                pt('position', ['Position, Rotation ° and Scale', 'Position, Rotation ° ve Scale'], [
                    'Where the part sits, how it is turned (degrees about X, Y, Z) and an overall scale factor. Plane places the part on the current construction plane.',
                    'Parçanın nerede durduğu, nasıl döndürüldüğü (X, Y, Z etrafında derece) ve genel ölçek çarpanı. Plane parçayı mevcut yapı düzlemine yerleştirir.',
                ]),
                pt('addpart', ['Add Part', 'Add Part (parça ekle)'], [
                    'Adds the part to the model. When you select an existing part in Model contents, the button becomes Update Part and Cancel Edit appears.',
                    'Parçayı modele ekler. Model contents’te mevcut bir parçayı seçtiğinizde düğme Update Part olur ve Cancel Edit görünür.',
                ]),
                pt('contents', ['Model contents', 'Model contents'], [
                    'The new part appears at the end of the list and in the viewport.',
                    'Yeni parça listenin sonunda ve görüntü alanında görünür.',
                ]),
            ],
        },
    ],
    data_merger: [
        {
            id: 'scan',
            tab: ['Scan and check', 'Tarama ve kontrol'],
            summary: [
                'Nine CSV and TXT parts of one pump test. part01 starts with the channel names; part09 starts with eight lines of notes before its header, and the inspector found that on its own.',
                'Tek bir pompa testinin dokuz CSV ve TXT parçası. part01 doğrudan kanal adlarıyla başlıyor; part09’da başlıktan önce sekiz satır not var ve denetleyici bunu kendisi buldu.',
            ],
            points: [
                pt('files', ['Files and Detected Layout', 'Files and Detected Layout (dosyalar ve satır düzeni)'], [
                    'One row per file: Use, Order, name, format, size, modification time, Header and Data starts rows, Rows, Channels, Confidence and Status. A tilde (~) marks an estimated row count. Ready means the file passed inspection; you still decide whether it belongs in this test.',
                    'Her dosya için bir satır: Use, Order, ad, biçim, boyut, değiştirilme zamanı, Header ve Data starts satırları, Rows, Channels, Confidence ve Status. Tilde (~) tahmini satır sayısını gösterir. Ready dosyanın denetimden geçtiğini söyler; teste ait olup olmadığına yine siz karar verirsiniz.',
                ], [
                    ['Select All, Select None', 'Select All, Select None', 'Tick or untick every file at once. Only ticked files enter the result.', 'Tüm dosyaları birden işaretler veya işaretlerini kaldırır. Sonuca yalnızca işaretli dosyalar girer.'],
                    ['Move Up, Move Down', 'Move Up, Move Down', 'Move the selected file one place. The first file in Order supplies the first samples.', 'Seçili dosyayı bir sıra kaydırır. Order’daki ilk dosya ilk örnekleri verir.'],
                ]),
                pt('sort', ['Auto sort', 'Auto sort (otomatik sıralama)'], [
                    'Natural puts part2 before part10 and is right for numbered segments. Name A-Z compares text, so part10 comes before part2. Oldest and Newest use modification dates, which change when files are copied.',
                    'Natural part2’yi part10’dan önce koyar ve numaralı parçalar için doğrudur. Name A-Z metin olarak karşılaştırır; part10, part2’den önce gelir. Oldest ve Newest değiştirilme tarihini kullanır; bu tarih dosyalar kopyalanınca değişir.',
                ]),
                pt('review', ['Review Rows', 'Review Rows'], [
                    'Opens the full row and time settings of the selected file. The next tab of this tour shows that window.',
                    'Seçili dosyanın tüm satır ve zaman ayarlarını açar. Bu turun sonraki sekmesi o pencereyi gösterir.',
                ]),
                pt('preview', ['Table Preview', 'Table Preview (tablo önizlemesi)'], [
                    'The first rows of the selected file with the role each row was given: Preamble, Header, Unit, Data start or Data. For part09 rows 1 to 8 are notes and row 9 holds Time, Acceleration and Temperature. Check that no note or unit line is treated as a sample.',
                    'Seçili dosyanın ilk satırları ve her satıra verilen rol: Preamble, Header, Unit, Data start veya Data. part09’da 1–8. satırlar not, 9. satır Time, Acceleration ve Temperature’dır. Hiçbir not veya birim satırının örnek sayılmadığını kontrol edin.',
                ]),
                pt('rowlayout', ['Row layout controls', 'Satır düzeni kontrolleri'], [
                    'Channel-name row and First data row can be typed, or set by selecting a preview row and pressing Selected -> Header or Selected -> Data Start. Apply Row Layout uses the new rows for this file without editing the source.',
                    'Channel-name row ve First data row yazılabilir ya da önizlemede bir satır seçip Selected -> Header veya Selected -> Data Start’a basılarak ayarlanabilir. Apply Row Layout kaynağı değiştirmeden yeni satırları bu dosya için kullanır.',
                ]),
                pt('folder', ['Source Folder', 'Source Folder (kaynak klasör)'], [
                    'Browse... picks the folder and starts the inspection; the line below reports how many supported files were found. Changing the path later requires a new scan.',
                    'Browse... klasörü seçer ve denetimi başlatır; alttaki satır kaç desteklenen dosya bulunduğunu söyler. Yol sonradan değişirse yeni bir tarama gerekir.',
                ]),
                pt('scan', ['Scan Folder', 'Scan Folder (klasörü tara)'], [
                    'Inspects the folder again, for example after a logger has written new parts. Files that were not in a saved selection arrive unticked, so a refresh never adds data you did not choose.',
                    'Klasörü yeniden denetler; örneğin kaydedici yeni parçalar yazdıktan sonra. Kayıtlı seçimde olmayan dosyalar işaretsiz gelir; böylece yenileme seçmediğiniz veriyi asla eklemez.',
                ]),
                pt('subfolders', ['Include subfolders', 'Include subfolders (alt klasörler)'], [
                    'Also scans folders inside the chosen one. Press Scan Folder after changing it.',
                    'Seçilen klasörün içindeki klasörleri de tarar. Değiştirdikten sonra Scan Folder’a basın.',
                ]),
                pt('plan', ['Merge Plan: Layout', 'Merge Plan: Layout'], [
                    'Stack rows (same channels) appends the parts one after another and matches channels by name, so a column that moved from third to fifth place is still found. Append columns (row index) puts the files side by side by row number. The explanation under the plan always describes the layout you selected.',
                    'Stack rows (same channels) parçaları art arda ekler ve kanalları adlarına göre eşleştirir; üçüncü sıradan beşinciye kaymış bir sütun da bulunur. Append columns (row index) dosyaları satır numarasına göre yan yana koyar. Planın altındaki açıklama her zaman seçtiğiniz düzeni anlatır.',
                ]),
                pt('time', ['Time handling', 'Time handling (zaman işleme)'], [
                    'What happens to time where two parts meet.',
                    'İki parçanın birleştiği yerde zamana ne olacağı.',
                ], [
                    ['Auto: preserve absolute, continue resets', 'Auto: preserve absolute, continue resets', 'Keeps increasing times as recorded and shifts a clock that restarted at zero so it continues from the previous part. The right choice for most split recordings.', 'Artan zamanları kaydedildiği gibi korur, sıfırdan yeniden başlayan saati önceki parçanın devamına kaydırır. Parçalanmış kayıtların çoğu için doğru seçimdir.'],
                    ['Preserve source values', 'Preserve source values', 'Writes every timestamp exactly as recorded, including overlaps and resets. Use it when you will correct time yourself.', 'Çakışmalar ve sıfırlanmalar dahil her zaman damgasını kaydedildiği gibi yazar. Zamanı kendiniz düzeltecekseniz kullanın.'],
                    ['Continue sample clock', 'Continue sample clock', 'Starts each part one sample interval after the previous one. Real pauses between parts disappear, so use it only when you know there were none.', 'Her parçayı öncekinden bir örnek aralığı sonra başlatır. Parçalar arasındaki gerçek duraklamalar kaybolur; ancak duraklama olmadığını biliyorsanız kullanın.'],
                    ['Generate new time column', 'Generate new time column', 'Replaces all source clocks with one new column from 0 s at a rate you enter. See the “Generated time” tab.', 'Tüm kaynak saatlerini 0 s’den başlayan, girdiğiniz hızda tek bir yeni sütunla değiştirir. “Üretilen zaman” sekmesine bakın.'],
                ]),
                pt('virtual', ['Virtual multi-file analysis', 'Virtual multi-file analysis (sanal birleştirme)'], [
                    'Reads compatible single-file MPAI recordings together without copying their samples. They need the same channels in the same order, the same units, a leading time column and the same sample interval, and the source files must stay available. It is disabled here because the parts are CSV and TXT.',
                    'Uyumlu, tek dosyalı MPAI kayıtlarını örneklerini kopyalamadan birlikte okur. Kanalların aynı sırada, birimlerin aynı olması, en başta bir zaman sütunu bulunması ve örnek aralığının eşit olması gerekir; kaynak dosyalar erişilebilir kalmalıdır. Parçalar CSV ve TXT olduğu için burada kapalıdır.',
                ]),
                pt('diagnostics', ['Diagnostics', 'Diagnostics (tanılama)'], [
                    'Errors, warnings and notes with a code. Merge Files stays disabled while there is an error, and the message says why. Copy Diagnostics copies the whole list, which is handy for a support request.',
                    'Kodlu hata, uyarı ve notlar. Hata varken Merge Files kapalı kalır ve mesaj nedenini söyler. Copy Diagnostics listenin tamamını kopyalar; destek talebi için kullanışlıdır.',
                ]),
                pt('merge', ['Merge Files and Close', 'Merge Files ve Close'], [
                    'Merge Files creates a separate session dataset and makes it the active source; the original files are not changed. Close leaves without merging.',
                    'Merge Files ayrı bir oturum veri kümesi oluşturur ve etkin kaynak yapar; özgün dosyalar değişmez. Close birleştirmeden çıkar.',
                ]),
            ],
        },
        {
            id: 'review',
            tab: ['Review Rows', 'Review Rows penceresi'],
            summary: [
                'Review Rows for part09, the tab-separated part with eight lines of notes. Only the first 256 lines are read here, so the window opens instantly even for a very large file.',
                'Sekiz satır notlu, sekmeyle ayrılmış part09 için Review Rows. Burada yalnızca ilk 256 satır okunur; böylece pencere çok büyük bir dosyada bile anında açılır.',
            ],
            points: [
                pt('headerrow', ['Channel-name row', 'Channel-name row (kanal adı satırı)'], [
                    'Counted from 1 in this window: row 9 holds the names. “No header” is the lowest value, for files that contain only numbers.',
                    'Bu pencerede 1’den sayılır: adlar 9. satırdadır. En düşük değer “No header”dır; yalnızca sayı içeren dosyalar içindir.',
                ]),
                pt('unitrow', ['Unit row and Selected unit row', 'Unit row ve Selected unit row'], [
                    'Auto-detect finds a line of units under the names, No unit row ignores units, and Use selected row takes them from the row number in Selected unit row.',
                    'Auto-detect adların altındaki birim satırını bulur, No unit row birimleri yok sayar, Use selected row birimleri Selected unit row’daki satırdan alır.',
                ]),
                pt('datarow', ['First data row', 'First data row (ilk veri satırı)'], [
                    'The first line with samples, here 15. Everything above it is treated as header, units or notes.',
                    'Örneklerin başladığı ilk satır; burada 15. Üstündeki her şey başlık, birim veya not sayılır.',
                ]),
                pt('delimiter', ['Delimiter and Encoding', 'Delimiter ve Encoding'], [
                    'For CSV and TXT files only. Delimiter is Auto-detect, Comma, Semicolon, Tab or Pipe; part09 uses Tab. Encoding lists the detected one first, then utf-8, utf-8-sig, cp1254, cp1252, latin-1 and utf-16.',
                    'Yalnızca CSV ve TXT dosyaları için. Delimiter: Auto-detect, Comma, Semicolon, Tab veya Pipe; part09 Tab kullanıyor. Encoding önce algılananı, ardından utf-8, utf-8-sig, cp1254, cp1252, latin-1 ve utf-16’yı listeler.',
                ]),
                pt('timeaxis', ['Time axis', 'Time axis (zaman ekseni)'], [
                    'Which column is time for this file. Any column can be chosen, even one called Clock or Zaman.',
                    'Bu dosya için hangi sütunun zaman olduğu. Adı Clock veya Zaman olsa da herhangi bir sütun seçilebilir.',
                ], [
                    ['Auto-detect from channel names', 'Auto-detect from channel names', 'Picks a column whose name looks like time.', 'Adı zamana benzeyen bir sütunu seçer.'],
                    ['Generate new time column (merged result)', 'Generate new time column (merged result)', 'Switches the whole merge to one generated clock from 0 s; row and parsing settings still apply to this file only.', 'Tüm birleştirmeyi 0 s’den başlayan tek bir üretilmiş saate geçirir; satır ve ayrıştırma ayarları yine yalnızca bu dosyaya uygulanır.'],
                    ['Generate time for this file only', 'Generate time for this file only', 'Gives just this part a clock from its sample rate. If the other parts use a recorded Time column, Diagnostics reports the mismatch.', 'Yalnızca bu parçaya örnekleme hızından bir saat verir. Diğer parçalar kayıtlı Time sütununu kullanıyorsa Diagnostics uyumsuzluğu bildirir.'],
                ]),
                pt('generated', ['New time-column name and sample rate', 'Yeni zaman sütunu adı ve örnekleme hızı'], [
                    'Used only when time is generated. Give the column a unique name and the real sample rate from the logger settings: at 100 Hz consecutive samples are 0.01 s apart.',
                    'Yalnızca zaman üretildiğinde kullanılır. Sütuna benzersiz bir ad ve kaydedici ayarlarındaki gerçek örnekleme hızını verin: 100 Hz’de art arda iki örnek arasında 0,01 s vardır.',
                ]),
            ],
        },
        {
            id: 'generated',
            tab: ['Generated time', 'Üretilen zaman'],
            summary: [
                'Time handling set to “Generate new time column”. The nine parts get one clock that starts at 0 s and advances by 0.01 s per row, whatever their own Time columns say.',
                'Time handling “Generate new time column” yapıldı. Dokuz parça, kendi Time sütunlarında ne yazarsa yazsın, 0 s’den başlayıp her satırda 0,01 s ilerleyen tek bir saat alır.',
            ],
            points: [
                pt('time', ['Generate new time column', 'Generate new time column'], [
                    'Choose it when the source clocks cannot be trusted, for example when every part restarts at zero and gaps between parts do not matter. Signal samples stay unchanged; only time is replaced, so the recording’s duration can change.',
                    'Kaynak saatlerine güvenilemediğinde seçin; örneğin her parça sıfırdan başlıyor ve parçalar arasındaki boşluklar önemli değilse. Sinyal örnekleri değişmez; yalnızca zaman değiştirilir, bu yüzden kaydın süresi değişebilir.',
                ]),
                pt('timename', ['Time column', 'Time column (zaman sütunu adı)'], [
                    'Name of the generated column, Time by default. It must not clash with a signal name.',
                    'Üretilen sütunun adı; varsayılanı Time. Bir sinyal adıyla çakışmamalıdır.',
                ]),
                pt('rate', ['Sample rate', 'Sample rate (örnekleme hızı)'], [
                    'The logger’s real rate. A wrong value scales every duration and frequency: 72 rows at 100 Hz last 0.72 s, at 1,000 Hz only 0.072 s.',
                    'Kaydedicinin gerçek hızı. Yanlış değer her süreyi ve frekansı ölçekler: 100 Hz’de 72 satır 0,72 s, 1.000 Hz’de yalnızca 0,072 s sürer.',
                ]),
                pt('diagnostics', ['FM122', 'FM122'], [
                    'Confirms the plan before anything is written: one “Time” column for all rows at 100 Hz, starting at 0 s.',
                    'Bir şey yazılmadan önce planı doğrular: tüm satırlar için 100 Hz’de, 0 s’den başlayan tek bir “Time” sütunu.',
                ]),
            ],
        },
        {
            id: 'append',
            tab: ['Side by side', 'Yan yana düzen'],
            summary: [
                'Layout switched to Append columns. It matches row numbers, which is wrong for these parts because they follow each other in time. The view shows what the option asks of you.',
                'Layout Append columns yapıldı. Satır numaralarını eşleştirir; bu parçalar zamanda birbirini izlediği için burada yanlıştır. Görünüm, bu seçeneğin sizden ne istediğini gösterir.',
            ],
            points: [
                pt('layout', ['Append columns (row index)', 'Append columns (row index)'], [
                    'For separate sensors sampled together, for example one file per data logger started by the same trigger. Row 1 of every file goes on output row 1, even if their timestamps differ, and nothing is resampled. Check start times and sample rates first.',
                    'Birlikte örneklenen ayrı sensörler içindir; örneğin aynı tetikle başlatılan her kaydedici için bir dosya. Zaman damgaları farklı olsa bile her dosyanın 1. satırı çıktının 1. satırına yerleşir ve hiçbir şey yeniden örneklenmez. Önce başlangıç zamanlarını ve örnekleme hızlarını kontrol edin.',
                ]),
                pt('fill', ['Short channels and Custom value', 'Short channels ve Custom value'], [
                    'When files have different lengths, the shorter ones must be filled to the longest. The choice is required whenever lengths differ or are only estimates. Filled values are not measurements and they enter statistics, so keep the gap in mind.',
                    'Dosyaların uzunlukları farklıysa kısa olanlar en uzuna tamamlanmalıdır. Uzunluklar farklıysa veya yalnızca tahminse seçim zorunludur. Doldurulan değerler ölçüm değildir ve istatistiklere girer; boşluğu aklınızda tutun.',
                ], [
                    ['Fill with zero', 'Fill with zero', 'Writes 0 after the end of a short channel. Pulls means and RMS towards zero.', 'Kısa kanalın sonundan sonra 0 yazar. Ortalamayı ve RMS’i sıfıra çeker.'],
                    ['Repeat the last value', 'Repeat the last value', 'Holds the last measured value. Suits slowly changing quantities such as temperature.', 'Son ölçülen değeri tutar. Sıcaklık gibi yavaş değişen büyüklüklere uyar.'],
                    ['Fill with a custom value', 'Fill with a custom value', 'Writes the number typed in Custom value, for example a known idle level.', 'Custom value’ya yazılan sayıyı yazar; örneğin bilinen bir rölanti seviyesi.'],
                ]),
                pt('files', ['Check the recording order', 'Kayıt sırasını kontrol edin'], [
                    'These nine files cover successive time intervals. Switch back to Stack rows to keep their samples in sequence.',
                    'Bu dokuz dosya art arda gelen zaman aralıklarını kapsıyor. Örnekleri sırasıyla birleştirmek için Stack rows’a dönün.',
                ]),
                pt('diagnostics', ['Diagnostics for this layout', 'Bu düzen için tanılama'], [
                    'Messages are rebuilt for the selected layout. Merge Files stays disabled until a fill policy is chosen where one is needed.',
                    'Mesajlar seçilen düzene göre yeniden oluşturulur. Gerektiği yerde doldurma yöntemi seçilene kadar Merge Files kapalı kalır.',
                ]),
            ],
        },
        {
            id: 'merged',
            tab: ['Merged result', 'Birleştirme sonucu'],
            summary: [
                'After Merge Files with Stack rows and Auto: 72 rows and three columns. Every part restarted its clock at zero, so the time of eight parts was shifted to continue the previous one.',
                'Stack rows ve Auto ile Merge Files sonrası: 72 satır ve üç sütun. Her parça saatini sıfırdan başlatmıştı; bu yüzden sekiz parçanın zamanı öncekinin devamına kaydırıldı.',
            ],
            points: [
                pt('diagnostics', ['Time adjustments', 'Zaman düzeltmeleri'], [
                    'FM311 counts the files whose time was adjusted. Each FM312 warning names a part whose clock was shifted, so you know exactly where to look. FM300 reports the result and how long the merge took.',
                    'FM311 zamanı düzeltilen dosyaları sayar. Her FM312 uyarısı saati kaydırılan parçayı adıyla verir; böylece nereye bakacağınızı tam olarak bilirsiniz. FM300 sonucu ve birleştirmenin ne kadar sürdüğünü bildirir.',
                ]),
                pt('plan', ['Last merged result', 'Last merged result (son sonuç)'], [
                    'The plan now states the real row and column count. Reopening File Merger later restores the selection and settings; if selected files or applied settings changed, the result is refreshed.',
                    'Plan artık gerçek satır ve sütun sayısını söyler. File Merger daha sonra yeniden açıldığında seçim ve ayarlar geri gelir; seçili dosyalar veya uygulanan ayarlar değiştiyse sonuç yenilenir.',
                ]),
                pt('status', ['Status line', 'Durum satırı'], [
                    '“Complete: 72 rows x 3 columns”. To keep the result in the project use Save Project; to hand it to someone in another format use File Exporter.',
                    '“Complete: 72 rows x 3 columns”. Sonucu projede saklamak için Save Project’i, başka biçimde birine vermek için File Exporter’ı kullanın.',
                ]),
                pt('merge', ['Refresh Result', 'Refresh Result (sonucu yenile)'], [
                    'After the first merge the button applies an edited plan at once. A selected file that has gone missing blocks the refresh and the previous result stays intact.',
                    'İlk birleştirmeden sonra düğme düzenlenen planı hemen uygular. Seçili bir dosya kaybolduysa yenileme durur ve önceki sonuç korunur.',
                ]),
            ],
        },
    ],
    data_exporter: [
        {
            id: 'csv',
            tab: ['Raw channels to CSV', 'Ham kanallardan CSV’ye'],
            summary: [
                'The exporter connected to a File Reader: nine channels of 200,000 rows sharing one time axis, ready to be written as CSV. Every setting that decides what is written sits in this one window.',
                'Bir File Reader’a bağlı dışa aktarıcı: tek zaman eksenini paylaşan, 200.000’er satırlık dokuz kanal; CSV olarak yazılmaya hazır. Neyin yazılacağına karar veren her ayar bu tek penceredeki.',
            ],
            points: [
                pt('source', ['Source', 'Kaynak'], [
                    'What is connected and how much there is: here the imported dataset with 9 channels, up to 200,000 rows and 1 axis group. With an analysis widget connected its name comes first, and 3-D results such as spectrograms are counted too.',
                    'Neyin bağlı olduğu ve ne kadar veri olduğu: burada 9 kanal, en fazla 200.000 satır ve 1 eksen grubu içeren içe aktarılmış veri kümesi. Bir analiz widget’ı bağlıysa önce onun adı gelir; spektrogram gibi 3-D sonuçlar da sayılır.',
                ]),
                pt('axis', ['Export Range: Axis', 'Export Range: Axis (eksen)'], [
                    'Channels that share a time or frequency grid form one axis group. The range below always belongs to the group selected here, and each group keeps its own range.',
                    'Aynı zaman veya frekans ızgarasını paylaşan kanallar bir eksen grubu oluşturur. Alttaki aralık her zaman burada seçilen gruba aittir ve her grup kendi aralığını tutar.',
                ]),
                pt('fromto', ['From, To and Full', 'From, To ve Full'], [
                    'Type the start and end in the axis unit, here seconds, for an exact range such as 12.5 to 32.5 s. Full resets the group to the whole record. The exported rows are exactly those inside the range.',
                    'Kesin bir aralık için başlangıcı ve sonu eksen biriminde yazın; burada saniye, örneğin 12,5 ile 32,5 s. Full grubu kaydın tamamına döndürür. Dışa aktarılan satırlar tam olarak aralığın içindekilerdir.',
                ]),
                pt('range', ['Range strip', 'Aralık şeridi'], [
                    'An overview of the group. Drag either cursor to keep only part of the record, for example 20 s around an event instead of a two-hour test.',
                    'Grubun genel görünümü. Kaydın yalnızca bir kısmını tutmak için imleçlerden birini sürükleyin; örneğin iki saatlik bir test yerine bir olayın çevresindeki 20 s.',
                ]),
                pt('profile', ['Profile, Save profile, Load', 'Profile, Save profile, Load'], [
                    'Type a name and press Save profile to remember the format, its options, the length handling, Include axes and the ticked channels. Load reapplies a saved profile, but only if every channel in it exists in the current source; otherwise nothing is changed and a message explains why. The file name is never stored.',
                    'Bir ad yazıp Save profile’a basın; biçim, seçenekleri, uzunluk işleme, Include axes ve işaretli kanallar hatırlanır. Load kayıtlı profili yeniden uygular; ama yalnızca içindeki her kanal mevcut kaynakta varsa. Aksi halde hiçbir şey değişmez ve bir mesaj nedenini açıklar. Dosya adı hiçbir zaman saklanmaz.',
                ]),
                pt('axes', ['Include axes', 'Include axes (eksenleri dahil et)'], [
                    'Writes the measured time or frequency column of every selected signal. Leave it on: values without their axis cannot be interpreted.',
                    'Seçilen her sinyalin ölçülmüş zaman veya frekans sütununu yazar. Açık bırakın: ekseni olmayan değerler yorumlanamaz.',
                ]),
                pt('rate', ['Rate', 'Rate (hız)'], [
                    'Original writes the recorded samples. A rate in Hz writes the selected time group on a new uniform grid. When the rate is lower than the recording, the signal is filtered before it is reduced and two extra columns, name__min and name__max, keep the extremes of each output interval, so a short peak is not lost. 100 Hz from a 1 kHz recording gives one tenth of the rows.',
                    'Original kaydedilmiş örnekleri yazar. Hz cinsinden bir hız seçilen zaman grubunu yeni, düzgün bir ızgarada yazar. Hız kayıttan düşükse sinyal azaltılmadan önce filtrelenir ve her çıktı aralığının uç değerlerini tutan iki ek sütun, name__min ve name__max, yazılır; böylece kısa bir tepe kaybolmaz. 1 kHz’lik bir kayıttan 100 Hz, satırların onda birini verir.',
                ]),
                pt('batch', ['Add recordings…', 'Add recordings… (kayıt ekle)'], [
                    'Exports the same selection from several full MPAI recordings in one go, for example every run of a test day. The recordings must contain the selected channels. The button then shows “+ N recordings…” and Clear empties the queue.',
                    'Aynı seçimi birkaç tam MPAI kaydından tek seferde dışa aktarır; örneğin bir test gününün tüm koşuları. Kayıtlar seçilen kanalları içermelidir. Düğme ardından “+ N recordings…” gösterir; Clear kuyruğu boşaltır.',
                ]),
                pt('channels', ['Channels', 'Channels (kanallar)'], [
                    'All channels grouped by axis, each with its unit and row count. The count below the tree says how many are ticked and how many source rows that is. A channel that a format cannot store, such as a text channel, is shown in italics with the reason and cannot be ticked.',
                    'Tüm kanallar eksene göre gruplanmış; her biri birimi ve satır sayısıyla. Ağacın altındaki sayaç kaç kanalın işaretli olduğunu ve bunun kaç kaynak satır ettiğini söyler. Bir biçimin saklayamadığı kanal, örneğin metin kanalı, nedeniyle birlikte italik gösterilir ve işaretlenemez.',
                ]),
                pt('filter', ['Filter, All, None', 'Filtre, All, None'], [
                    'Type part of a name, for example “sine”, to show only matching channels. All and None then tick or untick only those, which is the quickest way to pick 5 channels out of 300.',
                    'Yalnızca eşleşen kanalları göstermek için adın bir kısmını yazın, örneğin “sine”. All ve None ardından yalnızca bunları işaretler veya kaldırır; 300 kanaldan 5’ini seçmenin en hızlı yolu budur.',
                ]),
                pt('output', ['Format', 'Format (biçim)'], [
                    'Fifteen file types; the line under the box sums up the selected one. A format whose software library is missing stays in the list, disabled, with the package it needs.',
                    'On beş dosya tipi; kutunun altındaki satır seçileni özetler. Yazılım kütüphanesi eksik olan biçim listede kalır, devre dışıdır ve gerektirdiği paketi gösterir.',
                ], [
                    ['CSV / TXT', 'CSV / TXT', 'Plain text, one table. Every program reads it, but it is the largest format.', 'Düz metin, tek tablo. Her program okur ama en büyük biçimdir.'],
                    ['Parquet', 'Parquet', 'Compressed, column-based table for Python, R and data platforms. Best for large numeric exports.', 'Python, R ve veri platformları için sıkıştırılmış, sütun tabanlı tablo. Büyük sayısal dışa aktarımlar için en iyisi.'],
                    ['Excel and Excel 97–2003', 'Excel ve Excel 97–2003', 'One sheet; .xlsx holds up to 1,048,575 data rows, the old .xls 65,535 rows and 256 columns.', 'Tek sayfa; .xlsx en fazla 1.048.575, eski .xls 65.535 veri satırı ve 256 sütun alır.'],
                    ['HDF5', 'HDF5', 'One dataset per channel, so channels of different length are kept as they are.', 'Her kanal için bir veri kümesi; farklı uzunluktaki kanallar olduğu gibi kalır.'],
                    ['MATLAB MAT and MATLAB 7.3', 'MATLAB MAT ve MATLAB 7.3', 'MAT writes one variable per channel (v5). MATLAB 7.3 streams column vectors and matrices with their own lengths and suits large recordings.', 'MAT her kanal için bir değişken yazar (v5). MATLAB 7.3 sütun vektörlerini ve matrisleri kendi uzunluklarıyla akıtır; büyük kayıtlara uygundur.'],
                    ['WAV / RF64 and FLAC', 'WAV / RF64 ve FLAC', 'WAV writes double-precision audio without rounding; the channels must share one uniform clock with a whole-number rate. FLAC is 24-bit, up to 8 tracks, and refuses amplitudes outside ±1.', 'WAV yuvarlama yapmadan çift hassasiyetli ses yazar; kanallar tam sayı hızlı tek bir düzgün saati paylaşmalıdır. FLAC 24 bit’tir, en fazla 8 iz alır ve ±1 dışındaki genlikleri reddeder.'],
                    ['ASAM MDF4 and MDF 3.30', 'ASAM MDF4 ve MDF 3.30', 'For vehicle-data tools. Each channel keeps its measured time group and unit. Use MDF4 for large recordings.', 'Araç verisi araçları için. Her kanal ölçülmüş zaman grubunu ve birimini korur. Büyük kayıtlar için MDF4 kullanın.'],
                    ['Universal Function 58', 'Universal Function 58', 'UFF 58b for modal and NVH software; see the UFF tab.', 'Modal ve NVH yazılımları için UFF 58b; UFF sekmesine bakın.'],
                    ['Vector ASC and BLF', 'Vector ASC ve BLF', 'Raw CAN frames only; exclude signals decoded with a DBC.', 'Yalnızca ham CAN çerçeveleri; DBC ile çözülmüş sinyalleri hariç tutun.'],
                    ['NI TDMS', 'NI TDMS', 'One TDMS group with one channel per member, for National Instruments software.', 'National Instruments yazılımları için, her üye bir kanal olan tek bir TDMS grubu.'],
                ]),
                pt('path', ['File and Browse…', 'File ve Browse…'], [
                    'Where the file is written. If the file already exists you are asked before it is replaced, and the new file is completed beside the old one before swapping, so a failed export never leaves a half-written file. Free disk space is checked first.',
                    'Dosyanın yazılacağı yer. Dosya zaten varsa değiştirilmeden önce sorulur; yeni dosya eskisinin yanında tamamlanıp sonra yer değiştirir; böylece başarısız bir dışa aktarma yarım yazılmış dosya bırakmaz. Önce boş disk alanı kontrol edilir.',
                ]),
                pt('options', ['Format Options for CSV', 'CSV için Format Options'], [
                    'The fields change with the format.',
                    'Alanlar biçime göre değişir.',
                ], [
                    ['Delimiter', 'Delimiter (ayraç)', 'Comma, semicolon, tab (\\t) or pipe; the box is editable.', 'Virgül, noktalı virgül, sekme (\\t) veya dikey çizgi; kutu düzenlenebilir.'],
                    ['Encoding', 'Encoding (kodlama)', 'utf-8, utf-8-sig, latin-1, cp1252, cp1254 or ascii. utf-8-sig adds a marker that helps Excel show °, µ and ş correctly.', 'utf-8, utf-8-sig, latin-1, cp1252, cp1254 veya ascii. utf-8-sig, Excel’in °, µ ve ş harflerini doğru göstermesine yardım eden bir işaret ekler.'],
                    ['Decimals', 'Decimals (ondalık)', 'Full precision, 3, 6 or 9 decimals. Six are enough for most measurements and make the file noticeably smaller.', 'Full precision, 3, 6 veya 9 ondalık. Çoğu ölçüm için altı ondalık yeterlidir ve dosyayı belirgin biçimde küçültür.'],
                    ['Excel (TR)', 'Excel (TR)', 'One tick for Excel set to Turkish: semicolon separator, decimal comma and the utf-8 marker. Delimiter and Encoding are then locked.', 'Türkçe ayarlı Excel için tek işaret: noktalı virgül ayraç, ondalık virgül ve utf-8 işareti. Delimiter ve Encoding bu durumda kilitlenir.'],
                ]),
                pt('ragged', ['Different-Length Channels', 'Different-Length Channels (farklı uzunlukta kanallar)'], [
                    'Only matters when ticked channels have different lengths; the note says whether they do. Formats that keep native lengths, such as HDF5, hide this choice.',
                    'Yalnızca işaretli kanalların uzunlukları farklıysa önemlidir; not bunun böyle olup olmadığını söyler. HDF5 gibi kendi uzunluklarını koruyan biçimlerde bu seçim gizlenir.',
                ], [
                    ['Split into multiple files', 'Split into multiple files', 'One file per axis group. The safest choice: nothing is invented or dropped.', 'Her eksen grubu için bir dosya. En güvenli seçim: hiçbir şey uydurulmaz veya atılmaz.'],
                    ['Align with NaN padding (single file)', 'Align with NaN padding (single file)', 'One file; shorter channels end in empty (NaN) cells. Check that the receiver handles empty cells.', 'Tek dosya; kısa kanallar boş (NaN) hücrelerle biter. Alıcının boş hücreleri işleyebildiğini kontrol edin.'],
                    ['Truncate to shortest (single file)', 'Truncate to shortest (single file)', 'One file; every channel is cut to the shortest. Data is lost, so use it only when the end is not needed.', 'Tek dosya; her kanal en kısaya kesilir. Veri kaybolur; yalnızca son kısma ihtiyaç yoksa kullanın.'],
                ]),
                pt('export', ['Summary line, Cancel and Export', 'Özet satırı, Cancel ve Export'], [
                    'The line at the bottom left says what will be written, for example “CSV / TXT · 1 file · 200,000 rows × 9 channels”, or what is still missing, such as a folder that does not exist. Export writes the file; Cancel closes the window.',
                    'Sol alttaki satır neyin yazılacağını, örneğin “CSV / TXT · 1 file · 200,000 rows × 9 channels”, ya da hâlâ neyin eksik olduğunu, örneğin var olmayan bir klasörü söyler. Export dosyayı yazar; Cancel pencereyi kapatır.',
                ]),
            ],
        },
        {
            id: 'parquet',
            tab: ['Parquet options', 'Parquet seçenekleri'],
            summary: [
                'The same channels with Parquet selected. The options shrink to one compression choice, and the length handling stays available because Parquet stores one table.',
                'Aynı kanallar, Parquet seçili. Seçenekler tek bir sıkıştırma seçimine iner; Parquet tek tablo sakladığı için uzunluk işleme seçeneği kalır.',
            ],
            points: [
                pt('output', ['Parquet', 'Parquet'], [
                    'A compact, column-based binary table read by Python, R, MATLAB and data platforms. The same 1.8 million values take a fraction of the space of a CSV and are read many times faster.',
                    'Python, R, MATLAB ve veri platformlarının okuduğu, sütun tabanlı sıkıştırılmış ikili tablo. Aynı 1,8 milyon değer CSV’nin kapladığı alanın küçük bir kısmını kaplar ve kat kat hızlı okunur.',
                ]),
                pt('options', ['Compression', 'Compression (sıkıştırma)'], [
                    'zstd gives the smallest file and is the right default; snappy is slightly larger but the fastest to read; gzip and lz4 suit tools that expect them; uncompressed only helps a reader that cannot open compressed Parquet. The numbers are stored exactly in every case.',
                    'zstd en küçük dosyayı verir ve doğru varsayılandır; snappy biraz daha büyük ama okunması en hızlıdır; gzip ve lz4 bunları bekleyen araçlara uyar; uncompressed yalnızca sıkıştırılmış Parquet açamayan bir okuyucuya yarar. Sayılar her durumda birebir saklanır.',
                ]),
                pt('path', ['File', 'File (dosya)'], [
                    'The file extension follows the format, here .parquet.',
                    'Dosya uzantısı biçimi izler; burada .parquet.',
                ]),
                pt('ragged', ['Different lengths in one table', 'Tek tabloda farklı uzunluklar'], [
                    'A Parquet file is one table, so channels of different length need the same choice as CSV.',
                    'Parquet dosyası tek bir tablodur; farklı uzunluktaki kanallar CSV’dekiyle aynı seçimi gerektirir.',
                ]),
            ],
        },
        {
            id: 'hdf5',
            tab: ['HDF5 options', 'HDF5 seçenekleri'],
            summary: [
                'HDF5 selected. Each channel becomes its own dataset, so the different-length choice disappears and the options are about compression.',
                'HDF5 seçili. Her kanal kendi veri kümesi olur; bu yüzden farklı uzunluk seçimi kaybolur ve seçenekler sıkıştırmayla ilgilidir.',
            ],
            points: [
                pt('output', ['HDF5', 'HDF5'], [
                    'A binary container used by simulation and scientific tools. Channels keep their own lengths and the file can hold very long recordings.',
                    'Simülasyon ve bilimsel araçların kullandığı ikili kap. Kanallar kendi uzunluklarını korur ve dosya çok uzun kayıtları tutabilir.',
                ]),
                pt('options', ['Compression', 'Compression (sıkıştırma)'], [
                    'Choose by who opens the file.',
                    'Dosyayı kimin açacağına göre seçin.',
                ], [
                    ['Balanced · gzip 1 + shuffle', 'Balanced · gzip 1 + shuffle', 'The default: good size reduction, quick to write, opens everywhere.', 'Varsayılan: iyi küçültme, hızlı yazma, her yerde açılır.'],
                    ['Fastest · uncompressed', 'Fastest · uncompressed', 'No compression; the largest file but the quickest to write and read.', 'Sıkıştırma yok; en büyük dosya ama yazması ve okuması en hızlı.'],
                    ['Compact · gzip 4 + shuffle', 'Compact · gzip 4 + shuffle', 'Smaller files for archives, at the cost of a slower write.', 'Arşiv için daha küçük dosya; yazma biraz yavaşlar.'],
                    ['Gzip 4 · no shuffle', 'Gzip 4 · no shuffle', 'For tools that do not support the shuffle filter.', 'Shuffle filtresini desteklemeyen araçlar için.'],
                    ['LZF · compatible readers only', 'LZF · compatible readers only', 'Fast, but only readers with the LZF filter (for example h5py) can open it.', 'Hızlıdır ama yalnızca LZF filtresi olan okuyucular (örneğin h5py) açabilir.'],
                ]),
                pt('path', ['File', 'File (dosya)'], [
                    'Written with the .h5 extension.',
                    '.h5 uzantısıyla yazılır.',
                ]),
            ],
        },
        {
            id: 'computed',
            tab: ['Exporting an FFT result', 'FFT sonucunu dışa aktarma'],
            summary: [
                'The exporter connected to an FFT / Spectrum widget. Besides the raw channels of the file it lists the computed spectrum on its own frequency axis, and those are preselected.',
                'FFT / Spectrum widget’ına bağlı dışa aktarıcı. Dosyanın ham kanallarının yanında hesaplanan spektrumu kendi frekans ekseniyle listeler ve bunlar önceden seçili gelir.',
            ],
            points: [
                pt('channels', ['Computed results', 'Hesaplanmış sonuçlar'], [
                    'The group “Frequency — sine_10hz__frequency” holds what the FFT calculated: the frequency axis, the magnitude and the magnitude in dB, each 2,049 lines long and with its unit. The raw time channels above start unticked, because the spectrum is what you connected the FFT for. The group below holds single values such as the peak frequency and THD.',
                    '“Frequency — sine_10hz__frequency” grubu FFT’nin hesapladıklarını tutar: frekans ekseni, genlik ve dB genlik; her biri 2.049 satır uzunluğunda ve birimiyle. Üstteki ham zaman kanalları işaretsiz gelir, çünkü FFT’yi spektrum için bağladınız. Alttaki grup tepe frekansı ve THD gibi tek değerleri tutar.',
                ]),
                pt('axis', ['Axis: frequency group', 'Axis: frekans grubu'], [
                    'With three axis groups, the Axis box chooses which one the range strip controls; the unit beside To changes to Hz.',
                    'Üç eksen grubu olduğunda Axis kutusu aralık şeridinin hangisini denetleyeceğini seçer; To’nun yanındaki birim Hz olur.',
                ]),
                pt('range', ['Range on the frequency axis', 'Frekans ekseninde aralık'], [
                    'The strip now shows the spectrum from 0 to 500 Hz. Narrowing it, for example to 0–100 Hz, writes only those lines.',
                    'Şerit artık 0–500 Hz arasındaki spektrumu gösterir. Daraltmak, örneğin 0–100 Hz’e, yalnızca o çizgileri yazar.',
                ]),
                pt('output', ['Writing the spectrum', 'Spektrumu yazmak'], [
                    'The frequency column is written next to the values, so the receiver can plot the spectrum directly. Matrix results such as spectrograms appear in the same list when the connected widget produces them.',
                    'Frekans sütunu değerlerin yanına yazılır; böylece alıcı spektrumu doğrudan çizebilir. Bağlı widget spektrogram gibi matris sonuçlar üretiyorsa bunlar da aynı listede görünür.',
                ]),
            ],
        },
        {
            id: 'uff',
            tab: ['UFF for modal software', 'Modal yazılımlar için UFF'],
            summary: [
                'The same spectrum with Universal Function 58 selected, the exchange format of modal and NVH programs. Its options describe where on the structure each function was measured.',
                'Aynı spektrum, Universal Function 58 seçili; modal ve NVH programlarının değişim biçimi. Seçenekleri her fonksiyonun yapının neresinde ölçüldüğünü tanımlar.',
            ],
            points: [
                pt('output', ['Universal Function 58', 'Universal Function 58'], [
                    'Writes UFF 58b records. Node 0 means “not specified”.',
                    'UFF 58b kayıtları yazar. Node 0 “belirtilmemiş” anlamına gelir.',
                ]),
                pt('complex', ['Complex FRF, Reference and Ref. unit', 'Complex FRF, Reference ve Ref. unit'], [
                    'Tick Complex FRF to write one complex frequency response from two frequency channels: choose the real and the imaginary part in the Real and Imag. boxes, name the excitation in Reference and its unit in Ref. unit, for example N, so the result reads as g/N.',
                    'İki frekans kanalından tek bir karmaşık frekans tepkisi yazmak için Complex FRF’i işaretleyin: Real ve Imag. kutularında gerçek ve sanal kısmı seçin, Reference’a uyarımı, Ref. unit’e birimini yazın; örneğin N, böylece sonuç g/N olarak okunur.',
                ]),
                pt('exact', ['Exact time', 'Exact time (kesin zaman)'], [
                    'For time signals: on by default, every timestamp is kept. When the regular UFF axis cannot reproduce the times exactly, the file gains a shared double-precision “Time [s]” function that other programs pair with the signals by sample position. Clear it for software that only accepts the standard axis; then rounding up to 1 % of a sample interval is allowed and larger errors are refused.',
                    'Zaman sinyalleri için: varsayılan olarak açıktır, her zaman damgası korunur. Normal UFF ekseni zamanları tam üretemediğinde dosyaya ortak, çift hassasiyetli bir “Time [s]” fonksiyonu eklenir; diğer programlar bunu sinyallerle örnek sırasına göre eşleştirir. Yalnızca standart ekseni kabul eden yazılımlar için işareti kaldırın; bu durumda örnek aralığının %1’ine kadar yuvarlamaya izin verilir, daha büyük hatalar reddedilir.',
                ]),
                pt('node', ['Response node and Direction', 'Response düğümü ve Direction'], [
                    'The node ID and direction where the response was measured. Direction is Unknown or ±X, ±Y, ±Z, ±RX, ±RY, ±RZ. Use the node IDs of the Geometry Source model, so the modal program places the function on the right point.',
                    'Cevabın ölçüldüğü düğüm kimliği ve yön. Direction: Unknown veya ±X, ±Y, ±Z, ±RX, ±RY, ±RZ. Modal programın fonksiyonu doğru noktaya koyması için Geometry Source modelinin düğüm kimliklerini kullanın.',
                ]),
                pt('reference', ['Reference node and Direction', 'Reference düğümü ve Direction'], [
                    'The same for the excitation point, for example where the impact hammer struck.',
                    'Uyarım noktası için aynısı; örneğin darbe çekicinin vurduğu yer.',
                ]),
            ],
        },
    ],
    random_generator: [
        {
            id: 'bearing',
            tab: ['Generator page', 'Generator sayfası'],
            summary: [
                'The scene “Bearing fault — outer race (BPFO)” loaded and generated: an acceleration channel with impacts repeating at 107.1 Hz and ringing at 3.5 kHz, a shaft signal and a tachometer at 1,800 rpm, each drawn in its own plot.',
                '“Bearing fault — outer race (BPFO)” sahnesi yüklenip üretildi: 107,1 Hz’de tekrarlanan ve 3,5 kHz’de çınlayan darbeler içeren bir ivme kanalı, bir mil sinyali ve 1.800 rpm’lik bir takometre; her biri kendi grafiğinde.',
            ],
            points: [
                pt('pages', ['Generator, Scenario, Sensors, Checks', 'Generator, Scenario, Sensors, Checks'], [
                    'Generator defines the signals, Scenario the speed timeline and noise rules, Sensors the clock and sensor faults of each channel, Checks the measured results. Recording settings stay visible above every page.',
                    'Generator sinyalleri, Scenario hız zaman çizelgesini ve gürültü kurallarını, Sensors her kanalın saatini ve sensör kusurlarını, Checks ölçülen sonuçları tanımlar. Recording settings her sayfanın üstünde görünür kalır.',
                ]),
                pt('recording', ['Recording settings', 'Recording settings (kayıt ayarları)'], [
                    'Estimated size shows the rows and disk space the settings produce, here 128,000 rows and about 4.4 MB. Name is the dataset name.',
                    'Estimated size ayarların üreteceği satır sayısını ve disk alanını gösterir; burada 128.000 satır ve yaklaşık 4,4 MB. Name veri kümesinin adıdır.',
                ]),
                pt('rate', ['Sample rate', 'Sample rate (örnekleme hızı)'], [
                    'The shared rate of all channels unless a channel overrides it under Sensors. Keep it well above the highest frequency you generate: the 3.5 kHz resonance here is about seven times below 25.6 kHz.',
                    'Bir kanal Sensors altında değiştirmedikçe tüm kanalların ortak hızı. Ürettiğiniz en yüksek frekansın epey üstünde tutun: buradaki 3,5 kHz rezonans 25,6 kHz’in yaklaşık yedide biridir.',
                ]),
                pt('duration', ['Duration', 'Duration (süre)'], [
                    'Length in seconds. Rows = rate × duration, so 25.6 kHz for 5 s gives 128,000 rows. A longer record allows finer FFT lines: 5 s gives 0.2 Hz spacing.',
                    'Saniye cinsinden uzunluk. Satır = hız × süre; 25,6 kHz’de 5 s, 128.000 satır verir. Uzun kayıt daha ince FFT çizgilerine izin verir: 5 s, 0,2 Hz aralık verir.',
                ]),
                pt('seed', ['Random seed and Randomize', 'Random seed ve Randomize'], [
                    'The same seed always gives the same noise, so a test can be repeated exactly. Randomize draws a new seed when you want a different realisation.',
                    'Aynı tohum her zaman aynı gürültüyü verir; böylece test birebir tekrarlanabilir. Randomize farklı bir gerçekleşme istediğinizde yeni tohum çeker.',
                ]),
                pt('scene', ['Example scene and Load', 'Example scene ve Load'], [
                    'Load replaces the channels and recording settings with a complete example after asking you to confirm. Every value it sets can be changed afterwards.',
                    'Load onay istedikten sonra kanalları ve kayıt ayarlarını tam bir örnekle değiştirir. Ayarladığı her değer sonradan değiştirilebilir.',
                ]),
                pt('signals', ['Signals in this dataset', 'Signals in this dataset (sinyaller)'], [
                    'Every channel with its unit and type. Selecting one opens it in Channel parameters. Ctrl or Shift selects a group, so the next Sensors edit can apply to all of them.',
                    'Her kanal birimi ve tipiyle. Birini seçmek onu Channel parameters’da açar. Ctrl veya Shift ile bir grup seçilir; böylece sonraki Sensors düzenlemesi hepsine uygulanabilir.',
                ]),
                pt('listbuttons', ['Add, Copy, Delete, ↑, ↓', 'Add, Copy, Delete, ↑, ↓'], [
                    'Add creates a new channel, Copy duplicates the selected one, Delete removes it and the arrows change the order of the channels in the dataset.',
                    'Add yeni kanal ekler, Copy seçili kanalı kopyalar, Delete siler, oklar kanalların veri kümesindeki sırasını değiştirir.',
                ]),
                pt('params', ['Channel parameters', 'Channel parameters (kanal parametreleri)'], [
                    'Name, Unit and the fields of the selected type. Names must be unique; Generate stays disabled while a name is invalid. For the bearing fault: Amplitude 1 g, Frequency 107.1 Hz (how often the defect is hit), Resonance 3,500 Hz, Decay 1.5 ms, Timing jitter, Mod. frequency and depth, and Additive noise SNR 10 dB.',
                    'Name, Unit ve seçilen tipin alanları. Adlar benzersiz olmalıdır; bir ad geçersizken Generate kapalı kalır. Rulman arızası için: Amplitude 1 g, Frequency 107,1 Hz (hasara ne sıklıkla çarpıldığı), Resonance 3.500 Hz, Decay 1,5 ms, Timing jitter, Mod. frequency ve depth, Additive noise SNR 10 dB.',
                ]),
                pt('type', ['Type', 'Type (tip)'], [
                    'What the channel produces; the fields below change with it.',
                    'Kanalın ne ürettiği; alttaki alanlar tiple birlikte değişir.',
                ], [
                    ['Waveforms', 'Dalga biçimleri', 'Sine, Cosine, Square, Sawtooth, Triangle, Chirp (sweep), Linear ramp, Constant / DC, Pulse train, Step and Impulse.', 'Sine, Cosine, Square, Sawtooth, Triangle, Chirp (sweep), Linear ramp, Constant / DC, Pulse train, Step ve Impulse.'],
                    ['Noise', 'Gürültüler', 'Gaussian, Uniform, Pink (1/f), Brownian and Band-limited noise. Band-limited needs 0 < low < high < sample rate / 2.', 'Gaussian, Uniform, Pink (1/f), Brownian ve Band-limited noise. Band-limited için 0 < alt < üst < örnekleme hızı / 2 olmalıdır.'],
                    ['Composite and machine signals', 'Bileşik ve makine sinyalleri', 'Multi-tone / harmonics, AM, FM, Exponential decay, Damped sine, Bearing-fault impulse train, Shaft order, Simulated tachometer pulses, Speed profile (RPM) and Three-mode impulse response.', 'Multi-tone / harmonics, AM, FM, Exponential decay, Damped sine, Bearing-fault impulse train, Shaft order, Simulated tachometer pulses, Speed profile (RPM) ve Three-mode impulse response.'],
                    ['Shock and test signals', 'Şok ve test sinyalleri', 'Half-sine, Haversine, Terminal sawtooth and Rectangular shock; Stepped sine, Burst random and Scenario time / values.', 'Half-sine, Haversine, Terminal sawtooth ve Rectangular shock; Stepped sine, Burst random ve Scenario time / values.'],
                ]),
                pt('preview', ['Preview selected', 'Preview selected (seçileni önizle)'], [
                    'Draws the whole selected channel on its own clock without writing a file, up to 2 billion samples, so you can check a design before generating. Cancel preview stops it at the next block. On a long record each pixel shows the minimum and maximum of its time slice.',
                    'Seçili kanalın tamamını dosya yazmadan kendi saatinde çizer, 2 milyar örneğe kadar; böylece üretmeden önce tasarımı kontrol edebilirsiniz. Cancel preview bir sonraki blokta durdurur. Uzun kayıtta her piksel kendi zaman diliminin en küçük ve en büyük değerini gösterir.',
                ]),
                pt('plot', ['Generated channels', 'Üretilen kanallar'], [
                    'One plot per channel, sharing the time axis. Any setting change clears the plot until you generate again, so what you see always matches the current settings; the last successful dataset stays connected until the new one is finished.',
                    'Her kanal için ortak zaman eksenli bir grafik. Bir ayarı değiştirmek tekrar üretene kadar grafiği temizler; böylece gördüğünüz her zaman mevcut ayarlarla uyuşur. Yeni veri kümesi bitene kadar son başarılı veri kümesi bağlı kalır.',
                ]),
                pt('channels', ['Channels panel', 'Channels paneli'], [
                    'Click a name to show or hide its curve, or drag it onto the plot. The coloured dot is the trace colour; right-click to change or reset it. The search box finds a channel in a long list.',
                    'Eğrisini göstermek veya gizlemek için bir ada tıklayın ya da grafiğe sürükleyin. Renkli nokta çizgi rengidir; değiştirmek veya sıfırlamak için sağ tıklayın. Arama kutusu uzun listede kanal bulur.',
                ]),
                pt('generate', ['Generate', 'Generate (üret)'], [
                    'Writes the dataset with the settings as they are at that moment, makes it the active source and updates connected widgets. The line below reports rows and signals, here 128,000 primary rows and 3 signals. Closing the window cancels a pending generation.',
                    'Veri kümesini ayarların o anki haliyle yazar, etkin kaynak yapar ve bağlı widget’ları günceller. Alttaki satır satırları ve sinyalleri bildirir; burada 128.000 ana satır ve 3 sinyal. Pencereyi kapatmak bekleyen üretimi iptal eder.',
                ]),
            ],
        },
        {
            id: 'scenario',
            tab: ['Scenario page', 'Scenario sayfası'],
            summary: [
                'The run-up scene: the shaft speed rises from 600 rpm at 0 s to 30,000 rpm at 10 s, and the acceleration orders follow it. The plot shows the two acceleration channels.',
                'Kalkış sahnesi: mil hızı 0 s’de 600 rpm’den 10 s’de 30.000 rpm’e çıkar ve ivme order’ları onu izler. Grafik iki ivme kanalını gösterir.',
            ],
            points: [
                pt('pages', ['Scenario', 'Scenario'], [
                    'Rules shared by all channels: how noise is scaled, whether aliasing is allowed, and the speed or value timeline.',
                    'Tüm kanalların paylaştığı kurallar: gürültünün nasıl ölçeklendiği, aliasing’e izin verilip verilmediği ve hız ya da değer zaman çizelgesi.',
                ]),
                pt('snr', ['Noise SNR', 'Noise SNR'], [
                    'What “signal power” means when noise is added at a given SNR.',
                    'Gürültü belirli bir SNR’de eklenirken “sinyal gücünün” ne anlama geldiği.',
                ], [
                    ['Measured clean power', 'Measured clean power', 'The mean square of the clean signal over the whole recording, including silent parts between impacts. The measured SNR then matches the setting closely.', 'Darbeler arasındaki sessiz kısımlar dahil tüm kayıt boyunca temiz sinyalin ortalama karesi. Ölçülen SNR ayara çok yakın çıkar.'],
                    ['Reference (A² / 2)', 'Reference (A² / 2)', 'The power of a sine with the channel’s amplitude. Older recipes open with this choice so they regenerate the same way.', 'Kanalın genliğine sahip bir sinüsün gücü. Eski tarifler aynı şekilde yeniden üretilsin diye bu seçimle açılır.'],
                ]),
                pt('aliasing', ['Allow aliasing intentionally', 'Allow aliasing intentionally'], [
                    'Normally Generate refuses a design whose tones, harmonics, sidebands or sweep end lie above half the sample rate, because they would appear at a wrong frequency. Tick it only to demonstrate aliasing on purpose.',
                    'Normalde Generate tonları, harmonikleri, yan bantları veya süpürme sonu örnekleme hızının yarısının üstünde kalan bir tasarımı reddeder; çünkü bunlar yanlış frekansta görünürdü. Yalnızca aliasing’i bilerek göstermek için işaretleyin.',
                ]),
                pt('timeline', ['Scenario timeline', 'Scenario timeline (senaryo zaman çizelgesi)'], [
                    'Shaft speed • order and tachometer is the rpm profile that orders, tachometer pulses and fault impulses follow. Time / values • shared waveform is a value table used by channels of type Scenario time / values.',
                    'Shaft speed • order and tachometer, order’ların, takometre darbelerinin ve arıza darbelerinin izlediği rpm profilidir. Time / values • shared waveform, Scenario time / values tipindeki kanalların kullandığı değer tablosudur.',
                ]),
                pt('table', ['Time and value table', 'Zaman ve değer tablosu'], [
                    'Times in seconds, starting at 0 and increasing; the last value holds to the end of the recording. Insert adds a row, Delete removes the selected one and Reset restores the scene’s table. Example: (0, 600), (2, 600), (12, 6000), (15, 6000), (21, 600) with a duration of 21 s gives a run-up, dwell and coast-down.',
                    'Saniye cinsinden, 0’dan başlayıp artan zamanlar; son değer kaydın sonuna kadar sürer. Insert satır ekler, Delete seçili satırı siler, Reset sahnenin tablosunu geri getirir. Örnek: 21 s süreyle (0, 600), (2, 600), (12, 6000), (15, 6000), (21, 600) bir kalkış, bekleme ve duruş verir.',
                ]),
                pt('library', ['Project scenarios', 'Project scenarios (proje senaryoları)'], [
                    'Type a name and Store keeps all generator settings in this project; Load brings them back and Remove deletes them. Only settings are stored, never sample data, and Undo covers these changes.',
                    'Bir ad yazın; Store tüm üreteç ayarlarını bu projede saklar, Load geri getirir, Remove siler. Yalnızca ayarlar saklanır, örnek verisi asla; Undo bu değişiklikleri de kapsar.',
                ]),
            ],
        },
        {
            id: 'sensors',
            tab: ['Sensors page', 'Sensors sayfası'],
            summary: [
                'Per-channel imperfections that a real measurement has: its own clock, offsets, dropouts, lost packets, spikes, clipping and quantization, plus the values the channel must reach to pass. A field at zero is off.',
                'Gerçek bir ölçümde olan kanal başına kusurlar: kendi saati, ofsetler, kesintiler, kayıp paketler, sıçramalar, kırpma ve kuantizasyon; ayrıca kanalın geçmek için ulaşması gereken değerler. Sıfırdaki alan kapalıdır.',
            ],
            points: [
                pt('selector', ['Channel', 'Kanal'], [
                    'The channel being edited. With several channels selected on the Generator page, “Apply to N channels selected in Generator” appears.',
                    'Düzenlenen kanal. Generator sayfasında birden çok kanal seçiliyse “Apply to N channels selected in Generator” görünür.',
                ]),
                pt('bulk', ['Apply edits to all channels', 'Apply edits to all channels'], [
                    'The next change goes to every channel, for example the same 2 ppm clock error for all channels of one simulated logger.',
                    'Sonraki değişiklik tüm kanallara gider; örneğin simüle edilen bir kaydedicinin tüm kanalları için aynı 2 ppm saat hatası.',
                ]),
                pt('clock', ['Sampling clock', 'Sampling clock (örnekleme saati)'], [
                    'Rate (0 = shared) gives the channel its own rate. Clock offset shifts its timestamps. Clock error in ppm makes the real rate nominal × (1 + ppm × 10⁻⁶), the slow drift that separate loggers show. Channels with different clocks are written with their own time columns.',
                    'Rate (0 = shared) kanala kendi hızını verir. Clock offset zaman damgalarını kaydırır. ppm cinsinden Clock error gerçek hızı nominal × (1 + ppm × 10⁻⁶) yapar; ayrı kaydedicilerde görülen yavaş kayma budur. Farklı saatli kanallar kendi zaman sütunlarıyla yazılır.',
                ]),
                pt('effects', ['Sensor effects', 'Sensor effects (sensör etkileri)'], [
                    'Applied in this order: DC offset, Drift per second, a one-sample Spike (time and height), Quantization step and symmetric Saturation ±.',
                    'Bu sırayla uygulanır: DC offset, Drift per second, tek örneklik Spike (zaman ve yükseklik), Quantization step ve simetrik Saturation ±.',
                ], [
                    ['Dropout start and NaN duration', 'Dropout start ve NaN duration', 'Replaces values with NaN for the given time but keeps the timestamps, like a sensor that stopped reporting.', 'Belirtilen süre boyunca değerleri NaN yapar ama zaman damgalarını korur; raporlamayı bırakan bir sensör gibi.'],
                    ['Packet loss start and Omit samples for', 'Packet loss start ve Omit samples for', 'Removes rows and their timestamps, like lost network packets. Filters and random processes keep running through the gap.', 'Satırları ve zaman damgalarını kaldırır; kayıp ağ paketleri gibi. Filtreler ve rastgele süreçler boşluk boyunca çalışmaya devam eder.'],
                ]),
                pt('checks', ['Automatic checks', 'Automatic checks (otomatik kontroller)'], [
                    'Target RMS, Target absolute peak, and Check tone with Target tone peak are compared with the generated record within the Relative tolerance in %. Zero turns a check off. For a tone check use a duration with whole cycles; an AM tone check also measures both sidebands.',
                    'Target RMS, Target absolute peak ve Check tone ile Target tone peak, üretilen kayıtla % cinsinden Relative tolerance içinde karşılaştırılır. Sıfır kontrolü kapatır. Ton kontrolü için tam çevrim içeren bir süre kullanın; AM ton kontrolü iki yan bandı da ölçer.',
                ]),
            ],
        },
        {
            id: 'checks',
            tab: ['Checks page', 'Checks sayfası'],
            summary: [
                'After generating the gear-mesh scene: gear_accel passes its built-in checks, with 0.99959 at 600 Hz and about 0.2 at 575 and 625 Hz against targets of 1 and 0.2.',
                'Dişli kavrama sahnesi üretildikten sonra: gear_accel yerleşik kontrollerini geçiyor; 600 Hz’de 0,99959, 575 ve 625 Hz’de yaklaşık 0,2; hedefler 1 ve 0,2.',
            ],
            points: [
                pt('pages', ['Checks', 'Checks'], [
                    'Measured values of the whole recording, computed from the raw samples, never from the plotted points.',
                    'Kaydın tamamının ölçülen değerleri; çizilen noktalardan değil, ham örneklerden hesaplanır.',
                ]),
                pt('table', ['Channel, Measured, Check', 'Channel, Measured, Check'], [
                    'RMS, peak, NaN and lost-sample counts and any tone amplitudes per channel. Check shows Pass, Fail or a dash when no target is set. A failed check leaves the record available for inspection. Click a row to measure RMS and peak-to-peak of the time range visible in the plot.',
                    'Kanal başına RMS, tepe, NaN ve kayıp örnek sayıları ile varsa ton genlikleri. Check, Pass, Fail veya hedef yoksa tire gösterir. Başarısız bir kontrol kaydı incelemeye açık bırakır. Grafikte görünen zaman aralığının RMS ve tepeden tepeye değerini ölçmek için bir satıra tıklayın.',
                ]),
                pt('linked', ['Linked analyses', 'Bağlı analizler'], [
                    'Connect the generator to Channel Profile, FFT Spectrum, Order Tracking, Bearing & Gear Fault Diagnosis, Advanced Modal Analysis or Shock & SRS, select the whole recording there and press Compute. Their result is compared with what was generated: for example the FFT’s dominant frequency with the tone, or the envelope peak with the fault rate. Pending means no result yet, Skipped means there is nothing comparable, Fail means a mismatch.',
                    'Üreteci Channel Profile, FFT Spectrum, Order Tracking, Bearing & Gear Fault Diagnosis, Advanced Modal Analysis veya Shock & SRS’e bağlayın, orada kaydın tamamını seçip Compute’a basın. Sonuçları üretilenle karşılaştırılır: örneğin FFT’nin baskın frekansı tonla, zarf tepesi arıza tekrarıyla. Pending henüz sonuç olmadığını, Skipped karşılaştırılacak bir şey olmadığını, Fail uyuşmazlığı gösterir.',
                ]),
                pt('plot', ['Plot and visible range', 'Grafik ve görünür aralık'], [
                    'Zoom into a time range and click a row: the range result appears under the table. Reopening the window without changes keeps the visible channels and range.',
                    'Bir zaman aralığına yakınlaşıp bir satıra tıklayın: aralık sonucu tablonun altında görünür. Pencereyi değişiklik yapmadan yeniden açmak görünür kanalları ve aralığı korur.',
                ]),
            ],
        },
    ],
}
