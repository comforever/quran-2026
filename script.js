// منع القائمة الافتراضية للمتصفح إلا في الحقول النصية لضمان تجربة غامرة
document.addEventListener('contextmenu', function (e) {
    if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') { e.preventDefault(); }
});

const QuranAppData = window.QuranAppData || {};
const hadithDB = QuranAppData.hadithDB || [];
const servicesList = QuranAppData.servicesList || [];
const quranResources = QuranAppData.quranResources || {};
const eventsData = QuranAppData.eventsData || [];
const recitersList = QuranAppData.recitersList || {};
const explanationsBundle = QuranAppData.explanations || {};
const cities = QuranAppData.cities || [];

        const surahDataList = [{i:1,n:"الفاتحة",t:"M",v:7},{i:2,n:"البقرة",t:"D",v:286},{i:3,n:"آل عمران",t:"D",v:200},{i:4,n:"النساء",t:"D",v:176},{i:5,n:"المائدة",t:"D",v:120},{i:6,n:"الأنعام",t:"M",v:165},{i:7,n:"الأعراف",t:"M",v:206},{i:8,n:"الأنفال",t:"D",v:75},{i:9,n:"التوبة",t:"D",v:129},{i:10,n:"يونس",t:"M",v:109},{i:11,n:"هود",t:"M",v:123},{i:12,n:"يوسف",t:"M",v:111},{i:13,n:"الرعد",t:"D",v:43},{i:14,n:"إبراهيم",t:"M",v:52},{i:15,n:"الحجر",t:"M",v:99},{i:16,n:"النحل",t:"M",v:128},{i:17,n:"الإسراء",t:"M",v:111},{i:18,n:"الكهف",t:"M",v:110},{i:19,n:"مريم",t:"M",v:98},{i:20,n:"طه",t:"M",v:135},{i:21,n:"الأنبياء",t:"M",v:112},{i:22,n:"الحج",t:"D",v:78},{i:23,n:"المؤمنون",t:"M",v:118},{i:24,n:"النور",t:"D",v:64},{i:25,n:"الفرقان",t:"M",v:77},{i:26,n:"الشعراء",t:"M",v:227},{i:27,n:"النمل",t:"M",v:93},{i:28,n:"القصص",t:"M",v:88},{i:29,n:"العنكبوت",t:"M",v:69},{i:30,n:"الروم",t:"M",v:60},{i:31,n:"لقمان",t:"M",v:34},{i:32,n:"السجدة",t:"M",v:30},{i:33,n:"الأحزاب",t:"D",v:73},{i:34,n:"سبأ",t:"M",v:54},{i:35,n:"فاطر",t:"M",v:45},{i:36,n:"يس",t:"M",v:83},{i:37,n:"الصافات",t:"M",v:182},{i:38,n:"ص",t:"M",v:88},{i:39,n:"الزمر",t:"M",v:75},{i:40,n:"غافر",t:"M",v:85},{i:41,n:"فصلت",t:"M",v:54},{i:42,n:"الشورى",t:"M",v:53},{i:43,n:"الزخرف",t:"M",v:89},{i:44,n:"الدخان",t:"M",v:59},{i:45,n:"الجاثية",t:"M",v:37},{i:46,n:"الأحقاف",t:"M",v:35},{i:47,n:"محمد",t:"D",v:38},{i:48,n:"الفتح",t:"D",v:29},{i:49,n:"الحجرات",t:"D",v:18},{i:50,n:"ق",t:"M",v:45},{i:51,n:"الذاريات",t:"M",v:60},{i:52,n:"الطور",t:"M",v:49},{i:53,n:"النجم",t:"M",v:62},{i:54,n:"القمر",t:"M",v:55},{i:55,n:"الرحمن",t:"D",v:78},{i:56,n:"الواقعة",t:"M",v:96},{i:57,n:"الحديد",t:"D",v:29},{i:58,n:"المجادلة",t:"D",v:22},{i:59,n:"الحشر",t:"D",v:24},{i:60,n:"الممتحنة",t:"D",v:13},{i:61,n:"الصف",t:"D",v:14},{i:62,n:"الجمعة",t:"D",v:11},{i:63,n:"المنافقون",t:"D",v:11},{i:64,n:"التغابن",t:"D",v:18},{i:65,n:"الطلاق",t:"D",v:12},{i:66,n:"التحريم",t:"D",v:12},{i:67,n:"الملك",t:"M",v:30},{i:68,n:"القلم",t:"M",v:52},{i:69,n:"الحاقة",t:"M",v:52},{i:70,n:"المعارج",t:"M",v:44},{i:71,n:"نوح",t:"M",v:28},{i:72,n:"الجن",t:"M",v:28},{i:73,n:"المزمل",t:"M",v:20},{i:74,n:"المدثر",t:"M",v:56},{i:75,n:"القيامة",t:"M",v:40},{i:76,n:"الإنسان",t:"D",v:31},{i:77,n:"المرسلات",t:"M",v:50},{i:78,n:"النبأ",t:"M",v:40},{i:79,n:"النازعات",t:"M",v:46},{i:80,n:"عبس",t:"M",v:42},{i:81,n:"التكوير",t:"M",v:29},{i:82,n:"الانفطار",t:"M",v:19},{i:83,n:"المطففين",t:"M",v:36},{i:84,n:"الانشقاق",t:"M",v:25},{i:85,n:"البروج",t:"M",v:22},{i:86,n:"الطارق",t:"M",v:17},{i:87,n:"الأعلى",t:"M",v:19},{i:88,n:"الغاشية",t:"M",v:26},{i:89,n:"الفجر",t:"M",v:30},{i:90,n:"البلد",t:"M",v:20},{i:91,n:"الشمس",t:"M",v:15},{i:92,n:"الليل",t:"M",v:21},{i:93,n:"الضحى",t:"M",v:11},{i:94,n:"الشرح",t:"M",v:8},{i:95,n:"التين",t:"M",v:8},{i:96,n:"العلق",t:"M",v:19},{i:97,n:"القدر",t:"M",v:5},{i:98,n:"البينة",t:"D",v:8},{i:99,n:"الزلزلة",t:"D",v:8},{i:100,n:"العاديات",t:"M",v:11},{i:101,n:"القارعة",t:"M",v:11},{i:102,n:"التكاثر",t:"M",v:8},{i:103,n:"العصر",t:"M",v:3},{i:104,n:"الهمزة",t:"M",v:9},{i:105,n:"الفيل",t:"M",v:5},{i:106,n:"قريش",t:"M",v:4},{i:107,n:"الماعون",t:"M",v:7},{i:108,n:"الكوثر",t:"M",v:3},{i:109,n:"الكافرون",t:"M",v:6},{i:110,n:"النصر",t:"D",v:3},{i:111,n:"المسد",t:"M",v:5},{i:112,n:"الإخلاص",t:"M",v:4},{i:113,n:"الفلق",t:"M",v:5},{i:114,n:"الناس",t:"M",v:6}];

        // قوائم الأجزاء والأحزاب
        const juzDataList = QuranAppData.juzDataList || [];
        const hizbDataList = QuranAppData.hizbDataList || [];
        const bracketsList = QuranAppData.bracketsList || [];
        const fontsList = QuranAppData.fontsList || [];

        // مزامنة حالة الويدجت عند الإغلاق من الخارج
        if (window.electronAPI) {
            window.electronAPI.on('widget-status-changed', (data) => {
                const { side, show } = data;
                if (side === 'right') {
                    const check = document.getElementById('rightWidgetCheck');
                    if (check) check.checked = show;
                } else if (side === 'left') {
                    const check = document.getElementById('leftWidgetCheck');
                    if (check) check.checked = show;
                }
            });
            
            // مستمع لاستيقاظ النظام من السكون لضمان دقة المواعيد
            window.electronAPI.on('system-resume', () => {
                console.log('System resumed, refreshing timers...');
                updateMainClock();
                if (selectedCity) fetchPrayerTimes(selectedCity.id, selectedCity.country);
                checkPrayerNotifications();
            });
        }
        const themesList = QuranAppData.themesList || [];

        let audio = new Audio();
        
        // مستمعي أحداث الصوت للمشغل المتقدم
        audio.ontimeupdate = () => {
            const hProgress = document.getElementById('headerProgressBar');
            if(hProgress && !isNaN(audio.duration)) {
                hProgress.value = (audio.currentTime / audio.duration) * 100;
            }
        };
        
        audio.onvolumechange = () => {
            const hVolSlider = document.getElementById('headerVolumeSlider');
            if(hVolSlider) hVolSlider.value = audio.volume * 100;
            // مزامنة صوت الأذان أيضاً
            if(adhanAudio) adhanAudio.volume = audio.volume;
        };
        
        let adhanAudio = new Audio();
        let iqamaAudio = new Audio();
        // ملفات الأذان والإقامة المحلية (مضمنة مع البرنامج)
        const adhanUrl = "assets/adhan_makkah.mp3";
        const iqamaUrl = "assets/iqama.mp3";
        let isPlaying = false, currentAyahAudio = 0, selectedReciterKey = "ajamy";
        let repeatMode = 'continue', nextPrayerDate = null;
        let isButtonsGrouped = true;
        let isAudioBarHidden = false;
        let currentThemeIndex = 0, currentFontIndex = 0, currentShapeIndex = 0, currentFrameIndex = 1, currentPatternIndex = 0;
        let currentSurahId = 1, currentSurahData = null, currentSurahMeta = null;
        let currentFontScale = 1.5; 
        let currentIndexFilter = 'all', navDate = new Date(), calMode = 'gregorian';
        let currentEyeMode = 0;
        let currentBrightness = 1, currentContrast = 1, currentSaturation = 1, currentHueRotate = 0, isInverted = false;
        let isScreensaverActive = false, isExpandedView = false, isMemorizationMode = false;
        let playMode = 'normal'; 
        let selectedCity = { id: 'Madinah', country: 'SA', name: 'المدينة المنورة' };
        let lastSearchResults = [];
        let notes = JSON.parse(localStorage.getItem('quranNotes') || '[]');
        let bookmarks = JSON.parse(localStorage.getItem('quranBookmarks') || '[]');
        let appointments = JSON.parse(localStorage.getItem('quranAppointments') || '[]');
        let currentContextAyah = null;
        let isRightPinned = false, isLeftPinned = false;
        let autoPinOverrides = { right: null, left: null };
        let autoSidebarHiddenState = { left: null, right: null };
        let autoSidebarResizeTimer = null;
        let isSidebarLayoutCritical = false;
        let prayerCountdownInterval = null;
        let currentDayPrayers = {};
        let lastAdhanTriggered = null;
        let prayerAlertsEnabled = localStorage.getItem('quranPrayerAlertsEnabled') !== 'false';
        let alarmEnabled = localStorage.getItem('quranAlarmEnabled') !== 'false';
        
        function updateAlertSettings() {
            prayerAlertsEnabled = document.getElementById('prayerAlertsToggle').checked;
            alarmEnabled = document.getElementById('alarmToggle').checked;
            localStorage.setItem('quranPrayerAlertsEnabled', prayerAlertsEnabled);
            localStorage.setItem('quranAlarmEnabled', alarmEnabled);
        }
        let lastTimeStr = ""; 
        let currentIndexView = 'surah';

        let activeAlarmDate = null;
        let alarmAudio = new Audio('assets/alarm.mp3'); 
        alarmAudio.loop = true;

        // متغيرات للتحكم في عرض معلومات القارئ بعد 5 ثوانٍ
        let reciterInfoTimer = null;
        let isDetailsViewActive = false;

        const QURAN_DB_NAME = 'quran_golden_2026';
        const QURAN_DB_VERSION = 2;
        const QURAN_DB_STORE_SURAHS = 'surahs';
        const QURAN_DB_STORE_EXPLANATIONS = 'explanations';
        const QURAN_TEXT_EDITION = 'quran-simple';
        const QURAN_TEXT_EDITION_STORAGE_KEY = 'quranTextEdition';
        const QURAN_BASMALA_POLICY = 'separate_line_except_1_9';
        const QURAN_BASMALA_POLICY_STORAGE_KEY = 'quranBasmalaPolicy';
        let quranDbPromise = null;

        function isQuotaExceededError(err) {
            return err && (err.name === 'QuotaExceededError' || err.name === 'NS_ERROR_DOM_QUOTA_REACHED');
        }

        function safeLocalStorageSet(key, value) {
            try {
                localStorage.setItem(key, value);
                return true;
            } catch (e) {
                if (isQuotaExceededError(e)) {
                    showToast('امتلأ التخزين على الجهاز. سيتم حفظ أقل قدر ممكن من البيانات.');
                    return false;
                }
                return false;
            }
        }

        function safeLocalStorageRemove(key) {
            try {
                localStorage.removeItem(key);
                return true;
            } catch {
                return false;
            }
        }

        function openQuranDb() {
            if (!('indexedDB' in window)) return Promise.resolve(null);
            if (quranDbPromise) return quranDbPromise;
            quranDbPromise = new Promise((resolve) => {
                const req = indexedDB.open(QURAN_DB_NAME, QURAN_DB_VERSION);
                req.onupgradeneeded = () => {
                    const db = req.result;
                    if (!db.objectStoreNames.contains(QURAN_DB_STORE_SURAHS)) {
                        db.createObjectStore(QURAN_DB_STORE_SURAHS, { keyPath: 'number' });
                    }
                if (!db.objectStoreNames.contains(QURAN_DB_STORE_EXPLANATIONS)) {
                    db.createObjectStore(QURAN_DB_STORE_EXPLANATIONS, { keyPath: 'key' });
                }
                };
                req.onsuccess = () => resolve(req.result);
                req.onerror = () => resolve(null);
            });
            return quranDbPromise;
        }

        function idbRequestToPromise(req) {
            return new Promise((resolve, reject) => {
                req.onsuccess = () => resolve(req.result);
                req.onerror = () => reject(req.error);
            });
        }

        function idbTransactionToPromise(tx) {
            return new Promise((resolve, reject) => {
                tx.oncomplete = () => resolve();
                tx.onabort = () => reject(tx.error);
                tx.onerror = () => reject(tx.error);
            });
        }

        function toArabicDigits(num) {
            if (num === null || num === undefined) return '';
            const id = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
            return num.toString().replace(/[0-9]/g, function (w) { return id[+w]; });
        }

        async function getCachedSurah(id) {
            const lsKey = `surah_${id}`;
            const cachedSurah = localStorage.getItem(lsKey);
            if (cachedSurah) {
                try {
                    return JSON.parse(cachedSurah);
                } catch {
                    safeLocalStorageRemove(lsKey);
                }
            }

            const db = await openQuranDb();
            if (!db) return null;

            try {
                const tx = db.transaction(QURAN_DB_STORE_SURAHS, 'readonly');
                const store = tx.objectStore(QURAN_DB_STORE_SURAHS);
                const res = await idbRequestToPromise(store.get(id));
                return res || null;
            } catch {
                return null;
            }
        }

        async function setCachedSurah(id, data) {
            const db = await openQuranDb();
            if (db) {
                try {
                    const tx = db.transaction(QURAN_DB_STORE_SURAHS, 'readwrite');
                    tx.objectStore(QURAN_DB_STORE_SURAHS).put(data);
                    await idbTransactionToPromise(tx);
                    return true;
                } catch {
                }
            }

            return safeLocalStorageSet(`surah_${id}`, JSON.stringify(data));
        }

        async function clearCachedSurahs() {
            for (let i = 1; i <= 114; i++) safeLocalStorageRemove(`surah_${i}`);
            safeLocalStorageRemove('quranOfflineLoaded');

            const db = await openQuranDb();
            if (!db) return;
            try {
                const tx = db.transaction(QURAN_DB_STORE_SURAHS, 'readwrite');
                tx.objectStore(QURAN_DB_STORE_SURAHS).clear();
                await idbTransactionToPromise(tx);
            } catch {
            }
        }
        
        async function getCachedExplanation(surahId, ayahNum, edition) {
            const bundled = explanationsBundle?.[edition]?.[surahId]?.[ayahNum];
            if (typeof bundled === 'string') return bundled;
            const lsKey = `exp_${edition}_${surahId}_${ayahNum}`;
            const cached = localStorage.getItem(lsKey);
            if (cached) {
                return cached;
            }
            const db = await openQuranDb();
            if (!db) return null;
            try {
                const tx = db.transaction(QURAN_DB_STORE_EXPLANATIONS, 'readonly');
                const store = tx.objectStore(QURAN_DB_STORE_EXPLANATIONS);
                const key = `${edition}:${surahId}:${ayahNum}`;
                const res = await idbRequestToPromise(store.get(key));
                return res?.text || null;
            } catch {
                return null;
            }
        }
        
        async function putCachedExplanations(records) {
            if (!records || records.length === 0) return false;
            const db = await openQuranDb();
            if (db) {
                try {
                    const tx = db.transaction(QURAN_DB_STORE_EXPLANATIONS, 'readwrite');
                    const store = tx.objectStore(QURAN_DB_STORE_EXPLANATIONS);
                    for (const r of records) store.put(r);
                    await idbTransactionToPromise(tx);
                    return true;
                } catch {
                }
            }
            for (const r of records) {
                safeLocalStorageSet(`exp_${r.edition}_${r.surah}_${r.ayah}`, r.text);
            }
            return true;
        }
        
        async function clearCachedExplanations() {
            safeLocalStorageRemove('tafsirOfflineLoaded');
            for (const k in localStorage) {
                if (typeof k === 'string' && k.startsWith('exp_')) safeLocalStorageRemove(k);
            }
            const db = await openQuranDb();
            if (!db) return;
            try {
                const tx = db.transaction(QURAN_DB_STORE_EXPLANATIONS, 'readwrite');
                tx.objectStore(QURAN_DB_STORE_EXPLANATIONS).clear();
                await idbTransactionToPromise(tx);
            } catch {
            }
        }

        async function ensureQuranTextEdition() {
            const storedEdition = localStorage.getItem(QURAN_TEXT_EDITION_STORAGE_KEY);
            const storedPolicy = localStorage.getItem(QURAN_BASMALA_POLICY_STORAGE_KEY);
            if (storedEdition === QURAN_TEXT_EDITION && storedPolicy === QURAN_BASMALA_POLICY) return;
            await clearCachedSurahs();
            safeLocalStorageSet(QURAN_TEXT_EDITION_STORAGE_KEY, QURAN_TEXT_EDITION);
            safeLocalStorageSet(QURAN_BASMALA_POLICY_STORAGE_KEY, QURAN_BASMALA_POLICY);
        }

        async function syncOfflineLoadedFlag() {
            if (localStorage.getItem('quranOfflineLoaded')) return;
            const db = await openQuranDb();
            if (!db) return;
            try {
                const tx = db.transaction(QURAN_DB_STORE_SURAHS, 'readonly');
                const store = tx.objectStore(QURAN_DB_STORE_SURAHS);
                const count = await idbRequestToPromise(store.count());
                if (count >= 114) safeLocalStorageSet('quranOfflineLoaded', 'true');
            } catch {
            }
        }

        const modalFocusStack = [];
        let modalOpenBlockUntil = 0;
        const modalCloseTimers = new Map();

        document.addEventListener('DOMContentLoaded', () => {
            // تهيئة مستمع الخروج المخصص
            if (window.electronAPI) {
                window.electronAPI.on('show-exit-modal', () => {
                    openModal('exitAppModal');
                });
            }
        });

        // نظام الرسائل والتأكيدات المخصص
        function showStyledConfirm(title, message, onConfirm, icon = 'fa-question-circle', confirmText = 'موافق') {
            document.getElementById('genericConfirmTitle').innerText = title;
            document.getElementById('genericConfirmMessage').innerText = message;
            document.getElementById('genericConfirmIcon').className = `fas ${icon} fa-4x`;
            const btn = document.getElementById('genericConfirmBtn');
            btn.innerText = confirmText;
            btn.onclick = () => {
                closeModal('genericConfirmModal');
                onConfirm();
            };
            openModal('genericConfirmModal');
        }

        function rememberFocusForModal(id) {
            const el = document.activeElement;
            modalFocusStack.push({ id, el: el && el !== document.body ? el : null });
        }

        function restoreFocusForModal(id) {
            for (let i = modalFocusStack.length - 1; i >= 0; i--) {
                const item = modalFocusStack[i];
                if (item.id !== id) continue;
                modalFocusStack.splice(i, 1);
                if (item.el && document.contains(item.el)) {
                    try { item.el.focus(); } catch { }
                }
                break;
            }
        }

        function updateBarsVisibility() {
            const anyModalOpen = !!document.querySelector('.modal-overlay.open:not(#screensaverOverlay)') || 
                                !!document.querySelector('.city-selector-overlay.show');
            if (anyModalOpen) {
                document.body.classList.add('dialog-active');
            } else {
                document.body.classList.remove('dialog-active');
            }
        }

        function openModal(id) {
            if (isPlaying) stopAudio();
            const modal = document.getElementById(id);
            if (!modal) return;
            if (modal.classList.contains('open')) return;
            if (modal.dataset.closing === '1') return;
            if (Date.now() < modalOpenBlockUntil) return;
            const box = modal.querySelector('.modal-box');
            if (box) {
                box.style.display = '';
                box.classList.remove('closing-tv', 'closing-fold');
            }
            closeAllModals(id);
            rememberFocusForModal(id);
            modal.classList.add('open');
            modal.setAttribute('aria-hidden', 'false');
            updateBarsVisibility();
            const header = modal.querySelector('.modal-header');
            if (header) {
                header.classList.remove('flash-once');
                void header.offsetWidth;
                header.classList.add('flash-once');
                setTimeout(() => header.classList.remove('flash-once'), 1000);
            }
            if (id === 'helpModal') {
                showHelpHome();
            }
            if (id === 'reciterModal') {
                if (typeof hideReciterDetails === 'function') hideReciterDetails();
                initReciters();
            }
            setTimeout(() => {
                const input = modal.querySelector('input[type="text"], input[type="search"], input:not([type="hidden"]), textarea, select');
                if (input) {
                    input.focus();
                    return;
                }
                const focusable = modal.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
                if (focusable) focusable.focus();
            }, 350);
        }

        const helpSections = {
            reading: {
                title: '📖 القراءة والتصفح',
                html: `<ul>
                    <li><b>خيارات الآية:</b> كليك يمين أو ضغطة مطولة على الآية لنسخها، تثبيتها، التفسير والترجمة.</li>
                    <li><b>الانتقال السريع:</b> استخدم الفهرس لاختيار السورة والآية مباشرة.</li>
                    <li><b>التحديد:</b> اضغط على آية لتحديدها؛ اضغط مرة أخرى لإلغاء التحديد.</li>
                </ul>`
            },
            audio: {
                title: '🎧 المشغل الصوتي',
                html: `<ul>
                    <li><b>تشغيل آية:</b> اضغط على رقم الآية أو أيقونة التشغيل.</li>
                    <li><b>اختيار القارئ:</b> من نافذة القرّاء؛ الصور الآن محلية لضمان سرعة العرض.</li>
                    <li><b>وضع التكرار:</b> فعّل التكرار من شريط التحكم السفلي.</li>
                </ul>`
            },
            search: {
                title: '🔍 البحث المتقدم',
                html: `<ul>
                    <li>ابحث بالنص العربي، وسيتم إبراز النتائج داخل السور.</li>
                    <li>يمكنك القفز إلى النتيجة بالنقر عليها.</li>
                </ul>`
            },
            encyclopedia: {
                title: '📚 الموسوعة والخدمات',
                html: `<ul>
                    <li>مجموعة موضوعات وأحداث مرتبطة بآيات؛ انقر لعرض الآيات ذات العلاقة.</li>
                </ul>`
            },
            settings: {
                title: '⚙️ إعدادات المظهر',
                html: `<ul>
                    <li>تحكم بالخط والحجم، الألوان، الإطار، والقناع البصري.</li>
                    <li>منزلقات السطوع/التباين/الحدة متاحة ضمن الإعدادات.</li>
                </ul>`
            },
            offline: {
                title: '⬇️ العمل دون اتصال',
                html: `<ul>
                    <li>نزّل القرآن كاملاً للعمل دون إنترنت من الإعدادات.</li>
                    <li>التفسير والمعاني تُخزَّن تلقائياً عند عرضها لأول مرة لكل آية.</li>
                </ul>`
            },
            shortcuts: {
                title: '⌨️ اختصارات',
                html: `<ul>
                    <li><b>Esc:</b> إغلاق النافذة الحالية.</li>
                    <li><b>F:</b> توسيع/تقليص العرض.</li>
                    <li><b>←/→:</b> السابق/التالي.</li>
                </ul>`
            }
        };

        function showHelpHome() {
            const g = document.getElementById('helpHomeGrid');
            const d = document.getElementById('helpDetail');
            const back = document.getElementById('helpBackBtn');
            if (g) g.style.display = '';
            if (d) d.style.display = 'none';
            if (back) back.style.display = 'none';
        }
        function showHelpDetail(key) {
            const sec = helpSections[key];
            const g = document.getElementById('helpHomeGrid');
            const d = document.getElementById('helpDetail');
            const c = document.getElementById('helpDetailContent');
            const back = document.getElementById('helpBackBtn');
            if (!sec || !g || !d || !c) return;
            c.innerHTML = `<h4 class="engraved-text">${sec.title}</h4>${sec.html}`;
            g.style.display = 'none';
            d.style.display = '';
            if (back) back.style.display = '';
        }

        function initModalAccessibility() {
            document.querySelectorAll('.modal-overlay').forEach((modal) => {
                modal.setAttribute('role', 'dialog');
                modal.setAttribute('aria-modal', 'true');
                if (!modal.hasAttribute('aria-hidden')) modal.setAttribute('aria-hidden', modal.classList.contains('open') ? 'false' : 'true');
                const titleEl = modal.querySelector('.modal-header h3, .modal-header span');
                if (titleEl) {
                    if (!titleEl.id) titleEl.id = `${modal.id}-title`;
                    modal.setAttribute('aria-labelledby', titleEl.id);
                }
            });
            document.querySelectorAll('button[title]:not([aria-label])').forEach((btn) => btn.setAttribute('aria-label', btn.getAttribute('title')));
        }

        function initGlobalShortcuts() {
            document.addEventListener('keydown', (e) => {
                if (e.key !== 'Escape') return;
                const cityOverlay = document.getElementById('citySelectorOverlay');
                if (cityOverlay && cityOverlay.classList.contains('show')) {
                    closeCitySelector();
                    return;
                }
                const alarmOverlay = document.getElementById('alarmOverlay');
                if (alarmOverlay && (alarmOverlay.classList.contains('open') || alarmOverlay.style.visibility === 'visible')) {
                    closeAlarm('cancel');
                    return;
                }
                if (isScreensaverActive) {
                    toggleScreensaver();
                    return;
                }
                for (let i = modalFocusStack.length - 1; i >= 0; i--) {
                    const id = modalFocusStack[i].id;
                    const modal = document.getElementById(id);
                    if (modal && modal.classList.contains('open')) {
                        closeModal(id);
                        return;
                    }
                }
                const openModalEl = Array.from(document.querySelectorAll('.modal-overlay.open')).pop();
                if (openModalEl) {
                    closeModal(openModalEl.id);
                    return;
                }
                closeAllSidebars();
            });
        }

        function showHelpContent(section, element) {
            document.querySelectorAll('.help-tab').forEach(el => el.classList.remove('active'));
            element.classList.add('active');
            let content = '';
            switch(section) {
                case 'reading': content = `<h4 class="engraved-text">📖 القراءة والتصفح</h4><ul><li><b>تفاعل مع الكلمات:</b> عند تمرير الماوس (أو اللمس) على أي كلمة ستبرز لتسهيل التركيز.</li><li><b>خيارات الآية:</b> اضغط كليك يمين أو ضغطة مطولة (باللمس أو الماوس الأيسر) على أي آية لتمييزها وفتح قائمة الخيارات.</li><li><b>تثبيت السورة:</b> بالمرور فوق رقم أي آية سيظهر رمز الدبوس مكان أحد الأقواس، اضغط عليه لتثبيت السورة والآية.</li><li><b>علامات الأجزاء:</b> ستلاحظ ظهور علامة جانبية على حافة الإطار عند بداية أي جزء أو حزب.</li><li><b>تغيير الإطار:</b> انقر على الدائرة الصغيرة أعلى منتصف الإطار لتغيير شكله (يوجد 16 تصميماً).</li></ul>`; break;
                case 'audio': content = `<h4 class="engraved-text">🎧 المشغل الصوتي</h4><ul><li><b>تشغيل وتنقّل:</b> استخدم أزرار المشغل بالأعلى لتشغيل الآية الحالية أو الانتقال للسابق والتالي.</li><li><b>التكرار:</b> زر التكرار يتيح لك: المتابعة للآية التالية، تكرار نفس الآية، أو التوقف.</li><li><b>تشغيل السورة/الختمة:</b> من الشريط السفلي (زر المالانهاية) ضغطة عادية لتشغيل السورة الحالية، أو مطولة لختمة متتالية.</li><li><b>القارئ:</b> اضغط على اسم القارئ بالأعلى لتغييره.</li></ul>`; break;
                case 'search': content = `<h4 class="engraved-text">🔍 البحث المتقدم</h4><ul><li><b>بحث شامل:</b> يبحث في جميع سور المصحف في أجزاء من الثانية.</li><li><b>استبعاد البسملة:</b> تم برمجة محرك البحث ليتجاهل البسملة لضمان دقة النتائج.</li><li><b>تمييز الكلمات:</b> يقوم النظام بتظليل الكلمة التي بحثت عنها لسهولة إيجادها.</li><li><b>الطباعة:</b> يمكنك طباعة نتائج البحث فوراً من زر الطباعة.</li></ul>`; break;
                case 'encyclopedia': content = `<h4 class="engraved-text">📚 الموسوعة والخدمات</h4><ul><li><b>آيات مصنفة:</b> تم تصنيف المئات من الآيات حسب مواضيعها.</li><li><b>سهولة الوصول:</b> عند الضغط على أي تصنيف، ستظهر لك الآيات، وبضغطة واحدة تنتقل للآية مباشرة.</li></ul>`; break;
                case 'settings': content = `<h4 class="engraved-text">⚙️ إعدادات المظهر</h4><ul><li><b>الخطوط والأحجام:</b> يمكنك تكبير وتصغير النص وتغيير نوع الخط من زر الإعدادات بالأعلى.</li><li><b>حماية العين:</b> يمكنك تشغيل إحدى فلاتر حماية البصر المريحة.</li></ul>`; break;
            }
            document.getElementById('helpContentArea').innerHTML = content;
        }

        function closeModal(id) {
            const modal = document.getElementById(id);
            if (!modal || !modal.classList.contains('open')) return;

            // إيقاف صوت الأذان/الإقامة عند إغلاق النافذة بأي طريقة
            if (id === 'adhanModal') {
                stopAdhanAudio();
            }

            modalOpenBlockUntil = Date.now() + 450;
            modal.dataset.closing = '1';
            const existingTimer = modalCloseTimers.get(id);
            if (existingTimer) clearTimeout(existingTimer);

            const box = modal.querySelector('.modal-box');
            if (box) {
                box.classList.remove('closing-tv');
                box.classList.add('closing-fold');
            }
            modal.style.pointerEvents = 'none';

            const timer = setTimeout(() => {
                modalCloseTimers.delete(id);
                modal.classList.remove('open');
                modal.setAttribute('aria-hidden', 'true');
                delete modal.dataset.closing;
                if (box) {
                    box.style.display = 'none';
                    box.classList.remove('closing-fold', 'closing-tv');
                    box.style.transform = '';
                    box.dataset.x = '0';
                    box.dataset.y = '0';
                }
                modal.style.pointerEvents = '';
                restoreFocusForModal(id);
                updateBarsVisibility();
            }, 350);
            modalCloseTimers.set(id, timer);
        }
        function closeAllModals(exceptId = null) { document.querySelectorAll('.modal-overlay.open').forEach(m => { if (m.id !== 'citySelectorOverlay' && m.id !== 'screensaverOverlay' && m.id !== exceptId) { closeModal(m.id); } }); }
        function toggleModal(id) { 
            const modal = document.getElementById(id); 
            if (modal.classList.contains('open')) { 
                closeModal(id); 
            } else { 
                openModal(id);
            } 
        }

        function closeHeaderTools() {
            const host = document.getElementById('headerTools');
            if (host) host.classList.remove('expanded');
            setTimeout(() => document.body.classList.remove('header-tools-open'), 220);
            const icon = document.getElementById('headerToolsIcon');
            if (icon) icon.className = 'fas fa-chevron-down';
        }

        function toggleHeaderTools(e) {
            if (e) e.stopPropagation();
            const host = document.getElementById('headerTools');
            const willOpen = host ? !host.classList.contains('expanded') : false;
            if (willOpen) {
                document.body.classList.add('header-tools-open');
                requestAnimationFrame(() => {
                    if (host) host.classList.add('expanded');
                });
            } else {
                if (host) host.classList.remove('expanded');
                setTimeout(() => document.body.classList.remove('header-tools-open'), 220);
            }
            const icon = document.getElementById('headerToolsIcon');
            if (icon) icon.className = willOpen ? 'fas fa-chevron-up' : 'fas fa-chevron-down';
        }

        

        function makeModalsDraggable() {
            document.querySelectorAll('.modal-box').forEach(box => {
                const header = box.querySelector('.modal-header'); if (!header) return;
                let isDragging = false, startX, startY, currentX = 0, currentY = 0, isScrolling = false;
                const startDrag = (e) => {
                    if (e.target.tagName === 'BUTTON' || e.target.closest('button') || e.target.classList.contains('help-tab')) return;
                    isDragging = true; let clientX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX; let clientY = e.type.includes('touch') ? e.touches[0].clientY : e.clientY;
                    currentX = parseFloat(box.dataset.x || 0); currentY = parseFloat(box.dataset.y || 0); startX = clientX - currentX; startY = clientY - currentY;
                    document.addEventListener('mousemove', drag, {passive: false}); document.addEventListener('touchmove', drag, {passive: false}); document.addEventListener('mouseup', stopDrag); document.addEventListener('touchend', stopDrag);
                };
                const drag = (e) => { 
                    if (!isDragging) return; e.preventDefault(); 
                    if (!isScrolling) {
                        window.requestAnimationFrame(() => {
                            let clientX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX; 
                            let clientY = e.type.includes('touch') ? e.touches[0].clientY : e.clientY; 
                            let newX = clientX - startX; let newY = clientY - startY; 
                            box.dataset.x = newX; box.dataset.y = newY; 
                            box.style.transform = `translate(${newX}px, ${newY}px)`; 
                            isScrolling = false;
                        });
                        isScrolling = true;
                    }
                };
                const stopDrag = () => { 
                    if (isDragging) {
                        isDragging = false; 
                        saveSettings(); // حفظ المواضع عند الانتهاء من السحب
                    }
                    document.removeEventListener('mousemove', drag); document.removeEventListener('touchmove', drag); document.removeEventListener('mouseup', stopDrag); document.removeEventListener('touchend', stopDrag); 
                };
                header.addEventListener('mousedown', startDrag); header.addEventListener('touchstart', startDrag, {passive: true});
            });
        }



        function toggleInvert() {
            isInverted = !isInverted;
            updateColorEffects();
            updateColorLabels();
        }

        function updateColorControl(kind, val) {
            const v = parseFloat(val);
            if (kind === 'brightness') currentBrightness = v;
            else if (kind === 'contrast') currentContrast = v;
            else if (kind === 'saturation') currentSaturation = v;
            else if (kind === 'hue') currentHueRotate = v;
            updateColorEffects();
            updateColorLabels();
        }

        function updateColorEffects() {
            let filter = `brightness(${currentBrightness}) contrast(${currentContrast}) saturate(${currentSaturation}) hue-rotate(${currentHueRotate}deg)`;
            if (isInverted) filter += ' invert(1) hue-rotate(180deg)';
            document.documentElement.style.setProperty('--ui-filter', filter);
            document.documentElement.classList.toggle('is-inverted', isInverted);
            
            const btn = document.getElementById('invertBtn');
            if (btn) {
                btn.classList.toggle('active', isInverted);
                const label = btn.querySelector('span');
                if (label) label.innerText = isInverted ? 'إلغاء العكس' : 'عكس الألوان';
            }
            saveSettings();
        }

        function updateColorLabels() {
            const bV = document.getElementById('brightnessValue');
            const cV = document.getElementById('contrastValue');
            const sV = document.getElementById('saturationValue');
            const hV = document.getElementById('hueValue');
            
            if (bV) bV.innerText = Math.round(currentBrightness * 100) + '%';
            if (cV) cV.innerText = Math.round(currentContrast * 100) + '%';
            if (sV) sV.innerText = Math.round(currentSaturation * 100) + '%';
            if (hV) hV.innerText = Math.round(currentHueRotate) + '°';
            
            const bS = document.getElementById('brightnessSlider');
            const cS = document.getElementById('contrastSlider');
            const sS = document.getElementById('saturationSlider');
            const hS = document.getElementById('hueSlider');
            
            if (bS) bS.value = currentBrightness;
            if (cS) cS.value = currentContrast;
            if (sS) sS.value = currentSaturation;
            if (hS) hS.value = currentHueRotate;
        }

        function resetColorControls() {
            currentBrightness = 1;
            currentContrast = 1;
            currentSaturation = 1;
            currentHueRotate = 0;
            updateColorEffects();
            updateColorLabels();
        }

        let currentCursorType = 0; // 0: Islamic, 1: Qalam, 2: Feather, 3: Crescent, 4: Minimal
        let currentCursorSize = 32;
        let currentCursorColor = '#D4AF37';

        function updateCursorColor(val) {
            currentCursorColor = val;
            updateCursor();
            saveSettings();
        }

        function cycleCursorType() {
            currentCursorType = (currentCursorType + 1) % 4;
            updateCursor();
            saveSettings();
        }

        function changeCursorSize(delta) {
            currentCursorSize = Math.max(16, Math.min(80, currentCursorSize + delta));
            updateCursor();
            saveSettings();
        }

        function updateCursor() {
            const clr = currentCursorColor;
            const sz = currentCursorSize;
            
            // تصميمات SVG فنية وموزونة (Base 32x32)
            const svgs = [
                // 0: الإسلامي المذهب
                `<svg xmlns='http://www.w3.org/2000/svg' width='${sz}' height='${sz}' viewBox='0 0 32 32'>
                    <path fill='${clr}' stroke='#fff' stroke-width='1.5' d='M16 2 L6 26 L16 21 L26 26 Z' />
                </svg>`,
                // 1: قلم القصب
                `<svg xmlns='http://www.w3.org/2000/svg' width='${sz}' height='${sz}' viewBox='0 0 32 32'>
                    <path fill='${clr}' stroke='#fff' stroke-width='1.5' d='M2 2 L12 2 L28 18 L28 28 L18 28 L2 12 Z' />
                </svg>`,
                // 2: الريشة
                `<svg xmlns='http://www.w3.org/2000/svg' width='${sz}' height='${sz}' viewBox='0 0 32 32'>
                    <path fill='${clr}' stroke='#fff' stroke-width='1.5' d='M2 30 C 2 30 10 20 15 10 C 18 4 25 2 30 2 C 28 8 26 15 20 18 C 10 23 2 30 2 30' />
                </svg>`,
                // 3: السهم الأنيق
                `<svg xmlns='http://www.w3.org/2000/svg' width='${sz}' height='${sz}' viewBox='0 0 32 32'>
                    <path fill='${clr}' stroke='#fff' stroke-width='1.5' d='M4 4 L4 28 L11 21 L19 21 Z' />
                </svg>`
            ];
            
            // حساب نقاط النقر بشكل متناسب مع الحجم (Proportional Hotspots)
            // حساب نقاط النقر بشكل متناسب مع الحجم (Proportional Hotspots)
            // يجب أن تكون أعداداً صحيحة لتعمل في معظم المتصفحات
            const hx = Math.round((currentCursorType === 0 ? 16/32 : currentCursorType === 1 ? 2/32 : currentCursorType === 2 ? 2/32 : 4/32) * sz);
            const hy = Math.round((currentCursorType === 0 ? 2/32 : currentCursorType === 1 ? 2/32 : currentCursorType === 2 ? 30/32 : 4/32) * sz);
            
            // تحويل الـ SVG إلى Base64 مع مراعاة الترميز
            const svg = svgs[currentCursorType];
            const b64 = btoa(unescape(encodeURIComponent(svg)));
            const url = `url("data:image/svg+xml;base64,${b64}") ${hx} ${hy}`;
            document.documentElement.style.setProperty('--current-cursor-url', url);
            
            // تحديث الواجهة
            const typeBtn = document.getElementById('cursorTypeBtn');
            if (typeBtn) {
                const labels = ['المذهب', 'قلم القصب', 'الريشة', 'الأنيق'];
                const span = typeBtn.querySelector('span');
                if (span) span.innerText = 'الشكل: ' + labels[currentCursorType];
            }
            const colorInp = document.getElementById('cursorColorInput');
            if (colorInp) colorInp.value = currentCursorColor;
        }

        function saveSettings() { 
            const modalPositions = {};
            document.querySelectorAll('.modal-overlay').forEach(modal => {
                const box = modal.querySelector('.modal-box');
                if (box && box.dataset.x && box.dataset.y) {
                    modalPositions[modal.id] = { x: box.dataset.x, y: box.dataset.y };
                }
            });

            const settings = { 
                theme: currentThemeIndex, 
                font: currentFontIndex, 
                fontScale: currentFontScale, 
                shape: currentShapeIndex, 
                eyeMode: currentEyeMode, 
                pattern: currentPatternIndex, 
                brightness: currentBrightness,
                contrast: currentContrast,
                saturation: currentSaturation,
                hueRotate: currentHueRotate,
                colorInverted: isInverted,
                cursorType: currentCursorType,
                cursorSize: currentCursorSize,
                cursorColor: currentCursorColor,
                reciter: selectedReciterKey, 
                city: selectedCity, 
                rightPinned: isRightPinned, 
                leftPinned: isLeftPinned, 
                autoPinOverrides: autoPinOverrides,
                frameStyle: currentFrameIndex,
                lastSurah: currentSurahId,
                lastAyah: currentAyahAudio || 1,
                repeat: repeatMode,
                play: playMode,
                audioBarHidden: isAudioBarHidden,
                rightWidget: document.getElementById('rightWidgetCheck')?.checked || false,
                leftWidget: document.getElementById('leftWidgetCheck')?.checked || false,
                modalPositions: modalPositions
            }; 
            localStorage.setItem('quranGlobalSettings', JSON.stringify(settings)); 
        }
        
        function loadSettings() {
            const saved = localStorage.getItem('quranGlobalSettings');
            if(saved) { 
                const s = JSON.parse(saved); 
                currentThemeIndex = s.theme || 0; 
                currentFontIndex = s.font || 0; 
                currentFontScale = s.fontScale || 1.5; 
                currentShapeIndex = s.shape || 0; 
                currentEyeMode = s.eyeMode || 0; 
                currentPatternIndex = s.pattern || 0; 
                currentBrightness = typeof s.brightness === 'number' ? s.brightness : 1;
                currentContrast = typeof s.contrast === 'number' ? s.contrast : 1;
                currentSaturation = typeof s.saturation === 'number' ? s.saturation : 1;
                currentHueRotate = typeof s.hueRotate === 'number' ? s.hueRotate : 0;
                isInverted = !!s.colorInverted;
                currentCursorType = s.cursorType || 0;
                currentCursorSize = s.cursorSize || 32;
                currentCursorColor = s.cursorColor || '#D4AF37';

                updateFontPreview();
                updateColorEffects();
                updateColorLabels();
                updateCursor();
                selectedReciterKey = s.reciter || 'ajamy'; 
                selectedCity = s.city || { id:'Madinah', country:'SA', name:'المدينة المنورة' }; 
                isRightPinned = s.rightPinned || false; 
                isLeftPinned = s.leftPinned || false; 
                autoPinOverrides = s.autoPinOverrides || { right: null, left: null };
                currentFrameIndex = s.frameStyle || 1; 
                if (currentFrameIndex >= 30) currentFrameIndex = Math.max(1, currentFrameIndex - 1);
                if (!Number.isFinite(currentFrameIndex) || currentFrameIndex < 1 || currentFrameIndex > frameStylesCount) currentFrameIndex = 1;
                currentSurahId = s.lastSurah || 1;
                currentAyahAudio = s.lastAyah || 1;
                isExpandedView = s.expanded || false;
                isMemorizationMode = s.memorization || false;
                repeatMode = s.repeat || 'continue';
                playMode = s.play || 'normal';
                isButtonsGrouped = true;

                isAudioBarHidden = s.audioBarHidden !== undefined ? s.audioBarHidden : false;
                
                if (document.getElementById('rightWidgetCheck')) document.getElementById('rightWidgetCheck').checked = s.rightWidget || false;
                if (document.getElementById('leftWidgetCheck')) document.getElementById('leftWidgetCheck').checked = s.leftWidget || false;

                // استعادة مواضع النوافذ
                if (s.modalPositions) {
                    Object.entries(s.modalPositions).forEach(([id, pos]) => {
                        const modal = document.getElementById(id);
                        const box = modal ? modal.querySelector('.modal-box') : null;
                        if (box) {
                            box.dataset.x = pos.x;
                            box.dataset.y = pos.y;
                            box.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
                        }
                    });
                }
            }
            document.body.setAttribute('data-theme', themesList[currentThemeIndex] || 'islamic');
            document.body.setAttribute('data-pattern', currentPatternIndex);
            document.documentElement.style.setProperty('--quran-font', fontsList[currentFontIndex].font);
            if(currentShapeIndex >= bracketsList.length) currentShapeIndex = 0; 
            const b = bracketsList[currentShapeIndex]; 
            document.getElementById('shapeBtnIcon').innerHTML = `<span>${b.right}</span><span style="margin:0 4px;">١</span><span>${b.left}</span>`;
            document.body.setAttribute('data-eye-mode', ['','warm','dark-comfort','soft-green','deep-night','old-parchment','sky-blue','rose-tint'][currentEyeMode]);
            if(document.getElementById('floatingReciterName')) document.getElementById('floatingReciterName').innerText = recitersList[selectedReciterKey].name; 
            updateHeaderReciter();
            document.getElementById('currentCityName').innerText = selectedCity.name; 
            document.getElementById('quranFrame').className = `islamic-frame frame-style-${cssFrameIndexForDisplay(currentFrameIndex)}`;
            updateColorEffects();
            updateColorLabels();
            updateFrameUiLabels();
            
            if (isExpandedView) document.body.classList.add('expanded-view');
            if (isMemorizationMode) document.body.classList.add('memorization-mode');
            
            toggleButtonGrouping(true, false);

            toggleAudioBarVisibility(isAudioBarHidden, false);
            
            if (window.electronAPI) {
                window.electronAPI.toggleWidget('right', document.getElementById('rightWidgetCheck').checked);
                window.electronAPI.toggleWidget('left', document.getElementById('leftWidgetCheck').checked);
            }

            
            if (window.innerWidth > 1024) { 
                if(isRightPinned) { document.body.classList.add('right-pinned'); document.getElementById('rightPinBtn').classList.add('pinned'); } 
                if(isLeftPinned) { document.body.classList.add('left-pinned'); document.getElementById('leftPinBtn').classList.add('pinned'); } 
            }
            
            updateFontPreview();
            updateColorLabels();
            setupRepeatBtnUI();
            syncSidebarsFrame();
            scheduleAutoSidebarsForResize();
        }

        function syncSidebarsFrame() {
            const cssIdx = cssFrameIndexForDisplay(currentFrameIndex);
            const frameClass = `frame-style-${cssIdx}`;
            
            [document.getElementById('rightSidebar'), document.getElementById('leftSidebar'), ...document.querySelectorAll('.dropdown-menu')].forEach(el => {
                if (!el) return;
                // إزالة أي كلاسات إطارات سابقة
                Array.from(el.classList).forEach(c => {
                    if (c.startsWith('frame-style-')) el.classList.remove(c);
                });
                el.classList.add(frameClass);
            });
        }

        function setupAutoSidebarsForResize() {
            window.addEventListener('resize', scheduleAutoSidebarsForResize);
            if (typeof ResizeObserver !== 'undefined') {
                const ro = new ResizeObserver(() => scheduleAutoSidebarsForResize());
                ro.observe(document.documentElement);
            }
            scheduleAutoSidebarsForResize();
        }

        function scheduleAutoSidebarsForResize() {
            if (autoSidebarResizeTimer) clearTimeout(autoSidebarResizeTimer);
            autoSidebarResizeTimer = setTimeout(autoAdjustSidebarsForResize, 100);
        }

        function autoAdjustSidebarsForResize() {
            // الكشف عن وضع الجوال الطولي لتغيير شكل "توسيع العرض"
            const isPortrait = window.innerHeight > window.innerWidth;
            const isMobileWidth = window.innerWidth <= 1024;
            document.body.classList.toggle('mobile-portrait-mode', isMobileWidth && isPortrait);


            const rightSidebar = document.getElementById('rightSidebar');
            const leftSidebar = document.getElementById('leftSidebar');
            const rightTab = document.querySelector('.side-tab-right');
            const leftTab = document.querySelector('.side-tab-left');
            const overlay = document.getElementById('sidebarOverlay');

            const sidebarWidthVar = getComputedStyle(document.documentElement).getPropertyValue('--sidebar-width').trim();
            const parsedVar = parseFloat(sidebarWidthVar);
            const sidebarWidth = Number.isFinite(parsedVar) ? parsedVar : (rightSidebar?.offsetWidth || leftSidebar?.offsetWidth || 320);
            const minQuranArea = sidebarWidth * 2.8;

            const vw = window.innerWidth;
            let allowed = 2;
            if (vw - 2 * sidebarWidth < minQuranArea) allowed = 1;
            if (vw - sidebarWidth < minQuranArea) allowed = 0;
            isSidebarLayoutCritical = allowed < 2;

            if (vw > 1400 && allowed === 2) {
                if (autoPinOverrides.right === null) isRightPinned = true;
                if (autoPinOverrides.left === null) isLeftPinned = true;
            }

            // فرض التثبيت في الشاشات العريضة جداً (مثل 1400px+) لضمان تجربة مستقرة
            if (vw > 1400 && allowed === 2) {
                if (autoPinOverrides.right === null) isRightPinned = true;
                if (autoPinOverrides.left === null) isLeftPinned = true;
            }

            const largeScreen = allowed === 2 && vw > 1120;
            if (largeScreen) {
                const desiredRightPinned = autoPinOverrides?.right === null || typeof autoPinOverrides?.right === 'undefined' ? isRightPinned : !!autoPinOverrides.right;
                const desiredLeftPinned = autoPinOverrides?.left === null || typeof autoPinOverrides?.left === 'undefined' ? isLeftPinned : !!autoPinOverrides.left;

                isRightPinned = desiredRightPinned;
                isLeftPinned = desiredLeftPinned;

                document.body.classList.toggle('right-pinned', desiredRightPinned);
                document.body.classList.toggle('left-pinned', desiredLeftPinned);
                document.getElementById('rightPinBtn')?.classList.toggle('pinned', desiredRightPinned);
                document.getElementById('leftPinBtn')?.classList.toggle('pinned', desiredLeftPinned);

                rightSidebar?.classList.remove('modal-mode');
                leftSidebar?.classList.remove('modal-mode');
                if (overlay) overlay.classList.remove('show');
            }

            const isModalOpen = (side) => {
                if (side === 'right') return !!(rightSidebar?.classList.contains('show') && rightSidebar?.classList.contains('modal-mode'));
                return !!(leftSidebar?.classList.contains('show') && leftSidebar?.classList.contains('modal-mode'));
            };
            const isDockedOpen = (side) => {
                if (side === 'right') return !!(rightSidebar?.classList.contains('show') && !rightSidebar?.classList.contains('modal-mode'));
                return !!(leftSidebar?.classList.contains('show') && !leftSidebar?.classList.contains('modal-mode'));
            };
            const isPinned = (side) => {
                if (side === 'right') return document.body.classList.contains('right-pinned');
                return document.body.classList.contains('left-pinned');
            };
            const isVisibleDocked = (side) => isPinned(side) || isDockedOpen(side);

            const hideSide = (side) => {
                if (side === 'right' && rightSidebar) {
                    if (!autoSidebarHiddenState.right) {
                        autoSidebarHiddenState.right = { pinned: isPinned('right'), open: isDockedOpen('right') };
                    }
                    document.body.classList.remove('right-pinned');
                    document.getElementById('rightPinBtn')?.classList.remove('pinned');
                    if (rightSidebar.classList.contains('show') && !rightSidebar.classList.contains('modal-mode')) {
                        rightSidebar.classList.remove('show');
                    }
                    if (rightTab) {
                        rightTab.classList.remove('shifted');
                        rightTab.innerText = '<';
                    }
                }
                if (side === 'left' && leftSidebar) {
                    if (!autoSidebarHiddenState.left) {
                        autoSidebarHiddenState.left = { pinned: isPinned('left'), open: isDockedOpen('left') };
                    }
                    document.body.classList.remove('left-pinned');
                    document.getElementById('leftPinBtn')?.classList.remove('pinned');
                    if (leftSidebar.classList.contains('show') && !leftSidebar.classList.contains('modal-mode')) {
                        leftSidebar.classList.remove('show');
                    }
                    if (leftTab) {
                        leftTab.classList.remove('shifted');
                        leftTab.innerText = '>';
                    }
                }
                if (overlay && !isModalOpen('right') && !isModalOpen('left')) overlay.classList.remove('show');
            };

            const restoreSide = (side) => {
                if (side === 'right' && rightSidebar && autoSidebarHiddenState.right) {
                    const st = autoSidebarHiddenState.right;
                    if (st.pinned && isRightPinned && window.innerWidth > 1024) {
                        document.body.classList.add('right-pinned');
                        document.getElementById('rightPinBtn')?.classList.add('pinned');
                    } else if (st.open) {
                        rightSidebar.classList.add('show');
                        if (rightTab) {
                            rightTab.classList.add('shifted');
                            rightTab.innerText = '>';
                        }
                    }
                    autoSidebarHiddenState.right = null;
                }
                if (side === 'left' && leftSidebar && autoSidebarHiddenState.left) {
                    const st = autoSidebarHiddenState.left;
                    if (st.pinned && isLeftPinned && window.innerWidth > 1024) {
                        document.body.classList.add('left-pinned');
                        document.getElementById('leftPinBtn')?.classList.add('pinned');
                    } else if (st.open) {
                        leftSidebar.classList.add('show');
                        if (leftTab) {
                            leftTab.classList.add('shifted');
                            leftTab.innerText = '<';
                        }
                    }
                    autoSidebarHiddenState.left = null;
                }
            };

            if (allowed === 0) {
                if (isVisibleDocked('right')) hideSide('right');
                if (isVisibleDocked('left')) hideSide('left');
            } else if (allowed === 1) {
                if (isVisibleDocked('right') && isVisibleDocked('left')) hideSide('left');
                if (isVisibleDocked('right') && isVisibleDocked('left')) hideSide('right');
                if (!isVisibleDocked('right') && !isVisibleDocked('left')) {
                    if (autoSidebarHiddenState.right) restoreSide('right');
                    else if (autoSidebarHiddenState.left) restoreSide('left');
                }
            } else {
                restoreSide('right');
                restoreSide('left');
            }

            syncSidebarsFrame();
            updateSidebarModalBarsVisibility();
        }
        
        function resetSettings() {
            openModal('resetConfirmModal');
        }

        async function performFactoryReset(mode) {
            try {
                closeModal('resetConfirmModal');
                
                // إعادة تعيين متغيرات المظهر في الذاكرة فوراً لضمان عدم بقاء أي إعدادات عالقة (مثل عكس الألوان)
                if (mode === 'full' || mode === 'colors') {
                    currentThemeIndex = 0;
                    currentFontIndex = 0;
                    currentFontScale = 1.5;
                    currentShapeIndex = 0;
                    currentEyeMode = 0;
                    currentPatternIndex = 0;
                    currentBrightness = 1;
                    currentContrast = 1;
                    currentSaturation = 1;
                    currentHueRotate = 0;
                    isInverted = false;
                    currentFrameIndex = 1;
                    
                    // إعادة ضبط التثبيت والويدجت
                    isRightPinned = true;
                    isLeftPinned = true;
                    autoPinOverrides = { right: null, left: null };
                    
                    if (window.electronAPI && window.electronAPI.resetWidgetSettings) {
                        window.electronAPI.resetWidgetSettings();
                    }

                    // تحديث الواجهة فوراً ليرى المستخدم النتيجة قبل إعادة التحميل
                    try {
                        updateColorEffects(); // سيقوم أيضاً باستدعاء saveSettings بالقيم الافتراضية
                        updateColorLabels();
                        document.body.setAttribute('data-theme', 'islamic');
                        document.body.setAttribute('data-pattern', '0');
                        document.body.setAttribute('data-eye-mode', '');
                        const qFrame = document.getElementById('quranFrame');
                        if (qFrame) qFrame.className = 'islamic-frame frame-style-1';
                        
                        // تحديث مربعات الاختيار في الإعدادات
                        const rCheck = document.getElementById('rightWidgetCheck');
                        const lCheck = document.getElementById('leftWidgetCheck');
                        if (rCheck) rCheck.checked = false;
                        if (lCheck) lCheck.checked = false;

                        syncSidebarsFrame();
                    } catch (e) { console.error("UI reset error:", e); }
                }

                if (mode === 'full') {
                    // 1. إغلاق قاعدة البيانات أولاً لضمان إمكانية حذفها
                    if (quranDbPromise) {
                        try {
                            const db = await quranDbPromise;
                            if (db) db.close();
                        } catch (e) { console.error("Error closing DB:", e); }
                        quranDbPromise = null;
                    }

                    // 2. حذف قاعدة البيانات IndexedDB (تحتوي على السور والتفاسير المحملة)
                    try {
                        await new Promise((resolve) => {
                            const req = indexedDB.deleteDatabase(QURAN_DB_NAME);
                            req.onsuccess = () => resolve();
                            req.onerror = () => resolve(); 
                            req.onblocked = () => resolve(); 
                        });
                    } catch (e) { console.error("Error deleting IDB:", e); }

                    // 3. مسح كل البيانات في LocalStorage (الإعدادات، الملاحظات، العلامات، المواعيد)
                    try {
                        localStorage.clear();
                    } catch (e) { console.error("Error clearing localStorage:", e); }

                    // 4. مسح ملفات الكاش (الملفات المخزنة للعمل بدون إنترنت)
                    if (window.caches) {
                        try {
                            const keys = await caches.keys();
                            await Promise.all(keys.map(k => caches.delete(k).catch(() => {})));
                        } catch (e) { console.error("Error clearing caches:", e); }
                    }

                    // 5. إلغاء تسجيل Service Worker
                    if ('serviceWorker' in navigator) {
                        try {
                            const regs = await navigator.serviceWorker.getRegistrations();
                            for (let r of regs) await r.unregister().catch(() => {});
                        } catch (e) { console.error("Error unregistering SW:", e); }
                    }

                    showToast('تمت إعادة ضبط المصنع بنجاح. سيتم إعادة تشغيل التطبيق...');
                    setTimeout(() => location.reload(), 2000);
                } 
                else if (mode === 'colors') {
                    // إعادة ضبط المظهر فقط (تم تعيين القيم في الذاكرة أعلاه)
                    localStorage.removeItem('quranGlobalSettings');
                    showToast('تمت إعادة ضبط المظهر بنجاح. سيتم إعادة التحميل...');
                    setTimeout(() => location.reload(), 1500);
                }
                else if (mode === 'audio') {
                    // حذف ملفات الصوت فقط
                    if (window.caches) {
                        try {
                            const keys = await caches.keys();
                            const audioKeys = keys.filter(k => k.startsWith('quran-audio-'));
                            await Promise.all(audioKeys.map(k => caches.delete(k).catch(() => {})));
                        } catch (e) { console.error("Error clearing audio caches:", e); }
                    }
                    // مسح أعلام التحميل من localStorage
                    try {
                        for (let i = localStorage.length - 1; i >= 0; i--) {
                            const key = localStorage.key(i);
                            if (key && key.startsWith('reciter_download_status_')) {
                                localStorage.removeItem(key);
                            }
                        }
                    } catch (e) { console.error("Error clearing audio flags:", e); }
                    
                    showToast('تم حذف ملفات الصوت بنجاح.');
                    if (typeof initReciters === 'function') initReciters(); // تحديث البطاقات فوراً
                }
            } catch (err) {
                console.error('Critical Reset error:', err);
                showToast('حدث خطأ أثناء إعادة الضبط، سيتم محاولة إعادة التشغيل.');
                setTimeout(() => location.reload(), 2000);
            }
        }



        let frameStylesCount = 47;
        function cssFrameIndexForDisplay(i) {
            let idx = i;
            if (idx >= 6) idx++; // تخطي رقم 6
            if (idx >= 30) idx++; // تخطي رقم 30
            return idx;
        }
        let suppressFrameClickOnce = false;
        function updateFrameUiLabels() {
            const lbl = document.getElementById('frameNumberLabel');
            if (lbl) lbl.textContent = `الإطار ${currentFrameIndex}`;
            const btn = document.querySelector('.change-frame-btn');
            if (btn) btn.title = `تغيير الإطار (الإطار ${currentFrameIndex})`;
        }
        function updateFontPreview() { 
            const fontData = fontsList[currentFontIndex];
            const label = document.getElementById('currentFontLabel');
            if (label) label.innerText = fontData.name;
            
            const preview = document.getElementById('fontPreview');
            if (preview) {
                preview.style.fontFamily = fontData.font;
                preview.style.fontSize = (currentFontScale * 0.8) + 'rem';
            }
            
            document.documentElement.style.setProperty('--quran-font', fontData.font); 
            const container = document.querySelector('.ayah-container'); 
            if(container) {
                container.style.fontFamily = fontData.font; 
                container.style.fontSize = currentFontScale + 'rem';
            }
        }
        function cycleFrameStyle(e) { 
            if (e) e.stopPropagation();
            if (suppressFrameClickOnce) { suppressFrameClickOnce = false; return; }
            currentFrameIndex = (currentFrameIndex % frameStylesCount) + 1;
            const cssIdx = cssFrameIndexForDisplay(currentFrameIndex);
            document.getElementById('quranFrame').className = `islamic-frame frame-style-${cssIdx}`; 
            updateFrameUiLabels();
            syncSidebarsFrame(); saveSettings(); 
        }
        function openFrameGallery() {
            const grid = document.getElementById('frameGalleryGrid');
            if (!grid) return;
            const total = frameStylesCount;
            const items = [];
            for (let i = 1; i <= total; i++) {
                const cssIdx = cssFrameIndexForDisplay(i);
                items.push(`<div class="frame-gallery-item ${i===currentFrameIndex?'active':''}" data-frame="${i}" title="الإطار ${i}"><div class="frame-gallery-thumb"><div class="islamic-frame frame-style-${cssIdx}"><div style="width:100%; height:100%; background:transparent;"></div></div></div><div class="frame-gallery-label">الإطار ${i}</div></div>`);
            }
            grid.innerHTML = items.join('');
            grid.querySelectorAll('.frame-gallery-item').forEach(el => {
                el.addEventListener('click', () => {
                    const idx = parseInt(el.getAttribute('data-frame'), 10);
                    if (!Number.isFinite(idx)) return;
                    currentFrameIndex = idx;
                    const cssIdx = cssFrameIndexForDisplay(currentFrameIndex);
                    document.getElementById('quranFrame').className = `islamic-frame frame-style-${cssIdx}`;
                    updateFrameUiLabels();
                    syncSidebarsFrame(); saveSettings();
                    closeModal('frameGalleryModal');
                });
            });
            openModal('frameGalleryModal');
        }
        function cycleTheme() { currentThemeIndex=(currentThemeIndex+1)%themesList.length; document.body.setAttribute('data-theme',themesList[currentThemeIndex]); syncSidebarsFrame(); saveSettings(); }
        function cyclePattern() { currentPatternIndex=(currentPatternIndex+1)%27; document.body.setAttribute('data-pattern',currentPatternIndex); saveSettings(); }
        
        function cycleFont() { 
            currentFontIndex = (currentFontIndex + 1) % fontsList.length; 
            const fontData = fontsList[currentFontIndex]; 
            document.documentElement.style.setProperty('--quran-font', fontData.font); 
            const container = document.querySelector('.ayah-container'); 
            if(container) container.style.fontFamily = fontData.font; 
            updateFontPreview();
            saveSettings(); 
        }
        function changeFontSize(s) { 
            currentFontScale = Math.max(1.2, Math.min(2.5, currentFontScale + s)); 
            const container = document.querySelector('.ayah-container'); 
            if(container) container.style.fontSize = currentFontScale + 'rem'; 
            updateFontPreview();
            saveSettings(); 
        }
        function cycleAyahShape() { 
            currentShapeIndex = (currentShapeIndex + 1) % bracketsList.length; 
            const b = bracketsList[currentShapeIndex]; 
            if(currentSurahData) renderSurah(currentSurahData); 
            document.getElementById('shapeBtnIcon').innerHTML = `<span>${b.right}</span><span style="margin:0 4px;">١</span><span>${b.left}</span>`; 
            updateFontPreview();
            saveSettings(); 
        }

        function toggleButtonGrouping(isGrouped, shouldSave = true) {
            isButtonsGrouped = isGrouped;
            document.body.classList.toggle('header-buttons-grouped', isGrouped);
            document.body.classList.toggle('buttons-ungrouped', !isGrouped);
            
            const gCheck = document.getElementById('groupButtonsCheck');
            const uCheck = document.getElementById('ungroupButtonsCheck');
            
            if (gCheck) gCheck.checked = isGrouped;
            if (uCheck) uCheck.checked = !isGrouped;
            
            if (shouldSave) saveSettings();
        }

        function toggleAudioBarVisibility(hidden, shouldSave = true) {
            isAudioBarHidden = hidden;
            const check = document.getElementById('hideAudioBarCheck');
            if (check) check.checked = hidden;
            
            if (hidden) {
                document.body.classList.add('audio-bar-hidden');
            } else {
                document.body.classList.remove('audio-bar-hidden');
            }

            updatePlayerUI();
            if (shouldSave) saveSettings();
        }
        function toggleEyeProtection() { currentEyeMode=(currentEyeMode+1)%8; document.body.setAttribute('data-eye-mode',['','warm','dark-comfort','soft-green','deep-night','old-parchment','sky-blue','rose-tint'][currentEyeMode]); syncSidebarsFrame(); saveSettings(); }
        function toggleInvertColors() { document.documentElement.classList.toggle('invert-colors'); syncSidebarsFrame(); }
        function updateSidebarModalBarsVisibility() {
            const rightSidebar = document.getElementById('rightSidebar');
            const leftSidebar = document.getElementById('leftSidebar');
            const active = !!(
                (rightSidebar && rightSidebar.classList.contains('show') && rightSidebar.classList.contains('modal-mode')) ||
                (leftSidebar && leftSidebar.classList.contains('show') && leftSidebar.classList.contains('modal-mode'))
            );
            document.body.classList.toggle('sidebar-modal-active', active);
        }
        function togglePin(side) { 
            if (side === 'right') { 
                isRightPinned = !isRightPinned; 
                autoPinOverrides.right = isRightPinned; 
                document.body.classList.toggle('right-pinned', isRightPinned); 
                document.getElementById('rightPinBtn').classList.toggle('pinned', isRightPinned); 
                if (!isRightPinned) closeSidebar('right');
            } else { 
                isLeftPinned = !isLeftPinned; 
                autoPinOverrides.left = isLeftPinned; 
                document.body.classList.toggle('left-pinned', isLeftPinned); 
                document.getElementById('leftPinBtn').classList.toggle('pinned', isLeftPinned); 
                if (!isLeftPinned) closeSidebar('left');
            } 
            saveSettings(); 
            scheduleAutoSidebarsForResize(); 
        }
        function toggleSidebar(side) { 
            const sidebar = document.getElementById(side + 'Sidebar'); 
            const tab = document.querySelector('.side-tab-' + (side === 'right' ? 'right' : 'left')); 
            const overlay = document.getElementById('sidebarOverlay');
            const isOpen = sidebar.classList.contains('show'); 
            const shouldUseModal = window.innerWidth <= 1120 || isSidebarLayoutCritical;
            
            // التحقق مما إذا كانت الشاشة أصغر من الحد المطلوب لعرض الألواح الجانبية
            if (shouldUseModal) {
                if (isOpen) {
                    sidebar.classList.remove('show', 'modal-mode');
                    overlay.classList.remove('show');
                    if(tab) tab.innerText = (side === 'right' ? '<' : '>');
                } else {
                    if (isPlaying) stopAudio();
                    closeAllSidebars();
                    sidebar.classList.add('show', 'modal-mode');
                    overlay.classList.add('show');
                    if(tab) tab.innerText = (side === 'right' ? '>' : '<');
                }
            } else {
                if (isOpen) { 
                    sidebar.classList.remove('show'); 
                    if(tab) {
                        tab.classList.remove('shifted'); 
                        tab.innerText = (side === 'right' ? '<' : '>');
                    }
                } else { 
                    closeAllSidebars(); 
                    sidebar.classList.add('show'); 
                    if(tab) {
                        tab.classList.add('shifted'); 
                        tab.innerText = (side === 'right' ? '>' : '<');
                    }
                } 
            }
            scheduleAutoSidebarsForResize();
            updateSidebarModalBarsVisibility();
        }
        function closeSidebar(side) { 
            const sidebar = document.getElementById(side + 'Sidebar'); 
            const tab = document.querySelector('.side-tab-' + (side === 'right' ? 'right' : 'left')); 
            const overlay = document.getElementById('sidebarOverlay');
            if(sidebar) sidebar.classList.remove('show', 'modal-mode'); 
            if(overlay) overlay.classList.remove('show'); 
            if(tab) { tab.classList.remove('shifted'); tab.innerText = (side === 'right' ? '<' : '>'); }
            updateSidebarModalBarsVisibility();
        }
        function closeAllSidebars() { 
            document.getElementById('rightSidebar').classList.remove('show', 'modal-mode'); 
            document.getElementById('leftSidebar').classList.remove('show', 'modal-mode'); 
            const tabR = document.querySelector('.side-tab-right');
            const tabL = document.querySelector('.side-tab-left');
            if(tabR) {
                tabR.classList.remove('shifted'); 
                tabR.innerText = '<';
            }
            if(tabL) {
                tabL.classList.remove('shifted'); 
                tabL.innerText = '>';
            }
            const overlay = document.getElementById('sidebarOverlay');
            if(overlay) overlay.classList.remove('show');
            updateSidebarModalBarsVisibility();
        }

        function toggleCitySelector() { 
            const overlay = document.getElementById('citySelectorOverlay'); 
            if (overlay.classList.contains('show')) { 
                closeCitySelector(); 
            } else { 
                if (isPlaying) stopAudio();
                renderCityList(); 
                overlay.classList.add('show'); 
                updateBarsVisibility();
                setTimeout(() => document.getElementById('citySearchInput').focus(), 350);
            } 
        }
        function closeCitySelector() { const box = document.getElementById('citySelectorBox'); if(box){ box.classList.add('closing-tv'); setTimeout(() => { document.getElementById('citySelectorOverlay').classList.remove('show'); box.classList.remove('closing-tv'); updateBarsVisibility(); }, 300); } else { document.getElementById('citySelectorOverlay').classList.remove('show'); updateBarsVisibility(); } }
        function renderCityList(filter = '') { const container = document.getElementById('cityListContainer'); const filteredCities = filter ? cities.filter(c => c.name.includes(filter)) : cities; container.innerHTML = filteredCities.map(city => ` <div class="city-item ${selectedCity.id === city.id ? 'active' : ''}" onclick="selectCity('${city.id}', '${city.name}', '${city.country}')">${city.name}</div> `).join(''); }
        function filterCities(query) { renderCityList(query); }
        function selectCity(id, name, country) { selectedCity = { id, name, country }; document.getElementById('currentCityName').innerText = name; closeCitySelector(); fetchPrayerTimes(); saveSettings(); if(window.innerWidth <= 1024) closeAllSidebars(); }

        function reciterPhotoUrl(photoFile) {
            if (!photoFile) return '';
            if (/^https?:\/\//i.test(photoFile)) return photoFile;
            return encodeURI(String(photoFile).replace(/\\/g, '/'));
        }
        function initReciters() {
            const container = document.getElementById('reciterGridContainer');
            if (!container) return;
            
            // عرض جميع القراء دائماً كما طلب المستخدم
            const entries = Object.entries(recitersList);
            
            container.innerHTML = entries.map(([k, v]) => {
                const imgUrl = reciterPhotoUrl(v.photoFile);
                const imgHtml = imgUrl ? `<img src="${imgUrl}" alt="${v.name}" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">` : '';
                const bgStyle = imgUrl ? `style="background-image:url('${imgUrl}')"` : '';
                const isSelected = k === selectedReciterKey;
                
                // تحديد حالة التحميل (Border)
                let statusClass = 'not-downloaded';
                const savedStatus = localStorage.getItem(`reciter_download_status_${k}`);
                if (savedStatus === 'downloaded') statusClass = 'downloaded';
                else if (v.onlineOnly || !v.baseUrl) statusClass = 'not-available';

                const downloadBtnHtml = (statusClass !== 'not-available' && v.baseUrl) ? 
                    `<button class="r-download-btn ${statusClass === 'downloaded' ? 'is-success' : ''}" 
                             onclick="event.stopPropagation(); requestDownloadConfirm('${k}')" 
                             title="${statusClass === 'downloaded' ? 'تم التحميل' : 'تحميل المصحف كاملاً'}"
                             style="position: relative; width: 34px; height: 34px; font-size: 1rem; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: var(--metallic-gradient); color: var(--primary); border: none; box-shadow: var(--button-shadow); cursor: pointer;">
                        <i class="fas ${statusClass === 'downloaded' ? 'fa-check' : 'fa-download'}"></i>
                    </button>` : '';

                return `<div class="reciter-card ${isSelected ? 'active' : ''} ${statusClass}" onclick="showReciterDetails('${k}')" style="animation: fadeInScale 0.4s ease-out both; padding: 15px;">
                    <div class="r-bg-img" ${bgStyle}></div>
                    <div class="r-card-content" style="display:flex; flex-direction:column; align-items:center; gap:10px;">
                        <div style="display:flex; align-items:center; gap:12px; width:100%; justify-content:center;">
                            <div class="r-icon" style="margin:0;">
                                ${imgHtml}<i class="fas fa-user-tie"></i>
                            </div>
                            ${downloadBtnHtml}
                        </div>
                        <div class="r-name" style="margin-top:5px;">${v.name}</div>
                        ${v.style ? `<div class="r-style-tag">${v.style}</div>` : ''}
                        ${isSelected ? '<div class="r-active-badge"><i class="fas fa-check"></i></div>' : ''}
                    </div>
                </div>`;
            }).join('');
        }

        function requestDownloadConfirm(key) {
            const reciter = recitersList[key];
            if (!reciter) return;

            // تقدير الحجم (بناءً على الجودة في baseUrl)
            let estimatedSize = "450 ميجابايت تقريباً";
            if (reciter.baseUrl.includes("192kbps")) estimatedSize = "750 ميجابايت تقريباً";
            if (reciter.baseUrl.includes("40kbps")) estimatedSize = "150 ميجابايت تقريباً";

            document.getElementById('confirmReciterName').innerText = reciter.name;
            document.getElementById('confirmFileCount').innerText = toArabicDigits(114) + " ملف";
            document.getElementById('confirmTotalSize').innerText = estimatedSize;

            const startBtn = document.getElementById('startDownloadBtn');
            startBtn.onclick = () => {
                downloadReciterFiles(key);
            };

            openModal('downloadConfirmModal');
        }




        async function downloadReciterFiles(key) {
            const reciter = recitersList[key];
            if (!reciter) return;

            // إعداد نافذة التقدم
            document.getElementById('downloadReciterName').innerText = reciter.name;
            document.getElementById('downloadProgressBar').style.width = '0%';
            document.getElementById('downloadProgressPercent').innerText = '0%';
            document.getElementById('downloadStatusText').innerText = 'جاري التحضير...';
            document.getElementById('downloadFileList').innerHTML = '';
            document.getElementById('downloadSummaryFooter').style.display = 'none';
            openModal('downloadProgressModal');

            const baseUrl = reciter.baseUrl;
            const cacheName = `quran-audio-${key}`;
            let downloadedCount = 0;
            let errorCount = 0;

            const fileListContainer = document.getElementById('downloadFileList');
            const statusText = document.getElementById('downloadStatusText');
            const progressBar = document.getElementById('downloadProgressBar');
            const progressPercent = document.getElementById('downloadProgressPercent');

            // إعداد قائمة كافة الآيات لجميع السور
            const allAyahs = [];
            surahDataList.forEach(s => {
                for (let a = 1; a <= s.v; a++) {
                    allAyahs.push({ sId: s.i, aId: a, sName: s.n });
                }
            });

            const totalFiles = allAyahs.length;
            const batchSize = 10; // تحميل 10 ملفات بالتوازي

            try {
                if (!window.caches) {
                    statusText.innerText = 'عذراً، متصفحك لا يدعم التحميل للعمل دون اتصال.';
                    return;
                }
                const cache = await caches.open(cacheName);
                
                for (let i = 0; i < totalFiles; i += batchSize) {
                    const batch = allAyahs.slice(i, i + batchSize);
                    
                    await Promise.all(batch.map(async (item) => {
                        const sStr = String(item.sId).padStart(3, '0');
                        const aStr = String(item.aId).padStart(3, '0');
                        const url = `${baseUrl}${sStr}${aStr}.mp3`;
                        
                        try {
                            // فحص إذا كان الملف موجوداً بالفعل في الكاش لتسريع العملية
                            const existing = await cache.match(url);
                            if (existing) {
                                downloadedCount++;
                                return;
                            }

                            const response = await fetch(url);
                            if (!response.ok) throw new Error('Fetch failed');
                            await cache.put(url, response);
                            downloadedCount++;
                        } catch (err) {
                            errorCount++;
                        }
                    }));

                    const progress = Math.round(((i + batch.length) / totalFiles) * 100);
                    progressBar.style.width = `${progress}%`;
                    progressPercent.innerText = `${toArabicDigits(progress)}%`;
                    statusText.innerText = `جاري تحميل الآيات (${toArabicDigits(i + batch.length)} من ${toArabicDigits(totalFiles)})`;
                    
                    // تحديث قائمة الملفات بشكل دوري (فقط لآخر سورة تم البدء بتحميلها)
                    if (i % 50 === 0) {
                        const lastItem = batch[batch.length - 1];
                        const fileItem = document.createElement('div');
                        fileItem.style.color = '#2e7d32';
                        fileItem.innerText = `✅ جاري تحميل: سورة ${lastItem.sName}...`;
                        fileListContainer.prepend(fileItem);
                        if (fileListContainer.children.length > 10) fileListContainer.lastChild.remove();
                    }
                }

                // إنهاء العملية
                localStorage.setItem(`reciter_download_status_${key}`, 'downloaded');
                document.getElementById('downloadSummaryText').innerText = `تم تحميل ${toArabicDigits(downloadedCount)} آية بنجاح. ${errorCount > 0 ? `تعذر تحميل ${toArabicDigits(errorCount)}.` : ''}`;
                document.getElementById('downloadSummaryFooter').style.display = 'block';
                if (window.electronAPI) window.electronAPI.sendNotification('تحميل ناجح', `تم تحميل ملفات القارئ ${reciter.name} بنجاح`);
                initReciters(); // تحديث البطاقات
            } catch (err) {
                console.error('Download error:', err);
                statusText.innerText = 'حدث خطأ أثناء التحميل.';
            }
        }


        function filterReciterGrid(query) { initReciters(query); }

        function startReciterInfoTimer(key) {
            clearReciterInfoTimer();
            if (isDetailsViewActive) return;
            
            reciterInfoTimer = setTimeout(() => {
                showReciterDetails(key);
            }, 5000); // الانتظار لمدة 5 ثوانٍ كما طلب المستخدم
        }

        function clearReciterInfoTimer() {
            if (reciterInfoTimer) {
                clearTimeout(reciterInfoTimer);
                reciterInfoTimer = null;
            }
        }

        function showReciterDetails(key) {
            const grid = document.getElementById('reciterGridContainer');
            const details = document.getElementById('reciterDetailsView');
            const data = recitersList[key];
            
            if (!grid || !details || !data) return;

            const imgUrl = reciterPhotoUrl(data.photoFile);
            details.innerHTML = `
                <div class="rd-photo" style="background-image: url('${imgUrl}')"></div>
                <div class="rd-name">${data.name}</div>
                <div class="rd-bio">${data.bio || 'لا توجد معلومات إضافية متوفرة حالياً لهذا القارئ.'}</div>
                <div class="rd-actions" style="display:flex; gap:15px; margin-top:20px;">
                    <button class="nav-btn" onclick="selectReciter('${key}')" style="background:var(--gold-gradient); color:#000; min-width:120px; font-weight:bold;">
                        <i class="fas fa-check"></i> أختيار
                    </button>
                    <button class="nav-btn" onclick="hideReciterDetails()" style="min-width:120px;">
                        <i class="fas fa-arrow-right"></i> رجوع
                    </button>
                </div>
            `;

            grid.style.opacity = '0';
            setTimeout(() => {
                grid.style.display = 'none';
                details.style.display = 'flex';
                isDetailsViewActive = true;
            }, 300);
        }

        function hideReciterDetails() {
            const grid = document.getElementById('reciterGridContainer');
            const details = document.getElementById('reciterDetailsView');
            
            if (!grid || !details) return;

            details.style.display = 'none';
            grid.style.display = 'grid';
            setTimeout(() => {
                grid.style.opacity = '1';
                isDetailsViewActive = false;
            }, 10);
            
            clearReciterInfoTimer();
        }
        function updateHeaderReciter() {
            const reciter = recitersList[selectedReciterKey];
            const photoDiv = document.getElementById('headerReciterPhoto');
            const miniPhotoDiv = document.getElementById('headerReciterPhotoMini');
            
            if (reciter) {
                const imgUrl = reciterPhotoUrl(reciter.photoFile);
                const bgValue = imgUrl ? `url('${imgUrl}')` : 'none';
                
                if (photoDiv) photoDiv.style.backgroundImage = bgValue;
                if (miniPhotoDiv) miniPhotoDiv.style.backgroundImage = bgValue;
            }
        }
        function selectReciter(key) {
            const wasPlaying = isPlaying;
            const ayahToResume = currentAyahAudio || 1;
            selectedReciterKey = key;
            if(document.getElementById('floatingReciterName')) document.getElementById('floatingReciterName').innerText = recitersList[key].name;
            updateHeaderReciter();
            initReciters();
            
            // تحديث التمييز في الشبكة
            document.querySelectorAll('.reciter-card').forEach(card => {
                const cardKey = card.getAttribute('onclick')?.match(/'([^']+)'/)?.[1];
                card.classList.toggle('active', cardKey === key);
            });
            
            closeModal('reciterModal');
            saveSettings();
            if (wasPlaying) {
                playAyah(ayahToResume);
            }
        }

        let calLongPressTimer;
        function startCalLongPress(e, dateStr) { if (e.type === 'touchstart') e.preventDefault(); calLongPressTimer = setTimeout(() => { openAppointmentModal(dateStr, 'add'); }, 800); }
        function cancelCalLongPress() { clearTimeout(calLongPressTimer); }
        
        let currentCalContextDate = null;
        function showCalContextMenu(e, dateStr) { e.preventDefault(); currentCalContextDate = dateStr; document.getElementById('calContextMenuTitle').innerText = 'تاريخ: ' + dateStr; toggleModal('calContextModal'); }
        function hideCalContextMenu() { closeModal('calContextModal'); }
        function openAppointmentFromContext(action) { openAppointmentModal(currentCalContextDate, action); }
        function deleteAppointmentFromContext() { appointments = appointments.filter(a => a.date !== currentCalContextDate); saveAppointments(); hideCalContextMenu(); renderMiniCalendar(navDate); showToast('تم إزالة الموعد'); }

        function openAppointmentModal(dateStr, action) {
            document.getElementById('appointmentModalTitle').innerText = action === 'add' ? 'إضافة موعد' : 'تعديل موعد'; document.getElementById('apptDate').value = dateStr;
            const existing = appointments.find(a => a.date === dateStr);
            if (existing && action === 'edit') { document.getElementById('apptTime').value = existing.time; document.getElementById('apptDesc').value = existing.desc; } 
            else { const now = new Date(); document.getElementById('apptTime').value = String(now.getHours()).padStart(2,'0') + ':' + String(now.getMinutes()).padStart(2,'0'); document.getElementById('apptDesc').value = ''; }
            toggleModal('appointmentModal');
        }

        function saveAppointments() { safeLocalStorageSet('quranAppointments', JSON.stringify(appointments)); }
        function saveAppointment() {
            const d = document.getElementById('apptDate').value; const t = document.getElementById('apptTime').value; const desc = document.getElementById('apptDesc').value;
            if(!d || !t || !desc) return showToast('الرجاء إكمال البيانات');
            appointments = appointments.filter(a => a.date !== d); appointments.push({ date: d, time: t, desc: desc, notified: false });
            saveAppointments(); closeModal('appointmentModal'); renderMiniCalendar(navDate); showToast('تم حفظ الموعد');
        }

        function checkAppointments() {
            if (!alarmEnabled) return;
            const now = new Date(); const dateStr = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`; const timeStr = String(now.getHours()).padStart(2,'0') + ':' + String(now.getMinutes()).padStart(2,'0');
            appointments.forEach(a => { if(a.date === dateStr && a.time === timeStr && !a.notified) { a.notified = true; saveAppointments(); triggerAlarm(a); } });
        }

        function triggerAlarm(appt) { 
            activeAlarmDate = appt.date; 
            document.getElementById('alarmDesc').innerText = appt.desc; 
            document.getElementById('alarmTime').innerText = appt.time; 
            openModal('alarmOverlay'); 
            document.getElementById('alarmOverlay').style.opacity = 1; 
            document.getElementById('alarmOverlay').style.visibility = 'visible'; 
            document.getElementById('alarmOverlay').style.pointerEvents = 'auto'; 
            alarmAudio.play().catch(e=>console.log('Audio error', e)); 
            if (window.electronAPI) window.electronAPI.sendNotification('تذكير بموعد', `${appt.desc} في ${appt.time}`);
        }
        function closeAlarm(action) {
            alarmAudio.pause(); alarmAudio.currentTime = 0; document.getElementById('alarmOverlay').classList.remove('open'); document.getElementById('alarmOverlay').setAttribute('aria-hidden', 'true'); restoreFocusForModal('alarmOverlay'); document.getElementById('alarmOverlay').style.opacity = 0; document.getElementById('alarmOverlay').style.visibility = 'hidden'; document.getElementById('alarmOverlay').style.pointerEvents = 'none';
            if(action === 'snooze') { const appt = appointments.find(a => a.date === activeAlarmDate); if(appt) { const [h,m] = appt.time.split(':').map(Number); let snoozeDate = new Date(); snoozeDate.setHours(h, m + 10, 0, 0); appt.time = String(snoozeDate.getHours()).padStart(2,'0') + ':' + String(snoozeDate.getMinutes()).padStart(2,'0'); appt.notified = false; saveAppointments(); showToast('تم تأجيل الموعد لمدة 10 دقائق'); } } 
            else if (action === 'done') { showToast('تم إنهاء الموعد'); } else if (action === 'cancel') { showToast('تم إغلاق التنبيه'); }
        }

        let quranVersesCache = {};
        function initEventsList() { document.getElementById('eventsList').innerHTML = eventsData.map((ev, i) => ` <div class="event-item" id="event-item-${ev.key}" onclick="selectEvent('${ev.key}')" data-event="${ev.key}"> <div class="event-icon"><i class="fas fa-star-and-crescent"></i></div> <div class="event-info"><div class="event-title">${ev.title}</div><div class="event-date">${ev.hijriDay} ${getHijriMonthName(ev.hijriMonth)}</div></div> </div>`).join(''); }
        function getHijriMonthName(m) { return ['محرم','صفر','ربيع الأول','ربيع الآخر','جمادى الأولى','جمادى الآخرة','رجب','شعبان','رمضان','شوال','ذو القعدة','ذو الحجة'][m-1]||''; }
        function selectEvent(k) { const ev = eventsData.find(e => e.key === k); if(!ev) return; document.querySelectorAll('.event-item').forEach(i=>i.classList.remove('active')); document.querySelector(`[data-event="${k}"]`)?.classList.add('active'); document.getElementById('eventsList').style.display='none'; document.getElementById('eventVersesPanel').style.display='block'; loadEventVerses(ev); }
        async function loadEventVerses(ev) { 
            const content = []; 
            for (const v of ev.verses) { 
                const k = `${v.s}:${v.a}`; let txt = quranVersesCache[k]; 
                if (!txt) { 
                    try { 
                        if (window.QuranAllData) {
                            const surah = window.QuranAllData.find(s => s.number === v.s);
                            const ayah = surah ? surah.ayahs.find(a => a.numberInSurah === v.a) : null;
                            txt = ayah ? ayah.text : '...';
                        } else {
                            const r=await fetch(`https://api.alquran.cloud/v1/ayah/${v.s}:${v.a}/${QURAN_TEXT_EDITION}`); 
                            const d=await r.json(); 
                            txt=d.data.text || '...'; 
                        }
                        quranVersesCache[k]=txt; 
                    } catch(e){ txt='تعذر التحميل'; } 
                } 
                content.push({s:v.s, a:v.a, n:surahDataList.find(x=>x.i===v.s)?.n||'', t:txt, d:v.desc}); 
            } 
            document.getElementById('eventVersesContent').innerHTML = ` <div style="font-family:'Mirza',cursive; color:var(--primary); font-size:1.1rem; margin-bottom:10px; text-align:center; border-bottom:2px groove var(--border); padding-bottom:5px;"><i class="fas fa-mosque"></i> ${ev.title}</div> <div style="font-size:0.9rem;color:var(--text-light);margin-bottom:15px;text-align:center;">${ev.details}</div> ${content.map(v=>`<div style="background:var(--bg-paper); border:1px solid rgba(255,255,255,0.2); box-shadow:var(--button-shadow); border-radius:8px; padding:10px; margin-bottom:8px; cursor:pointer; text-align:center;" onclick="jumpToAyah(${v.s},${v.a})"><div style="font-family:'Mirza',cursive; font-weight:bold; color:var(--primary); font-size:0.9rem; margin-bottom:4px;">سورة ${v.n} - الآية ${v.a}</div><div style="font-family:'Amiri';font-size:1.1rem;margin-top:5px;">${v.t}</div></div>`).join('')}`; 
        }
        function showEventsList() { document.getElementById('eventsList').style.display='flex'; document.getElementById('eventVersesPanel').style.display='none'; document.querySelectorAll('.event-item').forEach(i=>i.classList.remove('active')); }

        function updateDates() { 
            const now = new Date(); 
            document.getElementById('hijriDateText').innerText = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', {day:'numeric', month:'long'}).format(now); 
            document.getElementById('hijriDateNum').innerText = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', {year:'numeric'}).format(now); 
            document.getElementById('gregDateText').innerText = now.toLocaleDateString('ar-SA-u-ca-gregory', {day:'numeric', month:'long'}); 
            document.getElementById('gregDateNum').innerText = now.toLocaleDateString('ar-SA-u-ca-gregory', {year:'numeric'}); 
            renderMiniCalendar(navDate); 
        }
        function getHijriPartsFromGreg(date) { const f = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', {day: 'numeric', month: 'numeric', year: 'numeric'}); const parts = f.formatToParts(date); return { d: parseInt(parts.find(p => p.type === 'day').value), m: parseInt(parts.find(p => p.type === 'month').value), y: parseInt(parts.find(p => p.type === 'year').value) }; }
        function highlightCalendarEvent(key) { if(key) document.getElementById(`event-item-${key}`)?.classList.add('glowing'); }
        function removeCalendarEventHighlight(key) { if(key) document.getElementById(`event-item-${key}`)?.classList.remove('glowing'); }
        
        function renderMiniCalendar(ref) { 
            const body = document.getElementById('calDaysBody'); if(!body) return; let htmlStr = ''; const isGreg = calMode === 'gregorian'; const today = new Date(); today.setHours(0,0,0,0); 
            if (isGreg) { document.getElementById('calMonth').innerText = ref.toLocaleDateString('ar-SA',{month:'long'}); document.getElementById('calYear').innerText = " " + ref.getFullYear(); } else { document.getElementById('calMonth').innerText = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura',{month:'long'}).format(ref); document.getElementById('calYear').innerText = " " + new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura',{year:'numeric'}).format(ref); } 
            const y = ref.getFullYear(), m = ref.getMonth(); const firstDay = (new Date(y, m, 1).getDay() + 1) % 7; const daysInMonth = new Date(y, m + 1, 0).getDate(); 
            for(let i=0; i<firstDay; i++) htmlStr += '<div></div>'; 
            
            for(let d=1; d<=daysInMonth; d++) { 
                const cellDate = new Date(y,m,d); const isT = cellDate.getTime() === today.getTime(); const hijriObj = getHijriPartsFromGreg(cellDate); const displayNum = isGreg ? d : hijriObj.d; const ev = eventsData.find(e => e.hijriMonth === hijriObj.m && e.hijriDay === hijriObj.d); 
                let extraClass = ev ? 'cal-day-event' : 'cal-day-normal'; 
                
                const dateStr = `${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
                let hasAppt = appointments.some(a => a.date === dateStr);
                let apptHtml = hasAppt ? `<div class="appt-dot"></div>` : '';
                
                let hoverAttrs = ev ? `onmouseover="highlightCalendarEvent('${ev.key}')" onmouseout="removeCalendarEventHighlight('${ev.key}')" onclick="selectEvent('${ev.key}')"` : ''; 
                
                htmlStr += `<div class="cal-day ${isT?'today':''} ${extraClass}" ${hoverAttrs}
                    data-date="${dateStr}"
                    oncontextmenu="showCalContextMenu(event, '${dateStr}')"
                    onmousedown="startCalLongPress(event, '${dateStr}')"
                    ontouchstart="startCalLongPress(event, '${dateStr}')"
                    onmouseup="cancelCalLongPress()"
                    onmouseleave="cancelCalLongPress()"
                    ontouchend="cancelCalLongPress()"
                    ontouchcancel="cancelCalLongPress()"
                >${displayNum}${apptHtml}</div>`; 
            } 
            body.innerHTML = htmlStr; 
        }

        function changeCalMonth(d) { navDate.setMonth(navDate.getMonth()+d); renderMiniCalendar(navDate); }
        function toggleCalMode() { calMode = calMode==='gregorian'?'hijri':'gregorian'; document.getElementById('calTypeBtn').innerText=calMode==='gregorian'?'ميلادي':'هجري'; renderMiniCalendar(navDate); }
        function toArabicDigits(str) { const id = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩']; return str.toString().replace(/[0-9]/g, function(w){ return id[+w] }); }

        async function fetchPrayerTimes() { 
            try { const r = await fetch(`https://api.aladhan.com/v1/timingsByCity?city=${selectedCity.id}&country=${selectedCity.country}&method=4`); const d = await r.json(); 
                if(d.code===200) { currentDayPrayers = d.data.timings; renderPrayerTimes(d.data.timings); }
            } catch(e) { console.error(e); } 
        }

        function convertTo12Hour(time24) { let [h, m] = time24.split(':').map(Number); const ampm = h >= 12 ? 'م' : 'ص'; h = h % 12 || 12; let formattedTime = `${h}:${m.toString().padStart(2, '0')}`; return toArabicDigits(formattedTime) + ' ' + ampm; }

        function startPrayerCountdown(nextPrayerTimeStr) { 
            if(prayerCountdownInterval) clearInterval(prayerCountdownInterval); const [h, m] = nextPrayerTimeStr.split(':').map(Number); 
            prayerCountdownInterval = setInterval(() => { 
                const now = new Date(); let target = new Date(); target.setHours(h, m, 0, 0); if (target < now) target.setDate(target.getDate() + 1); 
                const diff = target - now; if (diff <= 0) { clearInterval(prayerCountdownInterval); fetchPrayerTimes(); return; } 
                const hh = Math.floor(diff / (1000 * 60 * 60)); const mm = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)); const ss = Math.floor((diff % (1000 * 60)) / 1000); 
                const el = document.getElementById('prayer-countdown'); if(el) el.innerText = toArabicDigits(`-${hh.toString().padStart(2,'0')}:${mm.toString().padStart(2,'0')}:${ss.toString().padStart(2,'0')}`); 
            }, 1000); 
        }

        function renderPrayerTimes(t) { 
            const ps=[{k:'Fajr',n:'الفجر'},{k:'Sunrise',n:'الشروق'},{k:'Dhuhr',n:'الظهر'},{k:'Asr',n:'العصر'},{k:'Maghrib',n:'المغرب'},{k:'Isha',n:'العشاء'}]; 
            const now=new Date(), cm=now.getHours()*60+now.getMinutes(); 
            let ci=-1; ps.forEach((p,i)=>{ const [h,m]=t[p.k].split(':'); if(cm>=h*60+parseInt(m)) ci=i; }); 
            const ni=(ci+1)%ps.length; startPrayerCountdown(t[ps[ni].k]); 
            
            document.getElementById('prayerTimesList').innerHTML=ps.map((p,i)=>{ 
                let c=''; if(i===ci) c='current'; else if(i===ni) c='next'; else if(ci !== -1 && i < ci) c='past';
                let middle = i === ni ? `<span id="prayer-countdown" style="font-size:0.85rem; color:var(--text-main); font-weight:bold; background:var(--bg-body); box-shadow:var(--inset-shadow); padding:3px 10px; border-radius:12px; font-family:'Tajawal',sans-serif; display:inline-block; border:1px solid rgba(255,255,255,0.2);"></span>` : `<span></span>`; 
                let timeStyle = `font-family:'Tajawal',sans-serif; font-size: 0.85rem; font-weight:bold; white-space:nowrap;`; 
                if (i === ci || i === ni) timeStyle += ` text-shadow:1px 1px 1px var(--shadow-light);`; 
                return `<div class="prayer-item ${c}"><span style="flex:1; text-align:right; font-weight:bold;">${p.n}</span><div style="flex:1; text-align:center;">${middle}</div><span style="flex:1; text-align:left; direction:ltr; ${timeStyle}">${convertTo12Hour(t[p.k])}</span></div>`; 
            }).join(''); 
        }

        function checkAdhanAndIqama() {
            if (!prayerAlertsEnabled || !currentDayPrayers) return;
            const now = new Date();
            const currentTimeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
            const ps = {Fajr:'الفجر', Dhuhr:'الظهر', Asr:'العصر', Maghrib:'المغرب', Isha:'العشاء'};

            for (let key in ps) {
                let pt = currentDayPrayers[key];
                if (!pt) continue;
                let [ph, pm] = pt.split(':').map(Number);
                
                let adhanTimeStr = `${ph.toString().padStart(2, '0')}:${pm.toString().padStart(2, '0')}`;
                if (currentTimeStr === adhanTimeStr && lastAdhanTriggered !== `${currentTimeStr}-${key}-adhan`) {
                    lastAdhanTriggered = `${currentTimeStr}-${key}-adhan`;
                    showAdhan(key, ps[key]);
                }
            }
        }

        let adhanCountdownInterval = null;
        function showAdhan(key, name) {
            let isFajr = key === 'Fajr';
            let adhanText = `اللَّهُ أَكْبَرُ - اللَّهُ أَكْبَرُ<br>اللَّهُ أَكْبَرُ - اللَّهُ أَكْبَرُ<br>أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ - أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ<br>أَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ - أَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ<br>حَيَّ عَلَى الصَّلَاةِ - حَيَّ عَلَى الصَّلَاةِ<br>حَيَّ عَلَى الْفَلَاحِ - حَيَّ عَلَى الْفَلَاحِ<br>${isFajr ? '<span style="color:#d32f2f;">الصَّلَاةُ خَيْرٌ مِنَ النَّوْمِ - الصَّلَاةُ خَيْرٌ مِنَ النَّوْمِ</span><br>' : ''}اللَّهُ أَكْبَرُ - اللَّهُ أَكْبَرُ<br>لَا إِلَهَ إِلَّا اللَّهُ`;
            document.getElementById('adhanModalTitle').innerText = `حَانَ الآن مَوْعِدُ أَذَانِ ${name}`;
            document.getElementById('adhanModalBody').innerHTML = adhanText + `<div id="adhanTimerDisplay" style="margin-top:20px; font-size:1.2rem; color:var(--primary); font-weight:bold;"></div>`;
            
            const shouldPlayAudio = !isPlaying; // لا يشغل الصوت إذا كان البرنامج يقرأ حالياً
            if (shouldPlayAudio) {
                adhanAudio.src = adhanUrl;
                adhanAudio.volume = audio.volume;
                adhanAudio.play().catch(e => console.log("Adhan audio play blocked:", e));
            } else {
                showToast('حان موعد الأذان (تم كتم الصوت لوجود تلاوة تعمل)');
            }

            openModal('adhanModal'); 
            if (window.electronAPI) window.electronAPI.sendNotification('تنبيه الصلاة', `حان الآن موعد أذان ${name}`);            
            
            // بدء العد التنازلي للإقامة بعد الأذان
            adhanAudio.onended = () => {
                startIqamaCountdown(key, name);
            };
            // في حال عدم تشغيل الصوت أو إغلاقه، نبدأ العد التنازلي للإقامة بعد 4 دقائق افتراضياً (طول الأذان تقريباً)
            if (!shouldPlayAudio) {
                setTimeout(() => startIqamaCountdown(key, name), 240000);
            }
        }

        function startIqamaCountdown(key, name) {
            let minutes = (key === 'Fajr') ? 20 : 10;
            let seconds = minutes * 60;
            const display = document.getElementById('adhanTimerDisplay');
            
            if (adhanCountdownInterval) clearInterval(adhanCountdownInterval);
            
            adhanCountdownInterval = setInterval(() => {
                let m = Math.floor(seconds / 60);
                let s = seconds % 60;
                display.innerHTML = `<i class="fas fa-hourglass-start"></i> باقي على الإقامة: ${toArabicDigits(m)}:${toArabicDigits(s.toString().padStart(2,'0'))}`;
                
                if (seconds <= 0) {
                    clearInterval(adhanCountdownInterval);
                    display.innerHTML = `<span style="color:#d32f2f;"><i class="fas fa-bell"></i> حَانَ الآن وَقْتُ الإِقَامَةِ</span>`;
                    if (window.electronAPI) window.electronAPI.sendNotification('تنبيه الإقامة', `حان الآن موعد إقامة صلاة ${name}`);
                    // تشغيل صوت تنبيه بسيط للإقامة
                    const iqamaAudio = new Audio('https://www.soundjay.com/buttons/beep-01a.mp3');
                    iqamaAudio.play().catch(e=>console.log(e));
                }
                seconds--;
            }, 1000);
        }

        function stopAdhanAudio() {
            if (adhanAudio) {
                adhanAudio.pause();
                adhanAudio.currentTime = 0;
            }
        }

        function showIqama(key, name) {
            let iqamaText = `اللَّهُ أَكْبَرُ - اللَّهُ أَكْبَرُ<br>أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ - أَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ<br>حَيَّ عَلَى الصَّلَاةِ - حَيَّ عَلَى الْفَلَاحِ<br><span style="color:#388e3c; font-weight:bold;">قَدْ قَامَتِ الصَّلَاةُ - قَدْ قَامَتِ الصَّلَاةُ</span><br>اللَّهُ أَكْبَرُ - اللَّهُ أَكْبَرُ<br>لَا إِلَهَ إِلَّا اللَّهُ`;
            document.getElementById('adhanModalTitle').innerText = `إِقَامَةُ صَلَاةِ ${name}`;
            document.getElementById('adhanModalBody').innerHTML = iqamaText;
            
            if (adhanCountdownInterval) clearInterval(adhanCountdownInterval);
            
            adhanAudio.src = iqamaUrl;
            adhanAudio.volume = audio.volume;
            adhanAudio.play().catch(e => console.log("Iqama audio play blocked:", e));

            // الإقامة تظل مفتوحة حتى يغلقها المستخدم أو ينتهي الصوت
            adhanAudio.onended = () => {
                // يمكن تركها مفتوحة أو إغلاقها بعد ثوانٍ
            };
        }

        function stopAdhanAudio() {
            if (adhanAudio) {
                adhanAudio.pause();
                adhanAudio.currentTime = 0;
                adhanAudio.src = "";
            }
        }

        async function jumpToAyah(s, a) { closeAllModals(); closeAllSidebars(); if(currentSurahId !== s) await loadSurah(s); setTimeout(() => { let span = document.getElementById(`ayah-${a}`); if(span) { span.scrollIntoView({behavior:"smooth", block:"center"}); span.classList.add('highlighted'); setTimeout(()=>span.classList.remove('highlighted'),3000); } }, 500); }

        function updateNavNames(id) { 
            const data = surahDataList.find(s => s.i === id);
            if (data && document.getElementById('headerSurahInfo')) {
                document.getElementById('headerSurahInfo').innerText = `سورة ${data.n}`;
            }

            const prevId = id - 1; const nextId = id + 1; 
            const prevNameEl = document.getElementById('prevSurahName'); const nextNameEl = document.getElementById('nextSurahName'); 
            const prevBtn = document.getElementById('prevSurahBtn'); const nextBtn = document.getElementById('nextSurahBtn');
            
            if (prevId >= 1) { prevNameEl.innerText = surahDataList.find(s => s.i === prevId).n; prevNameEl.style.opacity = "1"; prevBtn.disabled = false; } 
            else { prevNameEl.innerText = ""; prevNameEl.style.opacity = "0"; prevBtn.disabled = true; } 
            
            if (nextId <= 114) { nextNameEl.innerText = surahDataList.find(s => s.i === nextId).n; nextNameEl.style.opacity = "1"; nextBtn.disabled = false; } 
            else { nextNameEl.innerText = ""; nextNameEl.style.opacity = "0"; nextBtn.disabled = true; } 
        }

        function goToPinned() { let pSurah = parseInt(localStorage.getItem('pinnedSurah')); let pAyah = parseInt(localStorage.getItem('pinnedAyah')); if (pSurah && pAyah) { jumpToAyah(pSurah, pAyah); } else { showToast('لا توجد سورة أو آية مثبتة حالياً'); } }

        function toggleAyahPin(ayahNum, event) {
            if(event) event.stopPropagation();
            let pSurah = parseInt(localStorage.getItem('pinnedSurah'));
            let pAyah = parseInt(localStorage.getItem('pinnedAyah'));
            
            if (pSurah === currentSurahId && pAyah === ayahNum) {
                localStorage.removeItem('pinnedSurah');
                localStorage.removeItem('pinnedAyah');
                document.getElementById(`ayah-sym-${ayahNum}`).classList.remove('is-pinned');
                showToast('تم إلغاء التثبيت');
            } else {
                localStorage.setItem('pinnedSurah', currentSurahId);
                localStorage.setItem('pinnedAyah', ayahNum);
                document.querySelectorAll('.ayah-symbol.is-pinned').forEach(el => el.classList.remove('is-pinned'));
                let sym = document.getElementById(`ayah-sym-${ayahNum}`);
                if(sym) sym.classList.add('is-pinned');
                showToast('تم تثبيت السورة والآية للرجوع إليها لاحقاً');
            }
        }

        async function clearOfflineData() {
            showStyledConfirm(
                'تأكيد مسح البيانات',
                'هل أنت متأكد من مسح البيانات المخزنة؟ سيؤدي ذلك لحذف السور والتفاسير المحملة للعمل بدون إنترنت.',
                async () => {
                    await clearCachedSurahs();
                    await clearCachedExplanations();
                    showToast('تم مسح البيانات المخزنة بنجاح.');
                },
                'fa-trash-alt'
            );
        }

        function updateOfflineStatus() {
            const isOfflineLoaded = true; // تم دمج البيانات محلياً
            const isTafsirLoaded = true;
            const statusEl = document.getElementById('appMenuOfflineStatus');
            
            if (statusEl) {
                statusEl.classList.remove('offline');
                statusEl.querySelector('span').innerText = 'يعمل بدون إنترنت (كامل ومدمج)';
                statusEl.querySelector('i').className = 'fas fa-check-double';
                statusEl.style.color = 'var(--secondary)';
            }
        }

        async function loadAllSurahs() {
            if (localStorage.getItem('quranOfflineLoaded')) {
                console.log('القرآن محمل مسبقاً في التخزين المؤقت');
                return;
            }
            
            console.log('بدء تحميل القرآن كاملاً للتخزين المؤقت...');
            const progressDiv = document.createElement('div');
            progressDiv.id = 'offline-progress';
            progressDiv.innerHTML = '<div class="loading-center"><i class="fas fa-download fa-3x"></i><h3>تحميل القرآن للعمل دون اتصال...</h3><div class="progress-bar"><div class="progress-fill" id="progress-fill"></div></div><p id="progress-text">جاري التحضير...</p></div>';
            progressDiv.style.cssText = 'position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.8); z-index:9999; display:flex; align-items:center; justify-content:center;';
            document.body.appendChild(progressDiv);
            
            const progressFill = document.getElementById('progress-fill');
            const progressText = document.getElementById('progress-text');
            
            try {
                for (let i = 1; i <= 114; i++) {
                    const res = await fetch(`https://api.alquran.cloud/v1/surah/${i}/${QURAN_TEXT_EDITION}`);
                    const json = await res.json();
                    
                    if (json.code === 200 && json.data && json.data.ayahs) {
                        const surahMeta = surahDataList.find(s => s.i === i);
                        const surahData = {
                            number: i,
                            name: surahMeta.n,
                            ayahs: json.data.ayahs.map((v) => {
                                let txt = v.text;
                                let numInSurah = v.numberInSurah;
                                if (i !== 1 && numInSurah === 1) {
                                    txt = stripBasmalaPrefix(txt);
                                }
                                return { numberInSurah: numInSurah, text: txt, juz: v.juz, hizbQuarter: v.hizbQuarter };
                            })
                        };

                        await setCachedSurah(i, surahData);
                        
                        const progress = Math.round((i / 114) * 100);
                        progressFill.style.width = `${progress}%`;
                        progressText.textContent = `تم تحميل ${i} من 114 سورة (${progress}%)`;
                    }
                    
                    await new Promise(resolve => setTimeout(resolve, 100));
                }

                safeLocalStorageSet('quranOfflineLoaded', 'true');
                progressText.textContent = 'تم تحميل القرآن بنجاح! يمكنك الآن العمل دون اتصال.';
                setTimeout(() => {
                    document.body.removeChild(progressDiv);
                    updateOfflineStatus();
                }, 2000);
                
            } catch (error) {
                console.error('خطأ في تحميل القرآن:', error);
                progressText.textContent = 'حدث خطأ في التحميل. تحقق من الاتصال وحاول مرة أخرى.';
                setTimeout(() => {
                    document.body.removeChild(progressDiv);
                }, 3000);
            }
        }

        async function loadSurah(id) {
            closeAllModals();
            return new Promise(async (resolve, reject) => {
                stopAudio(); currentAyahAudio = 0; currentSurahId = id; currentSurahMeta = surahDataList.find(s => s.i === id);
                document.getElementById('quranContent').innerHTML = '<div class="loading-center"><i class="fas fa-hourglass-half fa-3x hourglass-anim"></i><h3 class="engraved-text" style="margin-top:20px; font-family:\'Mirza\',cursive; font-size:1.5rem;">جاري التحميل...</h3></div>';
                updateNavNames(id);

                // استخدام البيانات المحلية المدمجة كأولوية قصوى
                if (window.QuranAllData) {
                    const localSurah = window.QuranAllData.find(s => s.number === id);
                    if (localSurah) {
                        currentSurahData = {
                            number: id,
                            name: currentSurahMeta.n,
                            ayahs: localSurah.ayahs.map((v) => {
                                let txt = v.text;
                                if (id !== 1 && v.numberInSurah === 1) {
                                    txt = stripBasmalaPrefix(txt);
                                }
                                return { numberInSurah: v.numberInSurah, text: txt, juz: v.juz, hizbQuarter: v.hizbQuarter };
                            })
                        };
                        renderSurah(currentSurahData);
                        if (isExpandedView) { renderExSurahList(); renderExAyahList(id); }
                        resolve();
                        return;
                    }
                }

                const cachedSurah = await getCachedSurah(id);
                if (cachedSurah) {
                    currentSurahData = cachedSurah;
                    renderSurah(currentSurahData);
                    if (isExpandedView) { renderExSurahList(); renderExAyahList(id); }
                    resolve();
                    return;
                }

                try {
                    const res = await fetch(`https://api.alquran.cloud/v1/surah/${id}/${QURAN_TEXT_EDITION}`); 
                    const json = await res.json();
                    if(json.code === 200 && json.data && json.data.ayahs) { 
                        const data = json.data;
                        currentSurahData = { 
                            number: id, 
                            name: currentSurahMeta.n, 
                            ayahs: data.ayahs.map((v) => { 
                                let txt = v.text; 
                                let numInSurah = v.numberInSurah; 
                                if (id !== 1 && numInSurah === 1) { 
                                    txt = stripBasmalaPrefix(txt); 
                                } 
                                return { numberInSurah: numInSurah, text: txt, juz: v.juz, hizbQuarter: v.hizbQuarter }; 
                            }) 
                        }; 

                        setCachedSurah(id, currentSurahData);
                        
                        renderSurah(currentSurahData); 
                        if (isExpandedView) { renderExSurahList(); renderExAyahList(id); }
                        resolve();
                    } else reject();
                } catch (e) { 
                    document.getElementById('quranContent').innerHTML = '<div style="color:red; text-align:center; padding:30px;">تعذر التحميل. تحقق من الاتصال أو قم بتحميل القرآن مسبقاً للعمل دون اتصال.</div>'; 
                    reject(); 
                }
            });
        }

        let ayahPressTimer;
        let isAyahLongPress = false;
        let touchMoved = false;

        function startAyahPress(e, ayahNum) {
            if(e.button === 2) return; 
            isAyahLongPress = false;
            touchMoved = false;
            ayahPressTimer = setTimeout(() => {
                if(touchMoved) return;
                isAyahLongPress = true;
                const span = document.getElementById(`ayah-${ayahNum}`);
                if (span) {
                    if (!isMemorizationMode) {
                        toggleHighlight(span, true); // تعليم تراكمي عند الضغط المطول
                    }
                }
            }, 600);
        }

        function endAyahPress(e, ayahNum) {
            if(e.button === 2) return;
            clearTimeout(ayahPressTimer);
            if (!isAyahLongPress && !touchMoved) {
                handleAyahClick(ayahNum); 
            }
        }

        function cancelAyahPress() {
            clearTimeout(ayahPressTimer);
            touchMoved = true;
        }

        // تحسين أداء التمرير للسور الطويلة
        let scrollTimeout;
        let isIndicatorUpdatePending = false;
        const quranScroll = document.getElementById('quranView');
        if (quranScroll) {
            quranScroll.addEventListener('scroll', () => {
                if (!document.body.classList.contains('is-scrolling')) {
                    document.body.classList.add('is-scrolling');
                }
                if (!isIndicatorUpdatePending) {
                    isIndicatorUpdatePending = true;
                    window.requestAnimationFrame(() => {
                        updateFixedMarginIndicators();
                        isIndicatorUpdatePending = false;
                    });
                }
                clearTimeout(scrollTimeout);
                scrollTimeout = setTimeout(() => {
                    document.body.classList.remove('is-scrolling');
                }, 150);
            }, { passive: true });
        }

        let lastFixedIndicatorText = { juz: null, hizb: null };

        function scheduleFixedMarginIndicatorsUpdate() {
            if (!isIndicatorUpdatePending) {
                isIndicatorUpdatePending = true;
                window.requestAnimationFrame(() => {
                    updateFixedMarginIndicators();
                    isIndicatorUpdatePending = false;
                });
            }
        }

        function updateFixedMarginIndicators() {
            const qView = document.getElementById('quranView');
            if (!qView) return;
            const juzEl = document.getElementById('fixedJuzIndicator');
            const hizbEl = document.getElementById('fixedHizbIndicator');
            if (!juzEl || !hizbEl) return;

            const viewRect = qView.getBoundingClientRect();
            if (viewRect.width <= 0 || viewRect.height <= 0) return;

            const thresholdY = viewRect.top + Math.min(80, viewRect.height * 0.2);
            const spans = document.querySelectorAll('#quranContent .ayah-span');
            if (!spans.length) return;

            let target = null;
            let low = 0;
            let high = spans.length - 1;

            while (low <= high) {
                const mid = Math.floor((low + high) / 2);
                const r = spans[mid].getBoundingClientRect();
                
                if (r.bottom >= thresholdY && r.top <= thresholdY) {
                    target = spans[mid];
                    break;
                }
                
                if (r.bottom < thresholdY) {
                    low = mid + 1;
                } else {
                    target = spans[mid];
                    high = mid - 1;
                }
            }
            if (!target) target = spans[spans.length - 1];

            const juz = target.getAttribute('data-juz');
            const hizb = target.getAttribute('data-hizb');
            
            if (juz && lastFixedIndicatorText.juz !== juz) {
                lastFixedIndicatorText.juz = juz;
                juzEl.textContent = 'جزء ' + toArabicDigits(parseInt(juz, 10));
            }
            if (hizb && lastFixedIndicatorText.hizb !== hizb) {
                lastFixedIndicatorText.hizb = hizb;
                hizbEl.textContent = 'حزب ' + toArabicDigits(parseInt(hizb, 10));
            }
        }

        function renderSurah(data) {
            // رأس السورة
            const headerHtml = ` <div class="surah-title-container" onclick="toggleIndexModal()" title="الفهرس"> 
                <span class="surah-type">${currentSurahMeta.t === 'M' ? 'مكية' : 'مدنية'}</span> 
                <span class="surah-name-main" style="margin:0 15px;">${data.name}</span> 
                <span class="surah-verse-count">${toArabicDigits(currentSurahMeta.v)} آية</span> 
            </div> `;
            const basmalaHtml = (data.number !== 1 && data.number !== 9) ? `<div class="basmala"><span class="basmala-text" onclick="cycleFont()" title="تغيير الخط">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</span></div>` : '';
            const firstAyah = data.ayahs && data.ayahs.length ? data.ayahs[0] : null;
            const initialJuz = firstAyah ? firstAyah.juz : 1;
            const initialHizb = firstAyah ? Math.ceil((firstAyah.hizbQuarter || 1) / 4) : 1;
            const containerHtml = `<div class="ayah-container" style="font-size:${currentFontScale}rem; position:relative;">
                <div class="fixed-indicator-wrap fixed-indicator-juz" aria-hidden="true">
                    <div class="floating-margin-marker juz-marker" style="top:0;">
                        <span class="marker-oval" id="fixedJuzIndicator">جزء ${toArabicDigits(initialJuz)}</span>
                    </div>
                </div>
                <div class="fixed-indicator-wrap fixed-indicator-hizb" aria-hidden="true">
                    <div class="floating-margin-marker hizb-marker" style="top:0;">
                        <span class="marker-oval" id="fixedHizbIndicator">حزب ${toArabicDigits(initialHizb)}</span>
                    </div>
                </div>
            </div>`;
            const host = document.getElementById('quranContent');
            host.innerHTML = headerHtml + basmalaHtml + containerHtml;
            const ayahContainer = host.querySelector('.ayah-container');
            const b = bracketsList[currentShapeIndex];
            const BATCH = 40;
            let idx = 0;
            function escapeHtml(s) {
                return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
            }
            function renderBatch() {
                const ayahs = data.ayahs;
                const end = Math.min(idx + BATCH, ayahs.length);
                let chunk = '';
                for (let i = idx; i < end; i++) {
                    const ayah = ayahs[i];
                    const hizbId = Math.ceil((ayah.hizbQuarter || 1) / 4);
                    let ayahText = ayah.text || '';
                    if (data.number !== 1 && data.number !== 9 && ayah.numberInSurah === 1) {
                        ayahText = stripBasmalaPrefix(ayahText).replace(/^[\s\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u200B-\u200F\uFEFF]+/, '');
                    }
                    const isCurrentPlaying = currentAyahAudio === ayah.numberInSurah && isPlaying;
                    const playIconClass = isCurrentPlaying ? 'fa-stop' : 'fa-play';
                    const hasNote = notes.some(n => n.surah === data.number && n.ayah === ayah.numberInSurah); 
                    const hasBookmark = bookmarks.some(bk => bk.surah === data.number && bk.ayah === ayah.numberInSurah);
                    const isPinnedAyah = (localStorage.getItem('pinnedSurah') == data.number && localStorage.getItem('pinnedAyah') == ayah.numberInSurah);
                    const numDigits = String(ayah.numberInSurah).length;
                    const digitClass = numDigits === 1 ? 'd1' : (numDigits === 2 ? 'd2' : 'd3');
                    chunk += `<span class="ayah-group"><span class="ayah-span ${isCurrentPlaying ? 'playing' : ''} ${hasNote ? 'has-note' : ''} ${hasBookmark ? 'has-bookmark' : ''}" id="ayah-${ayah.numberInSurah}" data-juz="${ayah.juz}" data-hizb="${hizbId}" onmousedown="startAyahPress(event, ${ayah.numberInSurah})" onmouseup="endAyahPress(event, ${ayah.numberInSurah})" onmouseleave="cancelAyahPress()" ontouchstart="startAyahPress(event, ${ayah.numberInSurah})" ontouchend="endAyahPress(event, ${ayah.numberInSurah})" ontouchcancel="cancelAyahPress()" oncontextmenu="showContextMenu(event, ${ayah.numberInSurah})">${escapeHtml(ayahText)}</span><span class="ayah-symbol ${isCurrentPlaying ? 'playing-symbol' : ''} ${isPinnedAyah ? 'is-pinned' : ''}" id="ayah-sym-${ayah.numberInSurah}"><span class="bracket action-bracket normal right-bracket" onclick="playOrStopAyah(${ayah.numberInSurah})" title="تشغيل الآية">${b.right}</span><span class="action-bracket hover-icon play-icon" onclick="playOrStopAyah(${ayah.numberInSurah})" title="${isCurrentPlaying ? 'إيقاف' : 'تشغيل'}"><i class="fas ${playIconClass}"></i></span><span class="num-text ${digitClass}" onclick="playOrStopAyah(${ayah.numberInSurah})" title="تشغيل الآية">${toArabicDigits(ayah.numberInSurah)}</span><span class="bracket action-bracket normal left-bracket" onclick="toggleAyahPin(${ayah.numberInSurah}, event)" title="تثبيت الآية">${b.left}</span><span class="action-bracket hover-icon pin-icon" onclick="toggleAyahPin(${ayah.numberInSurah}, event)" title="تثبيت الآية"><i class="fas fa-thumbtack"></i></span></span></span>`;
                }
                ayahContainer.insertAdjacentHTML('beforeend', chunk);
                idx = end;
                if (idx < data.ayahs.length) {
                    requestAnimationFrame(renderBatch);
                } else {
                    lastFixedIndicatorText = { juz: String(initialJuz), hizb: String(initialHizb) };
                    scheduleFixedMarginIndicatorsUpdate();
                    const qView = document.getElementById('quranContent');
                    if (qView) qView.scrollTop = 0;
                    if (isMemorizationMode) applyMemorizationMode();
                }
            }
            requestAnimationFrame(renderBatch);
        }

        function toggleExpandView() { 
            isExpandedView = !isExpandedView; 
            document.body.classList.toggle('expanded-view', isExpandedView); 
            const btn = document.querySelector('.expand-view-btn'); 
            btn.classList.toggle('active', isExpandedView); 
            btn.innerHTML = isExpandedView ? '<i class="fas fa-compress-arrows-alt"></i><span class="btn-label">تقليص</span>' : '<i class="fas fa-expand-arrows-alt"></i><span class="btn-label">توسيع</span>'; 
            if (isExpandedView) { closeAllSidebars(); renderExSurahList(); renderExAyahList(currentSurahId); } 
        }

        function renderExSurahList() {
            const list = document.getElementById('exSurahList');
            list.innerHTML = surahDataList.map(s => `<div class="ex-item ${s.i === currentSurahId ? 'active' : ''}" id="ex-surah-${s.i}" onclick="selectExSurah(${s.i})">${s.n}</div>`).join('');
            setTimeout(() => { const activeItem = document.getElementById(`ex-surah-${currentSurahId}`); if (activeItem) { activeItem.scrollIntoView({ behavior: 'smooth', block: 'center' }); } }, 100);
        }

        function selectExSurah(id) { 
            document.querySelectorAll('.ex-surah-list .ex-item').forEach(el => el.classList.remove('active')); 
            document.getElementById(`ex-surah-${id}`).classList.add('active'); 
            renderExAyahList(id); 
            if(currentSurahId !== id) loadSurah(id); 
        }

        function renderExAyahList(surahId) {
            const list = document.getElementById('exAyahList'); const surah = surahDataList.find(s => s.i === surahId); let html = '';
            for(let i=1; i<=surah.v; i++) { html += `<div class="ex-item" onclick="jumpToAyah(${surahId}, ${i})">آية ${toArabicDigits(i)}</div>`; }
            list.innerHTML = html;
        }

        function toggleMemorizationMode() { isMemorizationMode = !isMemorizationMode; document.body.classList.toggle('memorization-mode', isMemorizationMode); document.querySelector('.memorize-view-btn').classList.toggle('active', isMemorizationMode); if (isMemorizationMode) applyMemorizationMode(); }
        function applyMemorizationMode() { document.querySelectorAll('.ayah-span').forEach(el => el.classList.remove('revealed')); }
        function handleAyahClick(ayahNum) { 
            const span = document.getElementById(`ayah-${ayahNum}`); 
            currentAyahAudio = ayahNum; // تحديث موضع القراءة الحالي لضمان حفظه عند الخروج
            if (isMemorizationMode) span.classList.toggle('revealed'); 
            else toggleHighlight(span, false); // تعليم فردي عند الضغط العادي
        }
        
        function toggleHighlight(el, cumulative = false) { 
            if (!cumulative) {
                document.querySelectorAll('.ayah-span.highlighted').forEach(s => { 
                    if(s!==el) s.classList.remove('highlighted'); 
                });
            }
            el.classList.toggle('highlighted'); 
        }
        
        function showContextMenu(e, ayahNum) { 
            e.preventDefault(); 
            currentContextAyah = ayahNum; 
            
            // جلب معلومات الآية الكاملة (السورة، الرقم، الجزء، الحزب)
            const ayah = currentSurahData.ayahs.find(a => a.numberInSurah === ayahNum);
            const juzNum = ayah ? toArabicDigits(ayah.juz) : '...';
            const hizbNum = ayah ? toArabicDigits(Math.ceil(ayah.hizbQuarter / 4)) : '...';
            const surahName = currentSurahMeta.n;
            
            document.getElementById('ayahFullMeta').innerText = `سورة ${surahName} - آية ${toArabicDigits(ayahNum)} - جزء ${juzNum} - حزب ${hizbNum}`;
            
            const highlightedAyahs = document.querySelectorAll('.ayah-span.highlighted');
            const copyLabel = document.getElementById('copyBtnLabel');
            if (highlightedAyahs.length > 1) {
                copyLabel.innerText = `نسخ (${toArabicDigits(highlightedAyahs.length)}) آيات`;
            } else {
                copyLabel.innerText = 'نسخ الآية';
                // إذا لم يكن هناك أي تحديد مسبق، لا نحدد الآية الحالية تلقائياً بناءً على الطلب الجديد
                // لكننا نحتاج لتمييزها بصرياً للمستخدم لمعرفة أي آية يختار خياراتها، لذا سنضيف كلاس مؤقت
                const span = document.getElementById(`ayah-${ayahNum}`);
                if (span && highlightedAyahs.length === 0) {
                    // لا نفعل شيئاً (عدم تحديد الآية تلقائياً إذا لم يوجد تحديد مسبق)
                }
            }
            
            document.getElementById('contextMenuTitle').innerText = 'خيارات الآية'; 
            toggleModal('contextModal'); 
        }
        
        function copyAyahFromContext() { 
            if (!currentContextAyah || !currentSurahData) return; 
            
            const highlightedSpans = document.querySelectorAll('.ayah-span.highlighted');
            let textToCopy = "";
            let count = 0;
            
            if (highlightedSpans.length > 1) {
                // نسخ جميع الآيات المحددة مرتبة
                const ayahNumbers = Array.from(highlightedSpans).map(s => parseInt(s.id.split('-')[1])).sort((a,b) => a-b);
                textToCopy = ayahNumbers.map(num => {
                    const a = currentSurahData.ayahs.find(x => x.numberInSurah === num);
                    return `${a.text} ﴿${toArabicDigits(num)}﴾`;
                }).join(' ');
                count = ayahNumbers.length;
            } else {
                // نسخ الآية الحالية فقط
                const ayah = currentSurahData.ayahs.find(a => a.numberInSurah === currentContextAyah);
                if (ayah) {
                    textToCopy = `${ayah.text} ﴿${toArabicDigits(currentContextAyah)}﴾`;
                    count = 1;
                }
            }
            
            if (textToCopy) {
                navigator.clipboard.writeText(textToCopy); 
                showToast(`تم نسخ ${toArabicDigits(count)} ${count > 1 ? 'آيات' : 'آية'} بنجاح!`); 
            }
            hideContextMenu(); 
        }
        
        function hideContextMenu() { closeModal('contextModal'); }
        function fetchAndShowExplanation(type) {
            if (!currentContextAyah || !currentSurahId) return;
            const edition = type === 'tafsir' ? 'ar.muyassar' : 'ar.jalalayn';
            const title = type === 'tafsir' ? 'التفسير الميسر' : 'تفسير الجلالين (معاني الكلمات)';
            hideContextMenu();
            setTimeout(async () => {
                document.getElementById('tafsirModalTitle').innerText = `${title} - الآية ${toArabicDigits(currentContextAyah)}`;
                document.getElementById('tafsirModalBody').innerHTML = '<div class="loading-center" style="min-height: 200px;"><i class="fas fa-spinner fa-spin fa-2x"></i><br><p style="margin-top:10px;">جاري جلب المعلومات...</p></div>';
                modalOpenBlockUntil = 0;
                openModal('tafsirModal');
                try {
                    let text = '';
                    
                    // محاولة الجلب من البيانات المحلية المحملة في الذاكرة أولاً
                    if (window.QuranAppData && window.QuranAppData.explanations && window.QuranAppData.explanations[edition]) {
                        const localSurahEx = window.QuranAppData.explanations[edition][currentSurahId];
                        if (localSurahEx && localSurahEx[currentContextAyah]) {
                            text = localSurahEx[currentContextAyah];
                        }
                    }
                    
                    // إذا لم توجد محلياً، نبحث في الكاش (IndexedDB)
                    if (!text) {
                        text = await getCachedExplanation(currentSurahId, currentContextAyah, edition);
                    }
                    
                    // كخيار أخير إذا كان هناك إنترنت، نحاول الجلب من الـ API
                    if (!text && navigator.onLine) {
                        const url = `https://api.alquran.cloud/v1/ayah/${currentSurahId}:${currentContextAyah}/${edition}`;
                        try {
                            const r = await fetch(url);
                            const j = await r.json();
                            if (j?.code === 200 && j?.data?.text) {
                                text = j.data.text;
                                await putCachedExplanations([{ key: `${edition}:${currentSurahId}:${currentContextAyah}`, surah: currentSurahId, ayah: currentContextAyah, edition, text }]);
                            }
                        } catch {}
                    }
                    
                    const ayahText = currentSurahData?.ayahs?.find(a => a.numberInSurah === currentContextAyah)?.text || '';
                    const ayahBlock = ayahText
                        ? `<div style="background: var(--bg-body); box-shadow:var(--inset-shadow); padding: 15px; margin-bottom: 20px; border-radius: 8px;"><h4 style="color: var(--primary); font-family: 'Mirza', cursive; margin-bottom: 10px; font-size:1.2rem;">النص القرآني:</h4><p style="font-family: var(--quran-font); font-size: 1.5rem; line-height: 2; color: var(--text-main);">${ayahText}</p></div>`
                        : '';
                    document.getElementById('tafsirModalBody').innerHTML = `${ayahBlock}<div><h4 style="color: var(--primary); font-family: 'Mirza', cursive; margin-bottom: 10px; font-size:1.2rem;">الشرح والتفسير:</h4><p style="font-family: 'Amiri', serif; font-size: 1.3rem; line-height: 2; text-align: justify; color: var(--text-light);">${text || 'غير متوفر حالياً بدون إنترنت.'}</p></div>`;
                } catch (e) {
                    console.error(e);
                    document.getElementById('tafsirModalBody').innerHTML = '<div style="color:#e53935; text-align:center; padding: 20px;">تعذر عرض المحتوى.</div>';
                }
            }, 500);
        }
        
        async function loadAllExplanations() {
            // التحقق مما إذا كانت البيانات محملة بالفعل في الذاكرة من الملفات المحلية
            if (window.QuranAppData && window.QuranAppData.explanations && window.QuranAppData.explanations['ar.muyassar']) {
                showToast('تم تحميل التفسير محلياً بنجاح');
                safeLocalStorageSet('tafsirOfflineLoaded', 'true');
                return;
            }

            if (localStorage.getItem('tafsirOfflineLoaded')) {
                return;
            }
            
            const progressDiv = document.createElement('div');
            progressDiv.id = 'offline-tafsir-progress';
            progressDiv.innerHTML = '<div class="loading-center"><i class="fas fa-download fa-3x"></i><h3>تحميل التفسير والمعاني للعمل دون اتصال...</h3><div class="progress-bar"><div class="progress-fill" id="tafsir-progress-fill"></div></div><p id="tafsir-progress-text">جاري التحضير...</p></div>';
            progressDiv.style.cssText = 'position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.8); z-index:9999; display:flex; align-items:center; justify-content:center;';
            document.body.appendChild(progressDiv);
            
            const progressFill = document.getElementById('tafsir-progress-fill');
            const progressText = document.getElementById('tafsir-progress-text');
            
            try {
                for (let i = 1; i <= 114; i++) {
                    const surahMeta = surahDataList.find(s => s.i === i);
                    progressText.textContent = `جاري تحميل: ${surahMeta?.n || i}`;
                    
                    const [tafsirRes, wordsRes] = await Promise.all([
                        fetch(`https://api.alquran.cloud/v1/surah/${i}/ar.muyassar`),
                        fetch(`https://api.alquran.cloud/v1/surah/${i}/ar.jalalayn`)
                    ]);
                    
                    const [tafsirJson, wordsJson] = await Promise.all([tafsirRes.json(), wordsRes.json()]);
                    
                    const records = [];
                    if (tafsirJson?.code === 200 && tafsirJson?.data?.ayahs) {
                        for (const a of tafsirJson.data.ayahs) {
                            const ayahNum = a.numberInSurah;
                            const key = `ar.muyassar:${i}:${ayahNum}`;
                            records.push({ key, surah: i, ayah: ayahNum, edition: 'ar.muyassar', text: a.text || '' });
                        }
                    }
                    if (wordsJson?.code === 200 && wordsJson?.data?.ayahs) {
                        for (const a of wordsJson.data.ayahs) {
                            const ayahNum = a.numberInSurah;
                            const key = `ar.jalalayn:${i}:${ayahNum}`;
                            records.push({ key, surah: i, ayah: ayahNum, edition: 'ar.jalalayn', text: a.text || '' });
                        }
                    }
                    
                    await putCachedExplanations(records);
                    
                    const progress = Math.round((i / 114) * 100);
                    progressFill.style.width = `${progress}%`;
                    
                    await new Promise(resolve => setTimeout(resolve, 80));
                }
                
                safeLocalStorageSet('tafsirOfflineLoaded', 'true');
                progressText.textContent = 'تم تحميل التفسير والمعاني بنجاح! تعمل الآن بدون إنترنت.';
                setTimeout(() => {
                    document.body.removeChild(progressDiv);
                    updateOfflineStatus();
                }, 2000);
            } catch (error) {
                console.error('خطأ في تحميل التفسير والمعاني:', error);
                progressText.textContent = 'حدث خطأ في التحميل. تحقق من الاتصال وحاول مرة أخرى.';
                setTimeout(() => {
                    document.body.removeChild(progressDiv);
                }, 3000);
            }
        }

        async function importBundledExplanationsFromFile(url, edition) {
            const res = await fetch(url, { cache: 'no-store' });
            if (!res.ok) throw new Error('bundled_fetch_failed');
            const txt = await res.text();
            const lines = txt.split('\n');
            let batch = [];
            for (let i = 0; i < lines.length; i++) {
                const line = lines[i].trim();
                if (!line) continue;
                let obj;
                try {
                    obj = JSON.parse(line);
                } catch {
                    continue;
                }
                const surah = Number(obj.s);
                const ayah = Number(obj.a);
                const text = (obj.t == null) ? '' : String(obj.t);
                if (!Number.isFinite(surah) || !Number.isFinite(ayah)) continue;
                batch.push({ key: `${edition}:${surah}:${ayah}`, surah, ayah, edition, text });
                if (batch.length >= 1200) {
                    await putCachedExplanations(batch);
                    batch = [];
                }
            }
            if (batch.length) await putCachedExplanations(batch);
        }

        async function ensureBundledExplanationsLoaded() {
            if (localStorage.getItem('tafsirOfflineLoaded')) return;
            if (explanationsBundle && explanationsBundle['ar.muyassar'] && explanationsBundle['ar.jalalayn']) {
                safeLocalStorageSet('tafsirOfflineLoaded', 'true');
            }
        }
        
        function downloadTextFile(filename, parts) {
            const blob = new Blob(parts, { type: 'text/plain;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            a.style.display = 'none';
            document.body.appendChild(a);
            a.click();
            setTimeout(() => {
                URL.revokeObjectURL(url);
                a.remove();
            }, 2000);
        }

        async function downloadExplanationsAsFiles() {
            const progressDiv = document.createElement('div');
            progressDiv.id = 'offline-tafsir-progress';
            progressDiv.innerHTML = '<div class="loading-center"><i class="fas fa-download fa-3x"></i><h3>تنزيل التفسير والمعاني كملفات...</h3><div class="progress-bar"><div class="progress-fill" id="tafsir-progress-fill"></div></div><p id="tafsir-progress-text">جاري التحضير...</p></div>';
            progressDiv.style.cssText = 'position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.8); z-index:9999; display:flex; align-items:center; justify-content:center;';
            document.body.appendChild(progressDiv);

            const progressFill = document.getElementById('tafsir-progress-fill');
            const progressText = document.getElementById('tafsir-progress-text');

            const tafsirParts = [];
            const wordsParts = [];
            let tafsirBuf = '';
            let wordsBuf = '';
            const flushIfNeeded = () => {
                if (tafsirBuf.length >= 900000) {
                    tafsirParts.push(tafsirBuf);
                    tafsirBuf = '';
                }
                if (wordsBuf.length >= 900000) {
                    wordsParts.push(wordsBuf);
                    wordsBuf = '';
                }
            };

            try {
                for (let i = 1; i <= 114; i++) {
                    const surahMeta = surahDataList.find(s => s.i === i);
                    progressText.textContent = `جاري تنزيل: ${surahMeta?.n || i}`;

                    const [tafsirRes, wordsRes] = await Promise.all([
                        fetch(`https://api.alquran.cloud/v1/surah/${i}/ar.muyassar`),
                        fetch(`https://api.alquran.cloud/v1/surah/${i}/ar.jalalayn`)
                    ]);

                    const [tafsirJson, wordsJson] = await Promise.all([tafsirRes.json(), wordsRes.json()]);

                    const records = [];
                    if (tafsirJson?.code === 200 && tafsirJson?.data?.ayahs) {
                        for (const a of tafsirJson.data.ayahs) {
                            const ayahNum = a.numberInSurah;
                            const text = a.text || '';
                            records.push({ key: `ar.muyassar:${i}:${ayahNum}`, surah: i, ayah: ayahNum, edition: 'ar.muyassar', text });
                            tafsirBuf += JSON.stringify({ s: i, a: ayahNum, t: text }) + '\n';
                        }
                    }
                    if (wordsJson?.code === 200 && wordsJson?.data?.ayahs) {
                        for (const a of wordsJson.data.ayahs) {
                            const ayahNum = a.numberInSurah;
                            const text = a.text || '';
                            records.push({ key: `ar.jalalayn:${i}:${ayahNum}`, surah: i, ayah: ayahNum, edition: 'ar.jalalayn', text });
                            wordsBuf += JSON.stringify({ s: i, a: ayahNum, t: text }) + '\n';
                        }
                    }

                    await putCachedExplanations(records);
                    flushIfNeeded();

                    const progress = Math.round((i / 114) * 100);
                    progressFill.style.width = `${progress}%`;
                    await new Promise(resolve => setTimeout(resolve, 40));
                }

                if (tafsirBuf) tafsirParts.push(tafsirBuf);
                if (wordsBuf) wordsParts.push(wordsBuf);

                safeLocalStorageSet('tafsirOfflineLoaded', 'true');
                updateOfflineStatus();

                progressText.textContent = 'سيتم الآن تنزيل ملفين. اختر مجلد البرنامج عند حفظهما.';
                await new Promise(resolve => setTimeout(resolve, 600));
                downloadTextFile('tafsir_ar_muyassar.jsonl', tafsirParts);
                downloadTextFile('words_ar_jalalayn.jsonl', wordsParts);

                setTimeout(() => {
                    document.body.removeChild(progressDiv);
                    showToast('تم تنزيل الملفات. احفظهما داخل مجلد البرنامج.');
                }, 1000);
            } catch (error) {
                console.error('خطأ في تنزيل التفسير والمعاني:', error);
                progressText.textContent = 'حدث خطأ أثناء التنزيل. تحقق من الاتصال وحاول مرة أخرى.';
                setTimeout(() => {
                    document.body.removeChild(progressDiv);
                }, 3000);
            }
        }

        async function loadAllExplanationsToFolder() {
            try {
                const canUseFolderApi = window.isSecureContext && ('showDirectoryPicker' in window);
                if (!canUseFolderApi) {
                    throw new Error('folder_api_unavailable');
                }

                const dir = await window.showDirectoryPicker({ mode: 'readwrite' });
                const tafsirHandle = await dir.getFileHandle('tafsir_ar_muyassar.jsonl', { create: true });
                const wordsHandle = await dir.getFileHandle('words_ar_jalalayn.jsonl', { create: true });
                const tafsirWritable = await tafsirHandle.createWritable();
                const wordsWritable = await wordsHandle.createWritable();

                const progressDiv = document.createElement('div');
                progressDiv.id = 'offline-tafsir-progress';
                progressDiv.innerHTML = '<div class="loading-center"><i class="fas fa-folder-open fa-3x"></i><h3>حفظ التفسير والمعاني داخل مجلد البرنامج...</h3><div class="progress-bar"><div class="progress-fill" id="tafsir-progress-fill"></div></div><p id="tafsir-progress-text">جاري التحضير...</p></div>';
                progressDiv.style.cssText = 'position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.8); z-index:9999; display:flex; align-items:center; justify-content:center;';
                document.body.appendChild(progressDiv);

                const progressFill = document.getElementById('tafsir-progress-fill');
                const progressText = document.getElementById('tafsir-progress-text');

                let tafsirBuf = '';
                let wordsBuf = '';
                const flushIfNeeded = async () => {
                    if (tafsirBuf.length >= 900000) {
                        await tafsirWritable.write(tafsirBuf);
                        tafsirBuf = '';
                    }
                    if (wordsBuf.length >= 900000) {
                        await wordsWritable.write(wordsBuf);
                        wordsBuf = '';
                    }
                };

                try {
                    for (let i = 1; i <= 114; i++) {
                        const surahMeta = surahDataList.find(s => s.i === i);
                        progressText.textContent = `جاري حفظ: ${surahMeta?.n || i}`;

                        const [tafsirRes, wordsRes] = await Promise.all([
                            fetch(`https://api.alquran.cloud/v1/surah/${i}/ar.muyassar`),
                            fetch(`https://api.alquran.cloud/v1/surah/${i}/ar.jalalayn`)
                        ]);

                        const [tafsirJson, wordsJson] = await Promise.all([tafsirRes.json(), wordsRes.json()]);

                        const records = [];
                        if (tafsirJson?.code === 200 && tafsirJson?.data?.ayahs) {
                            for (const a of tafsirJson.data.ayahs) {
                                const ayahNum = a.numberInSurah;
                                const text = a.text || '';
                                records.push({ key: `ar.muyassar:${i}:${ayahNum}`, surah: i, ayah: ayahNum, edition: 'ar.muyassar', text });
                                tafsirBuf += JSON.stringify({ s: i, a: ayahNum, t: text }) + '\n';
                            }
                        }
                        if (wordsJson?.code === 200 && wordsJson?.data?.ayahs) {
                            for (const a of wordsJson.data.ayahs) {
                                const ayahNum = a.numberInSurah;
                                const text = a.text || '';
                                records.push({ key: `ar.jalalayn:${i}:${ayahNum}`, surah: i, ayah: ayahNum, edition: 'ar.jalalayn', text });
                                wordsBuf += JSON.stringify({ s: i, a: ayahNum, t: text }) + '\n';
                            }
                        }

                        await putCachedExplanations(records);
                        await flushIfNeeded();

                        const progress = Math.round((i / 114) * 100);
                        progressFill.style.width = `${progress}%`;
                        await new Promise(resolve => setTimeout(resolve, 60));
                    }

                    if (tafsirBuf) await tafsirWritable.write(tafsirBuf);
                    if (wordsBuf) await wordsWritable.write(wordsBuf);
                    await tafsirWritable.close();
                    await wordsWritable.close();

                    safeLocalStorageSet('tafsirOfflineLoaded', 'true');
                    progressText.textContent = 'تم حفظ التفسير والمعاني داخل المجلد بنجاح ويعملان بدون إنترنت.';
                    setTimeout(() => {
                        document.body.removeChild(progressDiv);
                        updateOfflineStatus();
                    }, 2000);
                } catch (error) {
                    console.error('خطأ في حفظ التفسير والمعاني:', error);
                    try { await tafsirWritable.close(); } catch {}
                    try { await wordsWritable.close(); } catch {}
                    progressText.textContent = 'حدث خطأ أثناء الحفظ. تحقق من الاتصال وحاول مرة أخرى.';
                    setTimeout(() => {
                        document.body.removeChild(progressDiv);
                    }, 3000);
                }
            } catch (error) {
                if (error && error.name === 'AbortError') {
                    showToast('تم إلغاء اختيار المجلد.');
                    return;
                }
                showToast('لا يمكن الحفظ مباشرة داخل مجلد من هذا الوضع. سيتم تنزيل ملفين واحفظهما داخل مجلد البرنامج.');
                await downloadExplanationsAsFiles();
            }
        }

        function addNoteFromContext() {
            if (!currentContextAyah) return;
            hideContextMenu();
            setTimeout(() => { modalOpenBlockUntil = 0; openNoteModal(currentContextAyah); }, 500);
        }
        function toggleBookmarkFromContext() { if (!currentContextAyah) return; toggleBookmark(currentSurahId, currentContextAyah); hideContextMenu(); }
        
        let btnPressTimer; let isBtnLongPress = false; const autoBtn = document.getElementById('autoPlayAllBtn');
        if (autoBtn) {
            autoBtn.addEventListener('mousedown', startBtnPress); autoBtn.addEventListener('touchstart', startBtnPress, {passive: false});
            autoBtn.addEventListener('mouseup', endBtnPress); autoBtn.addEventListener('touchend', endBtnPress, {passive: false});
            autoBtn.addEventListener('mouseleave', cancelBtnPress); autoBtn.addEventListener('touchmove', cancelBtnPress, {passive: true}); autoBtn.addEventListener('touchcancel', cancelBtnPress);
        }

        function startBtnPress(e) { 
            if(e.type === 'touchstart') e.preventDefault(); 
            isBtnLongPress = false; 
            btnPressTimer = setTimeout(() => { 
                isBtnLongPress = true; 
                if(isPlaying) stopAudio(); 
                playMode = 'quran_repeat'; 
                document.getElementById('autoPlayAllBtn')?.classList.add('active'); 
                if (currentSurahId !== 1) { loadSurah(1).then(() => playAyah(1)); } else { playAyah(1); } 
            }, 600); 
        }
        function endBtnPress(e) { 
            if(e.type === 'touchend') e.preventDefault(); 
            clearTimeout(btnPressTimer); 
            if (!isBtnLongPress) { 
                if (isPlaying) { 
                    stopAudio(); playMode = 'normal'; document.getElementById('autoPlayAllBtn')?.classList.remove('active'); 
                } else { 
                    playMode = 'surah_repeat'; document.getElementById('autoPlayAllBtn')?.classList.add('active'); playAyah(1); 
                } 
            } 
        }
        function cancelBtnPress(e) { clearTimeout(btnPressTimer); }

        function playOrStopAyah(num) { if(isPlaying && currentAyahAudio === num) stopAudio(); else { playMode='normal'; playAyah(num); } }
        function playAyah(num) {
            currentAyahAudio = num; const s = String(currentSurahId).padStart(3, '0'), a = String(num).padStart(3, '0'); audio.src = `${recitersList[selectedReciterKey].baseUrl}${s}${a}.mp3`;
            isPlaying = true; updatePlayerUI(); audio.play().catch(() => { isPlaying = false; updatePlayerUI(); });
            audio.onended = async () => { 
                if (playMode === 'surah_repeat') { if (currentAyahAudio < currentSurahData.ayahs.length) playAyah(currentAyahAudio + 1); else playAyah(1); } 
                else if (playMode === 'quran_repeat') { if (currentAyahAudio < currentSurahData.ayahs.length) playAyah(currentAyahAudio + 1); else { let nextSurahId = currentSurahId + 1; if (nextSurahId > 114) nextSurahId = 1; await loadSurah(nextSurahId); setTimeout(() => playAyah(1), 1000); } } 
                else { if(repeatMode === 'continue' && currentSurahData && currentAyahAudio < currentSurahData.ayahs.length) playAyah(currentAyahAudio + 1); else if(repeatMode === 'repeat_one') playAyah(currentAyahAudio); else stopAudio(); }
            };
        }
        function stopAudio() { audio.pause(); audio.src = ""; isPlaying = false; updatePlayerUI(); }
        
        function toggleAutoPlayAll() {
            if (playMode === 'surah_repeat' || playMode === 'quran_repeat') {
                playMode = 'normal';
                showToast('تم إيقاف التشغيل التلقائي');
            } else {
                playMode = 'surah_repeat';
                showToast('تم تفعيل تشغيل السورة تلقائياً');
            }
            updatePlayerUI();
        }

        function toggleAudioBarPosition() {
            const bar = document.getElementById('fixedAudioBar');
            const btn = document.getElementById('audioBarPosBtn');
            if(!bar || !btn) return;

            const isTop = bar.classList.toggle('is-top');
            const icon = btn.querySelector('i');
            if (icon) {
                icon.className = isTop ? 'fas fa-chevron-down' : 'fas fa-chevron-up';
            }
            showToast(isTop ? 'تم نقل المشغل للأعلى' : 'تم نقل المشغل للأسفل');
        }

        function togglePlay() { 
            if(isPlaying) {
                stopAudio();
            } else {
                playAyah(currentAyahAudio || 1); 
            }
        }
        
        function updatePlayerUI() { 
            const aBar = document.getElementById('fixedAudioBar');
            const aPlayBtn = document.getElementById('audioBarPlayBtn');
            const aSurahInfo = document.getElementById('audioBarSurahInfo');
            const aReciterName = document.getElementById('audioBarReciterName');
            const aReciterImg = document.getElementById('audioBarReciterImg');
            
            const hPlayBtn = document.getElementById('headerPlayBtn');

            if(isPlaying) {
                if (aBar) aBar.style.display = isAudioBarHidden ? 'flex' : 'none';
                if (aPlayBtn) aPlayBtn.innerHTML = '<i class="fas fa-pause"></i>';
                if (hPlayBtn) hPlayBtn.innerHTML = '<i class="fas fa-pause"></i>';
                
                if (aSurahInfo && currentSurahData) {
                    aSurahInfo.textContent = `${currentSurahData.name} (آية ${currentAyahAudio})`;
                }
                
                if (aReciterName) aReciterName.textContent = recitersList[selectedReciterKey].name;
                if (aReciterImg) {
                    const imgUrl = reciterPhotoUrl(recitersList[selectedReciterKey].photoFile);
                    aReciterImg.src = imgUrl || 'assets/reciter_placeholder.png';
                }
            } else {
                if (aBar) aBar.style.display = 'none';
                if (aPlayBtn) aPlayBtn.innerHTML = '<i class="fas fa-play"></i>';
                if (hPlayBtn) hPlayBtn.innerHTML = '<i class="fas fa-play"></i>';
            }
            
            // تحديث حالة زر التكرار العلوي بشكل مستقل لضمان المزامنة
            setupRepeatBtnUI();

            document.querySelectorAll('.ayah-span').forEach(e => e.classList.remove('playing')); 
            
            const aAutoBtn = document.getElementById('audioBarAutoBtn');
            if (aAutoBtn) {
                if (playMode === 'surah_repeat' || playMode === 'quran_repeat') {
                    aAutoBtn.style.background = 'var(--gold-gradient)';
                    aAutoBtn.style.color = '#000';
                } else {
                    aAutoBtn.style.background = 'var(--metallic-gradient)';
                    aAutoBtn.style.color = 'var(--primary)';
                }
            }

            document.querySelectorAll('.ayah-symbol').forEach(e => {
                e.classList.remove('playing-symbol');
                const icon = e.querySelector('.play-icon i');
                if (icon) icon.className = 'fas fa-play';
                const hoverIcon = e.querySelector('.play-icon');
                if (hoverIcon) hoverIcon.title = 'تشغيل';
            }); 
            
            if(isPlaying) { 
                const span = document.getElementById(`ayah-${currentAyahAudio}`); 
                if(span) { 
                    span.classList.add('playing'); 
                    const sym = span.nextElementSibling;
                    sym.classList.add('playing-symbol'); 
                    const icon = sym.querySelector('.play-icon i');
                    if (icon) icon.className = 'fas fa-stop';
                    const hoverIcon = sym.querySelector('.play-icon');
                    if (hoverIcon) hoverIcon.title = 'إيقاف';
                    span.scrollIntoView({behavior: "smooth", block: "center"}); 
                } 
            } 
        }

        function setupRepeatBtnUI() { 
            [document.getElementById('audioBarRepeatBtn'), document.getElementById('headerRepeatBtn')].forEach(btn => {
                if (!btn) return;
                const icon = btn.querySelector('i');
                btn.classList.remove('state-continue', 'state-repeat-one', 'state-stop-one');
                if (repeatMode === 'stop_one') {
                    if(icon) icon.className = 'fas fa-stop-circle';
                    btn.classList.add('state-stop-one');
                } else {
                    if(icon) icon.className = 'fas fa-retweet';
                    btn.classList.add(repeatMode === 'repeat_one' ? 'state-repeat-one' : 'state-continue');
                }
            });
            const b1 = document.getElementById('audioBarRepeatBadge'), b2 = document.getElementById('headerRepeatBadge');
            if(b1) b1.style.display = repeatMode === 'repeat_one' ? 'flex' : 'none';
            if(b2) b2.style.display = repeatMode === 'repeat_one' ? 'flex' : 'none';
            
            // تحديث زر التكرار في الشريط العلوي المتقدم
            const hRepeatBtn = document.getElementById('headerRepeatBtn');
            if (hRepeatBtn) {
                const icon = hRepeatBtn.querySelector('i');
                const badge = hRepeatBtn.querySelector('.repeat-badge');
                if (icon) {
                    if (repeatMode === 'continue') {
                        icon.className = 'fas fa-infinity';
                        if(badge) badge.style.display = 'none';
                    } else if (repeatMode === 'repeat_one') {
                        icon.className = 'fas fa-retweet';
                        if(badge) { badge.style.display = 'flex'; badge.innerText = '1'; }
                    } else if (repeatMode === 'stop_one') {
                        icon.className = 'fas fa-hand-paper';
                        if(badge) badge.style.display = 'none';
                    }
                }
            }
        }

        function toggleRepeat() { 
            const m=['continue','repeat_one','stop_one'], i=m.indexOf(repeatMode); 
            repeatMode = m[(i+1)%3]; 
            setupRepeatBtnUI();
        }

        function nextAyah() { if(currentSurahData && currentAyahAudio < currentSurahData.ayahs.length) playAyah(currentAyahAudio + 1); }
        function prevAyah() { if(currentAyahAudio > 1) playAyah(currentAyahAudio - 1); }

        function openNoteModal(ayahNum) { 
            closeAllModals('noteModal'); 
            currentContextAyah = ayahNum; 
            const existing = notes.find(n => n.surah === currentSurahId && n.ayah === ayahNum); 
            document.getElementById('noteModalTitle').innerText = `ملاحظة على الآية ${toArabicDigits(ayahNum)}`; 
            document.getElementById('noteText').value = existing ? existing.text : ''; 
            const existingDiv = document.getElementById('existingNote'); 
            if (existing) { 
                existingDiv.innerText = existing.text; 
                existingDiv.style.display = 'block'; 
                document.getElementById('deleteNoteBtn').style.display = 'block'; 
            } else { 
                existingDiv.style.display = 'none'; 
                document.getElementById('deleteNoteBtn').style.display = 'none'; 
            } 
            openModal('noteModal');
        }
        function saveNote() { const text = document.getElementById('noteText').value.trim(); if (!text) { deleteNote(); return; } const existingIndex = notes.findIndex(n => n.surah === currentSurahId && n.ayah === currentContextAyah); if (existingIndex >= 0) { notes[existingIndex].text = text; notes[existingIndex].date = new Date().toISOString(); } else { notes.push({ surah: currentSurahId, ayah: currentContextAyah, surahName: currentSurahMeta.n, text: text, date: new Date().toISOString() }); } safeLocalStorageSet('quranNotes', JSON.stringify(notes)); updateBadges(); renderSurah(currentSurahData); closeModal('noteModal'); showToast('تم حفظ الملاحظة'); }
        function safeLocalStorageSet(key, value) { try { localStorage.setItem(key, value); } catch (e) { if (e.name === 'QuotaExceededError') { console.warn('LocalStorage full, clearing old prayer cache...'); clearOldPrayerCache(); try { localStorage.setItem(key, value); } catch(e2) {} } } }
        function clearOldPrayerCache() { for (let i = 0; i < localStorage.length; i++) { const key = localStorage.key(i); if (key.startsWith('prayer_times_')) localStorage.removeItem(key); } }

        function deleteNote() { notes = notes.filter(n => !(n.surah === currentSurahId && n.ayah === currentContextAyah)); safeLocalStorageSet('quranNotes', JSON.stringify(notes)); updateBadges(); renderSurah(currentSurahData); closeModal('noteModal'); showToast('تم حذف الملاحظة'); }
        function toggleBookmark(surah, ayah) { const existingIndex = bookmarks.findIndex(b => b.surah === surah && b.ayah === ayah); if (existingIndex >= 0) { bookmarks.splice(existingIndex, 1); showToast('تم إزالة العلامة المرجعية'); } else { bookmarks.push({ surah: surah, ayah: ayah, surahName: surahDataList.find(s => s.i === surah)?.n || '', date: new Date().toISOString() }); showToast('تم إضافة علامة مرجعية'); } safeLocalStorageSet('quranBookmarks', JSON.stringify(bookmarks)); updateBadges(); renderSurah(currentSurahData); }
        function updateBadges() { const nb = document.getElementById('notesBadge'), bb = document.getElementById('bookmarksBadge'); if(nb){ nb.innerText = toArabicDigits(notes.length); nb.style.display = notes.length > 0 ? 'flex' : 'none'; } if(bb){ bb.innerText = toArabicDigits(bookmarks.length); bb.style.display = bookmarks.length > 0 ? 'flex' : 'none'; } }
        function deleteNoteItem(surah, ayah) { notes = notes.filter(n => !(n.surah === surah && n.ayah === ayah)); safeLocalStorageSet('quranNotes', JSON.stringify(notes)); updateBadges(); if(currentSurahData && currentSurahId === surah) renderSurah(currentSurahData); document.getElementById('notesListModal').classList.remove('open'); toggleNotesList(); }
        function deleteBookmarkItem(surah, ayah) { bookmarks = bookmarks.filter(b => !(b.surah === surah && b.ayah === ayah)); safeLocalStorageSet('quranBookmarks', JSON.stringify(bookmarks)); updateBadges(); if(currentSurahData && currentSurahId === surah) renderSurah(currentSurahData); document.getElementById('bookmarksListModal').classList.remove('open'); toggleBookmarksList(); }
        
        function toggleNotesList() { const modal = document.getElementById('notesListModal'); const isOpen = modal.classList.contains('open'); closeAllModals('notesListModal'); if (!isOpen) { const body = document.getElementById('notesListBody'); if (notes.length === 0) { body.innerHTML = `<div style="text-align:center; padding:40px; color:var(--text-light);"><i class="fas fa-sticky-note fa-3x" style="color:var(--secondary); margin-bottom:20px;"></i><p>لا توجد ملاحظات بعد</p></div>`; } else { body.innerHTML = `<div class="surah-grid">` + notes.sort((a, b) => new Date(b.date) - new Date(a.date)).map((n) => `<div class="surah-card" onclick="jumpToAyah(${n.surah}, ${n.ayah})"><button class="delete-btn" onclick="event.stopPropagation(); deleteNoteItem(${n.surah}, ${n.ayah});" title="حذف الملاحظة"><i class="fas fa-trash-alt" style="font-size:0.8rem;"></i></button><div class="card-top"><span class="surah-num">آية ${toArabicDigits(n.ayah)}</span><span style="font-size:1.2rem; color:var(--secondary);"><i class="fas fa-sticky-note"></i></span></div><div class="surah-name-ar">سورة ${n.surahName}</div><div class="card-bottom"><div class="note-text-preview" title="${n.text}" style="font-size:0.75rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${n.text}</div></div></div>`).join('') + `</div>`; } openModal('notesListModal'); } }
        function toggleBookmarksList() { const modal = document.getElementById('bookmarksListModal'); const isOpen = modal.classList.contains('open'); closeAllModals('bookmarksListModal'); if (!isOpen) { const body = document.getElementById('bookmarksListBody'); if (bookmarks.length === 0) { body.innerHTML = `<div style="text-align:center; padding:40px; color:var(--text-light);"><i class="fas fa-bookmark fa-3x" style="color:var(--secondary); margin-bottom:20px;"></i><p>لا توجد علامات بعد</p></div>`; } else { body.innerHTML = `<div class="surah-grid">` + bookmarks.sort((a, b) => new Date(b.date) - new Date(a.date)).map((b) => `<div class="surah-card" onclick="jumpToAyah(${b.surah}, ${b.ayah})"><button class="delete-btn" onclick="event.stopPropagation(); deleteBookmarkItem(${b.surah}, ${b.ayah});" title="حذف العلامة"><i class="fas fa-trash-alt" style="font-size:0.8rem;"></i></button><div class="card-top"><span class="surah-num">آية ${toArabicDigits(b.ayah)}</span><span style="font-size:1.2rem; color:var(--secondary);"><i class="fas fa-bookmark"></i></span></div><div class="surah-name-ar">سورة ${b.surahName}</div><div class="card-bottom"><span class="verse-count">علامة مرجعية</span></div></div>`).join('') + `</div>`; } openModal('bookmarksListModal'); } }
        
        // تعديل وظيفة الفهرس الرئيسية لتشمل الأجزاء والأحزاب
        function toggleIndexModal() { 
            const modal = document.getElementById('indexModal'); 
            const isOpen = modal.classList.contains('open'); 
            closeAllModals('indexModal'); 
            if (!isOpen) { 
                document.getElementById('indexModalTitle').innerText = 'الفهرس'; 
                
                // إعادة تصفير حالة الفهرس عند الفتح ليظهر فهرس السور دائماً
                document.getElementById('indexMainTabs').style.display = 'flex';
                document.getElementById('surahControls').style.display = 'block';
                document.getElementById('indexSearchInput').value = ''; 
                currentIndexFilter = 'all';
                
                setIndexView('surah'); // الوضع الافتراضي
                openModal('indexModal');
            } 
        }

        function setIndexView(view) {
            currentIndexView = view;
            document.querySelectorAll('#indexMainTabs .tab-btn').forEach((b, i) => {
                b.classList.toggle('active', (view==='surah'&&i===0)||(view==='juz'&&i===1)||(view==='hizb'&&i===2)||(view==='encyclopedia'&&i===3)||(view==='servicesTab'&&i===4));
            });
            
            const surahControls = document.getElementById('surahControls');
            const surahGrid = document.getElementById('surahGrid');

            if(view === 'surah') {
                surahControls.style.display = 'block';
                renderIndexGrid(document.getElementById('indexSearchInput').value);
            } else if (view === 'juz') {
                surahControls.style.display = 'none';
                renderJuzGrid();
            } else if (view === 'hizb') {
                surahControls.style.display = 'none';
                renderHizbGrid();
            } else if (view === 'encyclopedia') {
                surahControls.style.display = 'none';
                renderEncyclopediaGrid();
            } else if (view === 'servicesTab') {
                surahControls.style.display = 'none';
                renderServicesTabGrid();
            }
        }

        function renderEncyclopediaGrid() {
            const enIDs = ['ahkam', 'sharia', 'stories', 'science', 'tawhid', 'mercy', 'creation', 'knowledge', 'life', 'judgement', 'sabr', 'dua'];
            const list = servicesList.filter(s => enIDs.includes(s.id));
            renderCategorizedGrid(list);
        }

        function renderCategorizedGrid(list) {
            document.getElementById('surahGrid').innerHTML = list.map((s) => `
                <div class="surah-card service-card" onclick="openResource('${s.id}')">
                    <div class="card-top">
                        <span class="surah-num">${toArabicDigits(quranResources[s.id] ? quranResources[s.id].length : 0)}</span>
                        <span style="font-size:1.2rem; color:var(--secondary);"><i class="fas ${s.icon}"></i></span>
                    </div>
                    <div class="surah-name-ar" style="font-size:1.15rem;">${s.title}</div>
                    <div class="card-bottom"><span class="verse-count" style="font-size:0.75rem;">${s.desc || 'استعراض الآيات'}</span></div>
                </div>
            `).join('');
        }

        function renderJuzGrid() {
            document.getElementById('surahGrid').innerHTML = juzDataList.map((j) => `<div class="surah-card" onclick="jumpToAyah(${j.s}, ${j.a});"><div class="card-top"><span class="surah-num">جزء ${toArabicDigits(j.id)}</span><span style="font-size:1.2rem; color:var(--secondary);"><i class="fas fa-book-open"></i></span></div><div class="surah-name-ar" style="font-size: 1.3rem;">الجزء ${toArabicDigits(j.id)}</div><div class="card-bottom"><span class="verse-count" style="font-size:0.75rem;">سورة ${surahDataList.find(s=>s.i===j.s).n} - ${toArabicDigits(j.a)}</span></div></div>`).join('');
        }

        function renderHizbGrid() {
            document.getElementById('surahGrid').innerHTML = hizbDataList.map((h) => `<div class="surah-card" onclick="jumpToAyah(${h.s}, ${h.a});"><div class="card-top"><span class="surah-num">حزب ${toArabicDigits(h.id)}</span><span style="font-size:1.2rem; color:var(--secondary);"><i class="fas fa-star-and-crescent"></i></span></div><div class="surah-name-ar" style="font-size: 1.3rem;">الحزب ${toArabicDigits(h.id)}</div><div class="card-bottom"><span class="verse-count" style="font-size:0.75rem;">سورة ${surahDataList.find(s=>s.i===h.s).n} - ${toArabicDigits(h.a)}</span></div></div>`).join('');
        }

        function setIndexFilter(t) { currentIndexFilter = t; document.querySelectorAll('#indexTabs .tab-btn').forEach((b, i) => b.classList.toggle('active', (t==='all'&&i===0)||(t==='M'&&i===1)||(t==='D'&&i===2))); renderIndexGrid(document.getElementById('indexSearchInput').value); }
        function filterSurahGrid(v) { renderIndexGrid(v); }
        
        function renderIndexGrid(f) { 
            let l = surahDataList; if(currentIndexFilter !== 'all') l = l.filter(s => s.t === currentIndexFilter); if(f) l = l.filter(s => s.n.includes(f) || String(s.i).includes(f)); 
            document.getElementById('surahGrid').innerHTML = l.map((s) => `<div class="surah-card ${s.i===currentSurahId?'active':''}" onclick="openSurahVerses(${s.i});"><div class="card-top"><span class="surah-num">#${toArabicDigits(s.i)}</span><span style="font-size:1.2rem; color:var(--secondary);"><i class="fas fa-${s.t==='M'?'kaaba':'mosque'}"></i></span></div><div class="surah-name-ar">${s.n}</div><div class="card-bottom"><span class="verse-count">${toArabicDigits(s.v)} آية</span></div></div>`).join(''); 
        }

        async function openSurahVerses(surahId) {
            document.getElementById('indexMainTabs').style.display = 'none'; document.getElementById('surahControls').style.display = 'none'; const grid = document.getElementById('surahGrid');
            grid.innerHTML = '<div class="loading-center" style="min-height:150px; grid-column:1/-1;"><i class="fas fa-spinner fa-spin fa-2x"></i><h4 style="margin-top:10px;">جاري جلب أرقام الآيات...</h4></div>';
            try {
                // محاولة الجلب من البيانات المحلية أولاً
                let ayahs = null;
                if (window.QuranAllData) {
                    const localSurah = window.QuranAllData.find(s => s.number === surahId);
                    if (localSurah) ayahs = localSurah.ayahs;
                }
                
                if (!ayahs && navigator.onLine) {
                    const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahId}/${QURAN_TEXT_EDITION}`); 
                    const json = await res.json();
                    ayahs = json.data.ayahs;
                }

                if (!ayahs) throw new Error('no_data');

                let html = `<div style="text-align:center; margin-bottom:15px; width:100%; grid-column: 1 / -1;"><button onclick="setIndexView('surah'); document.getElementById('indexMainTabs').style.display='flex';" class="3d-btn" style="padding:8px 20px; border-radius:15px; cursor:pointer; font-family:'Tajawal'; font-weight:bold; background:var(--metallic-gradient); border:none; box-shadow:var(--button-shadow);"><i class="fas fa-arrow-right"></i> عودة لفهرس السور</button><h3 style="margin-top:15px; color:var(--primary); font-family:'Amiri'; font-size:1.5rem; font-weight:bold;">سورة ${surahDataList.find(s=>s.i===surahId).n}</h3><p style="color:var(--text-light); font-size:0.85rem;">اختر رقم الآية للانتقال إليها</p></div><div class="index-ayah-grid" style="grid-column: 1 / -1;">`;
                ayahs.forEach((v) => { 
                    let num = v.numberInSurah; 
                    let text = v.text || ''; 
                    if (surahId !== 1 && num === 1) { text = stripBasmalaPrefix(text); } 
                    let words = text.trim().split(' '); 
                    let firstWord = words[0] + (words[1] ? ' ' + words[1] : '') + '...'; 
                    html += `<div title="${firstWord}" onclick="jumpToAyah(${surahId}, ${num})" class="index-ayah-box"><span class="bracket">﴿</span><span class="num">${toArabicDigits(num)}</span><span class="bracket">﴾</span></div>`; 
                }); 
                html += `</div>`; 
                grid.innerHTML = html;
            } catch (e) { 
                grid.innerHTML = '<div style="color:red; text-align:center; padding:20px; grid-column: 1 / -1;">حدث خطأ أثناء جلب أرقام الآيات. الرجاء المحاولة مرة أخرى.</div>'; 
            }
        }

        function normalizeArabic(text) { if (!text) return ""; return text.replace(/[\u0617-\u061A\u064B-\u0652\u0670]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي"); }

        const BASMALA_PLAIN = 'بسم الله الرحمن الرحيم';
        const AR_DIACRITICS_CH = /[\u0617-\u061A\u064B-\u0652\u0670]/;
        function stripBasmalaPrefix(text) {
            if (!text) return text;
            let stripped = '';
            let lastWasSpace = false;
            for (let i = 0; i < text.length; i++) {
                const ch = text[i];
                if (AR_DIACRITICS_CH.test(ch)) continue;
                let out = ch === 'ٱ' ? 'ا' : ch;
                if (/\s/.test(out)) {
                    if (lastWasSpace) continue;
                    out = ' ';
                    lastWasSpace = true;
                } else {
                    lastWasSpace = false;
                }
                stripped += out;
                if (stripped.length === BASMALA_PLAIN.length) {
                    if (stripped === BASMALA_PLAIN) {
                        return text.slice(i + 1).replace(/^[\s\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u200B-\u200F\uFEFF]+/, '');
                    }
                    break;
                }
                if (stripped.length > BASMALA_PLAIN.length) break;
            }
            return text;
        }

        async function executeSearch() {
            const rawQ = document.getElementById('searchInput').value.trim(); if(!rawQ) return; 
            const normQ = normalizeArabic(rawQ); 
            const resultsEl = document.getElementById('searchResults');
            resultsEl.innerHTML = '<div class="loading-center"><i class="fas fa-spinner fa-spin fa-2x"></i><br><p style="margin-top:10px; font-weight:bold; color:var(--primary);">جاري البحث محلياً في المصحف كاملاً...</p></div>';
            
            try {
                // البحث المحلي أولاً (الأسرع والأفضل للعمل دون اتصال)
                const localMatches = await localSearchQuran(normQ);
                if (localMatches && localMatches.length > 0) {
                    displaySearchResults(localMatches, normQ, true);
                    return;
                }

                // إذا لم توجد نتائج محلياً، نحاول عبر الـ API إذا توفر الإنترنت
                if (navigator.onLine) {
                    try {
                        const res = await fetch(`https://api.alquran.cloud/v1/search/${encodeURIComponent(normQ)}/all/quran-simple-clean`); 
                        const data = await res.json();
                        if(data.code === 200 && data.data && data.data.matches && data.data.matches.length > 0) {
                            displaySearchResults(data.data.matches, normQ);
                            return;
                        }
                    } catch (apiErr) {
                        console.log('API search failed');
                    }
                }
                
                resultsEl.innerHTML = '<div style="text-align:center; font-weight:bold; color:#e53935; margin-top:20px;">لا توجد نتائج مطابقة لبحثك في المصحف.</div>';
            } catch(e) { 
                console.error(e);
                resultsEl.innerHTML = '<div style="color:red; text-align:center;">حدث خطأ أثناء البحث، يرجى المحاولة لاحقاً.</div>'; 
            }
        }

        async function localSearchQuran(normQ) {
            const matches = [];
            const searchWords = normQ.split(/\s+/).filter(w => w.length > 0);
            const searchType = document.querySelector('input[name="match"]:checked').value;

            for (let i = 1; i <= 114; i++) {
                const surah = await getCachedSurah(i);
                if (!surah || !surah.ayahs) continue;
                
                for (const ayah of surah.ayahs) {
                    const normText = normalizeArabic(ayah.text);
                    let isMatch = false;
                    
                    if (searchType === 'scattered') {
                        isMatch = searchWords.every(w => normText.includes(w));
                    } else if (searchType === 'strict') {
                        const strictRegex = new RegExp('(^|\\s)' + normQ.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&') + '(?=\\s|$)', 'u');
                        isMatch = strictRegex.test(normText);
                    } else {
                        isMatch = normText.includes(normQ);
                    }
                    
                    if (isMatch) {
                        matches.push({
                            surah: { number: i, name: surah.name },
                            numberInSurah: ayah.numberInSurah,
                            text: ayah.text
                        });
                    }
                }
            }
            return matches;
        }

        function displaySearchResults(rawMatches, normQ, isLocal = false) {
            const searchType = document.querySelector('input[name="match"]:checked').value; 
            const posStart = document.getElementById('posStart').checked; 
            const posMiddle = document.getElementById('posMiddle').checked; 
            const posEnd = document.getElementById('posEnd').checked; 
            const searchWords = normQ.split(/\s+/).filter(w => w.length > 0);
            
            let matches = rawMatches.map(m => {
                let txt = m.text;
                if (m.surah.number !== 1 && m.numberInSurah === 1) { txt = stripBasmalaPrefix(txt); }
                return { surah: m.surah, numberInSurah: m.numberInSurah, text: txt };
            });

            // تصفية إضافية للمواقع (بداية، وسط، نهاية)
            if (posStart || posMiddle || posEnd) {
                matches = matches.filter(m => {
                    const normText = normalizeArabic(m.text);
                    const starts = normText.startsWith(normQ);
                    const ends = normText.endsWith(normQ);
                    const middle = normText.includes(normQ) && !starts && !ends;
                    return (posStart && starts) || (posMiddle && middle) || (posEnd && ends);
                });
            }

            if (matches.length === 0) {
                document.getElementById('searchResults').innerHTML = '<div style="text-align:center; font-weight:bold; color:#e53935; margin-top:20px;">لا توجد نتائج مطابقة لخيارات الفلترة المختارة.</div>';
                return;
            }

            lastSearchResults = matches.slice(0, 2000); 
            const localBadge = isLocal ? ' <span style="font-size:0.7rem; background:#388e3c; color:white; padding:2px 6px; border-radius:4px; margin-right:5px;">بحث محلي</span>' : '';
            
            document.getElementById('searchResults').innerHTML = `<div style="text-align:center; margin-bottom:10px; color:var(--primary); font-weight:bold; background:var(--bg-body); box-shadow:var(--inset-shadow); padding:8px; border-radius:8px;">تم العثور على ${toArabicDigits(matches.length)} نتيجة ${localBadge}</div>` + lastSearchResults.map((m) => {
                let highlightedText = m.text.split(' ').map(w => { 
                    const nw = normalizeArabic(w); 
                    if (searchWords.some(sw => nw.includes(sw))) return `<span class="highlight-word">${w}</span>`; 
                    return w; 
                }).join(' ');
                return `<div class="search-result-item" onclick="jumpToAyah(${m.surah.number}, ${m.numberInSurah})"><div class="search-meta"><span>سورة ${m.surah.name}</span><span>آية ${toArabicDigits(m.numberInSurah)}</span></div><div class="search-text">${highlightedText}</div></div>`;
            }).join('');
        }

        function printSearchResults() {
            const query = document.getElementById('searchInput').value || "نتائج بحث";
            generatePrintDocument(lastSearchResults, `نتائج البحث عن: ( ${query} )`, false);
        }

        function printCurrentContext() {
            if (!currentSurahData) return showToast('يرجى تحميل سورة أولاً للطباعة.');
            const surahAyahs = currentSurahData.ayahs.map(a => ({
                surah: { number: currentSurahId, name: currentSurahData.name },
                numberInSurah: a.numberInSurah,
                text: a.text
            }));
            generatePrintDocument(surahAyahs, `سورة ${currentSurahData.name}`, true);
        }

        function generatePrintDocument(items, title, isFullSurah = false) {
            if (!items || items.length === 0) return showToast('لا توجد بيانات متاحة للطباعة.');
            
            let printSec = document.getElementById('printSection');
            if (!printSec) {
                printSec = document.createElement('div');
                printSec.id = 'printSection';
                document.body.appendChild(printSec);
            }
            
            const nowStr = new Date().toLocaleDateString('ar-SA');
            let bStart = '(', bEnd = ')';
            if (bracketsList && bracketsList[currentShapeIndex]) {
                bStart = bracketsList[currentShapeIndex].right || '(';
                bEnd = bracketsList[currentShapeIndex].left || ')';
            }

            let html = "";
            let pages = [];
            let currentPageItems = [];
            let currentCharCount = 0;
            const maxCharsPerPage = isFullSurah ? 900 : 800; 

            items.forEach((item, index) => {
                const itemLen = item.text.length + (isFullSurah ? 30 : 70); // تقدير مساحة أكبر لعنوان نتيجة البحث
                if (currentCharCount + itemLen > maxCharsPerPage && currentPageItems.length > 0) {
                    pages.push(currentPageItems);
                    currentPageItems = [];
                    currentCharCount = 0;
                }
                currentPageItems.push(item);
                currentCharCount += itemLen;
                if (index === items.length - 1) pages.push(currentPageItems);
            });
            
            pages.forEach((chunk, pageIdx) => {
                const pageNum = pageIdx + 1;
                const totalPages = pages.length;
                const cssIdx = cssFrameIndexForDisplay(currentFrameIndex);
                
                html += `<div class="print-page islamic-frame frame-style-${cssIdx}">
                            <div class="print-header-top">
                                ${isFullSurah ? '' : '<div class="print-app-name">المصحف الشامل مع الترجمة والمعاني 2026</div>'}`;
                
                if (isFullSurah && pageNum === 1) {
                    html += `<div class="print-surah-header" style="text-align:center; margin:5px 0 10px 0;">
                                <div style="font-size:2.8rem; font-family:'Amiri'; font-weight:bold; color:#5c4516; margin-bottom:5px;">${currentSurahData.name}</div>
                                <div style="display:flex; justify-content:center; gap:15px; font-size:1.1rem; color:#666;">
                                    <span>${currentSurahMeta.t === 'M' ? 'مكية' : 'مدنية'}</span>
                                    <span>-</span>
                                    <span>${toArabicDigits(currentSurahMeta.v)} آية</span>
                                </div>
                             </div>`;
                    if (currentSurahId !== 1 && currentSurahId !== 9) {
                        html += `<div style="text-align:center; font-family:'Amiri'; font-size:2.2rem; margin:5px 0;">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>`;
                    }
                } else {
                    html += `<div class="print-search-info" style="font-size:1.1rem; color:#666; font-family:'Tajawal';">${title} - ${isFullSurah ? 'تتمة السورة' : 'نتائج البحث'}</div>`;
                }
                
                html += `</div>
                            <div class="print-content-wrap">`;
                
                if (isFullSurah) {
                    html += `<div class="print-quran-text-flow" style="font-size:22pt; line-height:2.3; text-align:justify; text-align-last:center; font-family:'Amiri';">`;
                    html += chunk.map(m => {
                        return `${m.text} <span style="font-family:'Tajawal', sans-serif; color:#D4AF37; font-size:0.8em; font-weight:bold; white-space:nowrap; margin:0 5px;">${bStart}${toArabicDigits(m.numberInSurah)}${bEnd}</span>`;
                    }).join(' ');
                    html += `</div>`;
                } else {
                    html += chunk.map(m => {
                        const sName = m.surah.name || surahDataList.find(s => s.i === m.surah.number)?.n || "";
                        return `<div class="print-result-item">
                                    <div class="print-meta">
                                        <span>سورة ${sName}</span>
                                        <span>الآية رقم ( ${toArabicDigits(m.numberInSurah)} )</span>
                                    </div>
                                    <div class="print-quran-text" style="font-size:19pt; line-height:1.8;">${m.text}</div>
                                </div>`;
                    }).join('');
                }
                
                html += `</div>
                            <div class="print-footer">صفحة ${toArabicDigits(pageNum)} من ${toArabicDigits(totalPages)} - تطبيق المصحف الشامل 2026 - استخراج: ${nowStr}</div>
                         </div>`;
            });
            
            printSec.innerHTML = html;
            
            showToast('جاري تجهيز الطباعة، يرجى الانتظار...');
            setTimeout(() => {
                if (window.electronAPI && window.electronAPI.printHTML) {
                    const style = Array.from(document.styleSheets)
                        .map(sheet => {
                            try { return Array.from(sheet.cssRules).map(rule => rule.cssText).join(''); } 
                            catch(e) { return ''; }
                        }).join('');
                    
                    // تحديد المسار الأساسي لضمان تحميل الخطوط والصور
                    const baseHref = window.location.href.substring(0, window.location.href.lastIndexOf('/') + 1);
                    
                    const fullHtml = `
                        <!DOCTYPE html>
                        <html>
                        <head>
                            <meta charset="UTF-8">
                            <base href="${baseHref}">
                            <style>
                                @page { size: A4; margin: 0; }
                                body { background: white; margin: 0; padding: 0; }
                                ${style}
                            </style>
                        </head>
                        <body style="background:white; margin:0; padding:0; direction:rtl;">
                            <div id="printSection" style="display:block !important;">
                                ${printSec.innerHTML}
                            </div>
                        </body>
                        </html>`;
                    window.electronAPI.printHTML(fullHtml);
                } else {
                    window.print();
                }
            }, 500);
        }

        function toggleServicesModal() {
            const modal = document.getElementById('servicesModal');
            const isOpen = modal.classList.contains('open');
            closeAllModals('servicesModal');
            if (!isOpen) {
                document.getElementById('servicesGrid').innerHTML = servicesList.map((s) => `<div class="service-box" onclick="openResource('${s.id}')"><span class="service-count">${toArabicDigits(quranResources[s.id] ? quranResources[s.id].length : 0)}</span><i class="fas ${s.icon}"></i><span>${s.title}</span></div>`).join('');
                modalOpenBlockUntil = 0;
                openModal('servicesModal');
            }
        }
        function openResource(type) {
            const res = quranResources[type];
            if (!res || !Array.isArray(res) || res.length === 0) {
                showToast('لا توجد آيات متاحة لهذا الموضوع حالياً');
                return;
            }
            closeModal('servicesModal');
            setTimeout(() => {
                const titleText = servicesList.find(s => s.id === type)?.title;
                document.getElementById('resModalTitleContainer').innerHTML = `<button onclick="backToServices()" class="3d-btn" style="padding:5px 15px; border-radius:15px; font-family:'Tajawal'; font-weight:bold; cursor:pointer; font-size:0.9rem; background:var(--metallic-gradient); border:none; box-shadow:var(--button-shadow);"><i class="fas fa-arrow-right"></i> رجوع</button> <span style="font-weight:bold;">${titleText}</span>`;
                document.getElementById('resModalBody').innerHTML = res.map((item) => `<div class="resource-card" onclick="jumpToAyah(${item.s}, ${item.a})"><div class="res-icon"><i class="fas fa-book-open"></i></div><div class="res-title">${item.title}</div></div>`).join('');
                modalOpenBlockUntil = 0;
                openModal('resourceModal');
            }, 360);
        }
        function backToServices() {
            closeModal('resourceModal');
            setTimeout(() => {
                toggleServicesModal();
            }, 360);
        }


        function showToast(msg) { const hint = document.createElement('div'); hint.className = 'toast-hint'; hint.innerHTML = `<i class="fas fa-info-circle"></i> ${msg}`; document.body.appendChild(hint); setTimeout(() => hint.remove(), 4000); }
        
        function startVoiceSearch() {
            if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
                showToast('متصفحك لا يدعم البحث الصوتي');
                return;
            }
            const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
            recognition.lang = 'ar-SA';
            recognition.onstart = () => showToast('جاري الاستماع...');
            recognition.onresult = (event) => {
                const text = event.results[0][0].transcript;
                const input = document.getElementById('indexSearchInput');
                if (input) {
                    input.value = text;
                    filterSurahGrid(text);
                }
            };
            recognition.onerror = (err) => {
                console.error('Voice search error:', err);
                showToast('حدث خطأ أو لم يتم التعرف على الصوت');
            };
            recognition.start();
        }

        function updateMainClock() {
            const d = new Date(); let h = d.getHours(), m = d.getMinutes(); let ampm = h >= 12 ? 'م' : 'ص'; h = h % 12 || 12;
            const timeStr = toArabicDigits(h.toString().padStart(2, '0') + ':' + m.toString().padStart(2, '0') + ' ' + ampm);
            if(timeStr !== lastTimeStr) {
                const clockEl = document.getElementById('clock'); if(clockEl) clockEl.innerText = timeStr;
                const ssClockEl = document.getElementById('ssClock'); if(ssClockEl) ssClockEl.innerText = timeStr;
                lastTimeStr = timeStr;
                checkAdhanAndIqama();
            }
        }

        function toggleScreensaver() { const overlay = document.getElementById('screensaverOverlay'); if (isScreensaverActive) { isScreensaverActive = false; document.body.classList.remove('screensaver-mode'); overlay.classList.remove('active'); } else { closeAllModals(); isScreensaverActive = true; document.body.classList.add('screensaver-mode'); closeAllSidebars(); updateScreensaverContent(); overlay.classList.add('active'); } }
        function updateScreensaverContent() { 
            updateMainClock(); 
            const now = new Date(); 
            document.getElementById('ssHijriDate').innerHTML = `${new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', {day:'numeric', month:'long', year:'numeric'}).format(now)}<br><span style="font-size:1.2rem; color:var(--gold-light);">${new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', {day:'2-digit', month:'2-digit', year:'numeric'}).format(now)}</span>`; 
            document.getElementById('ssGregDate').innerHTML = `${now.toLocaleDateString('ar-SA', {day:'numeric', month:'long', year:'numeric'})}<br><span style="font-size:1.2rem; color:var(--gold-light);">${now.toLocaleDateString('en-US')}</span>`; 
            const rh = hadithDB[Math.floor(Math.random() * hadithDB.length)]; 
            document.getElementById('ssHadithText').innerHTML = `"${rh.text}"<br><span style="font-size:1.2rem; color:var(--gold); font-family:'Tajawal',sans-serif;">المصدر: ${rh.source} - الراوي: ${rh.narrator}</span>`; 
            if (currentSurahData && currentSurahData.ayahs.length > 0) { 
                const ra = currentSurahData.ayahs[Math.floor(Math.random() * currentSurahData.ayahs.length)]; 
                document.getElementById('ssAyahText').innerText = ra.text; 
                document.getElementById('ssAyahRef').innerText = `سورة ${currentSurahData.name} - الآية ${toArabicDigits(ra.numberInSurah)}`; 
            } 
            updateScreensaverPrayers();
            updateScreensaverAppointments();
        }

        function updateScreensaverPrayers() {
            if(!currentDayPrayers) return;
            const ps=[{k:'Fajr',n:'الفجر'},{k:'Sunrise',n:'الشروق'},{k:'Dhuhr',n:'الظهر'},{k:'Asr',n:'العصر'},{k:'Maghrib',n:'المغرب'},{k:'Isha',n:'العشاء'}]; 
            const now=new Date(), cm=now.getHours()*60+now.getMinutes(); 
            let ci=-1; ps.forEach((p,i)=>{ const [h,m]=currentDayPrayers[p.k].split(':'); if(cm>=h*60+parseInt(m)) ci=i; }); 
            const ni=(ci+1)%ps.length;
            
            const container = document.getElementById('ssPrayers');
            if(container) {
                container.innerHTML = ps.map((p, i) => {
                    let statusClass = '';
                    if(i === ci) statusClass = 'current';
                    else if(i === ni) statusClass = 'next';
                    return `<div class="ss-prayer-item ${statusClass}">
                        <div class="ss-prayer-name">${p.n}</div>
                        <div class="ss-prayer-time">${convertTo12Hour(currentDayPrayers[p.k])}</div>
                    </div>`;
                }).join('');
            }
        }

        function updateScreensaverAppointments() {
            const now = new Date();
            const dateStr = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
            const upcomingAppts = appointments.filter(a => a.date >= dateStr).sort((a,b) => (a.date + a.time).localeCompare(b.date + b.time));
            
            const container = document.getElementById('ssAppointments');
            const separator = document.getElementById('ssSeparator');
            
            if(upcomingAppts.length > 0) {
                separator.style.display = 'block';
                container.style.display = 'flex';
                const apptsHtml = upcomingAppts.map(a => `
                    <span class="ss-appt-item">
                        <i class="fas fa-calendar-check" style="color:var(--gold); margin-left:5px;"></i>
                        <span>${a.desc}</span>
                        <span class="ss-appt-time">${a.date === dateStr ? 'اليوم' : a.date} ${convertTo12Hour(a.time)}</span>
                    </span>
                `).join('');
                
                container.innerHTML = `<div class="ss-appt-content" id="ssApptContent">${apptsHtml}</div>`;
                
                // فحص العرض لتفعيل الحركة في حال كثرة المواعيد
                setTimeout(() => {
                    const content = document.getElementById('ssApptContent');
                    if(content && container) {
                        if(content.offsetWidth > container.offsetWidth) {
                            content.classList.add('scrolling');
                            content.innerHTML = apptsHtml + apptsHtml; // مضاعفة المحتوى للتكرار السلس
                        } else {
                            content.classList.remove('scrolling');
                            container.style.justifyContent = 'center';
                        }
                    }
                }, 100);
            } else {
                separator.style.display = 'none';
                container.style.display = 'none';
            }
        }

        document.getElementById('searchInput')?.addEventListener('keypress', (e) => { if(e.key === 'Enter') executeSearch(); });

        /* السحب والتمرير */
        function enableDragScroll(el) {
            if (!el) return;
            let isDragScroll = false, startY, startScrollTop, isViewScrolling = false;
            
            el.addEventListener('mousedown', (e) => {
                if(e.target.closest('button') || e.target.closest('.quran-word') || e.target.closest('.ayah-symbol') || e.target.closest('.surah-title-container') || e.target.closest('.ex-item') || e.target.closest('input') || e.target.tagName === 'INPUT') return;
                
                isDragScroll = true; 
                startY = e.pageY - el.offsetTop; 
                startScrollTop = el.scrollTop; 
                el.style.cursor = 'grabbing';
            });
            
            el.addEventListener('mouseleave', () => { 
                isDragScroll = false; 
                el.style.cursor = 'default'; 
            });
            
            el.addEventListener('mouseup', () => { 
                isDragScroll = false; 
                el.style.cursor = 'default'; 
            });
            
            el.addEventListener('mousemove', (e) => {
                if (!isDragScroll) return;
                e.preventDefault();
                if (!isViewScrolling) {
                    window.requestAnimationFrame(() => {
                        const y = e.pageY - el.offsetTop;
                        const walk = (y - startY) * 2;
                        el.scrollTop = startScrollTop - walk;
                        isViewScrolling = false;
                    });
                    isViewScrolling = true;
                }
            });
        }

        // تفادي تشغيل الحدث عند السحب داخل منطقة الآيات
        document.getElementById('quranContent')?.addEventListener('mousemove', () => { touchMoved = true; });
        document.getElementById('quranContent')?.addEventListener('touchmove', () => { touchMoved = true; });

        function pageScroll(direction) {
            const view = document.getElementById('quranView') || document.querySelector('.quran-view') || document.getElementById('quranContent');
            const base = view && view.clientHeight ? view.clientHeight : window.innerHeight;
            const scrollAmount = base * 0.85 * direction;
            if (view && typeof view.scrollBy === 'function') {
                view.scrollBy({ top: scrollAmount, behavior: 'smooth' });
                return;
            }
            window.scrollBy({ top: scrollAmount, behavior: 'smooth' });
        }

        function fixMojibakeString(text) {
            if (!text || typeof text !== 'string') return text;
            if (/^[\s\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+$/.test(text)) {
                return text;
            }
            try {
                const decoded = decodeURIComponent(escape(text));
                if (decoded !== text && /[\u0600-\u06FF]/.test(decoded)) {
                    return decoded;
                }
            } catch (e) {
            }
            try {
                const cpDecoder = new TextDecoder('windows-1256');
                const utf8Decoder = new TextDecoder('utf-8');
                const reverseMap = {};
                for (let b = 0x80; b <= 0xFF; b++) {
                    reverseMap[cpDecoder.decode(new Uint8Array([b]))] = b;
                }
                const bytes = [];
                for (let i = 0; i < text.length; i++) {
                    const chr = text[i];
                    const cc = chr.charCodeAt(0);
                    if (cc <= 0x7F) {
                        bytes.push(cc);
                    } else if (reverseMap[chr] !== undefined) {
                        bytes.push(reverseMap[chr]);
                    } else {
                        bytes.push(0x20); 
                    }
                }
                const decoded2 = utf8Decoder.decode(new Uint8Array(bytes));
                if (decoded2 !== text && /[\u0600-\u06FF]/.test(decoded2)) {
                    return decoded2;
                }
            } catch (e) {
            }
            return text;
        }

        function fixMojibakeNode(node) {
            if (node.nodeType === Node.TEXT_NODE) {
                node.nodeValue = fixMojibakeString(node.nodeValue);
            } else if (node.nodeType === Node.ELEMENT_NODE) {
                ['placeholder', 'title', 'alt', 'aria-label', 'value'].forEach(attr => {
                    if (node.hasAttribute(attr)) {
                        const v = node.getAttribute(attr);
                        const fixed = fixMojibakeString(v);
                        if (fixed !== v) node.setAttribute(attr, fixed);
                    }
                });
                node.childNodes.forEach(fixMojibakeNode);
            }
        }

        function fixPageMojibake() {
            fixMojibakeNode(document.body);
        }

        window.onload = function() {
            fixPageMojibake();
            initModalAccessibility();
            initGlobalShortcuts();
            loadSettings();
            if (document.getElementById('prayerAlertsToggle')) {
                document.getElementById('prayerAlertsToggle').checked = prayerAlertsEnabled;
                document.getElementById('alarmToggle').checked = alarmEnabled;
            }
 initReciters(); initEventsList(); updateDates(); fetchPrayerTimes(); updateBadges();
            setupAutoSidebarsForResize();
            const h = hadithDB[Math.floor(Math.random() * hadithDB.length)]; document.getElementById('hadithText').innerText = h.text; document.getElementById('hadithSource').innerText = `${h.source} - عن ${h.narrator} رضي الله عنه`;
            updateMainClock(); makeModalsDraggable();

            enableDragScroll(document.getElementById('quranContent'));
            enableDragScroll(document.getElementById('rightSidebar'));
            enableDragScroll(document.getElementById('leftSidebar'));

            // الانتقال إلى آخر سورة وآية تم قراءتهما أو الفاتحة
            let lastS = currentSurahId || 1;
            let lastA = currentAyahAudio || 1;
            
            // الأولوية للآية المثبتة إذا كانت موجودة
            let pSurah = parseInt(localStorage.getItem('pinnedSurah'));
            let pAyah = parseInt(localStorage.getItem('pinnedAyah'));
            
            if (pSurah) {
                lastS = pSurah;
                lastA = pAyah || 1;
            }

            const startSurahLoad = () => {
                loadSurah(lastS).then(() => {
                    if (lastA > 1) {
                        setTimeout(() => jumpToAyah(lastS, lastA), 500);
                    }
                    if (localStorage.getItem('seenAboutModal') !== 'true') {
                        setTimeout(() => toggleModal('aboutModal'), 1000);
                        safeLocalStorageSet('seenAboutModal', 'true');
                    }
                });
            };

            ensureQuranTextEdition()
                .then(() => syncOfflineLoadedFlag())
                .then(() => ensureBundledExplanationsLoaded())
                .finally(() => {
                    updateOfflineStatus();
                    startSurahLoad();
                });
            
            // تفعيل تفاعل الشريط السفلي
            const autoBtn = document.getElementById('autoPlayAllBtn');
            if (autoBtn) {
                const btmBar = document.querySelector('.fixed-bottom-bar');
                autoBtn.addEventListener('mouseenter', () => btmBar.classList.add('focus-center'));
                autoBtn.addEventListener('mouseleave', () => btmBar.classList.remove('focus-center'));
            }


            const appMenuSearch = document.getElementById('appMenuSearch');
            if (appMenuSearch) {
                appMenuSearch.addEventListener('input', (e) => renderAppMenu(e.target.value));
            }
            const appMenuList = document.getElementById('appMenuList');
            if (appMenuList) {
                appMenuList.addEventListener('click', (e) => {
                    const item = e.target.closest('[data-app-menu-id]');
                    if (!item) return;
                    runAppMenuAction(item.dataset.appMenuId);
                });
            }
            
            setInterval(updateMainClock, 1000); 
            setInterval(() => { if(isScreensaverActive) updateScreensaverContent(); }, 60000);
            setInterval(checkAppointments, 10000);

            // حفظ الإعدادات عند الخروج
            window.addEventListener('beforeunload', saveSettings);
            window.addEventListener('pagehide', saveSettings);

            const frameBtn = document.querySelector('.change-frame-btn');
            if (frameBtn) {
                let pressTimer = null;
                const start = (e) => {
                    suppressFrameClickOnce = false;
                    pressTimer = setTimeout(() => {
                        suppressFrameClickOnce = true;
                        openFrameGallery();
                    }, 600);
                };
                const clear = (e) => {
                    if (pressTimer) { clearTimeout(pressTimer); pressTimer = null; }
                };
                frameBtn.addEventListener('mousedown', start);
                frameBtn.addEventListener('touchstart', start, { passive: true });
                ['mouseup','mouseleave','touchend','touchcancel'].forEach(ev => frameBtn.addEventListener(ev, clear));
            }

            updateFrameUiLabels();
        };

        // نهاية التعديلات


        /* نظام القوائم المنسدلة الذكي - Smart Dropdown Portal System 2026 */
        function initDropdowns() {
            const header = document.querySelector('.main-header');
            if (!header) return;

            // إغلاق كل القوائم المفتوحة (مع التعامل مع نظام البورتال)
            const closeAllDropdowns = () => {
                document.querySelectorAll('.dropdown-menu.portal-active').forEach(menu => {
                    menu.classList.remove('active');
                    menu.style.opacity = '0';
                    menu.style.visibility = 'hidden';
                    menu.style.pointerEvents = 'none';
                    // إعادة القائمة لمكانها الأصلي بعد انتهاء أنيميشن الإغلاق
                    setTimeout(() => {
                        const originalParentId = menu.dataset.parentId;
                        if (originalParentId) {
                            const parent = document.getElementById(originalParentId);
                            if (parent && !menu.classList.contains('active')) {
                                parent.appendChild(menu);
                                menu.classList.remove('portal-active');
                                menu.style.position = '';
                                menu.style.top = '';
                                menu.style.left = '';
                                menu.style.right = '';
                                menu.style.width = '';
                            }
                        }
                    }, 300);
                });
                
                document.querySelectorAll('.header-dropdown.active').forEach(d => {
                    d.classList.remove('active');
                });
            };

            // حساب الموضع الذكي ونقل القائمة إلى Body لضمان كسر أي stacking context
            const positionDropdown = (toggle, menu, dropdown) => {
                const rect = toggle.getBoundingClientRect();
                const menuWidth = 220;
                
                // إضافة معرف للأب لسهولة الإرجاع
                if (!dropdown.id) dropdown.id = 'dd_' + Math.random().toString(36).substr(2, 9);
                menu.dataset.parentId = dropdown.id;
                
                // نقل القائمة إلى Body (Portal)
                document.body.appendChild(menu);
                menu.classList.add('portal-active');
                
                menu.style.position = 'fixed';
                menu.style.zIndex = '2147483647'; // القيمة القصوى الممكنة للمتصفحات
                
                let right = window.innerWidth - rect.right;
                let top = rect.bottom + 10;

                if (window.innerWidth - right < menuWidth) {
                    right = window.innerWidth - menuWidth - 10;
                }
                if (right < 10) right = 10;

                menu.style.right = right + 'px';
                menu.style.top = top + 'px';
                menu.style.left = 'auto';
                menu.style.width = menuWidth + 'px';
                
                // إظهار القائمة
                setTimeout(() => {
                    menu.classList.add('active'); // نستخدم الكلاس للأنيميشن
                    menu.style.opacity = '1';
                    menu.style.visibility = 'visible';
                    menu.style.pointerEvents = 'auto';
                    menu.style.transform = 'translateY(0) scale(1)';
                }, 10);
            };

            header.addEventListener('click', (e) => {
                const toggle = e.target.closest('.dropdown-toggle');
                if (!toggle) return;

                e.stopPropagation();
                const dropdown = toggle.closest('.header-dropdown');
                const menu = dropdown.querySelector('.dropdown-menu');
                if (!dropdown || !menu) return;

                const isActive = dropdown.classList.contains('active');
                closeAllDropdowns();

                if (!isActive) {
                    dropdown.classList.add('active');
                    positionDropdown(toggle, menu, dropdown);
                }
            });

            // إغلاق القائمة تلقائياً عند اختيار عنصر منها
            document.body.addEventListener('click', (e) => {
                if (e.target.closest('.dropdown-item')) {
                    closeAllDropdowns();
                }
            });

            // إغلاق القوائم عند النقر في الخارج
            document.addEventListener('mousedown', (e) => {
                if (!e.target.closest('.header-dropdown') && !e.target.closest('.dropdown-menu')) {
                    closeAllDropdowns();
                }
            }, { passive: true });

            // إلغاء إغلاق القوائم عند التمرير الأفقي للهيدر لأنها تتسبب في قفلها فور فتحها
            // window.addEventListener('scroll', closeAllDropdowns, { passive: true });
            // if (headerContent) headerContent.addEventListener('scroll', closeAllDropdowns, { passive: true });
            
            
            window.addEventListener('resize', () => {
                const active = document.querySelector('.header-dropdown.active');
                if (active) {
                    const toggle = active.querySelector('.dropdown-toggle');
                    const menu = active.querySelector('.dropdown-menu');
                    positionDropdown(toggle, menu);
                }
            });
        }

        // تهيئة القوائم
        initDropdowns();

        /* نظام السحب للتمرير - Drag-to-Scroll System (للماوس فقط) */
        function initDragScroll() {
            const container = document.getElementById('quranView');
            if (!container) return;

            let isDown = false; let startY; let scrollTop;
            container.style.cursor = 'grab';

            const startDragging = (e) => {
                if (e.target.closest('button') || e.target.closest('a')) return;
                isDown = true;
                container.style.cursor = 'grabbing';
                startY = e.pageY - container.offsetTop;
                scrollTop = container.scrollTop;
            };

            const stopDragging = () => {
                isDown = false;
                container.style.cursor = 'grab';
            };

            const moveDragging = (e) => {
                if (!isDown) return;
                e.preventDefault();
                const y = e.pageY;
                const walk = (y - container.offsetTop - startY) * 1.6;
                container.scrollTop = scrollTop - walk;
            };

            container.addEventListener('mousedown', startDragging);
            container.addEventListener('mouseleave', stopDragging);
            container.addEventListener('mouseup', stopDragging);
            container.addEventListener('mousemove', moveDragging);
        }

        /* نظام السحب الأفقي للمتصفح العلوي - Header Drag-to-Scroll */
        function initHeaderDragScroll() {
            const container = document.querySelector('.header-content');
            if (!container) return;

            let isDown = false; let startX; let scrollLeft;
            let moved = false;

            container.addEventListener('mousedown', (e) => {
                isDown = true;
                startX = e.pageX - container.offsetLeft;
                scrollLeft = container.scrollLeft;
                moved = false;
            });

            container.addEventListener('mouseleave', () => {
                isDown = false;
            });

            container.addEventListener('mouseup', (e) => {
                isDown = false;
                if (moved) {
                    e.preventDefault();
                    e.stopPropagation();
                }
            });

            container.addEventListener('mousemove', (e) => {
                if (!isDown) return;
                const x = e.pageX - container.offsetLeft;
                const walk = (x - startX) * 2; 
                if (Math.abs(walk) > 5) {
                    moved = true;
                    e.preventDefault();
                    container.scrollLeft = scrollLeft - walk;
                }
            });
        }

        // تشغيل أنظمة السحب
        initDragScroll();
        initHeaderDragScroll();







        // ==========================================
        // نظام "أختبر معلوماتك" (Quiz Game) المتطور
        // ==========================================
        let gameCurrentRound = 0;
        let gameScoreCount = 0;
        let gameIsProcessing = false;

        const smartQuestions = [
            { q: "ما هي السورة الملقبة بقلب القرآن؟", a: "يس", o: ["الفاتحة", "البقرة", "الإخلاص"] },
            { q: "ما هي أطول سورة في القرآن الكريم؟", a: "البقرة", o: ["النساء", "آل عمران", "المائدة"] },
            { q: "ما هي السورة التي لا تبدأ بالبسملة؟", a: "التوبة", o: ["الأنفال", "النمل", "هود"] },
            { q: "ما هي أصغر سورة في القرآن الكريم؟", a: "الكوثر", o: ["الإخلاص", "العصر", "النصر"] },
            { q: "ما هي السورة الملقبة بعروس القرآن؟", a: "الرحمن", o: ["يس", "الواقعة", "الملك"] },
            { q: "في أي سورة وردت أطول آية في القرآن (آية الدين)؟", a: "البقرة", o: ["النساء", "المائدة", "آل عمران"] },
            { q: "ما هي السورة التي تنتهي جميع آياتها بحرف السين؟", a: "الناس", o: ["الإخلاص", "الفلق", "المسد"] },
            { q: "ما هي السورة التي وردت فيها سجدتان؟", a: "الحج", o: ["السجدة", "النجم", "العلق"] },
            { q: "ما هي السورة التي ذكر فيها البعوض؟", a: "البقرة", o: ["النمل", "العنكبوت", "النحل"] },
            { q: "ما هي السورة التي تسمى سورة النعم؟", a: "النحل", o: ["النمل", "العنكبوت", "الإسراء"] }
        ];

        function startKnowledgeGame() {
            if (typeof isPlaying !== 'undefined' && isPlaying) stopAudio();
            closeAllModals();
            gameCurrentRound = 0;
            gameScoreCount = 0;
            gameIsProcessing = false;
            
            const resScreen = document.getElementById('gameResultScreen');
            const mainArea = document.getElementById('gameMainArea');
            if(resScreen) resScreen.style.display = 'none';
            if(mainArea) mainArea.style.display = 'flex';
            
            openModal('quranGameModal');
            nextGameRound();
        }

        function nextGameRound() {
            if (gameCurrentRound >= 10) {
                finishGame();
                return;
            }
            
            gameCurrentRound++;
            gameIsProcessing = false;
            
            document.getElementById('gameRoundNum').innerText = toArabicDigits(gameCurrentRound.toString());
            document.getElementById('gameProgressBar').style.width = (gameCurrentRound * 10) + '%';
            document.getElementById('gameScore').innerText = toArabicDigits(gameScoreCount.toString());

            const qData = window.QuranAllData || [];
            const types = ['ayah_count', 'surah_order', 'surah_type', 'smart_question'];
            if (qData.length > 0) types.push('complete_ayah');
            
            const questionType = types[Math.floor(Math.random() * types.length)];
            
            let questionText = '';
            let correctOption = '';
            let options = [];

            if (questionType === 'smart_question') {
                const sq = smartQuestions[Math.floor(Math.random() * smartQuestions.length)];
                questionText = sq.q;
                correctOption = sq.a;
                options = [sq.a, ...sq.o];
            } else if (questionType === 'complete_ayah' && qData.length > 0) {
                const sIndex = Math.floor(Math.random() * qData.length);
                const surah = qData[sIndex];
                const aIndex = Math.floor(Math.random() * (surah.ayahs.length - 1));
                const ayah = surah.ayahs[aIndex];
                const nextAyah = surah.ayahs[aIndex + 1];
                
                questionText = `أكمل الآية التالية من سورة ${surah.name}: "${ayah.text} ..."`;
                correctOption = nextAyah.text;
                options = [correctOption];
                while (options.length < 4) {
                    const rS = qData[Math.floor(Math.random() * qData.length)];
                    const rA = rS.ayahs[Math.floor(Math.random() * rS.ayahs.length)].text;
                    if (!options.includes(rA)) options.push(rA);
                }
            } else {
                const surah = surahDataList[Math.floor(Math.random() * surahDataList.length)];
                if (questionType === 'surah_type') {
                    questionText = `ما هو نوع سورة "${surah.n}"؟`;
                    correctOption = surah.t === 'M' ? 'مكية' : 'مدنية';
                    options = ['مكية', 'مدنية'];
                } else if (questionType === 'surah_order') {
                    questionText = `ما هو ترتيب سورة "${surah.n}" في المصحف الشريف؟`;
                    correctOption = toArabicDigits(surah.i.toString());
                    options = [correctOption];
                    while (options.length < 4) {
                        const rVal = Math.max(1, Math.min(114, surah.i + Math.floor(Math.random() * 21) - 10));
                        const r = toArabicDigits(rVal.toString());
                        if (!options.includes(r)) options.push(r);
                    }
                } else { // ayah_count
                    questionText = `كم عدد آيات سورة "${surah.n}"؟`;
                    correctOption = toArabicDigits(surah.v.toString());
                    options = [correctOption];
                    while (options.length < 4) {
                        const rVal = Math.max(1, surah.v + Math.floor(Math.random() * 21) - 10);
                        const r = toArabicDigits(rVal.toString());
                        if (!options.includes(r)) options.push(r);
                    }
                }
            }

            options.sort(() => Math.random() - 0.5);

            document.getElementById('gameAyahText').innerText = questionText;
            document.getElementById('gameAyahRef').innerText = 'اختبر معلوماتك في علوم القرآن الكريم';

            const container = document.getElementById('gameOptionsContainer');
            container.innerHTML = '';
            
            options.forEach(opt => {
                const btn = document.createElement('button');
                btn.className = 'nav-btn';
                btn.style.cssText = `
                    background: var(--bg-paper); 
                    color: var(--text-main); 
                    padding: 15px; 
                    border-radius: 15px; 
                    border: 1px solid var(--border); 
                    cursor: pointer; 
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); 
                    font-family: "Tajawal"; 
                    font-size: 1.15rem; 
                    font-weight: bold;
                    min-height: 65px; 
                    width: 100%; 
                    box-shadow: var(--outset-shadow);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    text-align: center;
                `;
                btn.innerText = opt;
                btn.onclick = () => checkGameAnswer(opt, correctOption, btn);
                btn.onmouseenter = () => { 
                    if(!gameIsProcessing) {
                        btn.style.background = 'var(--gold-light)'; 
                        btn.style.borderColor = 'var(--primary)';
                        btn.style.transform = 'translateY(-3px)';
                        btn.style.boxShadow = '0 6px 15px rgba(0,0,0,0.1)';
                    }
                };
                btn.onmouseleave = () => { 
                    if(!gameIsProcessing) {
                        btn.style.background = 'var(--bg-paper)'; 
                        btn.style.borderColor = 'var(--border)';
                        btn.style.transform = 'translateY(0)';
                        btn.style.boxShadow = 'var(--outset-shadow)';
                    }
                };
                container.appendChild(btn);
            });
        }

        function checkGameAnswer(selected, correct, btn) {
            if (gameIsProcessing) return;
            gameIsProcessing = true;

            const btns = document.querySelectorAll('#gameOptionsContainer .nav-btn');
            
            if (selected === correct) {
                btn.style.background = '#e8f5e9';
                btn.style.color = '#2e7d32';
                btn.style.borderColor = '#2e7d32';
                btn.style.boxShadow = '0 0 20px rgba(76, 175, 80, 0.3)';
                gameScoreCount += 10;
                const scoreEl = document.getElementById('gameScore');
                scoreEl.innerText = toArabicDigits(gameScoreCount.toString());
                scoreEl.style.animation = 'none';
                void scoreEl.offsetWidth;
                scoreEl.style.animation = 'pulse 0.5s ease-in-out';
                showToast('إجابة صحيحة! أحسنت.');
            } else {
                btn.style.background = '#ffebee';
                btn.style.color = '#c62828';
                btn.style.borderColor = '#c62828';
                btn.style.boxShadow = '0 0 20px rgba(198, 40, 40, 0.2)';
                
                btns.forEach(b => {
                    if (b.innerText === correct) {
                        b.style.background = '#e8f5e9';
                        b.style.color = '#2e7d32';
                        b.style.borderColor = '#2e7d32';
                    }
                });
                showToast('للأسف، إجابة غير صحيحة.');
            }

            setTimeout(nextGameRound, 2000);
        }

        function finishGame() {
            document.getElementById('gameMainArea').style.display = 'none';
            const res = document.getElementById('gameResultScreen');
            res.style.display = 'flex';
            
            const scoreDisplay = document.getElementById('finalScoreText');
            scoreDisplay.innerText = toArabicDigits(gameScoreCount.toString()) + ' / ١٠٠';
            
            let msg = '';
            if (gameScoreCount >= 90) msg = 'ما شاء الله! تبارك الله. أنت خبير في علوم القرآن.';
            else if (gameScoreCount >= 70) msg = 'أحسنت صنعاً! معلوماتك القرآنية جيدة جداً.';
            else if (gameScoreCount >= 50) msg = 'نتيجة طيبة، والقراءة المستمرة ستزيد من معرفتك.';
            else msg = 'لا بأس، القرآن الكريم بحر من العلوم، استمر في القراءة والتعلم.';
            
            document.getElementById('resultMessage').innerText = msg;
        }

        function confirmExitGame() {
            if (gameCurrentRound > 0 && gameCurrentRound < 10 && document.getElementById('gameMainArea').style.display !== 'none') {
                showStyledConfirm(
                    'تأكيد الخروج من اللعبة',
                    'هل تريد الخروج من اللعبة؟ سيتم فقدان تقدمك الحالي.',
                    () => {
                        closeModal('quranGameModal');
                    }
                );
            } else {
                closeModal('quranGameModal');
            }
        }

        let lastNotifiedPrayer = "";
        function checkPrayerNotifications() {
            if (!window.electronAPI) return;
            const now = new Date();
            const currentTimeStr = now.getHours().toString().padStart(2, '0') + ":" + now.getMinutes().toString().padStart(2, '0');
            if (currentDayPrayers) {
                const prayers = [{ k: 'Fajr', n: 'الفجر' }, { k: 'Dhuhr', n: 'الظهر' }, { k: 'Asr', n: 'العصر' }, { k: 'Maghrib', n: 'المغرب' }, { k: 'Isha', n: 'العشاء' }];
                prayers.forEach(p => {
                    if (currentDayPrayers[p.k] === currentTimeStr && lastNotifiedPrayer !== p.k) {
                        const body = `حان الآن موعد أذان ${p.n} حسب توقيت مدينة ${selectedCity.name}.\n"الصلاة خير من النوم"`;
                        window.electronAPI.sendNotification("🕋 نداء الصلاة", body);
                        lastNotifiedPrayer = p.k;
                    }
                });
            }
        }
        setInterval(checkPrayerNotifications, 60000);

        
        // استجابة لطلب البيانات من الويدجت
        if (window.electronAPI && window.electronAPI.onGetWidgetData) {
            window.electronAPI.onGetWidgetData((side) => {
                const data = {};
                if (side === 'right') {
                    data.city = selectedCity;
                    data.prayers = currentDayPrayers;
                    
                    // حساب الصلاة القادمة
                    const now = new Date();
                    const curM = now.getHours() * 60 + now.getMinutes();
                    const plist = [
                        {k:'Fajr', n:'الفجر'}, {k:'Sunrise', n:'الشروق'}, {k:'Dhuhr', n:'الظهر'},
                        {k:'Asr', n:'العصر'}, {k:'Maghrib', n:'المغرب'}, {k:'Isha', n:'العشاء'}
                    ];
                    data.nextPrayer = null;
                    for(let p of plist) {
                        const [h,m] = currentDayPrayers[p.k].split(':').map(Number);
                        const pM = h*60+m;
                        if(pM > curM) {
                            const diff = pM - curM;
                            data.nextPrayer = { key: p.k, name: p.n, remaining: `${Math.floor(diff/60)}س و ${diff%60}د` };
                            break;
                        }
                    }
                } else {
                    const now = new Date();
                    data.hijriNumeric = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', {day:'numeric', month:'numeric', year:'numeric'}).format(now);
                    data.gregNumeric = now.toLocaleDateString('ar-EG', {day:'numeric', month:'numeric', year:'numeric'});
                    
                    data.calMonth = document.getElementById('calMonth').innerText;
                    data.calYear = document.getElementById('calYear').innerText;
                    
                    // تحسين جلب الأيام لتشمل التلميحات
                    const days = [];
                    document.querySelectorAll('#calDaysBody .cal-day').forEach(d => {
                        const dayNum = d.innerText.split('\n')[0].trim();
                        const isToday = d.classList.contains('today');
                        const hasAppt = d.querySelector('.appt-dot') !== null;
                        
                        // جلب عنوان المناسبة الدينية إن وجدت
                        let eventTitle = "";
                        const dateStr = d.getAttribute('data-date');
                        const ev = eventsData.find(e => {
                            const hijri = getHijriPartsFromGreg(new Date(dateStr));
                            return e.hijriMonth === hijri.m && e.hijriDay === hijri.d;
                        });
                        if (ev) eventTitle = ev.title;
                        
                        // جلب وصف الموعد إن وجد
                        let apptTitle = "";
                        if (hasAppt) {
                            const appt = appointments.find(a => a.date === dateStr);
                            if (appt) apptTitle = appt.desc;
                        }

                        days.push({ 
                            num: dayNum, 
                            today: isToday, 
                            hasEvent: !!eventTitle || hasAppt, 
                            title: eventTitle || apptTitle,
                            hasAppt: hasAppt
                        });
                    });
                    data.days = days;

                    // جلب التنبيه القادم
                    const nowStr = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
                    const nowTime = now.getHours() * 60 + now.getMinutes();
                    
                    let nextAppt = appointments
                        .filter(a => a.date >= nowStr)
                        .sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time))
                        .find(a => {
                            if (a.date > nowStr) return true;
                            const [h, m] = a.time.split(':').map(Number);
                            return (h * 60 + m) > nowTime;
                        });
                    
                    data.nextAppointment = nextAppt ? { time: nextAppt.time, desc: nextAppt.desc } : null;

                    
                    const alarmOverlay = document.getElementById('alarmOverlay');
                    data.alarm = alarmOverlay && alarmOverlay.style.visibility === 'visible';
                }
                window.electronAPI.sendToWidget(side, data);
            });
        }
    
    