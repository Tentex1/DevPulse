import type { LanguageCode } from "./types";

export interface TranslationSchema {
  nav: {
    overview: string;
    codeBlocks: string;
    devUtils: string;
    resourceMonitor: string;
    focuser: string;
    settings: string;
    modulesTitle: string;
  };
  topbar: {
    workspace: string;
    engineReady: string;
    searchPlaceholder: string;
    desktopApp: string;
    webMode: string;
    notifications: string;
    profile: string;
  };
  sidebar: {
    environment: string;
    desktopTauri: string;
    webBrowser: string;
    systemAccess: string;
    full: string;
    restricted: string;
  };
  overview: {
    inventory: string;
    stored: string;
    activeSnippets: string;
    noLangData: string;
    savedReady: string;
    storageLocal: string;
    newSnippet: string;
    flowEngine: string;
    running: string;
    standby: string;
    remaining: string;
    noActiveTarget: string;
    sprintCompleted: string;
    tasks: string;
    detectedRuntime: string;
    desktop: string;
    web: string;
    host: string;
    tauriWebView: string;
    browserSandbox: string;
    resourceMonitor: string;
    enabled: string;
    desktopOnly: string;
    localStorage: string;
    ready: string;
    allSnippets: string;
    filterPlaceholder: string;
    create: string;
    noSnippetsTitle: string;
    noSnippetsDesc: string;
    addCodeBlock: string;
    utilityMatrix: string;
    clientEngine: string;
    uuidGen: string;
    uuidPlaceholder: string;
    jsonProcessor: string;
    empty: string;
    valid: string;
    invalidJson: string;
    jsonPlaceholder: string;
    format: string;
    minify: string;
    copy: string;
    base64Codec: string;
    modeEncode: string;
    base64InPlaceholder: string;
    run: string;
    base64OutPlaceholder: string;
    unixTimestamp: string;
    now: string;
    focuserStudio: string;
    active: string;
    idle: string;
    pomodoro: string;
    shortBreak: string;
    longBreak: string;
    deepSprint: string;
    targetPrefix: string;
    noTargetSelected: string;
    pause: string;
    startSession: string;
    addObjectivePlaceholder: string;
    add: string;
    noObjectives: string;
    systemTelemetry: string;
    desktopActive: string;
    desktopOnlyBadge: string;
    desktopOnlyMsg: string;
    desktopOnlySub: string;
    cpuLoad: string;
    rustSysinfoReady: string;
    memoryHeap: string;
    tauriDetectedMsg: string;
  };
  codeBlocks: {
    codeRepository: string;
    storedCount: string;
    filterPlaceholder: string;
    all: string;
    emptyList: string;
    addFirstCode: string;
    items: string;
    newBtn: string;
    createTitle: string;
    cancel: string;
    titlePlaceholder: string;
    tagsPlaceholder: string;
    codePlaceholder: string;
    saveCode: string;
    copyCode: string;
    copied: string;
    delete: string;
    lines: string;
    chars: string;
    syncedLocally: string;
    emptyEditorTitle: string;
    emptyEditorDesc: string;
    addNewBlock: string;
    codeBlockLoadingError: string;
    codeBlockDeletingError: string;
    codeBlockSavingError: string;
    editBtn: string;
    editTitle: string;
  };
  devUtils: {
    tools: {
      json: string;
      base64: string;
      uuid: string;
      jwt: string;
      regex: string;
    };
    zeroLatency: string;
    rawInputJson: string;
    bytes: string;
    clear: string;
    jsonPlaceholder: string;
    indentInfo: string;
    autoParse: string;
    waitingInput: string;
    validJson: string;
    syntaxError: string;
    minify: string;
    copyFormatted: string;
    outputPlaceholder: string;
    standard: string;
    ready: string;
    interactiveEngine: string;
    transformPlaceholder: string;
    transformOutputPlaceholder: string;
    uuidGen: string;
    uuidPlaceholder: string;
    randomBits: string;
    copy: string;
    timestampConv: string;
    realTimeClock: string;
    unixEpoch: string;
    utc: string;
    copyEpoch: string;
    sha256Hash: string;
    digest256: string;
    hashPlaceholder: string;
    hashOutputPlaceholder: string;
    copyHash: string;
  };
  resourceMonitor: {
    desktopOnlyBadge: string;
    desktopOnlyTitle: string;
    desktopOnlyDesc: string;
    cpuLoad: string;
    desktopLive: string;
    cores: string;
    rustReady: string;
    memoryRam: string;
    usage: string;
    diskIo: string;
    read: string;
    write: string;
    network: string;
    runningTelemetry: string;
    nativeBridge: string;
    searchProcess: string;
    waitingTitle: string;
    waitingDesc: string;
  };
  focuser: {
    subtitle: string;
    title: string;
    dndOn: string;
    dndOff: string;
    focusStudio: string;
    active: string;
    ready: string;
    remaining: string;
    targetPrefix: string;
    noTarget: string;
    pauseSession: string;
    startSession: string;
    reset: string;
    taskQueue: string;
    activeCount: string;
    cancel: string;
    addTask: string;
    taskNamePlaceholder: string;
    tagPlaceholder: string;
    add: string;
    emptyQueue: string;
    addFirstTask: string;
    queueThroughput: string;
    completed: string;
    todayFocus: string;
    completedSessions: string;
    cycles: string;
    currentStreak: string;
    days: string;
  };
  settings: {
    subtitle: string;
    title: string;
    desktopEnv: string;
    webEnv: string;
    languageTitle: string;
    languageDesc: string;
    appearanceTitle: string;
    appearanceDesc: string;
    accentTitle: string;
    accentDesc: string;
    fontFamily: string;
    ligaturesOn: string;
    fontScaling: string;
    base14: string;
    fontScalingDesc: string;
    compactDensity: string;
    compactDesc: string;
    capabilitiesTitle: string;
    capabilitiesDesc: string;
    colModule: string;
    colStatus: string;
    modCrossPlatform: string;
    statusCrossActive: string;
    modResource: string;
    statusDesktopActive: string;
    statusLocked: string;
    dataStorageTitle: string;
    dataStorageDesc: string;
    exportJson: string;
    clearCache: string;
    cacheCleared: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationSchema> = {
  tr: {
    nav: { overview: "Genel Bakış", codeBlocks: "Kod Blokları", devUtils: "Geliştirici Araçları", resourceMonitor: "Kaynak İzleyici", focuser: "Odaklayıcı", settings: "Ayarlar", modulesTitle: "ÇALIŞMA MODÜLLERİ" },
    topbar: { workspace: "Çalışma Alanı", engineReady: "Motor Hazır", searchPlaceholder: "Hızlı arama veya komut...", desktopApp: "Masaüstü", webMode: "Web Modu", notifications: "Bildirimler", profile: "Profil" },
    sidebar: { environment: "ORTAM", desktopTauri: "● Masaüstü (Tauri)", webBrowser: "● Web Tarayıcı", systemAccess: "Sistem Erişimi", full: "Tam Yetki", restricted: "Kısıtlı" },
    overview: {
      inventory: "ÇALIŞMA ENVANTERİ", stored: "kayıtlı", activeSnippets: "Aktif Kod Parçacığı", noLangData: "Henüz dil verisi yok", savedReady: "Kayıtlı kodlar hazır", storageLocal: "Depolama: Yerel", newSnippet: "+ Yeni Kod",
      flowEngine: "AKIŞ MOTORU TELEMETRİSİ", running: "● Çalışıyor", standby: "Beklemede", remaining: "KALAN", noActiveTarget: "Aktif hedef belirlenmedi", sprintCompleted: "Sprint Tamamlandı", tasks: "Görev",
      detectedRuntime: "ALGILANAN ORTAM", desktop: "Masaüstü", web: "Web", host: "Ana Sistem:", tauriWebView: "Tauri Masaüstü WebView", browserSandbox: "Tarayıcı Korumalı Alanı", resourceMonitor: "Kaynak İzleyici:", enabled: "Aktif", desktopOnly: "Sadece Masaüstü", localStorage: "Yerel Depolama:", ready: "Hazır",
      allSnippets: "Tümü", filterPlaceholder: "Kodlarda ara...", create: "+ Oluştur", noSnippetsTitle: "Henüz Kod Bloğu Eklenmedi", noSnippetsDesc: "Kod Blokları sayfasından kendi kod parçacıklarını ekleyebilirsin.", addCodeBlock: "+ Kod Bloğu Ekle",
      utilityMatrix: "Geliştirici Araçları", clientEngine: "İstemci Motoru", uuidGen: "UUID V4 ÜRETİCİ", uuidPlaceholder: "Üretmek için ↻ butonuna bas...", jsonProcessor: "JSON İŞLEMCİ", empty: "BOŞ", valid: "GEÇERLİ", invalidJson: "GEÇERSİZ JSON", jsonPlaceholder: '{"ornek": "Buraya JSON yapıştırın..."}', format: "Biçimlendir", minify: "Küçült", copy: "Kopyala",
      base64Codec: "BASE64 KODLAYICI", modeEncode: "MOD: ŞİFRELE", base64InPlaceholder: "Şifrelenecek metni yazın...", run: "Çalıştır", base64OutPlaceholder: "Base64 çıktısı burada görünecek...", unixTimestamp: "UNIX ZAMAN DAMGASI (UTC)", now: "Şimdi",
      focuserStudio: "Odak Stüdyosu", active: "AKTİF", idle: "BEKLEMEDE", pomodoro: "Pomodoro (25dk)", shortBreak: "Kısa Mola (5dk)", longBreak: "Uzun Mola (15dk)", deepSprint: "Derin Odak (50dk)", targetPrefix: "HEDEF", noTargetSelected: "HEDEF SEÇİLMEDİ", pause: "⏸ Duraklat", startSession: "▶ Başlat", addObjectivePlaceholder: "Yeni hedef ekle...", add: "+ Ekle", noObjectives: "Henüz oturum hedefi eklenmedi.",
      systemTelemetry: "Sistem Kaynak & Telemetri", desktopActive: "Masaüstü Aktif", desktopOnlyBadge: "🔒 Sadece Masaüstü", desktopOnlyMsg: "Bu alan yalnızca Tauri masaüstü uygulamasında çalışır.", desktopOnlySub: "Tarayıcı üzerinden sistem donanım verilerine erişilemez.", cpuLoad: "İŞLEMCİ YÜKÜ", rustSysinfoReady: "Rust sysinfo hazır", memoryHeap: "BELLEK (RAM)", tauriDetectedMsg: "Tauri Masaüstü algılandı. Rust komutu bağlandığında canlı veriler burada görünecek.",
    },
    codeBlocks: {
      codeRepository: "Kod Deposu", storedCount: "Kayıtlı", filterPlaceholder: "Kodlarda ara...", all: "Tümü", emptyList: "Henüz kayıtlı kod bloğu yok.", addFirstCode: "+ İlk Kodu Ekle", items: "Öğe", newBtn: "+ Yeni",
      createTitle: "Yeni Kod Bloğu Oluştur", cancel: "İptal", titlePlaceholder: "Başlık (Örn: Auth Middleware)", tagsPlaceholder: "Etiketler (virgülle ayırın: React, Tauri)", codePlaceholder: "// Kodunuzu buraya yazın veya yapıştırın...", saveCode: "✓ Kod Bloğunu Kaydet",
      copyCode: "❐ Kodu Kopyala", copied: "✓ Kopyalandı!", delete: "🗑 Sil", lines: "Satır", chars: "Karakter", syncedLocally: "● Yerel Olarak Senkronize", emptyEditorTitle: "Kod Alanı Boş", emptyEditorDesc: "Kendi kod parçacıklarını saklamak ve hızlıca kopyalamak için yeni bir blok oluştur.", addNewBlock: "+ Yeni Kod Bloğu Ekle", codeBlockLoadingError: "Kod blokları yüklenemedi:", codeBlockSavingError: "Kod bloğu kaydedilemedi:", codeBlockDeletingError: "Kod bloğu silinemedi:", editBtn: "✎ Düzenle", editTitle: "Kod Bloğunu Düzenle",
    },
    devUtils: {
      tools: { json: "JSON Biçimlendirici", base64: "Base64 Şifrele/Çöz", uuid: "UUID / Hash", jwt: "JWT Çözücü", regex: "Regex Testi" },
      zeroLatency: "SIFIR GECİKMELİ İSTEMCİ MOTORU", rawInputJson: "Ham JSON Girişi", bytes: "bayt", clear: "Temizle", jsonPlaceholder: "JSON verinizi buraya yapıştırın...", indentInfo: "• UTF-8   Girinti: 2 boşluk", autoParse: "Otomatik Çözümleme: Açık",
      waitingInput: "Giriş bekleniyor", validJson: "✓ Geçerli JSON", syntaxError: "✕ Sözdizimi Hatası", minify: "Küçült", copyFormatted: "❐ Biçimli Kopyala", outputPlaceholder: "// Biçimlendirilmiş JSON çıktısı burada görünecek...", standard: "• JSONSchema v7 Standardı", ready: "Hazır",
      interactiveEngine: "Etkileşimli Motor", transformPlaceholder: "Dönüştürmek istediğiniz metni yazın...", transformOutputPlaceholder: "Çıktı burada görünecek...", uuidGen: "UUID v4 Üretici", uuidPlaceholder: "Üretmek için ↻ tıklayın", randomBits: "122-bit rastgele", copy: "❐ Kopyala",
      timestampConv: "Zaman Damgası Dönüştürücü", realTimeClock: "Gerçek Zamanlı Saat", unixEpoch: "Unix Epoch:", utc: "UTC:", copyEpoch: "❐ Epoch Kopyala", sha256Hash: "SHA-256 Hızlı Özet", digest256: "256-Bit Özet", hashPlaceholder: "Hashlenecek metni yazın...", hashOutputPlaceholder: "Hash çıktısı burada görünecek...", copyHash: "❐ Hash Kopyala",
    },
    resourceMonitor: {
      desktopOnlyBadge: "SADECE MASAÜSTÜ MODÜLÜ", desktopOnlyTitle: "Kaynak İzleyici Yalnızca Masaüstünde Çalışır", desktopOnlyDesc: "İşlemci (CPU), RAM, Disk I/O ve çalışan sistem süreçlerini okumak işletim sistemi izni gerektirir. Web tarayıcıları bu verilere erişemez. Bu modül Tauri Masaüstü uygulamasında otomatik aktif olur.",
      cpuLoad: "İŞLEMCİ YÜKÜ", desktopLive: "Masaüstü Canlı", cores: "Çekirdek: --", rustReady: "Tauri Rust Hazır", memoryRam: "BELLEK (RAM)", usage: "Kullanım: 0%", diskIo: "DİSK OKUMA/YAZMA", read: "Okuma: 0 IOPS", write: "Yazma: 0 IOPS", network: "AĞ / TELEMETRİ",
      runningTelemetry: "Çalışan Süreçler & Sistem Telemetrisi", nativeBridge: "Yerel Köprü Aktif", searchProcess: "Süreç ara (PID veya ad)...", waitingTitle: "Rust Sistem Verisi Bekleniyor", waitingDesc: "Masaüstü ortamı doğrulandı. Tauri backend'ine sysinfo crate'ini bağlayıp invoke() ile veriyi çektiğinde süreç tablosu burada canlı akacaktır.",
    },
    focuser: {
      subtitle: "TELEMETRİ / AKIŞ DURUMU", title: "Odak Motoru", dndOn: "⊘ RAHATSIZ ETME AÇIK", dndOff: "RAHATSIZ ETME KAPALI", focusStudio: "⏱ ODAK STÜDYOSU", active: "AKTİF", ready: "HAZIR", remaining: "KALAN SÜRE", targetPrefix: "Hedef", noTarget: "Aktif görev seçilmedi",
      pauseSession: "⏸ Oturumu Duraklat", startSession: "▶ Oturumu Başlat", reset: "↻ Sıfırla", taskQueue: "Görev Kuyruğu", activeCount: "AKTİF", cancel: "İptal", addTask: "+ Görev Ekle", taskNamePlaceholder: "Görev adını yazın...", tagPlaceholder: "Etiket (Örn: Rust, UI)", add: "Ekle",
      emptyQueue: "Görev kuyruğu boş.", addFirstTask: "+ İlk Görevi Ekle", queueThroughput: "KUYRUK İLERLEMESİ", completed: "Tamamlandı", todayFocus: "BUGÜNKÜ ODAKLANMA", completedSessions: "TAMAMLANAN OTURUMLAR", cycles: "Döngü", currentStreak: "MEVCUT SERİ", days: "Gün",
    },
    settings: {
      subtitle: "DEVPULSE ÇEKİRDEK / İSTEMCİ YAPILANDIRMASI", title: "Sistem Ayarları", desktopEnv: "Masaüstü Ortamı", webEnv: "Web Ortamı", languageTitle: "Arayüz Dili", languageDesc: "Uygulamanın görüntüleneceği dili seçin",
      appearanceTitle: "Görünüm & Editör", appearanceDesc: "Görünüm temasını ve kod editörü ayarlarını özelleştir", accentTitle: "Dinamik Tema Rengi", accentDesc: "Uygulama genelindeki ana vurgu rengini değiştirir", fontFamily: "Editör Yazı Tipi", ligaturesOn: "LİGATÜRLER: AÇIK",
      fontScaling: "Yazı Boyutu Ölçeği", base14: "VARSAYILAN: 14PX", fontScalingDesc: "Kod alanlarının yazı boyutunu ayarla", compactDensity: "Sıkışık Çalışma Alanı", compactDesc: "Daha kompakt arayüz boşlukları kullan",
      capabilitiesTitle: "Platform Yetenekleri", capabilitiesDesc: "Mevcut çalışma ortamına göre otomatik aktif edilen özellikler", colModule: "MODÜL", colStatus: "MEVCUT DURUM", modCrossPlatform: "Kod Blokları, Geliştirici Araçları & Odaklayıcı", statusCrossActive: "● Aktif (Tüm Platformlar)", modResource: "Kaynak İzleyici (CPU, RAM, Süreçler)", statusDesktopActive: "● Aktif (Tauri Masaüstü)", statusLocked: "🔒 Kilitli (Masaüstü Gerektirir)",
      dataStorageTitle: "Veri & Depolama", dataStorageDesc: "Ayarlarını dışa aktar veya yerel önbelleği temizle", exportJson: "⬇ Ayarları JSON İndir", clearCache: "🗑 Yerel Önbelleği Temizle", cacheCleared: "Yerel önbellek temizlendi!",
    },
  },

  en: {
    nav: { overview: "Overview", codeBlocks: "Code Blocks", devUtils: "Dev Utils", resourceMonitor: "Resource Monitor", focuser: "Focuser", settings: "Settings", modulesTitle: "WORKSPACE MODULES" },
    topbar: { workspace: "Workspace", engineReady: "Engine Ready", searchPlaceholder: "Quick search or command...", desktopApp: "Desktop App", webMode: "Web Mode", notifications: "Notifications", profile: "Profile" },
    sidebar: { environment: "ENVIRONMENT", desktopTauri: "● Desktop (Tauri)", webBrowser: "● Web Browser", systemAccess: "System Access", full: "Full", restricted: "Restricted" },
    overview: {
      inventory: "WORKSPACE INVENTORY", stored: "stored", activeSnippets: "Active Snippets & Stashes", noLangData: "No language data yet", savedReady: "Saved snippets ready", storageLocal: "Storage: Local", newSnippet: "+ New Snippet",
      flowEngine: "FLOW ENGINE TELEMETRY", running: "● Running", standby: "Standby", remaining: "REMAINING", noActiveTarget: "No active target selected", sprintCompleted: "Sprint Completed", tasks: "Tasks",
      detectedRuntime: "DETECTED RUNTIME", desktop: "Desktop", web: "Web", host: "Host:", tauriWebView: "Tauri Native WebView", browserSandbox: "Browser Sandbox", resourceMonitor: "Resource Monitor:", enabled: "Enabled", desktopOnly: "Desktop Only", localStorage: "Local Storage:", ready: "Ready",
      allSnippets: "All Snippets", filterPlaceholder: "Filter snippets...", create: "+ Create", noSnippetsTitle: "No Code Blocks Added Yet", noSnippetsDesc: "You can add your own code snippets from the Code Blocks page.", addCodeBlock: "+ Add Code Block",
      utilityMatrix: "Dev Utility Matrix", clientEngine: "Client Engine", uuidGen: "UUID V4 GENERATOR", uuidPlaceholder: "Click ↻ to generate...", jsonProcessor: "JSON STREAM PROCESSOR", empty: "EMPTY", valid: "VALID", invalidJson: "INVALID JSON", jsonPlaceholder: '{"example": "Paste JSON here..."}', format: "Format", minify: "Minify", copy: "Copy",
      base64Codec: "BASE64 CODEC", modeEncode: "MODE: ENCODE", base64InPlaceholder: "Enter text to encode...", run: "Run", base64OutPlaceholder: "Base64 output will appear here...", unixTimestamp: "UNIX TIMESTAMP (UTC EPOCH)", now: "Now",
      focuserStudio: "Focuser Studio", active: "ACTIVE", idle: "IDLE", pomodoro: "Pomodoro (25m)", shortBreak: "Short Break (5m)", longBreak: "Long Break (15m)", deepSprint: "Deep Sprint (50m)", targetPrefix: "TARGET", noTargetSelected: "NO TARGET SELECTED", pause: "⏸ Pause", startSession: "▶ Start Session", addObjectivePlaceholder: "Add new objective...", add: "+ Add", noObjectives: "No session objectives added yet.",
      systemTelemetry: "System Resource & Telemetry", desktopActive: "Desktop Active", desktopOnlyBadge: "🔒 Desktop Only", desktopOnlyMsg: "This section only works in the Tauri desktop app.", desktopOnlySub: "System hardware metrics cannot be accessed from a web browser.", cpuLoad: "CPU LOAD", rustSysinfoReady: "Rust sysinfo ready", memoryHeap: "MEMORY HEAP", tauriDetectedMsg: "Tauri Desktop detected. Live metrics will appear once Rust commands are connected.",
    },
    codeBlocks: {
      codeRepository: "Code Repository", storedCount: "Stored", filterPlaceholder: "Filter snippets...", all: "All", emptyList: "No saved code blocks yet.", addFirstCode: "+ Add First Snippet", items: "Items", newBtn: "+ New",
      createTitle: "Create New Code Block", cancel: "Cancel", titlePlaceholder: "Title (e.g. Auth Middleware)", tagsPlaceholder: "Tags (comma separated: React, Tauri)", codePlaceholder: "// Write or paste your code here...", saveCode: "✓ Save Code Block",
      copyCode: "❐ Copy Code", copied: "✓ Copied!", delete: "🗑 Delete", lines: "Lines", chars: "Chars", syncedLocally: "● Synced Locally", emptyEditorTitle: "Code Editor Empty", emptyEditorDesc: "Create a new block to store and quickly copy your code snippets.", addNewBlock: "+ Add Code Block", codeBlockLoadingError: "Code blocks could not be loaded:", codeBlockDeletingError: "The code block could not be deleted:", codeBlockSavingError: "The code block could not be saved:", editBtn: "✎ Edit", editTitle: "Edit Code Block",
    },
    devUtils: {
      tools: { json: "JSON Formatter", base64: "Base64 Encode/Decode", uuid: "UUID / Hash", jwt: "JWT Decoder", regex: "Regex Tester" },
      zeroLatency: "ZERO-LATENCY CLIENT ENGINE", rawInputJson: "Raw Input JSON", bytes: "bytes", clear: "Clear", jsonPlaceholder: "Paste your JSON data here...", indentInfo: "• UTF-8   Indentation: 2 spaces", autoParse: "Auto-parse: Enabled",
      waitingInput: "Waiting for input", validJson: "✓ Valid JSON", syntaxError: "✕ Syntax Error", minify: "Minify", copyFormatted: "❐ Copy Formatted", outputPlaceholder: "// Formatted JSON output will appear here...", standard: "• JSONSchema v7 Standard", ready: "Ready",
      interactiveEngine: "Interactive Engine", transformPlaceholder: "Type text to transform...", transformOutputPlaceholder: "Output will appear here...", uuidGen: "UUID v4 Generator", uuidPlaceholder: "Click ↻ to generate", randomBits: "122-bit random", copy: "❐ Copy",
      timestampConv: "Timestamp Converter", realTimeClock: "Real-Time Clock", unixEpoch: "Unix Epoch:", utc: "UTC:", copyEpoch: "❐ Copy Epoch", sha256Hash: "SHA-256 Quick Hash", digest256: "256-Bit Digest", hashPlaceholder: "Type text to hash...", hashOutputPlaceholder: "Hash output will appear here...", copyHash: "❐ Copy Hash",
    },
    resourceMonitor: {
      desktopOnlyBadge: "DESKTOP ONLY MODULE", desktopOnlyTitle: "Resource Monitor Only Runs on Desktop", desktopOnlyDesc: "Reading CPU, RAM, Disk I/O, and active OS processes requires native operating system permissions. Web browsers block this for security. This module activates automatically inside the Tauri Desktop app.",
      cpuLoad: "CPU LOAD", desktopLive: "Desktop Live", cores: "Cores: --", rustReady: "Tauri Rust Ready", memoryRam: "MEMORY (RAM)", usage: "Usage: 0%", diskIo: "DISK SECTOR I/O", read: "Read: 0 IOPS", write: "Write: 0 IOPS", network: "NETWORK / TELEMETRY",
      runningTelemetry: "Running Processes & System Telemetry", nativeBridge: "Native Bridge Active", searchProcess: "Search process (PID or name)...", waitingTitle: "Waiting for Rust System Data", waitingDesc: "Desktop environment verified. Once you connect the sysinfo crate in the Tauri backend and fetch via invoke(), live processes will stream here.",
    },
    focuser: {
      subtitle: "TELEMETRY / FLOW STATE", title: "Focus Engine", dndOn: "⊘ DND ON", dndOff: "DND OFF", focusStudio: "⏱ FOCUS STUDIO", active: "ACTIVE", ready: "READY", remaining: "REMAINING", targetPrefix: "Target", noTarget: "No active task selected",
      pauseSession: "⏸ Pause Session", startSession: "▶ Start Session", reset: "↻ Reset", taskQueue: "Task Queue", activeCount: "ACTIVE", cancel: "Cancel", addTask: "+ Add Task", taskNamePlaceholder: "Enter task name...", tagPlaceholder: "Tag (e.g. Rust, UI)", add: "Add",
      emptyQueue: "Task queue is empty.", addFirstTask: "+ Add First Task", queueThroughput: "QUEUE THROUGHPUT", completed: "Completed", todayFocus: "TODAY'S FOCUS TIME", completedSessions: "COMPLETED SESSIONS", cycles: "Cycles", currentStreak: "CURRENT STREAK", days: "Days",
    },
    settings: {
      subtitle: "DEVPULSE CORE / CLIENT CONFIG", title: "System Settings", desktopEnv: "Desktop Environment", webEnv: "Web Environment", languageTitle: "Interface Language", languageDesc: "Choose display language",
      appearanceTitle: "Appearance & Editor", appearanceDesc: "Customize the visual theme and code editing experience", accentTitle: "Theme Accent Dynamic", accentDesc: "Changes the primary highlight color across the entire app", fontFamily: "Editor Font Family", ligaturesOn: "LIGATURES: ON",
      fontScaling: "Font Size Scaling", base14: "BASE: 14PX", fontScalingDesc: "Calibrate font size for code cells", compactDensity: "Compact Workspace Density", compactDesc: "Use tighter spacing and compact UI layout",
      capabilitiesTitle: "Platform Capabilities", capabilitiesDesc: "Features automatically enabled based on your runtime environment", colModule: "MODULE", colStatus: "CURRENT STATUS", modCrossPlatform: "Code Blocks, Dev Utils & Focuser", statusCrossActive: "● Active (Cross-Platform)", modResource: "Resource Monitor (CPU, RAM, Processes)", statusDesktopActive: "● Active (Tauri Desktop)", statusLocked: "🔒 Locked (Requires Desktop)",
      dataStorageTitle: "Data & Storage", dataStorageDesc: "Export your settings or clear local cache", exportJson: "⬇ Export Workspace JSON", clearCache: "🗑 Clear Local Cache & Reset", cacheCleared: "Local cache cleared!",
    },
  },

  ru: {
    nav: { overview: "Обзор", codeBlocks: "Блоки кода", devUtils: "Инструменты", resourceMonitor: "Монитор ресурсов", focuser: "Фокус", settings: "Настройки", modulesTitle: "МОДУЛИ ПРОСТРАНСТВА" },
    topbar: { workspace: "Пространство", engineReady: "Движок готов", searchPlaceholder: "Быстрый поиск или команда...", desktopApp: "Десктоп", webMode: "Веб-режим", notifications: "Уведомления", profile: "Профиль" },
    sidebar: { environment: "СРЕДА", desktopTauri: "● Десктоп (Tauri)", webBrowser: "● Веб-браузер", systemAccess: "Доступ к системе", full: "Полный", restricted: "Ограничен" },
    overview: {
      inventory: "ИНВЕНТАРЬ ПРОСТРАНСТВА", stored: "сохранено", activeSnippets: "Активных сниппетов", noLangData: "Данных о языках пока нет", savedReady: "Сниппеты готовы", storageLocal: "Хранилище: Локальное", newSnippet: "+ Новый код",
      flowEngine: "ТЕЛЕМЕТРИЯ ПОТОКА", running: "● Активен", standby: "Ожидание", remaining: "ОСТАЛОСЬ", noActiveTarget: "Активная цель не выбрана", sprintCompleted: "Спринт выполнен", tasks: "Задач",
      detectedRuntime: "ОБНАРУЖЕННАЯ СРЕДА", desktop: "Десктоп", web: "Веб", host: "Хост:", tauriWebView: "Tauri Десктоп WebView", browserSandbox: "Песочница браузера", resourceMonitor: "Монитор ресурсов:", enabled: "Включён", desktopOnly: "Только десктоп", localStorage: "Локальное хранилище:", ready: "Готово",
      allSnippets: "Все сниппеты", filterPlaceholder: "Поиск сниппетов...", create: "+ Создать", noSnippetsTitle: "Блоки кода ещё не добавлены", noSnippetsDesc: "Вы можете добавить собственные фрагменты кода на странице «Блоки кода».", addCodeBlock: "+ Добавить блок кода",
      utilityMatrix: "Матрица утилит", clientEngine: "Клиентский движок", uuidGen: "ГЕНЕРАТОР UUID V4", uuidPlaceholder: "Нажмите ↻ для генерации...", jsonProcessor: "ОБРАБОТЧИК JSON", empty: "ПУСТО", valid: "ВАЛИДНЫЙ", invalidJson: "ОШИБКА JSON", jsonPlaceholder: '{"пример": "Вставьте JSON сюда..."}', format: "Формат", minify: "Сжать", copy: "Копировать",
      base64Codec: "КОДЕР BASE64", modeEncode: "РЕЖИМ: КОДИРОВАНИЕ", base64InPlaceholder: "Введите текст для кодирования...", run: "Выполнить", base64OutPlaceholder: "Результат Base64 появится здесь...", unixTimestamp: "UNIX МЕТКА ВРЕМЕНИ (UTC)", now: "Сейчас",
      focuserStudio: "Студия фокуса", active: "АКТИВЕН", idle: "ОЖИДАНИЕ", pomodoro: "Помодоро (25м)", shortBreak: "Короткий перерыв (5м)", longBreak: "Длинный перерыв (15м)", deepSprint: "Глубокая работа (50м)", targetPrefix: "ЦЕЛЬ", noTargetSelected: "ЦЕЛЬ НЕ ВЫБРАНА", pause: "⏸ Пауза", startSession: "▶ Начать сессию", addObjectivePlaceholder: "Добавить новую цель...", add: "+ Добавить", noObjectives: "Цели сессии ещё не добавлены.",
      systemTelemetry: "Ресурсы и телеметрия системы", desktopActive: "Десктоп активен", desktopOnlyBadge: "🔒 Только десктоп", desktopOnlyMsg: "Этот раздел работает только в десктоп-приложении Tauri.", desktopOnlySub: "Доступ к данным оборудования из браузера ограничен.", cpuLoad: "НАГРУЗКА CPU", rustSysinfoReady: "Rust sysinfo готов", memoryHeap: "ПАМЯТЬ (RAM)", tauriDetectedMsg: "Обнаружен Tauri Десктоп. Живые данные появятся после подключения команд Rust.",
    },
    codeBlocks: {
      codeRepository: "Репозиторий кода", storedCount: "Сохранено", filterPlaceholder: "Поиск сниппетов...", all: "Все", emptyList: "Сохранённых блоков кода пока нет.", addFirstCode: "+ Добавить первый код", items: "Элементов", newBtn: "+ Новый",
      createTitle: "Создать новый блок кода", cancel: "Отмена", titlePlaceholder: "Название (напр. Auth Middleware)", tagsPlaceholder: "Теги (через запятую: React, Tauri)", codePlaceholder: "// Напишите или вставьте ваш код сюда...", saveCode: "✓ Сохранить блок кода",
      copyCode: "❐ Копировать код", copied: "✓ Скопировано!", delete: "🗑 Удалить", lines: "Строк", chars: "Символов", syncedLocally: "● Локально синхронизировано", emptyEditorTitle: "Редактор пуст", emptyEditorDesc: "Создайте новый блок для хранения и быстрого копирования фрагментов кода.", addNewBlock: "+ Добавить блок кода", codeBlockLoadingError: "Не удалось загрузить блоки кода:", codeBlockSavingError: "Блок кода не удалось сохранить:", codeBlockDeletingError: "Блок кода не удалось удалить", editBtn: "✎ Изменить", editTitle: "Редактировать блок кода",
    },
    devUtils: {
      tools: { json: "JSON Форматтер", base64: "Base64 Кодер", uuid: "UUID / Хэш", jwt: "JWT Декодер", regex: "Тест Regex" },
      zeroLatency: "КЛИЕНТСКИЙ ДВИЖОК БЕЗ ЗАДЕРЖЕК", rawInputJson: "Исходный JSON", bytes: "байт", clear: "Очистить", jsonPlaceholder: "Вставьте JSON данные сюда...", indentInfo: "• UTF-8   Отступ: 2 пробела", autoParse: "Авторазбор: Включён",
      waitingInput: "Ожидание ввода", validJson: "✓ Валидный JSON", syntaxError: "✕ Ошибка синтаксиса", minify: "Сжать", copyFormatted: "❐ Копировать", outputPlaceholder: "// Отформатированный JSON появится здесь...", standard: "• Стандарт JSONSchema v7", ready: "Готов",
      interactiveEngine: "Интерактивный движок", transformPlaceholder: "Введите текст для преобразования...", transformOutputPlaceholder: "Результат появится здесь...", uuidGen: "Генератор UUID v4", uuidPlaceholder: "Нажмите ↻ для генерации", randomBits: "122 бита энтропии", copy: "❐ Копировать",
      timestampConv: "Конвертер времени", realTimeClock: "Часы реального времени", unixEpoch: "Unix Epoch:", utc: "UTC:", copyEpoch: "❐ Копировать Epoch", sha256Hash: "Быстрый хэш SHA-256", digest256: "256-бит дайджест", hashPlaceholder: "Введите текст для хэширования...", hashOutputPlaceholder: "Хэш появится здесь...", copyHash: "❐ Копировать хэш",
    },
    resourceMonitor: {
      desktopOnlyBadge: "МОДУЛЬ ТОЛЬКО ДЛЯ ДЕСКТОПА", desktopOnlyTitle: "Монитор ресурсов работает только на десктопе", desktopOnlyDesc: "Чтение нагрузки CPU, RAM, Диска I/O и системных процессов требует прав ОС. Веб-браузеры блокируют доступ. Модуль автоматически активируется в приложении Tauri.",
      cpuLoad: "НАГРУЗКА CPU", desktopLive: "Десктоп Live", cores: "Ядра: --", rustReady: "Tauri Rust Готов", memoryRam: "ПАМЯТЬ (RAM)", usage: "Занято: 0%", diskIo: "ДИСК I/O", read: "Чтение: 0 IOPS", write: "Запись: 0 IOPS", network: "СЕТЬ / ТЕЛЕМЕТРИЯ",
      runningTelemetry: "Активные процессы и телеметрия системы", nativeBridge: "Нативный мост активен", searchProcess: "Поиск процесса (PID или имя)...", waitingTitle: "Ожидание системных данных Rust", waitingDesc: "Среда десктопа подтверждена. Подключите библиотеку sysinfo в бэкенде Tauri и вызовите через invoke(), чтобы увидеть процессы.",
    },
    focuser: {
      subtitle: "ТЕЛЕМЕТРИЯ / СОСТОЯНИЕ ПОТОКА", title: "Движок фокуса", dndOn: "⊘ НЕ БЕСПОКОИТЬ ВКЛ", dndOff: "НЕ БЕСПОКОИТЬ ВЫКЛ", focusStudio: "⏱ СТУДИЯ ФОКУСА", active: "АКТИВЕН", ready: "ГОТОВ", remaining: "ОСТАЛОСЬ", targetPrefix: "Цель", noTarget: "Активная задача не выбрана",
      pauseSession: "⏸ Пауза", startSession: "▶ Начать сессию", reset: "↻ Сброс", taskQueue: "Очередь задач", activeCount: "АКТИВНО", cancel: "Отмена", addTask: "+ Добавить", taskNamePlaceholder: "Введите название задачи...", tagPlaceholder: "Тег (напр. Rust, UI)", add: "Добавить",
      emptyQueue: "Очередь задач пуста.", addFirstTask: "+ Добавить первую задачу", queueThroughput: "ПРОГРЕСС ОЧЕРЕДИ", completed: "Выполнено", todayFocus: "ФОКУС ЗА СЕГОДНЯ", completedSessions: "ЗАВЕРШЕНО СЕССИЙ", cycles: "Циклов", currentStreak: "ТЕКУЩАЯ СЕРИЯ", days: "Дней",
    },
    settings: {
      subtitle: "DEVPULSE CORE / КОНФИГУРАЦИЯ", title: "Системные настройки", desktopEnv: "Среда десктопа", webEnv: "Веб-среда", languageTitle: "Язык интерфейса", languageDesc: "Выберите язык отображения",
      appearanceTitle: "Внешний вид и редактор", appearanceDesc: "Настройте цветовую тему и параметры редактора кода", accentTitle: "Динамический цвет темы", accentDesc: "Изменяет основной акцентный цвет во всём приложении", fontFamily: "Шрифт редактора", ligaturesOn: "ЛИГАТУРЫ: ВКЛ",
      fontScaling: "Размер шрифта", base14: "БАЗА: 14PX", fontScalingDesc: "Настройте размер шрифта в блоках кода", compactDensity: "Компактный интерфейс", compactDesc: "Использовать более плотные отступы",
      capabilitiesTitle: "Возможности платформы", capabilitiesDesc: "Функции, автоматически включённые для текущей среды", colModule: "МОДУЛЬ", colStatus: "СТАТУС", modCrossPlatform: "Блоки кода, Утилиты и Фокус", statusCrossActive: "● Активно (Кроссплатформенно)", modResource: "Монитор ресурсов (CPU, RAM, Процессы)", statusDesktopActive: "● Активно (Tauri Десктоп)", statusLocked: "🔒 Заблокировано (Нужен десктоп)",
      dataStorageTitle: "Данные и хранилище", dataStorageDesc: "Экспортируйте настройки или очистите локальный кэш", exportJson: "⬇ Экспорт JSON", clearCache: "🗑 Очистить локальный кэш", cacheCleared: "Локальный кэш очищен!",
    },
  },
};