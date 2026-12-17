/* ============================================================
   Windows Quest — Projects + checkpoints for the Windows track
   Structural checks on written commands / explanations (no runtime here).
   ============================================================ */
(function () {
  "use strict";

  const projects = [
    {
      id: "win-u1",
      title: "مشروع الوحدة: أول 10 أوامر للمطور",
      brief: "اكتب قائمة أوامر مختصرة (CMD أو PowerShell) تنفذ المهام التالية: اعرض ملفات الفولدر الحالي، غيّر الفولدر لفولدر Projects، ارجع للخلف خطوة، اعمل فولدر جديد اسمه demo، اعرض كل الملفات المخفية، وابحث عن كلمة TODO في ملفات .js. اشرح الفرق بين CMD وPowerShell في سطرين.",
      requirements: [
        "أمر لعرض محتويات الفولدر (dir أو Get-ChildItem)",
        "أمر للدخول على فولدر (cd أو Set-Location)",
        "أمر للرجوع للخلف (cd ..)",
        "أمر إنشاء فولدر (mkdir)",
        "أمر لعرض الملفات المخفية (dir /a أو -Force)",
        "أمر بحث في الملفات (findstr أو Select-String)",
        "الفرق بين CMD وPowerShell",
        "رمز الأنبوب | أو إعادة التوجيه"
      ],
      checks: [
        { label: "عرض محتويات الفولدر", patterns: ["\\bdir\\b", "get-childitem", "\\bls\\b"] },
        { label: "الدخول على فولدر", patterns: ["\\bcd\\b", "set-location"] },
        { label: "الرجوع للخلف", patterns: ["cd\\s*\\.\\.", "set-location\\s+\\.\\."] },
        { label: "إنشاء فولدر", patterns: ["mkdir", "new-item"] },
        { label: "عرض الملفات المخفية", patterns: ["/a\\b", "-force", "hidden"] },
        { label: "البحث في الملفات", patterns: ["findstr", "select-string", "grep"] },
        { label: "الفرق بين CMD وPowerShell", patterns: ["powershell", "cmd", "كائن", "object", "verb-noun"] },
        { label: "أنبوب أو إعادة توجيه", patterns: ["\\|", ">", "pipe", "أنبوب"] }
      ]
    },
    {
      id: "win-u2",
      title: "مشروع الوحدة: نسخة احتياطية وبحث في الملفات",
      brief: "اكتب سكريبت أو قائمة أوامر لعمل نسخة احتياطية من فولدر C:\\Projects\\app إلى D:\\Backup\\app مع كل المحتويات، ثم ابحث عن كل ملفات .log داخل المشروع، واعرض آخر 20 سطر من app.log، واعمل أرشيف zip للمشروع، واذكر كيف تخفي ملفًا ثم ترجّعه، وكيف تحذف فولدرًا بكل محتوياته.",
      requirements: [
        "نسخ الفولدر كامل (xcopy /E أو robocopy أو Copy-Item -Recurse)",
        "البحث عن ملفات .log (dir /s أو Get-ChildItem -Recurse)",
        "عرض آخر أسطر من اللوج (Get-Content -Tail)",
        "ضغط المشروع (Compress-Archive أو tar)",
        "إخفاء وإظهار ملف (attrib +h / -h أو Attributes)",
        "حذف فولدر بكل محتوياته (rmdir /s /q أو Remove-Item -Recurse)",
        "استخدام متغير بيئة بدل مسار المستخدم",
        "شرح الفرق بين > و>> أو /MIR"
      ],
      checks: [
        { label: "نسخ الفولدر كامل", patterns: ["robocopy", "xcopy", "copy-item"] },
        { label: "البحث عن ملفات log", patterns: ["\\.log", "/s\\b", "-recurse", "filter"] },
        { label: "عرض آخر أسطر", patterns: ["-tail", "get-content", "\\btype\\b"] },
        { label: "ضغط أرشيف", patterns: ["compress-archive", "\\btar\\b", "\\.zip"] },
        { label: "إخفاء / إظهار ملف", patterns: ["attrib", "attributes", "hidden"] },
        { label: "حذف فولدر كامل", patterns: ["rmdir", "remove-item", "\\brd\\b"] },
        { label: "متغير بيئة", patterns: ["%userprofile%", "\\$env:", "%temp%", "%appdata%"] },
        { label: "الفرق بين > و>> أو /MIR", patterns: [">>", "/mir", "append", "يمسح", "يضيف"] }
      ]
    },
    {
      id: "win-u3",
      title: "مشروع الوحدة: تشخيص البورت 5000 واختبار API",
      brief: "مشروع .NET Web API مش راضي يشتغل ويقول إن البورت 5000 مستخدم. اكتب خطوات الحل بالأوامر: اعرف إيه العملية اللي حاجزة البورت، اعرض تفاصيلها، اقفلها قسريًا، ثم اختبر endpoint على http://localhost:5000/weatherforecast بأمرين مختلفين (curl.exe وInvoke-RestMethod). واذكر أمرًا لفحص الاتصال العام وأمرًا لمسح كاش الـ DNS.",
      requirements: [
        "أمر فلترة البورت (netstat -ano | findstr :5000)",
        "معرفة العملية من الـ PID (tasklist أو Get-Process)",
        "إغلاق العملية قسريًا (taskkill /PID ... /F أو Stop-Process)",
        "اختبار endpoint بـ curl.exe",
        "اختبار endpoint بـ Invoke-RestMethod أو Invoke-WebRequest",
        "أمر فحص اتصال/بينج (Test-NetConnection أو ping)",
        "مسح كاش DNS (ipconfig /flushdns)"
      ],
      checks: [
        { label: "فلترة البورت", patterns: ["netstat", "get-nettcpconnection"] },
        { label: "معرفة العملية من الـ PID", patterns: ["tasklist", "get-process"] },
        { label: "إغلاق العملية قسريًا", patterns: ["taskkill", "stop-process"] },
        { label: "اختبار بـ curl", patterns: ["curl\\.exe", "\\bcurl\\b"] },
        { label: "اختبار بـ PowerShell", patterns: ["invoke-restmethod", "invoke-webrequest", "\\biwr\\b", "\\birm\\b"] },
        { label: "فحص اتصال", patterns: ["test-netconnection", "ping", "test-connection", "tracert"] },
        { label: "مسح كاش DNS", patterns: ["flushdns"] }
      ]
    },
    {
      id: "win-u4",
      title: "مشروع الوحدة: إدارة الخدمات والمهام المجدولة",
      brief: "اكتب أوامر لإدارة خدمة SQL Server الافتراضية (MSSQLSERVER): اعرض حالتها، أوقفها، شغّلها تاني، وغيّر نوع بدءها إلى Manual. وبعدين أنشئ مهمة مجدولة يوميًا الساعة 2:00 صباحًا تعمل نسخة احتياطية بـ robocopy، واذكر أمرين لعرض العمليات ذات الاستهلاك العالي وطريقة إغلاق عملية معلقة.",
      requirements: [
        "عرض حالة الخدمة (Get-Service -Name MSSQLSERVER أو sc query)",
        "إيقاف وتشغيل الخدمة (Stop-Service / Start-Service أو sc / net)",
        "تغيير نوع البدء (Set-Service -StartupType Manual أو sc config)",
        "إنشاء مهمة مجدولة (schtasks /create أو Register-ScheduledTask)",
        "جدولة يومية الساعة 02:00 (/sc daily /st 02:00 أو New-ScheduledTaskTrigger)",
        "عرض أعلى العمليات استهلاكًا (Get-Process | Sort-Object ...)",
        "إغلاق عملية معلقة (Stop-Process أو taskkill /F)"
      ],
      checks: [
        { label: "عرض حالة الخدمة", patterns: ["get-service", "sc\\s+query", "net\\s+start"] },
        { label: "تشغيل / إيقاف الخدمة", patterns: ["stop-service", "start-service", "restart-service", "sc\\s+stop", "sc\\s+start", "net\\s+stop", "net\\s+start"] },
        { label: "تغيير نوع البدء", patterns: ["set-service", "startupType", "sc\\s+config", "demand", "manual"] },
        { label: "إنشاء مهمة مجدولة", patterns: ["schtasks", "register-scheduledtask", "new-scheduledtask"] },
        { label: "جدولة يومية 02:00", patterns: ["daily", "02:00", "2am", "2:00", "new-scheduledtasktrigger"] },
        { label: "أعلى العمليات استهلاكًا", patterns: ["sort-object", "/fi", "memusage", "tasklist", "get-process"] },
        { label: "إغلاق عملية معلقة", patterns: ["stop-process", "taskkill"] }
      ]
    },
    {
      id: "win-u5",
      title: "مشروع الوحدة: تقرير نظام وصلاحيات",
      brief: "أنت مسؤول عن جهاز تطوير جديد. اكتب أوامر تعرض بها: معلومات النظام والعتاد، اسم المستخدم الحالي، اسم الخدمة وإصدار النظام، حجم الرامات، حالة ملفات النظام (فحص sfc)، مستخدمًا جديدًا وضمّه لمجموعة Administrators، ومنح مستخدم صلاحية كاملة على فولدر C:\\Projects\\app، واذكر كيف تقرأ قيمة من الريجستري وكيف تلغي إيقاف تشغيل كان مجدولًا.",
      requirements: [
        "معلومات النظام (systeminfo أو Get-ComputerInfo)",
        "مستخدم الجهاز الحالي (whoami)",
        "الرامات (Get-CimInstance Win32_PhysicalMemory أو wmic)",
        "فحص ملفات النظام (sfc /scannow)",
        "إضافة مستخدم (net user ... /add أو New-LocalUser)",
        "إضافة المستخدم لمجموعة المديرين (net localgroup administrators ... /add)",
        "منح صلاحيات فولدر (icacls ... /grant)",
        "قراءة من الريجستري (reg query أو Get-ItemProperty) وإلغاء الإيقاف (shutdown /a)"
      ],
      checks: [
        { label: "معلومات النظام", patterns: ["systeminfo", "get-computerinfo", "get-ciminstance"] },
        { label: "مستخدم الجهاز الحالي", patterns: ["whoami", "%username%", "\\$env:username"] },
        { label: "الرامات / العتاد", patterns: ["win32_physicalmemory", "totalphysicalmemory", "get-ciminstance", "wmic"] },
        { label: "فحص ملفات النظام", patterns: ["sfc\\s+/scannow", "\\bsfc\\b"] },
        { label: "إضافة مستخدم", patterns: ["net\\s+user", "new-localuser", "/add"] },
        { label: "مجموعة المديرين", patterns: ["localgroup", "administrators", "add-localgroupmember"] },
        { label: "صلاحيات فولدر", patterns: ["icacls", "takeown", "/grant"] },
        { label: "الريجستري", patterns: ["reg\\s+query", "get-itemproperty", "hkcu", "hklm", "regedit"] },
        { label: "إلغاء إيقاف التشغيل", patterns: ["shutdown\\s+/a", "shutdown /a"] }
      ]
    },
    {
      id: "win-u6",
      title: "مشروع الوحدة: تجهيز بيئة تطوير على ويندوز",
      brief: "جهاز جديد محتاج تجهيز كامل لمطور .NET وNode: اكتب أوامر PowerShell/winget لتثبيت .NET SDK 8 وGit وNode LTS وVS Code، ثم فعّل سياسة تنفيذ سكريبتات آمنة للمستخدم الحالي، واعرض إصدارات الأدوات، وأنشئ مشروع Web API جديد وشغّله، وشغّل مجموعة حاويات بـ Docker، واذكر أمر التحقق من خدمة SQL Server واختبار endpoint بـ PowerShell.",
      requirements: [
        "تثبيت ‎.NET SDK 8 عبر winget",
        "تثبيت Git وNode وVS Code عبر winget",
        "سياسة التنفيذ RemoteSigned للمستخدم الحالي",
        "التحقق من الإصدارات (dotnet --info / git --version / node -v)",
        "إنشاء وتشغيل مشروع webapi (dotnet new webapi / dotnet run)",
        "تشغيل Docker Compose",
        "التحقق من خدمة SQL Server (Get-Service -Name MSSQLSERVER)",
        "اختبار endpoint بـ Invoke-WebRequest أو Invoke-RestMethod"
      ],
      checks: [
        { label: "تثبيت ‎.NET SDK 8", patterns: ["winget\\s+install", "microsoft\\.dotnet\\.sdk\\.8"] },
        { label: "تثبيت Git/Node/VS Code", patterns: ["git\\.git", "openjs\\.nodejs", "visualstudiocode", "winget\\s+install"] },
        { label: "سياسة التنفيذ", patterns: ["set-executionpolicy", "remotesigned"] },
        { label: "التحقق من الإصدارات", patterns: ["dotnet\\s+--info", "git\\s+--version", "node\\s+-v", "--list-sdks"] },
        { label: "إنشاء وتشغيل webapi", patterns: ["dotnet\\s+new\\s+webapi", "dotnet\\s+run"] },
        { label: "تشغيل Docker Compose", patterns: ["docker\\s+compose\\s+up", "docker\\s+run", "docker\\s+ps"] },
        { label: "التحقق من SQL Server", patterns: ["get-service.*mssqlserver", "mssqlserver", "sqlcmd", "start-service"] },
        { label: "اختبار endpoint", patterns: ["invoke-webrequest", "invoke-restmethod", "\\biwr\\b", "\\birm\\b"] }
      ]
    },
    {
      id: "win-u7",
      title: "مشروع الوحدة: سكريبت صيانة وحماية",
      brief: "اكتب سكريبت Batch أو PowerShell لصيانة جهازك: يعمل نسخة احتياطية بـ robocopy، يفحص النظام بـ sfc /scannow، يعرض حالة Windows Defender، ويحفظ بصمة SHA256 لملف installer.exe، ثم اكتب أوامر لمشاركة فولدر C:\\Projects على الشبكة، والاتصال بجهاز 192.168.1.50 عبر mstsc وSSH، وفحص البورت 22 قبل الاتصال.",
      requirements: [
        "سكريبت دفعات (.bat) فيه @echo off وset وif",
        "نسخ احتياطي robocopy داخل السكريبت",
        "فحص النظام sfc /scannow",
        "حالة Windows Defender (Get-MpComputerStatus)",
        "بصمة SHA256 (Get-FileHash أو certutil -hashfile)",
        "مشاركة فولدر (net share أو New-SmbShare)",
        "سطح المكتب البعيد (mstsc /v:192.168.1.50) وSSH",
        "فحص البورت 22 (Test-NetConnection -Port 22)"
      ],
      checks: [
        { label: "سكريبت Batch", patterns: ["@echo\\s+off", "echo off", "\\bset\\b", "\\.bat\\b"] },
        { label: "نسخ احتياطي robocopy", patterns: ["robocopy"] },
        { label: "فحص النظام sfc", patterns: ["sfc", "dism"] },
        { label: "حالة Defender", patterns: ["get-mpcomputerstatus", "start-mpscan", "defender", "get-mppreference"] },
        { label: "بصمة SHA256", patterns: ["get-filehash", "sha256", "certutil"] },
        { label: "مشاركة فولدر", patterns: ["net\\s+share", "new-smbshare", "smbshare"] },
        { label: "سطح المكتب البعيد", patterns: ["mstsc"] },
        { label: "SSH ونقل ملفات", patterns: ["\\bssh\\b", "\\bscp\\b", "ssh-keygen"] },
        { label: "فحص البورت 22", patterns: ["test-netconnection.*22", "-port\\s+22", "port 22"] }
      ]
    }
  ];

  /* Extra questions used only by the 30-question skip-stage exam, so every
     Windows unit reaches 30 unique questions without repeating any lesson quiz. */
  function sx(text, options, explain) {
    return { q: text, options: options, answer: 0, explain: explain };
  }

  const SKIP_EXTRA = {
    "win-u1": [
      sx("Runtime بيقول «'ls' is not recognized» وأنت في CMD. إيه السبب؟", ["ls مش أمر CMD أصلي (استخدم dir أو افتح PowerShell)", "الإنترنت مفصول", "الملف ls محذوف من النظام", "صلاحيات المدير ناقصة"], "CMD ميعرفش ls؛ dir هو المكافئ، أما PowerShell فيدعم ls كاختصار لـ Get-ChildItem."),
      sx("إيه وظيفة الرمز | في CMD؟", ["تمرير ناتج أمر كمدخل للأمر اللي بعده", "تكرار الأمر السابق", "إلغاء الأمر", "عرض تاريخ الأوامر"], "Pipe | يربط الأوامر: ناتج الأول يبقى مدخل التاني."),
      sx("أمر dir /s /b *.log بيعمل إيه؟", ["يدوّر في كل الفولدرات الفرعية ويعرض مسارات ملفات .log فقط بأسماء مختصرة", "يحذف كل ملفات .log", "يعرض محتويات .log فقط", "ينسخ ملفات .log"], "/s تعني فرعي و/b تعني أسماء/مسارات فقط بدون تفاصيل."),
      sx("إيه وظيفة الأمر doskey ls=dir /b $* في CMD؟", ["يعمل اختصار ls يشغّل dir /b مع تمرير الوسائط", "يحذف الأمر ls", "يعرض تاريخ الأوامر", "يغيّر لون الشاشة"], "doskey بعمل ماكرو/اختصار لأمر تاني داخل الجلسة الحالية، و$* بتمرر أي وسائط."),
      sx("أي طريقة تعرض المساعدة لأمر robocopy في CMD؟", ["robocopy /?", "robocopy --help", "help robocopy /?", "robocopy -h"], "في CMD الغالبية العظمى من الأوامر بتقبل /? لعرض المساعدة."),
      sx("أي أمر ينظف شاشة التيرمينال في CMD؟", ["cls", "clear", "clean", "reset"], "cls هي أمر CMD، لكن clear وcls الاتنين شغالين في PowerShell (Clear-Host)."),
      sx("الرمز 2> في أمر ما معناه…", ["توجيه رسائل الخطأ (Standard Error) لملف أو وجهة", "توجيه الناتج العادي", "تشغيل الأمر مرتين", "إلحاق الناتج"], "1 = stdout و2 = stderr، فـ 2> file يكتب الأخطاء فقط في file."),
      sx("أمر cd C:\\Projects && mkdir demo هيعمل إيه لو C:\\Projects مش موجود؟", ["لن ينشئ demo لأن && تشترط نجاح الأمر الأول", "هينشئ demo في C:\\", "هيعيد المحاولة تلقائيًا", "هيعرض محتويات C:"], "&& تشتغل بشرط نجاح الأمر اللي قبلها، ولو فشل الأمر الأول تقف السلسلة."),
      sx("أي أمر في PowerShell بيعرض الفولدر الحالي؟", ["Get-Location", "Get-Folder", "Where-AmI", "Show-Path"], "Get-Location (اختصارها pwd) بترجّع المسار الحالي."),
      sx("أي مما يلي يعتبر من الأوامر المشتركة بين CMD وPowerShell؟", ["tree /F", "cls", "ping", "كل ما سبق"], "الأوامر الخارجية زي ping وtree وrobocopy شغالة في الاتنين، وكمان cls موجودة في الاتنين."),
      sx("عايز تجرب أمر مش عارف نتيجته قبل تشغيله على ملفاتك. أفضل خطوة؟", ["اختبره على فولدر تجريبي صغير واستخدم /? أو Get-Help", "شغّله على فولدر النظام", "أعد تشغيل الجهاز وأكمّل", "احذف الأمر من السجل"], "الاختبار الآمن على بيانات تجريبية + قراءة المساعدة يقلل مخاطر الأوامر خاصة أوامر الحذف."),
      sx("في PowerShell، إيه ناتج (Get-ChildItem | Measure-Object).Count؟", ["عدد العناصر في الفولدر الحالي", "حجم الفولدر بالبايت", "أسماء الملفات فقط", "آخر ملف تم إنشاؤه"], "Measure-Object بيحسب Count وSum وغيرها على الكائنات اللي داخلة في الأنبوب."),
      sx("أي أمر يعرض رقم إصدار Windows في CMD؟", ["ver", "winver /c", "windows --version", "version"], "ver تطبع الإصدار على سطر الأوامر، وwinver تفتح نافذة الإصدار."),
      sx("إيه فايدة اختصار Tab أثناء كتابة مسار في التيرمينال؟", ["إكمال أسماء الملفات والمجلدات تلقائيًا", "إلغاء الأمر الحالي", "فتح تاب جديد", "إظهار قائمة الأوامر السابقة"], "Tab بيكمّل المسارات والأسماء وبيمنع أخطاء الكتابة اليدوية.")
    ],
    "win-u2": [
      sx("أي أمر في CMD بينسخ كل الفولدرات الفرعية بما فيها الفولدرات الفاضية؟", ["xcopy SRC DST /E /I", "copy SRC DST", "move SRC DST", "del SRC /s"], "الخيار /E بينسخ كل المحتويات والفولدرات الفاضية؛ /I يعتبر الهدف فولدر."),
      sx("إيه الخيار اللي بيعرض الحاجة نفسها والناتج على الشاشة في نفس الوقت مع robocopy؟", ["/TEE", "/LOG", "/SHOW", "/BOTH"], "/TEE بيكتب في اللوج ويعرض على الشاشة في نفس الوقت."),
      sx("robocopy ... /Z معناها…؟", ["نسخ قابل للاستكمال بعد انقطاع الاتصال (Restartable mode)", "ضغط الملفات أثناء النسخ", "حذف الملفات الزائدة", "النسخ بصمت"], "/Z بتخلي robocopy تكمل النسخ الكبير لو الاتصال أو العملية انقطعت."),
      sx("أي أمر في PowerShell بيعيد تسمية ملف notes.txt إلى notes-old.txt؟", ["Rename-Item .\\notes.txt notes-old.txt", "Move-Item notes.txt notes-old.txt", "Set-Name notes.txt notes-old.txt", "Copy-Item notes.txt -New notes-old.txt"], "Rename-Item (اختصاره ren) بيعيد التسمية."),
      sx("في attrib، الحرف S معناه…", ["سمة ملف النظام (System)", "ملف مخفي", "للقراءة فقط", "ملف مؤرشف"], "R = Read-only، A = Archive، S = System، H = Hidden."),
      sx("أمر dir /a:h بيعرض…", ["الملفات اللي عليها خاصية Hidden فقط", "كل الملفات ما عدا المخفية", "ملفات النظام فقط", "المجلدات فقط"], "بتحدد خاصية العرض بعد /a:، فـ :h يعني المخفي فقط."),
      sx("أي أمر في PowerShell يبحث عن TODO في كل ملفات .js داخل الفولدر الحالي؟", ["Select-String -Path .\\*.js -Pattern \"TODO\"", "find TODO *.js", "Get-Content *.js | TODO", "Where TODO *.js"], "Select-String هي أداة البحث النصي في PowerShell (مكافئ grep)."),
      sx("عايز تابع ملف log لحظة بلحظة مع PowerShell. تستخدم…", ["Get-Content .\\app.log -Wait -Tail 10", "type app.log -live", "Get-Log app.log /follow", "more app.log -w"], "‎-Wait بتخلّي الأمر مستني الإضافات الجديدة، و-Tail بيبدأ بآخر 10 سطور."),
      sx("إيه وظيفة Compress-Archive؟", ["ضغط ملفات/فولدرات في أرشيف zip", "فك ضغط ملفات zip", "عرض محتويات الأرشيف", "حذف أرشيف قديم"], "Compress-Archive بتضغط لمتداد .zip، وExpand-Archive هي اللي بتفك."),
      sx("مقارنة ملفين وإظهار الفروق في CMD تتم بأمر…", ["fc file1.txt file2.txt", "diff file1.txt file2.txt", "comp /diff file1.txt file2.txt", "type file1.txt file2.txt"], "fc (File Compare) بتقارن محتوى الملفات وتوضح الفروق."),
      sx("أي أمر بيحسب بصمة SHA256 لملف في PowerShell؟", ["Get-FileHash .\\setup.exe -Algorithm SHA256", "Get-Hash .\\setup.exe", "certutil /hash .\\setup.exe", "hash .\\setup.exe sha256"], "Get-FileHash مع -Algorithm SHA256 هي الصيغة الصحيحة."),
      sx("إيه وظيفة الأمر subst X: D:\\Projects\\very-long-folder؟", ["إنشاء حرف قرص X: يشير للمسار الطويل", "نسخ الفولدر للقرص X", "حذف القرص X", "إخفاء المسار"], "subst بتعمل جهاز افتراضي بحرف قرص لمسار طويل."),
      sx("في PowerShell، إيه ناتج Test-Path .\\app.zip؟", ["True لو الملف موجود وFalse لو مش موجود", "حجم الملف", "مسار الملف الكامل", "محتوى الملف"], "Test-Path بترجّع قيمة منطقية بس عن وجود الملف أو المسار."),
      sx("أي صيغة صحيحة لاستخدام متغير APPDATA داخل PowerShell؟", ["$env:APPDATA", "%APPDATA%", "$APPDATA", "#APPDATA"], "في PowerShell بنستخدم $env:NAME، أما %NAME% فهي طريقة CMD."),
      sx("إيه الفرق بين Pushd وPopd؟", ["Pushd ينقلك ويحفظ مكانك وPopd يرجّعك مكانك", "الاتنين بيمسحوا الفولدر", "Pushd للنسخ وPopd للحذف", "Pushd ينشئ ملف وPopd يفتحه"], "Pushd بتحفظ المسار في مكدس قبل الانتقال وPopd بترجعك للآخر مسار محفوظ.")
    ],
    "win-u3": [
      sx("أي أمر في CMD بيعرض عنوان الـ IP والبوابة وDNS لكل كروت الشبكة؟", ["ipconfig /all", "netstat -ano", "ping localhost", "getmac"], "ipconfig /all بيعرض كل تفاصيل كروت الشبكة بما فيها IP والبوابة والـ DNS والـ MAC."),
      sx("مشكلة إن بعض المواقع مش بتفتح على جهازك رغم أن الإنترنت شغال، وأشهر حل أول…", ["ipconfig /flushdns", "shutdown /r /t 60", "taskkill /IM chrome.exe /F", "format C:"], "‎/flushdns بتفضي كاش الـ DNS اللي ممكن يكون فيه سجلات قديمة أو تالفة."),
      sx("أي أمر بيوريك كل الـ Hops (الراوترات) اللي الحزم بتعدي عليها للسيرفر؟", ["tracert google.com", "ping google.com", "nslookup google.com", "arp -a"], "tracert بيتبع مسار الحزم ويعرض كل راوتر مع زمن الوصول."),
      sx("إذا كان عندك الإنترنت شغال لكن اسم الدومين مش بيتحول لعنوان IP، فالمشكلة غالبًا في…", ["DNS", "الذاكرة RAM", "كرت الشاشة", "لوحة المفاتيح"], "فشل ترجمة الدومينات لعناوين IP هو عرض كلاسيكي لمشكلة DNS."),
      sx("أي خيار في netstat بيعرض رقم العملية (PID) لكل اتصال؟", ["-o", "-a", "-n", "-p"], "-o بيعرض Owning Process ID، و-a كل الاتصالات، و-n أرقام، و-p نوع البروتوكول."),
      sx("أي أمر بيتحقق من وصول اتصال TCP على بورت معين على سيرفر؟", ["Test-NetConnection host -Port 443", "Test-Connection host -Port 443", "ping host:443", "Test-Port host 443"], "Test-NetConnection مع -Port بتعمل اختبار اتصال TCP فعلي على البورت المحدد."),
      sx("الأمر curl في PowerShell 5.1 هو اختصار لـ…", ["Invoke-WebRequest", "curl.exe", "Get-Content", "Test-NetConnection"], "PowerShell 5.1 بتعرّف curl وwget كـ aliases لـ Invoke-WebRequest، فاستخدم curl.exe للأصلي."),
      sx("أي cmdlet بيرجّع ناتج REST API الجاي JSON مباشرة ككائن PowerShell؟", ["Invoke-RestMethod", "Invoke-WebRequest", "ConvertFrom-Json فقط", "Get-Content"], "Invoke-RestMethod بتفك JSON تلقائيًا لتحويله لكائن PowerShell."),
      sx("أي أمر بيعرض كل الملفات والمجلدات بأسماء البرامج اللي عاملة كل connection؟", ["netstat -ab", "ipconfig /all", "nslookup -a", "route print"], "netstat -b بيعرض الملف التنفيذي المالك للاتصال (ومحتاج Admin عادة)."),
      sx("أي أمر في CMD بيُستخدم لمسح مشاكل Winsock وTCP/IP الغريبة؟", ["netsh winsock reset ثم netsh int ip reset مع إعادة تشغيل", "ipconfig /renew فقط", "taskkill /IM tcpip.sys /F", "ping 127.0.0.1"], "أوامر reset لمكدس الشبكة بتحل كثير من مشاكل الشبكة المستعصية وبتطلب Admin و restart."),
      sx("أي أمر في PowerShell بيعرض جميع اتصالات TCP اللي في حالة LISTEN؟", ["Get-NetTCPConnection -State Listen", "Get-TcpConnection -Listen", "netstat -l", "Get-NetPort -State Listen"], "Get-NetTCPConnection بترجّع كائنات وبفلتر على -State Listen."),
      sx("ملف hosts مفيد أثناء التطوير المحلي لأنه…", ["يسمح بربط دومين مخصص بعنوان IP محلي زي 127.0.0.1", "يزيد سرعة الإنترنت", "يعمل نسخة احتياطية للمواقع", "يحل مشاكل الـ DNS نهائيًا"], "تستطيع إضافة سطر 127.0.0.1 myshop.local واستخدامه في المتصفح محليًا."),
      sx("أي أمر في PowerShell بيضيف قاعدة فايروول للسماح بالبورت 8080؟", ["New-NetFirewallRule -DisplayName \"Allow 8080\" -Direction Inbound -Protocol TCP -LocalPort 8080 -Action Allow", "Enable-NetFirewall -Port 8080", "Set-NetFirewallRule 8080 -Open", "New-FirewallPort 8080"], "New-NetFirewallRule هي الطريقة الحديثة لإنشاء قاعدة فايروول في PowerShell."),
      sx("أي أمر في CMD بيعرض شبكات الواي فاي المحفوظة على الجهاز؟", ["netsh wlan show profiles", "netsh wlan scan", "ipconfig /wifi", "netsh interface wifi list"], "‎show profiles بيعرض كل أسماء الشبكات المحفوظة."),
      sx("إيه معنى خطأ HTTP 401؟", ["الطلب يحتاج تسجيل دخول أو توثيق (Unauthorized)", "السيرفر مش شغال", "الصفحة مش موجودة", "الاتصال اتقطع"], "401 = Unauthorized أي محتاج توثيق، و403 = ممنوع، و404 = غير موجود، و500 = خطأ سيرفر.")
    ],
    "win-u4": [
      sx("أي أمر في CMD بيعرض قائمة العمليات مع اسم الصورة (Image Name)؟", ["tasklist", "taskkill", "taskmgr /cmd", "listproc"], "tasklist بيعرض العمليات الحالية مع PID واسم الصورة والذاكرة."),
      sx("إيه الفرق بين taskkill /PID و taskkill /IM؟", ["‎/PID يقتل بعملية محددة و/IM يقتل بكل نسخ اسم الصورة", "الاتنين نفس الحاجة", "‎/PID بالاسم و/IM بالرقم", "‎/IM بيسأل المستخدم و/PID فوري"], "‎/PID يتعامل مع رقم العملية، و/IM مع اسم الملف التنفيذي زي notepad.exe."),
      sx("أي cmdlet في PowerShell بيشغّل برنامج بصلاحيات مدير (UAC)؟", ["Start-Process powershell -Verb RunAs", "Start-Process powershell -Admin", "Run-Process powershell /admin", "Open-Process powershell -Root"], "Verb RunAs هي التي تطلب رفع الصلاحيات (UAC)."),
      sx("إيه وظيفة taskkill /T؟", ["إغلاق شجرة العمليات التابعة للعملية المحددة", "إغلاق العملية بعد مهلة", "عرض قائمة العمليات", "تغيير أولوية العملية"], "/T بتتبع العمليات الأبناء وتقفلهم مع العملية الأصلية."),
      sx("أي أمر في CMD بيعرض تفاصيل خدمة معينة مع حالة التشغيل؟", ["sc query <ServiceName>", "sc show <ServiceName>", "service info <ServiceName>", "net query <ServiceName>"], "sc query بتعرض الحالة والنوع لخدمة أو كل الخدمات."),
      sx("نوع بدء الخدمة Automatic معناه…", ["بتشتغل تلقائيًا عند إقلاع ويندوز", "بتشتغل لما أطلبها بس", "معطلة نهائيًا", "بتشتغل بعد إيقاف النظام"], "Automatic = تبدأ مع النظام؛ Manual/Demand = عند الطلب؛ Disabled = لا تعمل."),
      sx("أي أمر في PowerShell بيوقف خدمة قسريًا مع تبعياتها؟", ["Stop-Service -Name \"MSSQLSERVER\" -Force", "Stop-Service -Name \"MSSQLSERVER\" -Kill", "kill-service MSSQLSERVER", "sc kill MSSQLSERVER"], "‎-Force في Stop-Service بتوقف الخدمة حتى لو فيها عمليات تابعة."),
      sx("في schtasks، الخيار /tr بيتحدد به…", ["الأمر أو البرنامج اللي المهمة هتنفذه", "وقت التشغيل", "اسم المهمة", "تاريخ الحذف"], "/tr = Task Run: الأمر أو السكريبت المطلوب تنفيذه."),
      sx("أي قيمة لـ /sc في schtasks بتخلي المهمة تشتغل عند تسجيل الدخول؟", ["onlogon", "daily", "once", "weekly"], "‎/sc onlogon بتشغّل المهمة عند تسجيل الدخول (أو onstart مع الإقلاع)."),
      sx("أي cmdlet في PowerShell بيعرض المهام المجدولة اللي حالتها Ready بس؟", ["Get-ScheduledTask | Where-Object State -eq \"Ready\"", "List-Tasks -State Ready", "Get-Tasks -Ready", "Show-Scheduled -State Ready"], "بنجيب كل المهام ثم بيفلتر بأنبوب مع Where-Object على خاصية State."),
      sx("أي أمر بيعرض حالة مهمة مجدولة مع تفاصيل آخر نتيجة في CMD؟", ["schtasks /query /tn \"MyBackup\" /v", "schtasks /run /tn \"MyBackup\"", "schtasks /delete /tn \"MyBackup\"", "schtasks /list MyBackup"], "‎/query مع /v (verbose) بيعرض التفاصيل وآخر نتيجة تشغيل."),
      sx("فولدر shell:common startup بيحتوي على…", ["اختصارات بتشتغل لكل المستخدمين على الجهاز ومحتاجة صلاحيات Admin للإضافة فيها", "ملفات تعريف النظام فقط", "برامج بدء التشغيل للمستخدم الحالي", "سجلات الأخطاء"], "shell:common startup = بدء التشغيل المشترك لكل المستخدمين، ويحتاج Admin للإضافة فيه."),
      sx("أي أمر في PowerShell بيشغّل مهمة مجدولة فورًا؟", ["Start-ScheduledTask -TaskName \"MyBackup\"", "Run-ScheduledTask \"MyBackup\"", "Invoke-Task \"MyBackup\"", "Get-ScheduledTask -Run"], "Start-ScheduledTask بتشغّل المهمة المحددة يدويًا في نفس اللحظة."),
      sx("إذا أردت إيقاف عملية معلقة (Not Responding) في Windows، فإيه أنسب أمر؟", ["taskkill /PID <pid> /F أو Stop-Process -Id <pid> -Force", "tasklist /FI", "ping localhost", "ipconfig /release"], "الإغلاق القسري بالـ PID هو الحل المناسب للعمليات المعلقة."),
      sx("أي أمر PowerShell يعرض اسماء أعلى 5 عمليات استهلاكًا للمعالج؟", ["Get-Process | Sort-Object CPU -Descending | Select-Object -First 5 Name, CPU", "Get-Process -TopCPU 5", "Get-TopProcess 5 CPU", "tasklist /cpu /top"], "الترتيب التنازلي على CPU ثم اختيار أول 5 كائنات.")
    ],
    "win-u5": [
      sx("أي cmdlet في PowerShell بيعرض إصدار ويندوز ووقت آخر تشغيل للجهاز؟", ["Get-CimInstance Win32_OperatingSystem | Select-Object Caption, Version, LastBootUpTime", "Get-WindowsVersion", "Get-OS -Info", "winver -cmd"], "Win32_OperatingSystem فيها Caption وVersion وLastBootUpTime."),
      sx("أي أمر في CMD بيعرض اسم الجهاز على الشبكة؟", ["hostname", "whoami", "systemname", "netname"], "hostname بيرجّع اسم الجهاز (Computer Name)."),
      sx("أمر systeminfo | findstr /C:\"OS Version\" بيعرض…", ["سطر إصدار نظام التشغيل فقط من تقرير systeminfo", "كل تقرير النظام", "أخطاء النظام", "قائمة الخدمات"], "الأنبوب مع findstr /C بيبحث عن النص الحرفي OS Version ويظهر السطر الخاص بيه فقط."),
      sx("أي أمر يصلح مخزن مكونات ويندوز لو sfc /scannow فشل في الإصلاح؟", ["DISM /Online /Cleanup-Image /RestoreHealth", "chkdsk /r", "cleanmgr /dism", "sfc /restore"], "DISM مع RestoreHealth بتصلح مخزن المكونات اللي sfc بيعتمد عليه، وبعدها يعاد تشغيل sfc."),
      sx("أي أمر يعرض حالة أقسام ومساحات الأقراص مع PowerShell؟", ["Get-Volume", "Get-DiskSize", "list-volume", "Get-Partition /all"], "Get-Volume بيعرض كل الـ volumes وأحجامها والمساحة الحرة."),
      sx("إيه الأمر في CMD الذي يعرض اسم وحدة التخزين والرقم التسلسلي للقرص C؟", ["vol C:", "label C:", "diskpart C:", "chkdsk C: /vol"], "vol C: بيعرض Volume Label والرقم التسلسلي."),
      sx("أي أمر يهيّئ قرص D بصيغة NTFS؟", ["format D: /fs:ntfs", "format D: /ntfs", "mkfs.ntfs D:", "diskpart format D ntfs"], "الصيغة الصحيحة في CMD: format D: /fs:ntfs (ويمسح كل البيانات)."),
      sx("إيه وظيفة الأمر takeown /f file.txt /r /d y؟", ["يأخذ ملكية الملف ويعامل الفولدرات الفرعية بنعم تلقائيًا", "يحذف الملف", "يعرض صلاحيات الملف فقط", "ينسخ الملف"], "takeown بيغيّر المالك، و/r للمجلدات الفرعية، و/d y للموافقة التلقائية على الأسئلة."),
      sx("في icacls، إيه معنى /deny؟", ["منع صلاحية معينة لمستخدم أو مجموعة", "منح كل الصلاحيات", "إعادة تعيين الصلاحيات", "عرض الفروق فقط"], "/deny بتضيف ACE من نوع Deny، وبتتغلب على المنح (Grant)."),
      sx("أي أمر في PowerShell بيعرض صلاحيات فولدر كاملة؟", ["Get-Acl C:\\Projects | Format-List", "icacls -ps C:\\Projects", "Get-Permissions C:\\Projects", "Show-Acl C:\\Projects"], "Get-Acl بترجّع كائن ACL فيه المالك وصلاحيات كل مستخدم."),
      sx("أي فرع ريجستري يحمل إعدادات الجهاز لكل المستخدمين؟", ["HKLM (HKEY_LOCAL_MACHINE)", "HKCU (HKEY_CURRENT_USER)", "HKCR (HKEY_CLASSES_ROOT)", "HKEY_TEMP"], "HKLM للجهاز كله، أما HKCU فللمستخدم الحالي فقط."),
      sx("أي أمر يصدر فرعًا من الريجستري لملف احتياطي .reg؟", ["reg export \"HKCU\\Software\\MyApp\" backup.reg", "reg backup HKCU\\Software\\MyApp", "reg save --export backup.reg", "copy HKCU\\Software\\MyApp backup.reg"], "reg export بيكتب فرع الريجستري لملف .reg قابل للاستعادة بـ reg import."),
      sx("إيه الأمر اللي يعرض تقرير بطارية HTML على لابتوب؟", ["powercfg /batteryreport", "powercfg /energy", "battery /report", "wmic battery report"], "‎/batteryreport بينشئ تقرير HTML بحالة البطارية وسجل الاستهلاك."),
      sx("أي أمر يفرض تحديث سياسات المجموعة فورًا؟", ["gpupdate /force", "gpupdate /now", "gpresult /update", "gpedit /refresh"], "gpupdate /force بتعيد تطبيق سياسات المستخدم والجهاز فورًا."),
      sx("لو عايز تعرف كل قسم (Volume) فيه كام جيجا فاضية على ويندوز، فأفضل أمر؟", ["Get-Volume | Select-Object DriveLetter, FileSystemLabel, SizeRemaining", "dir C:\\", "systeminfo | findstr free", "ipconfig /all"], "Get-Volume بترجّع خصائص الحجم والمساحة المتبقية لكل قسم.")
    ],
    "win-u6": [
      sx("أي أمر في PowerShell بيعرض خصائص وأساليب الكائن اللي جاي من الأنبوب؟", ["Get-Member", "Get-Help", "Format-List", "Get-Command"], "Get-Member (gm) بتوريك الـ Properties والـ Methods المتاحة للكائن."),
      sx("أي عامل مقارنة في PowerShell معناه «يساوي»؟", ["-eq", "==", "=", "-equals"], "PowerShell بتستخدم -eq و-ne و-gt و-lt للمقارنات، مش الرموز بتاعة C# أو SQL."),
      sx("إيه الأمر اللي بيرجّع كل الأوامر اللي نهايتها Service؟", ["Get-Command *-Service", "Find-Service *", "List-Command Service", "Get-Alias Service"], "Get-Command بتقبل wildcard وبتدوّر على الأوامر المتاحة بالاسم."),
      sx("لتعديل إعدادات PowerShell الدائمة (اختصارات، متغيرات) بنعدّل…", ["$PROFILE", "profile.txt", "settings.ps1 في Windows", "AutoExec.bat"], "$PROFILE هو ملف السكريبت اللي بيتشغّل تلقائيًا عند فتح PowerShell."),
      sx("أي أمر يشغّل ملف script.ps1 مع تجاوز سياسة التنفيذ لمرة واحدة؟", ["powershell -ExecutionPolicy Bypass -File .\\script.ps1", "powershell .\\script.ps1 -Allow", "Set-ExecutionPolicy Off && .\\script.ps1", ".\\script.ps1 --bypass"], "‎-ExecutionPolicy Bypass مع -File بتنفذ الملف بس بدون تغيير الإعداد الدائم."),
      sx("إيه مصفوفة (Array) في PowerShell؟", ["@(\"a\", \"b\", \"c\")", "[\"a\", \"b\", \"c\"]", "{a, b, c}", "array(\"a\",\"b\")"], "المصفوفة بتتكتب بين قوسين مع @: @(...) أو مفصولة بفواصل."),
      sx("إيه الـ Hashtable في PowerShell؟", ["@{ Name = \"Ali\"; Age = 25 }", "@[\"Name\"=\"Ali\"]", "{\"Name\": \"Ali\"}", "table(Name=Ali)"], "الـ Hashtable بتتكتب @{ key = value; ... } وبتوصل للقيم بـ $user.Name."),
      sx("أي أمر بيضيف حزمة NuGet لمشروع .NET؟", ["dotnet add package Serilog", "dotnet install-package Serilog", "nuget add Serilog", "npm install Serilog"], "dotnet add package <name> بيضيف الحزمة للمشروع الحالي."),
      sx("أي أمر npm بيثبت الاعتماديات بدقة حسب package-lock.json؟", ["npm ci", "npm install --fresh", "npm lock", "npm sync"], "npm ci بيعمل تثبيت نظيف ومتطابق مع الـ lockfile، مناسب للـ CI/CD."),
      sx("أي أمر Docker بيعرض لوجات حاوية مع المتابعة الحية؟", ["docker logs -f my-container", "docker log my-container /live", "docker ps -f my-container", "docker tail my-container"], "docker logs -f (follow) بيعرض اللوجات الحية للحاوية."),
      sx("أي أمر Docker بيدخل جوه حاوية شغالة بجلسة تفاعلية؟", ["docker exec -it my-container bash", "docker enter my-container", "docker ssh my-container", "docker run my-container -it"], "docker exec -it بيفتح جلسة تفاعلية داخل الحاوية الشغالة."),
      sx("أي أمر sqlcmd بينفذ استعلام SELECT 1 على SQL Server محلي؟", ["sqlcmd -S localhost -U sa -P pass -Q \"SELECT 1\"", "sqlcmd -host localhost -query \"SELECT 1\"", "sqlserver -S localhost -Q \"SELECT 1\"", "sqlcmd -S localhost -execute SELECT 1"], "‎-S للسيرفر، -U و-P للمستخدم وكلمة المرور، -Q للاستعلام المباشر."),
      sx("لو ظهر «'dotnet' is not recognized»، أي خطوة غير ضرورية؟", ["إعادة تثبيت Windows من الصفر", "التأكد من تثبيت .NET SDK", "التأكد من إضافة المسار لـ PATH", "فتح نافذة تيرمينال جديدة"], "المشكلة غالبًا PATH أو نافذة قديمة محتاجة إعادة فتح، مش إعادة تثبيت النظام."),
      sx("أي أمر winget بيعرض الحزم اللي عليها تحديثات؟", ["winget upgrade", "winget updates", "winget list --outdated", "winget check"], "winget upgrade بدون معاملات بيعرض الحزم القابلة للتحديث، و--all بيثبت التحديثات كلها."),
      sx("أي أمر winget يصدر قائمة الحزم المثبتة لملف لنقلها لجهاز آخر؟", ["winget export -o apps.json", "winget list > apps.json", "winget backup apps.json", "winget save apps.json"], "winget export -o apps.json بيكتب الحزم القابلة للتثبيت في ملف JSON، ويُستخدم مع winget import.")
    ],
    "win-u7": [
      sx("في ملف .bat، ما الصيغة الصحيحة لتعريف متغير اسمه APP_PATH؟", ["set \"APP_PATH=C:\\Projects\\app\"", "APP_PATH = \"C:\\Projects\\app\"", "$APP_PATH = \"C:\\Projects\\app\"", "var APP_PATH=\"C:\\Projects\\app\""], "في Batch بنستخدم set \"NAME=value\"؛ ولو استخدمت علامات تنصيص حطها خارج الاسم=القيمة بالشكل ده."),
      sx("إيه وظيفة %~1 في ملف Batch؟", ["الوسيط الأول بدون علامات تنصيص", "كل الوسائط", "اسم السكريبت نفسه", "المجلد الحالي"], "%~1 بتشيل علامات التنصيص المحيطة بأول وسيط وبتسهّل التعامل مع المسارات اللي فيها مسافات."),
      sx("في Batch، إزاي نتحقق إن متغير MYVAR متعرّف (defined)؟", ["if defined MYVAR ...", "if exists MYVAR ...", "if var MYVAR ...", "if isset(MYVAR)"], "if defined بتختبر وجود المتغير نفسه، أما if exist فبتختبر وجود ملف أو فولدر."),
      sx("ماذا يحدث لو استدعى سكريبت Batch سكريبت آخر بالاسم مباشرة بدون call؟", ["التنفيذ ينتقل للتاني ومش بيرجع يكمل الأول بعد ما يخلص", "الاتنين يشتغلوا في نفس الوقت", "يظهر خطأ دائمًا", "يتم حذف السكريبت الأول"], "لازم call script.bat لو عايز ترجع تكمل في الأول؛ بدون call السيطرة تنتقل للتاني."),
      sx("إيه فايدة chcp 65001 في ملف Batch؟", ["تغيير صفحة ترميز الطرفية لUTF-8 لعرض النصوص غير الإنجليزية صح", "زيادة سرعة التنفيذ", "تشفير السكريبت", "إخفاء الشاشة"], "CMD بيعرض UTF-8 صح بعد chcp 65001، وده مفيد للنصوص والرموز العربية أو الإيموجي."),
      sx("أي أمر في PowerShell بيفحص حالة Defender ويعرض آخر وقت فحص؟", ["Get-MpComputerStatus", "Get-DefenderStatus", "Show-MpScan", "Test-Defender"], "Get-MpComputerStatus فيها AntivirusEnabled وQuickScanEndTime وغيرها."),
      sx("عايز تستثني فولدر المشروع من فحص Defender مؤقتًا. تستخدم…", ["Add-MpPreference -ExclusionPath \"C:\\Projects\\app\"", "Remove-MpScan C:\\Projects\\app", "Set-DefenderIgnore C:\\Projects\\app", "New-FirewallRule -Path"], "Add-MpPreference مع Exclusions هي الطريقة الرسمية، وقد تحتاج صلاحيات Admin."),
      sx("أي أمر في CMD يحسب MD5 لملف؟", ["certutil -hashfile file.iso MD5", "certutil /md5 file.iso", "md5sum file.iso", "fc file.iso MD5"], "certutil -hashfile <file> <Algorithm> بيحسب البصمة، ويمكن استخدامه في CMD بدون PowerShell."),
      sx("أي أمر يتحقق من التوقيع الرقمي لملف installer.exe؟", ["Get-AuthenticodeSignature .\\installer.exe", "Get-FileHash .\\installer.exe", "Test-Certificate .\\installer.exe", "signtool verify .\\installer.exe"], "Get-AuthenticodeSignature بترجّع Status وSignerCertificate للملف."),
      sx("أي أمر يشغّل تشفير BitLocker على القرص D مع مفتاح استرداد؟", ["manage-bde -on D: -RecoveryPassword", "manage-bde -encrypt D: /recovery", "bitlocker -enable D:", "cipher /encrypt D:"], "manage-bde -on D: مع -RecoveryPassword بتفعّل BitLocker وتنشئ مفتاح استرداد."),
      sx("لنسخ ملف محلي لسيرفر عبر SSH باستخدام scp، الصيغة الصحيحة…", ["scp .\\deploy.zip user@192.168.1.50:/home/user/", "scp user@192.168.1.50 deploy.zip", "copy .\\deploy.zip ssh://user@192.168.1.50", "ssh -copy .\\deploy.zip user@host"], "scp المصدر أولًا ثم user@host:المسار الهدف، وبيشتغل فوق SSH."),
      sx("أي أمر بيفحص هل البورت 3389 مفتوح على الجهاز 192.168.1.50؟", ["Test-NetConnection 192.168.1.50 -Port 3389", "ping 192.168.1.50:3389", "Test-Connection 192.168.1.50 3389", "netstat 192.168.1.50 /3389"], "Test-NetConnection مع -Port بتختبر اتصال TCP فعلي على البورت المحدد."),
      sx("أي أمر في PowerShell بيفعّل WinRM لتلقي جلسات PowerShell البعيدة؟", ["Enable-PSRemoting -Force", "Start-WinRM", "Set-PSRemote -On", "Enable-Remoting"], "Enable-PSRemoting -Force بيضبط الخدمة والجدار الناري لـ WinRM (محتاج Admin)."),
      sx("أي أمر في CMD بيوقف تنفيذ السكريبت لمدة 5 ثواني ثم يكمّل؟", ["timeout /t 5", "sleep 5", "wait 5", "pause 5"], "timeout /t 5 بيستنى 5 ثواني (أو أي مفتاح) ويرجع يكمل السكريبت، وهو مفيد في ملفات .bat."),
      sx("أي أمر بيعرض أهم الملفات حجمًا في فولدر بشكل مرتّب تنازليًا في PowerShell؟", ["Get-ChildItem -File | Sort-Object Length -Descending | Select-Object -First 10", "dir /big", "Get-Files -Size","Get-ChildItem | Where Size > 10"], "الأنبوب بيختار الملفات، يرتبها تنازليًا بالطول Length، وياخد أول 10.")
    ]
  };

  if (window.WINDOWS_CONTENT) {
    window.WINDOWS_CONTENT.units.forEach(function (u) {
      if (SKIP_EXTRA[u.id]) u.skipExtra = SKIP_EXTRA[u.id];
    });
  }

  const base = window.UNIT_ASSESSMENTS;
  if (!base) return;
  base.projects.push.apply(base.projects, projects);
  base.forUnit = function (unitId) {
    return base.projects.find(function (p) { return p.id === unitId; }) || null;
  };
})();
