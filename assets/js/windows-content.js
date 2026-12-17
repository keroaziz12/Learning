/* ============================================================
   Windows Quest — تعلّم أوامر Windows (CMD + PowerShell)
   دليل شامل للمطورين بأسلوب Learning Quest:
   - أساسيات سطر الأوامر والتنقل
   - الملفات والمجلدات والأرشيف
   - الشبكة والإنترنت والـ APIs
   - العمليات والبرامج والخدمات والأتمتة
   - النظام والأجهزة والمستخدمين والريجستري
   - PowerShell وأدوات المطورين وحل المشاكل الشائعة
   ============================================================ */
(function () {
  "use strict";

  function p(html) { return { type: "prose", html: html }; }
  function f(items) { return { type: "facts", items: items }; }
  function c(kind, title, html) { return { type: "callout", kind: kind, title: title, html: html }; }
  function tb(head, rows, caption) { return { type: "table", head: head, rows: rows, caption: caption || "" }; }
  function st(items) { return { type: "steps", items: items }; }
  function li(items) { return { type: "list", items: items }; }
  function cmd(title, src) { return { type: "code", title: title, code: src, lang: "cmd" }; }
  function ps(title, src) { return { type: "code", title: title, code: src, lang: "powershell" }; }
  function q(question, options, answer, explain) { return { q: question, options: options, answer: answer, explain: explain }; }
  function l(id, title, icon, minutes, tagline, blocks, quiz) {
    if (!quiz) {
      const qs = [];
      while (blocks.length && blocks[blocks.length - 1] && blocks[blocks.length - 1].q) {
        qs.unshift(blocks.pop());
      }
      quiz = qs;
    }
    return { id: id, title: title, icon: icon, minutes: minutes, tagline: tagline, blocks: blocks, quiz: quiz };
  }

  const units = [
    /* ================= UNIT 1 — أساسيات سطر الأوامر والتنقل ================= */
    {
      id: "win-u1",
      title: "أساسيات سطر الأوامر والتنقل",
      subtitle: "CMD وPowerShell، إزاي تفتح التيرمينال، التنقل بين المجلدات، الأنابيب، وإعادة التوجيه.",
      icon: "🪟",
      color: "#0ea5e9",
      lessons: [
        l("win-u1l1", "إيه هو سطر الأوامر؟ CMD وPowerShell", "💻", 7,
          "التيرمينال أداة المطور السحرية: أوامر بسيطة بتنجز شغل كبير. تعرّف على CMD وPowerShell وWindows Terminal وبنية الأمر.",
          [
            p(`<p><b>سطر الأوامر</b> (Command Line / Terminal) هو واجهة بتكلّم بيها الويندوز بالكتابة بدل ما تدوس على أيقونات. بدل ما تفتح 5 نوافذ وتعمل نسخ ولصق، تكتب أمر واحد وخلاص — وأحيانًا أمر واحد بيعمل شغل مستحيل تعمله بالماوس، زي البحث في آلاف الملفات أو إيقاف عملية معلقة أو فحص بورت مشغول.</p>
            <p>في الويندوز عندك تلات حاجات مهمين لازم تفرّق بينهم:</p>`),
            f([
              { b: "CMD (Command Prompt)", s: "الموجّه القديم cmd.exe — أوامر نصية بسيطة زي dir وcopy وping." },
              { b: "PowerShell", s: "الطرفية الحديثة من مايكروسوفت — أوامر على شكل Verb-Noun وبتشتغل بالكائنات مش النصوص." },
              { b: "Windows Terminal", s: "التطبيق الجامع: بتفتح فيه CMD أو PowerShell أو WSL في تابات منظمة." }
            ]),
            tb(["المقارنة", "CMD", "PowerShell"], [
              ["نوع الإخراج", "نصوص فقط", "كائنات (Objects) لها خصائص وأساليب"],
              ["شكل الأمر", "أوامر مختصرة زي dir /a", "Cmdlets زي Get-ChildItem -Force"],
              ["الأنابيب |", "بتبعت نص لأمر تاني", "بتبعت كائن كامل لأمر تاني"],
              ["الامتداد", ".bat / .cmd", ".ps1"],
              ["الاستخدام", "توافق قديم وسريع", "أتمتة وإدارة وحديث"]
            ], "CMD وPowerShell شغالين جنب بعض — مش لازم تختار واحد وتبطّل التاني."),
            p(`<p><b>إزاي تفتح التيرمينال؟</b> فيه أكتر من طريقة سريعة:</p>`),
            st([
              { title: "Win + R ثم اكتب cmd أو powershell", text: "أسرع طريقة لفتح CMD أو PowerShell من أي مكان." },
              { title: "Win + X ثم اختر Terminal (Admin)", text: "يفتح Windows Terminal بصلاحيات المدير — محتاجه للأوامر اللي بتعدّل النظام." },
              { title: "Shift + كليك يمين جوه الفولدر", text: "في مستكشف الملفات: افتح PowerShell أو Terminal هنا مباشرة." },
              { title: "اكتب cmd في شريط عنوان المستكشف", text: "المستكشف هيحوّل شريط العنوان لتيرمينال مفتوح على نفس الفولدر." }
            ]),
            p(`<p>بنية أي أمر بسيطة: <b>اسم الأمر</b> + <b>خيارات/Flags</b> (اختيارية) + <b>وسائط/Arguments</b> (اختيارية). مثلًا في <code>dir /a C:\\Users</code>: الأمر <code>dir</code>، الخيار <code>/a</code> معناه اعرض كل حاجة حتى المخفي، والوسيط <code>C:\\Users</code> هو الفولدر المطلوب.</p>`),
            cmd("بنية الأمر: أمر + خيارات + وسائط", String.raw`dir /a C:\Users
ping -t google.com
taskkill /IM notepad.exe /F`),
            p(`<p>ولما تنسى حد ما هو الأمر أو إيه خياراته، اسأل التيرمينال نفسه:</p>`),
            cmd("اطلب المساعدة في CMD", String.raw`help
dir /?
taskkill /?
ipconfig /?`),
            ps("اطلب المساعدة في PowerShell", String.raw`Get-Help Get-ChildItem
Get-Help Get-ChildItem -Examples
Get-Command *-Service`),
            c("tip", "قاعدة ذهبية",
              `<p>أي أمر تقريبًا في CMD بيقبل <code>/?</code> يعرض لك المساعدة، وأي cmdlet في PowerShell بيقبل <code>Get-Help</code>. متحفظش كل حاجة — اعرف تسأل.</p>`),
            c("info", "الفرق العملي في 5 ثواني",
              `<p>اكتب <code>ls</code> في CMD: الأمر مش موجود (لازم <code>dir</code>). لكن في PowerShell: <code>ls</code> و<code>dir</code> الاتنين شغالين لأن <code>ls</code> اختصار لـ <code>Get-ChildItem</code>. عشان كده المطورين بيفضّلوا PowerShell.</p>`),
            q("إيه الفرق الأساسي بين PowerShell وCMD؟", [
              "PowerShell بيشتغل بالكائنات وcmdlets بصيغة Verb-Noun، وCMD أوامر نصية بسيطة",
              "PowerShell مبيشتغلش على ويندوز 10",
              "CMD أسرع وبيدعم الأنابيب والكائنات",
              "الاتنين نفس الحاجة بالظبط"
            ], 0, "PowerShell إخراجه كائنات مش نصوص، وأوامره بصيغة Verb-Noun زي Get-ChildItem."),
            q("إزاي تفتح نافذة التشغيل (Run) بسرعة؟", [
              "Win + R",
              "Ctrl + R",
              "Alt + R",
              "Win + E"
            ], 0, "Win + R بتفتح نافذة Run اللي تكتب فيها cmd أو powershell أو أي أمر تشغيل."),
            q("أي أمر يعرض مساعدة لأمر dir في CMD؟", [
              "dir /?",
              "dir --help",
              "help dir /?",
              "dir -h"
            ], 0, "في CMD استخدم /? بعد اسم الأمر؛ وGet-Help في PowerShell."),
            q("Windows Terminal بيتميز بأنه…", [
              "بيجمع CMD وPowerShell وWSL في تابات في تطبيق واحد",
              "بديل للريجستري",
              "بيشغّل PHP على السيرفر",
              "أداة لضغط الملفات"
            ], 0, "Windows Terminal هو الواجهة الجامعة لكل الشِلز في تابات.")
          ]),

        l("win-u1l2", "التنقل بين المجلدات والأقراص", "📁", 7,
          "cd وdir وmkdir وcls… أوامر التنقل الأساسية اللي هتستخدمها كل يوم على الطرفية.",
          [
            p(`<p>أي ملف في الويندوز له <b>مسار</b> (Path) بيبدأ من حرف القرص، مثلًا <code>C:\\Users\\YourName\\Documents</code>. الباك سلاش <code>\\</code> بيفصل الفولدرات في الويندوز. والشباك الأول اللي بتفتحه التيرمينال بيكون واقف على فولدر المستخدم <code>C:\\Users\\YourName</code>.</p>
            <p>أهم أمرين هتستخدمهم طول الوقت: <code>dir</code> (اعرض محتويات الفولدر) و<code>cd</code> (غيّر الفولدر الحالي).</p>`),
            cmd("التنقل وعرض المحتويات في CMD", String.raw`cd C:\Users\YourName\Documents
cd ..
cd \
D:
dir
dir /a
dir /s /b *.log
mkdir projects
tree /F
cls`),
            tb(["CMD", "PowerShell", "الوظيفة"], [
              ["dir", "Get-ChildItem (ls)", "عرض محتويات الفولدر"],
              ["cd <folder>", "Set-Location (cd)", "الدخول على فولدر"],
              ["cd ..", "Set-Location ..", "الرجوع خطوة للخلف"],
              ["cd \\", "Set-Location \\", "الرجوع لجذر القرص"],
              ["mkdir <name>", "New-Item -ItemType Directory", "إنشاء فولدر جديد"],
              ["cls", "Clear-Host (cls / clear)", "تنظيف الشاشة"],
              ["tree /F", "tree /F", "شجرة المجلدات والملفات"]
            ], "نفس المعنى بأسماء مختلفة بين CMD وPowerShell."),
            ps("نفس الخطوات بـ PowerShell", String.raw`Get-Location
Set-Location C:\Users\YourName\Documents
cd ..
Get-ChildItem
Get-ChildItem -Force
Get-ChildItem -Recurse -Filter *.log
New-Item -ItemType Directory -Name "projects"
Clear-Host`),
            f([
              { b: "cd ..", s: "خطوة للخلف لفولدر الأب." },
              { b: "cd \\", s: "يرجعك لجذر القرص الحالي زي C:\\." },
              { b: "D:", s: "يكتب حرف القرص لوحده للتنقل لقرص تاني (في CMD)." },
              { b: "dir /s /b", s: "/s يعني داخل كل المجلدات الفرعية، و/b يعني أسماء بس بدون تفاصيل." },
              { b: "dir /a", s: "يعرض الملفات المخفية والنظامية كمان." }
            ]),
            c("tip", "حِيَل مهمة",
              `<p><b>Tab</b> بيكمّل أسماء الملفات والمجلدات تلقائيًا. ولو المسار فيه مسافات حطه بين علامتي تنصيص: <code>cd "C:\\Program Files\\My App"</code>. والرموز <code>*</code> و<code>?</code> بتشتغل wildcards: <code>del *.tmp</code>.</p>`),
            c("info", "PowerShell مش بيميّز حالة الأحرف",
              `<p>في ويندوز عمومًا أسماء الملفات مش حساسة لحالة الأحرف: <code>cd documents</code> و<code>cd Documents</code> نفس الحاجة. لكن خد بالك في Git على GitHub — هناك الحالة مهمة.</p>`),
            q("إيه الأمر اللي يرجعك خطوة للخلف في المجلدات؟", [
              "cd ..",
              "cd \\",
              "cd -",
              "back"
            ], 0, "cd .. بيرجعك للفولدر الأب، وcd \\ بيرجعك لجذر القرص."),
            q("إيه وظيفة الأمر dir /a؟", [
              "عرض كل الملفات والمجلدات بما فيها المخفية والنظامية",
              "حذف كل الملفات",
              "إنشاء مجلد جديد",
              "تغيير صلاحيات المجلد"
            ], 0, "الخيار /a معناه attributes: اعرض كل الملفات بأي خاصية بما فيها المخفية."),
            q("في PowerShell، أي أمر بيعرض محتويات الفولدر الحالي؟", [
              "Get-ChildItem",
              "Show-Files",
              "list-dir",
              "Get-Folder"
            ], 0, "Get-ChildItem هو الاسم الحقيقي، وls/dir مجرد aliases اختصار."),
            q("لو مسار الفولدر فيه مسافات، إزاي تكتبه صح؟", [
              "cd \"C:\\Program Files\\My App\"",
              "cd C:\\Program Files\\My App",
              "cd (C:\\Program Files\\My App)",
              "cd [C:\\Program Files\\My App]"
            ], 0, "المسار اللي فيه مسافات لازم يكون بين علامتي تنصيص.")
          ]),

        l("win-u1l3", "الأنابيب وإعادة التوجيه", "🔗", 7,
          "| و> و>> و&& — إزاي تربط الأوامر ببعضها وتبعت الناتج لملف أو لأمر تاني.",
          [
            p(`<p>أقوى حاجة في التيرمينال إنك تقدر تركّب أوامر صغيرة مع بعض. لو أمر بيطلّع بيانات وأمر تاني بيفلترها، تربطهم بـ<b>الأنبوب</b> <code>|</code> (Pipe): ناتج الأمر الأول يروح كمدخل للأمر التاني.</p>
            <p><b>إعادة التوجيه</b> (Redirection) بتبعت الناتج لملف بدل الشاشة: <code>&gt;</code> بيكتب في ملف و<b>يمسح القديم</b>، و<code>&gt;&gt;</code> بيضيف في آخر الملف.</p>`),
            cmd("أنابيب وإعادة توجيه في CMD", String.raw`dir /s /b | findstr ".log"
ipconfig | more
tasklist | sort
dir > files-list.txt
echo. >> notes.txt
whoami > who.txt 2>&1
cd C:\Projects && mkdir demo`),
            tb(["الرمز", "اسمه", "يعمل إيه"], [
              ["|", "Pipe", "بيبعت ناتج أمر كمدخل للأمر اللي بعده"],
              [">", "Redirect out", "يكتب الناتج في ملف جديد (يمسح القديم)"],
              [">>", "Append", "يضيف الناتج في آخر الملف"],
              ["<", "Redirect in", "يقرأ المدخلات من ملف"],
              ["2>", "Redirect error", "يوجّه رسائل الخطأ لملف"],
              ["2>&1", "Merge", "يوجّه الأخطاء مع الناتج العادي لنفس المكان"],
              ["&&", "AND", "شغّل الأمر التاني لو الأول نجح"],
              ["&", "Both", "شغّل الاتنين ورا بعض مهما كانت النتيجة"]
            ], "الرموز دي هي أساس «تركيب» الأوامر."),
            ps("الأنابيب بقوة PowerShell (كائنات)", String.raw`Get-Process | Where-Object CPU -gt 10 | Sort-Object CPU -Descending | Select-Object -First 5 Name, CPU, Id
Get-ChildItem | Out-File list.txt
Get-Content .\app.log | Select-String "error"
Get-ChildItem | Measure-Object -Property Length -Sum`),
            f([
              { b: "Where-Object", s: "بيفلتر الكائنات (زي WHERE في SQL)." },
              { b: "Select-Object", s: "بيختار خصائص معينة أو أول N نتيجة." },
              { b: "Sort-Object", s: "بيرتّب النتايج حسب خاصية." },
              { b: "Measure-Object", s: "بيسأل إحصائيات: مجموع، متوسط، أقل، أكبر، عدد." },
              { b: "Tee-Object", s: "بياخد الناتج ويسجّله في ملف وفي نفس الوقت يكمّل بيه الأنبوب." }
            ]),
            c("warn", "خد بالك من > و>>",
              `<p><code>dir &gt; files.txt</code> بيمسح الملف القديم ويكتب من الأول. لو عايز تضيف استخدم <code>&gt;&gt;</code>. وفي PowerShell نفس القاعدة: <code>Out-File</code> بيكتب، و<code>-Append</code> بيضيف.</p>`),
            c("warn", "&& في CMD وPowerShell",
              `<p>في CMD <code>&&</code> شغال من زمان. في PowerShell <code>&&</code> و<code>||</code> اتضافوا في PowerShell 7. في PowerShell 5.1 القديم استخدم <code>; if ($?) { ... }</code>.</p>`),
            q("إيه وظيفة الرمز | في التيرمينال؟", [
              "بيبعت ناتج أمر كمدخل للأمر اللي بعده",
              "بيعيد تشغيل الأمر",
              "بيحذف ناتج الأمر",
              "بيعرض نسخة من الملف"
            ], 0, "الـ Pipe | بيربط أوامر ببعضها: ناتج الأول بيبقى مدخل التاني."),
            q("إيه الفرق بين > و>>؟", [
              "> بتكتب من الأول وتمسح القديم، >> بتضيف في آخر الملف",
              "الاتنين نفس الحاجة",
              "> للقراءة و>> للكتابة",
              "> للمجلدات و>> للملفات"
            ], 0, "> بتمسح المحتوى القديم، لكن >> بتحافظ عليه وتضيف في الآخر."),
            q("إيه اللي بيشتغل لو الأمر الأول نجح بس؟", [
              "&&",
              "||",
              ";",
              "|"
            ], 0, "&& بتشغّل الأمر التاني بشرط نجاح الأول."),
            q("في PowerShell، أي أمر بيختار أول 5 نتايج بس من قائمة؟", [
              "Select-Object -First 5",
              "Get-First 5",
              "Top-Object 5",
              "Where-Object -First 5"
            ], 0, "Select-Object -First 5 بتاخد أول 5 كائنات من الأنبوب.")
          ]),

        l("win-u1l4", "اختصارات لوحة المفاتيح وأوامر Run", "⌨️", 7,
          "Win+R وWin+X والاختصارات اللي هتوفر عليك دقايق كل يوم، وأوامر التشغيل السريعة من نافذة Run.",
          [
            p(`<p>المطور الشاطر بيوفّر وقته بالاختصارات. شوية اختصارات لوحة المفاتيح وشوية أوامر تكتبها في نافذة <b>Run</b> (Win + R) ممكن يفتحوا لك أي أداة في الويندوز في ثانية.</p>`),
            tb(["الاختصار", "بيعمل إيه"], [
              ["Win + R", "نافذة تشغيل الأوامر (Run)"],
              ["Win + E", "فتح مستكشف الملفات"],
              ["Win + X", "قائمة النظام السريعة (Terminal Admin, Device Manager…)"],
              ["Win + D", "إظهار/إخفاء سطح المكتب"],
              ["Win + L", "قفل الجهاز"],
              ["Win + V", "سجل الحافظة (Clipboard history)"],
              ["Win + Shift + S", "أداة القصاصة (Screenshot)"],
              ["Win + Tab", "عرض المهام والـ Desktops"],
              ["Ctrl + Shift + Esc", "مدير المهام (Task Manager)"],
              ["Alt + Tab", "التنقل بين النوافذ المفتوحة"],
              ["F2", "إعادة تسمية الملف المحدد"],
              ["Win + .", "اختصار الإيموجي"],
              ["Ctrl + Alt + Del", "شاشة الأمان (قفل، تسجيل خروج، Task Manager)"]
            ], "أهم اختصارات الويندوز للمطور."),
            tb(["أمر في Run (Win + R)", "بيفتح إيه"], [
              ["cmd", "موجّه الأوامر CMD"],
              ["powershell", "PowerShell"],
              ["wt", "Windows Terminal"],
              ["notepad", "المفكرة"],
              ["calc", "الآلة الحاسبة"],
              ["mspaint", "الرسام"],
              ["explorer", "مستكشف الملفات"],
              ["control", "لوحة التحكم"],
              ["appwiz.cpl", "برامج وإزالة التثبيت"],
              ["ncpa.cpl", "اتصالات الشبكة"],
              ["sysdm.cpl", "خصائص النظام (متغيرات البيئة)"],
              ["firewall.cpl", "جدار الحماية"],
              ["services.msc", "إدارة الخدمات"],
              ["devmgmt.msc", "إدارة الأجهزة"],
              ["diskmgmt.msc", "إدارة الأقراص"],
              ["eventvwr.msc", "عارض الأحداث (Event Viewer)"],
              ["taskschd.msc", "المهام المجدولة"],
              ["regedit", "محرر الريجستري"],
              ["msconfig", "إعدادات بدء التشغيل والخدمات"],
              ["msinfo32", "معلومات النظام"],
              ["dxdiag", "تشخيص DirectX والعتاد"],
              ["winver", "إصدار Windows"],
              ["taskmgr", "مدير المهام"],
              ["resmon", "مراقب الموارد (Resource Monitor)"],
              ["cleanmgr", "تنظيف القرص"],
              ["mstsc", "الاتصال بسطح مكتب بعيد (RDP)"],
              ["osk", "الكيبورد على الشاشة"],
              ["snippingtool", "أداة القصاصة"],
              ["optionalfeatures", "تفعيل/إيقاف ميزات Windows"],
              ["shell:startup", "فولدر برامج بدء التشغيل"],
              ["shell:sendto", "فولدر قائمة Send To"],
              ["%TEMP%", "الفولدر المؤقت"],
              ["\\", "جذر القرص C:\\"]
            ], "أوامر Run مشهورة بتفتح أدوات النظام مباشرة."),
            cmd("فتح الفولدر الحالي في أدوات مختلفة", String.raw`start .
explorer .
code .
start "" "https://example.com"`),
            c("tip", "من المستكشف للتيرمينال",
              `<p>في مستكشف الملفات اضغط على شريط العنوان، اكتب <code>cmd</code> أو <code>powershell</code> واضغط Enter — هيتفتح التيرمينال على نفس الفولدر اللي أنت واقف فيه.</p>`),
            c("info", "ليه shell:startup مهم؟",
              `<p>أي اختصار تحطه في فولدر <code>shell:startup</code> هيشتغل تلقائيًا أول ما تدخل على الويندوز. مفيد جدًا للسيرفرات المحلية وسكريبتات التشغيل.</p>`),
            q("أي اختصار يفتح نافذة Run؟", [
              "Win + R",
              "Win + E",
              "Ctrl + R",
              "Alt + R"
            ], 0, "Win + R بيفتح نافذة Run اللي تنفّذ منها أوامر زي cmd وregedit."),
            q("إيه الأمر اللي تكتبه في Run لفتح إدارة الأجهزة؟", [
              "devmgmt.msc",
              "device.exe",
              "msconfig",
              "appwiz.cpl"
            ], 0, "devmgmt.msc هو Device Manager، وappwiz.cpl لإزالة البرامج."),
            q("إيه الاختصار اللي بيفتح مدير المهام مباشرة؟", [
              "Ctrl + Shift + Esc",
              "Ctrl + Alt + Del",
              "Win + M",
              "Alt + F4"
            ], 0, "Ctrl + Shift + Esc بيفتح Task Manager فورًا بدون شاشة الأمان."),
            q("فولدر shell:startup بيحتوي على…", [
              "اختصارات البرامج اللي بتشتغل تلقائيًا عند بدء تشغيل ويندوز",
              "ملفات النظام الأساسية",
              "تعريفات كروت الشاشة",
              "ملفات الريجستري"
            ], 0, "أي حاجة في shell:startup بتشتغل مع بدء تشغيل حسابك.")
          ])
      ]
    },

    /* ================= UNIT 2 — الملفات والمجلدات والأرشيف ================= */
    {
      id: "win-u2",
      title: "الملفات والمجلدات والأرشيف",
      subtitle: "نسخ، نقل، حذف، بحث، ضغط، ومسارات — إدارة كاملة للملفات من التيرمينال.",
      icon: "🗂️",
      color: "#22c55e",
      lessons: [
        l("win-u2l1", "نسخ ونقل وإعادة تسمية", "📋", 7,
          "copy وxcopy وrobocopy وmove وren… إزاي تنقل وتنسخ ملفاتك ومشاريعك بأمان من سطر الأوامر.",
          [
            p(`<p><b>copy</b> بينسخ ملف أو أكتر، لكنه بسيط ومش بينسخ فولدرات بكل محتوياتها. لما تحتاج تنسخ فولدر كامل أو تعمل <b>نسخة احتياطية</b> أو <b>مزامنة</b>، استخدم <b>xcopy</b> أو <b>robocopy</b>. و<b>move</b> بينقل، و<b>ren</b> (أو <b>rename</b>) بيعيد التسمية.</p>`),
            cmd("نسخ ونقل وإعادة تسمية في CMD", String.raw`copy report.txt D:\Backup\
copy /Y report.txt D:\Backup\
xcopy C:\Projects\app D:\Backup\app /E /I /Y
robocopy C:\Projects\app D:\Backup\app /MIR
move old.txt archive\old.txt
ren notes.txt notes-old.txt`),
            tb(["الأمر", "بيعمل إيه", "خيار مهم"], [
              ["copy", "نسخ ملفات", "/Y بدون تأكيد الاستبدال"],
              ["xcopy", "نسخ ملفات ومجلدات", "/E كل المحتويات، /I لو الهدف فولدر، /Y"],
              ["robocopy", "نسخ ومزامنة احترافية", "/MIR مرآة كاملة، /Z استكمال بعد الانقطاع، /TEE عرض + تسجيل"],
              ["move", "نقل ملف/فولدر", "/Y بدون تأكيد"],
              ["ren / rename", "إعادة تسمية", "الاسم الجديد بدون مسار"]
            ], "robocopy بيعدّي على كذا خيط (Multi-threaded) وسريع جدًا في النسخ الكبير."),
            ps("البدائل في PowerShell", String.raw`Copy-Item .\report.txt D:\Backup\ -Force
Copy-Item .\app D:\Backup\app -Recurse -Force
Move-Item .\old.txt .\archive\old.txt
Rename-Item .\notes.txt notes-old.txt
robocopy C:\Projects\app D:\Backup\app /MIR`),
            f([
              { b: "/MIR", s: "مرآة: بينسخ الجديد ويمسح من الهدف أي حاجة مش موجودة في المصدر — خد بالك!" },
              { b: "/E", s: "ينسخ كل الفولدرات الفاضية والفرعية." },
              { b: "/I", s: "لو الهدف مش موجود يعتبره فولدر مش ملف." },
              { b: "/Y", s: "يوافق على الاستبدال بدون سؤال." },
              { b: "/TEE", s: "يعرض الناتج على الشاشة وفي نفس الوقت يسجّله في لوج." }
            ]),
            c("warn", "robocopy /MIR بيمسح!",
              `<p>لو شغّلت <code>robocopy C:\\src D:\\dst /MIR</code> والملف موجود في <code>D:\\dst</code> بس مش في المصدر، robocopy هيمسحه من الهدف. اختبر الأول بدون حذف أو استخدم <code>/E</code> لو مش عايز حذف.</p>`),
            c("tip", "نسخة احتياطية بالتاريخ",
              `<p>مثال: احفظ فولدر المشروع باسم فيه التاريخ: <code>robocopy C:\\Projects\\app "D:\\Backup\\app-%date:~10,4%-%date:~4,2%-%date:~7,2%" /E</code></p>`),
            q("أي أمر مناسب لمزامنة فولدر كامل (نسخة مرآة)؟", [
              "robocopy C:\\src D:\\dst /MIR",
              "copy C:\\src D:\\dst",
              "move C:\\src D:\\dst",
              "dir C:\\src /s"
            ], 0, "robocopy مع /MIR بيعمل مرآة كاملة مجردة، بينسخ الجديد ويمسح الزائد في الهدف."),
            q("إيه وظيفة ren؟", [
              "إعادة تسمية ملف أو فولدر",
              "حذف ملف",
              "نسخ ملف",
              "عرض محتويات فولدر"
            ], 0, "ren (rename) بيعيد التسمية: ren old.txt new.txt."),
            q("لو عايز تنسخ فولدر بكل ما فيه في CMD، إيه الأنسب؟", [
              "xcopy FOLDER TARGET /E /I /Y",
              "copy FOLDER TARGET",
              "cd FOLDER",
              "del FOLDER"
            ], 0, "xcopy مع /E بينسخ كل المحتويات، و/I يعتبر الهدف فولدر، و/Y بدون تأكيد."),
            q("في PowerShell، أي أمر بينسخ فولدر مع محتوياته؟", [
              "Copy-Item .\\app D:\\Backup\\app -Recurse -Force",
              "Copy-Folder .\\app D:\\Backup",
              "cp .\\app -All",
              "Get-ChildItem .\\app"
            ], 0, "Copy-Item مع -Recurse بينسخ المحتويات كلها.")
          ]),

        l("win-u2l2", "حذف وإخفاء وسمات الملفات", "🗑️", 6,
          "del وrmdir وattrib… إزاي تحذف بأمان وتتعامل مع الملفات المخفية والنظامية.",
          [
            p(`<p>الحذف من سطر الأوامر <b>مش بيروح لسلة المحذوفات</b> — الملف بيتحذف نهائيًا. عشان كده خد بالك من الخيارات زي <code>/s</code> و<code>/q</code>، واستخدم <code>del</code> للملفات و<code>rmdir</code> (أو <code>rd</code>) للمجلدات.</p>
            <p>أما <b>attrib</b> فبيتحكم في <b>سمات</b> الملف: مخفي (H)، للقراءة فقط (R)، نظام (S)، أرشيف (A)، مفهرس (I).</p>`),
            cmd("حذف وسمات في CMD", String.raw`del temp.txt
del *.tmp
del /q /s *.log
rmdir old-folder
rmdir /s /q old-folder
attrib +h secret.txt
attrib -h -s secret.txt
attrib
dir /a
dir /a:h`),
            tb(["الأمر", "بيعمل إيه"], [
              ["del file", "حذف ملف (أو ملفات بـ wildcard)"],
              ["del /s *.tmp", "حذف في كل الفولدرات الفرعية"],
              ["del /q", "بدون سؤال تأكيد (Quiet)"],
              ["rmdir / rd", "حذف فولدر فاضي"],
              ["rmdir /s /q folder", "حذف فولدر بكل محتوياته بدون تأكيد"],
              ["attrib +h file", "إخفاء الملف (Hidden)"],
              ["attrib -h -s file", "إظهار الملف وإزالة صفة النظام"],
              ["dir /a:h", "عرض الملفات المخفية فقط"]
            ], "السمات الأربعة الأساسية: R للقراءة فقط، A أرشيف، S نظام، H مخفي."),
            ps("الحذف والإخفاء في PowerShell", String.raw`Remove-Item .\temp.txt
Remove-Item .\*.tmp
Remove-Item .\old-folder -Recurse -Force
Get-ChildItem -Force
(Get-Item .\secret.txt).Attributes = "Hidden"
(Get-Item .\secret.txt).Attributes = "Normal"`),
            f([
              { b: "Remove-Item", s: "مكافئ del/rmdir، ومع -Recurse بيمشي على كل المحتويات و-Force بيتخطى التأكيدات." },
              { b: "Get-ChildItem -Force", s: "بيعرض المخفي كمان (مكافئ dir /a)." },
              { b: "Attributes", s: "خاصية على الملف تقدر تقراها أو تغيّرها زي Hidden و ReadOnly و System." }
            ]),
            c("warn", "مفيش رجوع!",
              `<p>الأوامر <code>del /s /q</code> و<code>rmdir /s /q</code> و<code>Remove-Item -Recurse -Force</code> بتمسح نهائي. راجع المسار مرتين قبل ما تدوس Enter، ومتحطش مسافة زيادة قبل <code>*</code>.</p>`),
            c("info", "إزاي ترجّع ملف مخفي؟",
              `<p>في CMD: <code>attrib -h -s file.txt</code>. في PowerShell: <code>(Get-Item .\\file.txt).Attributes = "Normal"</code>. وفي المستكشف فعّل «العناصر المخفية» من تبويب View.</p>`),
            q("إيه الأمر اللي يحذف فولدر بكل محتوياته بدون تأكيد؟", [
              "rmdir /s /q folder",
              "del folder",
              "rmdir folder",
              "remove folder /all"
            ], 0, "rmdir /s بيمشي على الفولدرات الفرعية، و/q بيلغي سؤال التأكيد."),
            q("إيه وظيفة attrib +h file.txt؟", [
              "يخفي الملف (يضيف صفة Hidden)",
              "يحذف الملف",
              "ينسخ الملف",
              "يفتح الملف"
            ], 0, "attrib +h بيضيف خاصية الإخفاء للملف."),
            q("أي أمر في PowerShell بيحذف فولدر بكل محتوياته قسريًا؟", [
              "Remove-Item .\\folder -Recurse -Force",
              "Delete-Item .\\folder",
              "Clear-Item .\\folder -All",
              "Get-ChildItem .\\folder | del"
            ], 0, "Remove-Item مع -Recurse و-Force هو المكافئ القسري لـ rmdir /s /q."),
            q("أي أمر في CMD بيعرض الملفات المخفية؟", [
              "dir /a:h",
              "dir /h",
              "dir --hidden",
              "dir /show"
            ], 0, "dir /a:h بيعرض الملفات اللي عليها خاصية Hidden فقط.")
          ]),

        l("win-u2l3", "قراءة وبحث ومقارنة", "🔍", 7,
          "type وfind وfindstr وwhere وfc… إزاي تبحث جوه الملفات وتلاقي اللي أنت عايزه بسرعة.",
          [
            p(`<p>مش محتاج تفتح 50 ملف عشان تلاقي كلمة. التيرمينال عنده أدوات بحث وقراءة سريعة: <b>type</b> بيقرأ ملف، <b>more</b> بيعرضه صفحة صفحة، <b>find</b> و<b>findstr</b> بيبحثوا جوه النصوص، و<b>where</b> بيلاقي مكان البرامج.</p>`),
            cmd("قراءة وبحث في CMD", String.raw`type README.md
more bigfile.txt
find "error" app.log
find /i /n "todo" notes.txt
findstr "error" app.log
findstr /s /i /n "TODO" *.js
where git
where /r C:\ node.exe
fc file1.txt file2.txt
sort names.txt`),
            tb(["الأمر", "بيعمل إيه"], [
              ["type", "يعرض محتوى ملف نصي كامل"],
              ["more", "يعرض الملف صفحة صفحة (مسافة = التالي، Q = خروج)"],
              ["find", "بحث نصي بسيط داخل ملف أو ناتج أمر"],
              ["findstr", "بحث متقدم: Regex، /s في الفولدرات، /i بدون حساسية حالة، /n يعرض رقم السطر"],
              ["where", "يدوّر على ملف تنفيذي في PATH"],
              ["where /r C:\\ file", "بحث تكراري في قرص كامل"],
              ["fc", "يقارن ملفين ويعرض الفروق"],
              ["sort", "يرتّب الأسطر"]
            ], "findstr أقوى من find وبيعتمد على Regex."),
            ps("بدائل PowerShell الأقوى", String.raw`Get-Content .\app.log
Get-Content .\app.log -Tail 20
Get-Content .\app.log -Wait
Select-String -Path .\*.js -Pattern "TODO"
Select-String -Path .\app.log -Pattern "error" -Context 1,1
Get-ChildItem -Recurse -Filter *.log
Get-Command git
Compare-Object (Get-Content file1.txt) (Get-Content file2.txt)
Get-FileHash .\setup.exe -Algorithm SHA256`),
            f([
              { b: "Get-Content -Tail 20", s: "يعرض آخر 20 سطر (زي tail في لينكس)." },
              { b: "Get-Content -Wait", s: "يتابع الملف لحظة بلحظة ويعرض الجديد (زي tail -f) — مفيد للوجات." },
              { b: "Select-String", s: "بحث Regex فيه سياق وأرقام أسطر (مكافئ grep)." },
              { b: "Get-Command", s: "يدوّر على أمر: هل متاح؟ وفي إيه المسار؟ (مكافئ which)." },
              { b: "Compare-Object", s: "يقارن مجموعتين ويطلع الفرق (مكافئ diff)." },
              { b: "Get-FileHash", s: "يحسب بصمة MD5/SHA256 للملف للتأكد إنه ما اتغيرش." }
            ]),
            c("tip", "متابعة اللوجات لايف",
              `<p>وأنت بتجرّب API أو سيرفر، افتح تاب تاني وشغّل <code>Get-Content .\\app.log -Wait -Tail 10</code> — هتشوف كل سطر جديد أول ما يتحط في الملف.</p>`),
            c("info", "findstr ولا Select-String؟",
              `<p>الاتنين شغالين. <code>findstr</code> أسرع في السطر الواحد وبسيط، لكن <code>Select-String</code> بيرجع كائنات فيها اسم الملف ورقم السطر والسياق فتقدر تكمّل عليها في الأنبوب.</p>`),
            q("أي أمر في CMD بيدوّر على ملف تنفيذي زي git في PATH؟", [
              "where git",
              "find git",
              "locate git",
              "dir git"
            ], 0, "where بيدوّر في متغير البيئة PATH ويرجّع المسار الكامل للبرنامج."),
            q("إيه وظيفة Get-Content -Wait؟", [
              "يتابع الملف ويعرض الأسطر الجديدة أول ما تتضاف",
              "يحذف الملف بعد قراءته",
              "يغيّر صلاحيات الملف",
              "يفتح الملف في المفكرة"
            ], 0, "-Wait بيخلّي الأمر مستني أي إضافة جديدة للملف — مفيد للوجات الحية."),
            q("أي أمر يقارن محتوى ملفين ويظهر الفروق؟", [
              "fc file1.txt file2.txt",
              "dir file1.txt file2.txt",
              "copy file1.txt file2.txt",
              "type file1.txt file2.txt"
            ], 0, "fc (File Compare) بيقارن الملفين ويعرض الأسطر المختلفة."),
            q("فيم تُستخدم Get-FileHash؟", [
              "حساب بصمة تشفير للملف للتأكد من سلامته أو عدم تغييره",
              "ضغط الملف",
              "حذف الملف",
              "فتح الملف"
            ], 0, "Get-FileHash بيحسب MD5/SHA256 للملف للمقارنة والتأكد من التطابق.")
          ]),

        l("win-u2l4", "الأرشيف والمسارات والروابط", "🗜️", 7,
          "ضغط وفك ضغط، متغيرات البيئة، المسارات النسبية والمطلقة، والروابط الرمزية.",
          [
            p(`<p>ويندوز 10 و11 جواه <b>tar</b> الحديث اللي بيقرأ ويكتب zip وtar.gz. وكمان PowerShell عنده <b>Compress-Archive</b> و<b>Expand-Archive</b> للأرشيف المضغوط بصيغة zip.</p>`),
            cmd("ضغط وفك ضغط وأرشيف", String.raw`tar -czf backup.tar.gz C:\Projects\app
tar -xzf backup.tar.gz -C D:\Restore
tar -tf backup.tar.gz
expand archive.cab -F:* D:\Extract`),
            ps("ضغط zip بـ PowerShell", String.raw`Compress-Archive -Path .\app -DestinationPath .\app.zip -Force
Expand-Archive -Path .\app.zip -DestinationPath .\restore -Force
Get-ChildItem .\restore`),
            p(`<p><b>المسارات ومتغيرات البيئة</b>: بدل ما تكتب <code>C:\\Users\\YourName\\Documents</code> كل مرة، استخدم <code>%USERPROFILE%</code> في CMD أو <code>$env:USERPROFILE</code> في PowerShell. الفولدرات المشهورة ليها متغيرات جاهزة:</p>`),
            tb(["المتغير (CMD)", "في PowerShell", "بيساوي إيه"], [
              ["%USERPROFILE%", "$env:USERPROFILE", "فولدر المستخدم الحالي C:\\Users\\You"],
              ["%APPDATA%", "$env:APPDATA", "إعدادات البرامج Roaming"],
              ["%LOCALAPPDATA%", "$env:LOCALAPPDATA", "إعدادات وبيانات محلية"],
              ["%TEMP%", "$env:TEMP", "الفولدر المؤقت"],
              ["%PROGRAMFILES%", "$env:ProgramFiles", "C:\\Program Files"],
              ["%PATH%", "$env:PATH", "أماكن البحث عن البرامج"],
              ["~", "$HOME", "فولدر المستخدم (PowerShell)"]
            ], "استخدم المتغيرات عشان أوامرك تشتغل على أي جهاز."),
            cmd("استخدام متغيرات البيئة والمسارات", String.raw`echo %USERPROFILE%
echo %APPDATA%
echo %TEMP%
cd %USERPROFILE%\Downloads
pushd D:\Projects
popd
subst X: D:\Projects\very-long-folder
mklink /D C:\Projects\latest D:\Projects\app-v2`),
            ps("مسارات وروابط في PowerShell", String.raw`$env:USERPROFILE
Join-Path $env:USERPROFILE "Documents"
Test-Path .\app.zip
Resolve-Path .\app.zip
Split-Path .\src\index.js -Parent
Get-ChildItem Env:
New-Item -ItemType SymbolicLink -Path .\latest -Target .\app-v2`),
            f([
              { b: "Pushd / Popd", s: "pushd بينقلك ويحفظ مكانك، وpopd بيرجّعك لنفس المكان (حتى لو على قرص تاني)." },
              { b: "subst X: path", s: "بيعمل حرف قرص افتراضي لمسار طويل." },
              { b: "mklink", s: "بيعمل رابط: ملف أو فولدر أو Hard link أو Symlink. محتاج صلاحيات للـ Symbolic Links." },
              { b: "Test-Path", s: "يسأل: الملف/المسار ده موجود؟ (يرجّع True/False)." },
              { b: "Join-Path", s: "يدمج مسارين بباك سلاش صح — أحسن من جمع نصوص." }
            ]),
            c("tip", "مفيش داعي تحفظ مسار المستخدم",
              `<p>لو كتبت سكريبت فيه <code>C:\\Users\\Ahmed</code> هيفشل عند أي حد تاني. استخدم <code>%USERPROFILE%</code> أو <code>$env:USERPROFILE</code> — السكريبت يبقى شغال على أي جهاز.</p>`),
            c("warn", "mklink ومتطلباته",
              `<p>إنشاء <b>Symbolic Link</b> محتاج تشغيل التيرمينال كـ Administrator أو تفعيل Developer Mode من الإعدادات. الـ <b>Junction</b> (/J) للفولدرات مش محتاج نفس الصلاحيات غالبًا.</p>`),
            q("أي أمر في ويندوز 10/11 بيضغط فولدر بصيغة tar.gz؟", [
              "tar -czf backup.tar.gz C:\\Projects\\app",
              "zip -r backup.tar.gz C:\\Projects\\app",
              "compress backup.tar.gz",
              "gzip -c C:\\Projects\\app"
            ], 0, "tar موجود أصليًا في ويندوز 10/11؛ -c إنشاء، -z ضغط gzip، -f اسم الملف."),
            q("إيه الأمر في PowerShell اللي بيضغط فولدر لملف zip؟", [
              "Compress-Archive -Path .\\app -DestinationPath .\\app.zip",
              "Zip-Item .\\app .\\app.zip",
              "tar -zip .\\app",
              "Expand-Archive .\\app .\\app.zip"
            ], 0, "Compress-Archive للضغط، وExpand-Archive لفك الضغط."),
            q("عايز تكتب مسار فولدر المستخدم في CMD بشكل يشتغل على أي جهاز، تستخدم…", [
              "%USERPROFILE%",
              "C:\\Users\\Admin",
              "$HOME",
              "\\Users\\Current"
            ], 0, "في CMD استخدم %USERPROFILE%، وفي PowerShell $env:USERPROFILE أو $HOME."),
            q("أي أمر يعمل رابط رمزي لفولدر في CMD؟", [
              "mklink /D latest D:\\Projects\\app-v2",
              "link latest D:\\Projects\\app-v2",
              "copy /link latest D:\\Projects\\app-v2",
              "subst latest D:\\Projects\\app-v2"
            ], 0, "mklink /D بيعمل Directory Symbolic Link.")
          ])
      ]
    },

    /* ================= UNIT 3 — الشبكة والإنترنت ================= */
    {
      id: "win-u3",
      title: "الشبكة والإنترنت",
      subtitle: "ipconfig وping وnetstat وcurl وأدوات اختبار الـ API وحل مشاكل البورتات.",
      icon: "🌐",
      color: "#8b5cf6",
      lessons: [
        l("win-u3l1", "فحص الاتصال: ipconfig وping وnslookup", "📡", 7,
          "اعرف عنوان جهازك، اختبر وصولك للسيرفرات، تتبّع المسار، واسأل الـ DNS — كل أدوات الشبكة الأساسية.",
          [
            p(`<p>أول خطوة في أي مشكلة شبكة إنك تعرف جهازك واصل لإيه. <b>ipconfig</b> بيعرض إعدادات الشبكة وعنوان الـ IP والبوابة والـ DNS. <b>ping</b> بيبعت حزم صغيرة للسيرفر يشوفه ردّ ولا لأ. <b>nslookup</b> بيسأل نظام أسماء النطاقات DNS ويرجّع الـ IP بتاع الدومين.</p>`),
            cmd("فحص الشبكة في CMD", String.raw`ipconfig
ipconfig /all
ipconfig /flushdns
ipconfig /release
ipconfig /renew
ping google.com
ping -t 8.8.8.8
tracert google.com
pathping google.com
nslookup google.com
nslookup google.com 8.8.8.8
getmac
arp -a
route print`),
            tb(["الأمر", "بيعمل إيه"], [
              ["ipconfig /all", "كل تفاصيل كروت الشبكة: IP، Gateway، DNS، MAC"],
              ["ipconfig /flushdns", "يمسح كاش الـ DNS — أول حل لو مواقع مش بتفتح"],
              ["ipconfig /release + /renew", "يفك ويرجّع عنوان الـ IP من الـ DHCP"],
              ["ping -t host", "بينج مستمر لحد ما تدوس Ctrl + C"],
              ["tracert host", "بيوريك كل راوتر (Hop) في الطريق للسيرفر"],
              ["pathping host", "تتبع مسار + إحصائيات فقدان الحزم"],
              ["nslookup domain", "يستعلم DNS ويرجّع الـ IP"],
              ["getmac", "يعرض عنوان الـ MAC لكل كارت شبكة"],
              ["arp -a", "جدول ربط الـ IP بعناوين الـ MAC"],
              ["route print", "جدول توجيه الشبكة (Routing table)"]
            ], "أوامر الشبكة الأساسية في CMD."),
            ps("أدوات الشبكة في PowerShell", String.raw`Get-NetIPConfiguration
Get-NetIPAddress -AddressFamily IPv4
Get-NetAdapter
Test-Connection google.com -Count 4
Test-NetConnection google.com -Port 443
Resolve-DnsName google.com
Get-NetRoute | Format-Table -AutoSize`),
            f([
              { b: "Test-Connection", s: "مكافئ ping لكن بيرجّع كائنات فيها زمن الاستجابة." },
              { b: "Test-NetConnection -Port 443", s: "أهم أمر للمطورين: يختبر هل بورت معين مفتوح على السيرفر (TCP)." },
              { b: "Resolve-DnsName", s: "مكافئ nslookup وبيرجّع A وAAAA وMX وغيرها." },
              { b: "Get-NetAdapter", s: "حالة كروت الشبكة: Up ولا Disconnected." }
            ]),
            c("tip", "أول 3 أوامر لأي مشكلة إنترنت",
              `<p>1) <code>ipconfig /all</code> شوف عندك IP وجيت واي ولا لأ. 2) <code>ping 8.8.8.8</code> لو ردّت الإنترنت شغال بس مشكلة DNS. 3) <code>nslookup google.com</code> لو فشل اعمل <code>ipconfig /flushdns</code>.</p>`),
            c("info", "ping 8.8.8.8 مقابل ping google.com",
              `<p>لو <code>ping 8.8.8.8</code> نجح لكن <code>ping google.com</code> فشل، معناها الإنترنت شغال لكن الـ DNS مش بيرجّم الدومين لعنوان IP. الحل غالبًا flushdns أو تغيير DNS.</p>`),
            q("إيه الأمر اللي بيمسح كاش الـ DNS؟", [
              "ipconfig /flushdns",
              "nslookup /clear",
              "ping /reset",
              "netstat /flush"
            ], 0, "ipconfig /flushdns بيمسح ذاكرة الـ DNS المؤقتة على الجهاز."),
            q("أي أمر يختبر هل بورت 443 مفتوح على سيرفر معين؟", [
              "Test-NetConnection google.com -Port 443",
              "ping google.com:443",
              "nslookup google.com 443",
              "ipconfig -Port 443"
            ], 0, "Test-NetConnection مع -Port بيختبر اتصال TCP على البورت المحدد."),
            q("الأمر tracert بيُستخدم عشان…", [
              "تتبّع المسار الكامل للحزم من جهازك للسيرفر (كل الراوترات)",
              "حذف كاش DNS",
              "عرض عنوان الـ MAC",
              "إيقاف كارت الشبكة"
            ], 0, "tracert بيعرض كل Hop على المسار وزمن الاستجابة لكل واحد."),
            q("لو ping 8.8.8.8 نجح لكن ping google.com فشل، غالبًا المشكلة في…", [
              "الـ DNS",
              "كارت الشاشة",
              "صلاحيات الملفات",
              "البورت 80"
            ], 0, "الاتصال بالـ IP شغال لكن ترجمة الدومين لعنوان IP (DNS) هي اللي فيها مشكلة.")
          ]),

        l("win-u3l2", "البورتات وnetstat واختبار HTTP", "🔌", 8,
          "netstat -ano وfindstr وcurl وInvoke-WebRequest وInvoke-RestMethod — إزاي تعرف مين حاجز البورت وتختبر أي API.",
          [
            p(`<p>كل خدمة على الجهاز بتشتغل على <b>بورت</b> (Port) — والبرنامج اللي بيحجز بورت وميفكّهش، مش هيسيب غيره يشتغل عليه. أمر <b>netstat -ano</b> بيوريك كل الاتصالات والبورتات، وأخر عمود فيه <b>PID</b> = رقم العملية المالكة للبورت.</p>
            <p>ولاختبار الـ APIs، عندك <b>curl.exe</b> (متوفر أصلي في ويندوز 10/11) و<b>Invoke-WebRequest</b> و<b>Invoke-RestMethod</b> في PowerShell.</p>`),
            cmd("netstat وcurl في CMD", String.raw`netstat -ano
netstat -ano | findstr :5000
netstat -ano | findstr LISTENING
curl.exe -I https://example.com
curl.exe https://api.github.com/users/octocat
curl.exe -X POST -H "Content-Type: application/json" -d "{\"name\":\"Ali\"}" https://httpbin.org/post`),
            tb(["الخيار", "معناه"], [
              ["-a", "كل الاتصالات والبورتات (Established و Listening)"],
              ["-n", "أرقام IP والبورت بدون ترجمة أسماء (أسرع)"],
              ["-o", "يعرض الـ PID للعملية المالكة للاتصال"],
              ["-b", "يعرض اسم البرنامج التنفيذي (يحتاج Admin)"],
              ["-p TCP", "اعرض TCP بس"],
              ["findstr :5000", "يفلتر النتيجة على البورت 5000"]
            ], "netstat -ano | findstr :5000 اسمه الشهير: «مين حاجز البورت ده؟»."),
            ps("HTTP APIs بـ PowerShell", String.raw`Invoke-WebRequest -Uri https://example.com -UseBasicParsing
(Invoke-WebRequest -Uri https://example.com).StatusCode
Invoke-RestMethod -Uri https://api.github.com/users/octocat
$body = @{ name = "Ali"; job = "developer" } | ConvertTo-Json
Invoke-RestMethod -Uri https://httpbin.org/post -Method Post -ContentType "application/json" -Body $body
Get-NetTCPConnection -LocalPort 5000
Get-NetTCPConnection -State Listen | Sort-Object LocalPort`),
            f([
              { b: "Invoke-WebRequest", s: "طلب HTTP كامل: StatusCode, Headers, Content (مكافئ curl)." },
              { b: "Invoke-RestMethod", s: "لو الناتج JSON بيحوّله تلقائيًا لكائن PowerShell تقدر تقرا منه مباشرة." },
              { b: "iwr / irm", s: "اختصاران شائعان للاتنين فوق." },
              { b: "Get-NetTCPConnection", s: "بديل netstat في PowerShell وبيرجّع كائنات فيها LocalPort و OwningProcess." }
            ]),
            c("warn", "خد بالك من كلمة curl في PowerShell",
              `<p>في PowerShell الأمر <code>curl</code> هو alias لـ <code>Invoke-WebRequest</code> وليس curl الحقيقي! لو عايز curl الأصلي اكتب <code>curl.exe</code>. وده مهم لأن الخيارات زي <code>-X POST</code> مختلفة.</p>`),
            c("info", "اختبار API كامل من التيرمينال",
              `<p>مثال: <code>$r = Invoke-RestMethod https://api.github.com/users/octocat; $r.login; $r.public_repos</code> — هتعرف إن الطلب نجح لأن الـ JSON اتحوّل لكائن تقدر تقرا منه.</p>`),
            q("أي أمر يعرض البورتات والـ PID المالك ليها؟", [
              "netstat -ano",
              "ipconfig /all",
              "ping -n 1 localhost",
              "tracert localhost"
            ], 0, "-a كل الاتصالات، -n أرقام، -o يعرض رقم العملية (PID)."),
            q("إيه الفرق بين curl في PowerShell وcurl.exe؟", [
              "curl لوحده هو alias لـ Invoke-WebRequest، أما curl.exe فهو curl الحقيقي",
              "curl الحقيقي أبطأ",
              "curl.exe مش موجود على ويندوز",
              "الاتنين نفس الأمر بالظبط"
            ], 0, "في PowerShell استخدم curl.exe لو عايز خيارات curl الأصلية."),
            q("أي commandlet بيحوّل ناتج JSON تلقائيًا لكائن PowerShell؟", [
              "Invoke-RestMethod",
              "Invoke-WebRequest فقط",
              "Get-Content",
              "Test-NetConnection"
            ], 0, "Invoke-RestMethod بيرجّع الناتج ككائن جاهز للتعامل مباشرة لما يكون JSON."),
            q("عايز تعرف العملية اللي حاجزة بورت 5000 في PowerShell. تستخدم…", [
              "Get-NetTCPConnection -LocalPort 5000",
              "Get-Service -Port 5000",
              "ipconfig /port 5000",
              "Test-Connection :5000"
            ], 0, "Get-NetTCPConnection -LocalPort 5000 بيرجّع الاتصالات على البورت ده وفيه OwningProcess.")
          ]),

        l("win-u3l3", "Wi-Fi وجدار الحماية وإعدادات الشبكة", "🔐", 7,
          "netsh وWLAN وجدار الحماية والـ hosts وقواعد الفايروول — إزاي تتحكم في شبكتك من التيرمينال.",
          [
            p(`<p><b>netsh</b> أداة قديمة لكنها قوية لإعدادات الشبكة: تشوف شبكات الواي فاي المحفوظة، تعرض أو تغير إعدادات الـ IP، وتدير جدار الحماية. وفي PowerShell فيه cmdlets أحدث زي <code>New-NetFirewallRule</code>.<br>و<b>ملف hosts</b> (في <code>C:\\Windows\\System32\\drivers\\etc\\hosts</code>) بيسمح لك تربط دومين بعنوان IP يدويًا على جهازك — مفيد جدًا في التطوير المحلي.</p>`),
            cmd("Wi-Fi وجدار الحماية والـ hosts", String.raw`netsh wlan show profiles
netsh wlan show profile name="MyWiFi" key=clear
netsh interface ip show config
netsh interface ip set address name="Ethernet" static 192.168.1.50 255.255.255.0 192.168.1.1
netsh advfirewall firewall add rule name="Allow Port 8080" dir=in action=allow protocol=TCP localport=8080
netsh advfirewall firewall show rule name="Allow Port 8080"
netsh advfirewall firewall delete rule name="Allow Port 8080"
notepad C:\Windows\System32\drivers\etc\hosts
netsh winsock reset
netsh int ip reset`),
            ps("جدار الحماية في PowerShell", String.raw`Get-NetFirewallRule | Where-Object Enabled -eq True
New-NetFirewallRule -DisplayName "Allow Port 8080" -Direction Inbound -Protocol TCP -LocalPort 8080 -Action Allow
Remove-NetFirewallRule -DisplayName "Allow Port 8080"
Get-NetConnectionProfile
Enable-NetAdapter -Name "Wi-Fi"
Disable-NetAdapter -Name "Wi-Fi" -Confirm:$false`),
            tb(["العنصر", "معناه"], [
              ["\u003cIP\u003e localhost", "في ملف hosts: يوجّه الدومين للجهاز المحلي 127.0.0.1"],
              ["netsh wlan show profiles", "كل شبكات الواي فاي المحفوظة"],
              ["key=clear", "يعرض كلمة سر الشبكة (محتاج Admin)"],
              ["dir=in / dir=out", "القاعدة للاتصالات الداخلة أو الخارجة"],
              ["action=allow / block", "سماح أو منع"],
              ["localport=8080", "رقم البورت المطلوب"],
              ["winsock reset", "يصفر مكدس الشبكة (Winsock) — بعدها restart"],
              ["int ip reset", "يعيد ضبط إعدادات TCP/IP"]
            ], "أوامر الشبكة والجدار المشهورة."),
            c("warn", "أوامر reset محتاجة Admin + Restart",
              `<p><code>netsh winsock reset</code> و<code>netsh int ip reset</code> بتحل كثير من مشاكل الشبكة الغريبة، لكن لازم تشغّل التيرمينال كـ Administrator وتعمل Restart للجهاز بعدها.</p>`),
            c("tip", "تطوير محلي بدومين شيك",
              `<p>ضيف سطر في ملف hosts زي: <code>127.0.0.1 myshop.local</code> — وبعدها تقدر تفتح <code>http://myshop.local</code> على جهازك كأنه دومين حقيقي.</p>`),
            q("أي أمر يثبت قاعدة في جدار الحماية للسماح بالبورت 8080؟", [
              "New-NetFirewallRule -DisplayName \"Allow 8080\" -Direction Inbound -Protocol TCP -LocalPort 8080 -Action Allow",
              "Enable-Firewall -Port 8080",
              "netsh wlan allow 8080",
              "Set-NetPort 8080 -Open"
            ], 0, "New-NetFirewallRule بتنشئ قاعدة دخول بسماح TCP على البورت 8080."),
            q("فين موجود ملف hosts في ويندوز؟", [
              "C:\\Windows\\System32\\drivers\\etc\\hosts",
              "C:\\Windows\\hosts.txt",
              "C:\\Users\\hosts",
              "C:\\Program Files\\hosts"
            ], 0, "ملف hosts في مسار drivers\\etc تحت System32."),
            q("إيه وظيفة netsh wlan show profiles؟", [
              "عرض شبكات الواي فاي المحفوظة على الجهاز",
              "مسح كل شبكات الواي فاي",
              "إيقاف الواي فاي",
              "تغيير كلمة سر الراوتر"
            ], 0, "بيعرض أسماء كل الشبكات المحفوظة، وتقدر تضيف key=clear لعرض كلمة السر."),
            q("بعد تنفيذ netsh winsock reset، لازم تعمل إيه؟", [
              "إعادة تشغيل الجهاز",
              "تغيير كلمة سر المستخدم",
              "مسح ملف hosts",
              "إعادة تثبيت الويندوز"
            ], 0, "الأمر بيحتاج Admin و restart عشان التغيير يكمل.")
          ]),

        l("win-u3l4", "ورشة عملية: Port In Use واختبار API", "🛠️", 7,
          "سيناريو حقيقي للمطور: مشروع .NET API مش راضي يشتغل لأن البورت 5000 مشغول — خطوة بخطوة للحل.",
          [
            p(`<p>أشهر مشكلة بيقابلها المطور على ويندوز: بتشغّل مشروع <b>Kestrel Web API</b> في .NET فيظهر خطأ إن البورت <code>5000</code> مستخدم. الحل مش إعادة تشغيل الجهاز — الحل تعرف <b>مين</b> حاجز البورت وتقفله.</p>`),
            st([
              { title: "اعرف مين حاجز البورت", text: "netstat -ano | findstr :5000 — هيديك سطر آخر عمود فيه رقم الـ PID." },
              { title: "اعرف العملية دي إيه", text: "tasklist /FI \"PID eq 12345\" أو في PowerShell: Get-Process -Id 12345." },
              { title: "اقفل العملية", text: "taskkill /PID 12345 /F — أو أقفلها من Task Manager." },
              { title: "جرّب المشروع تاني", text: "شغّل dotnet run تاني — البورت بقى فاضي." }
            ]),
            cmd("حل مشكلة البورت 5000 المشغول", String.raw`netstat -ano | findstr :5000
tasklist /FI "PID eq 12345"
taskkill /PID 12345 /F
dotnet run`),
            ps("نفس الحل بـ PowerShell", String.raw`Get-NetTCPConnection -LocalPort 5000 | Select-Object LocalAddress, LocalPort, State, OwningProcess
Get-Process -Id 12345
Stop-Process -Id 12345 -Force`),
            tb(["العرض / الخطأ", "تفسيره المحتمل"], [
              ["address already in use / port 5000 in use", "في عملية تانية حاجزة البورت — استخدم netstat ثم taskkill"],
              ["ERR_CONNECTION_REFUSED", "مفيش سيرفر شغال على البورت ده أصلًا"],
              ["timeout / ETIMEDOUT", "فايروول أو شبكة بتمنع الاتصال"],
              ["CORS error", "السيرفر شغال لكن إعدادات CORS مش سامحة للدومين بتاعك"],
              ["401 / 403", "الطلب وصل بس محتاج تسجيل دخول أو صلاحية"]
            ], "أعراض شائعة وأنت بتختبر APIs."),
            c("tip", "اختبار endpoint بسرعة",
              `<p>بعد ما تشغّل الـ API: <code>curl.exe -i http://localhost:5000/weatherforecast</code> أو <code>Invoke-RestMethod http://localhost:5000/weatherforecast</code>. جرّب كمان <code>Invoke-WebRequest -Uri URL</code> كبديل بسيط لـ Postman.</p>`),
            c("info", "من أمر netstat لـ taskkill",
              `<p>الأمر <code>netstat -ano | findstr :5000</code> بيوريك الـ PID اللي حاجز البورت، و<code>taskkill /PID 12345 /F</code> بيقفل العملية دي قسريًا. دي بالظبط الحالة اللي بيذكرها دليل أوامر ويندوز للمطورين.</p>`),
            q("إيه أول أمر تستخدمه لمعرفة مين حاجز البورت 5000؟", [
              "netstat -ano | findstr :5000",
              "taskkill /IM :5000",
              "ping localhost:5000",
              "ipconfig /port 5000"
            ], 0, "netstat -ano بيعرض البورتات والـ PID، وfindstr بيفلتر على البورت المطلوب."),
            q("بعد ما تعرف إن الـ PID هو 12345، إيه الأمر اللي يقفل العملية قسريًا؟", [
              "taskkill /PID 12345 /F",
              "kill 12345",
              "stop 12345 /force",
              "delete-pid 12345"
            ], 0, "taskkill /PID <id> /F هي الطريقة القسرية في CMD."),
            q("في PowerShell، أي أمر يعرض العملية المالكة لبورت 5000؟", [
              "Get-NetTCPConnection -LocalPort 5000",
              "Get-Process -Port 5000",
              "Test-NetConnection 5000",
              "netstat 5000 /ps"
            ], 0, "Get-NetTCPConnection -LocalPort 5000 فيها OwningProcess اللي هو الـ PID."),
            q("معنى خطأ ERR_CONNECTION_REFUSED إن…", [
              "مفيش أي خدمة شغالة على البورت المستهدف",
              "البورت مفتوح لكن محتاج صلاحيات",
              "الكابل مش موصول",
              "الملف المقصود مش موجود"
            ], 0, "رفض الاتصال معناه إن الطرف التاني رد وقال مفيش حد شغال على البورت ده.")
          ])
      ]
    },

    /* ================= UNIT 4 — العمليات والبرامج والخدمات ================= */
    {
      id: "win-u4",
      title: "العمليات والبرامج والخدمات والأتمتة",
      subtitle: "tasklist وtaskkill وstart والخدمات والمهام المجدولة — تحكم كامل في اللي شغال على جهازك.",
      icon: "⚙️",
      color: "#f59e0b",
      lessons: [
        l("win-u4l1", "إدارة العمليات (Processes)", "🧠", 7,
          "tasklist وtaskkill وGet-Process وStop-Process — إزاي تشوف العمليات وتقفل المعلّق منها.",
          [
            p(`<p>أي برنامج شغال على جهازك هو <b>عملية</b> (Process) ليها رقم مميز <b>PID</b> واسم ملف تنفيذي. <b>tasklist</b> بيعرض العمليات، و<b>taskkill</b> بيقفلها. وفي PowerShell عندك <b>Get-Process</b> و<b>Stop-Process</b> اللي بيشتغلوا بالكائنات فتقدر تفلتر وترتّب بسهولة.</p>`),
            cmd("عرض وقتل العمليات في CMD", String.raw`tasklist
tasklist /FI "IMAGENAME eq chrome.exe"
tasklist /FI "MEMUSAGE gt 100000"
tasklist | findstr node
taskkill /IM notepad.exe
taskkill /IM notepad.exe /F
taskkill /PID 12345 /F
taskkill /PID 12345 /T /F
start notepad.exe`),
            tb(["الأمر", "بيعمل إيه"], [
              ["tasklist", "قائمة كل العمليات و PID والذاكرة"],
              ["tasklist /FI \"IMAGENAME eq chrome.exe\"", "فلترة باسم البرنامج"],
              ["taskkill /IM name /F", "إغلاق قسري باسم الصورة (كل نسخ البرنامج)"],
              ["taskkill /PID id /F", "إغلاق قسري برقم العملية"],
              ["taskkill /T", "يقفل العمليات التابعة (شجرة العمليات) كمان"],
              ["start program", "يشغّل برنامج في نافذة منفصلة"]
            ], "IM = Image Name (اسم الملف التنفيذي)، PID = Process ID."),
            ps("العمليات في PowerShell", String.raw`Get-Process
Get-Process chrome
Get-Process | Sort-Object CPU -Descending | Select-Object -First 10 Name, CPU, Id
Get-Process | Sort-Object WorkingSet64 -Descending | Select-Object -First 5 Name, WorkingSet64
Stop-Process -Name notepad
Stop-Process -Id 12345 -Force
Start-Process notepad.exe
where.exe git
Get-Command git`),
            f([
              { b: "Get-Process", s: "كل العمليات ككائنات: Id, ProcessName, CPU, WorkingSet64 (الذاكرة)." },
              { b: "Stop-Process", s: "يقفل عملية بالاسم أو الـ PID؛ -Force للإغلاق القسري." },
              { b: "Start-Process", s: "يشغّل برنامج أو يفتح رابط، وله خيارات زي -Verb RunAs للـ Admin." },
              { b: "where.exe", s: "يلاقي مكان ملف تنفيذي في PATH (اكتب where.exe عشان متتلخبطش مع where في PowerShell)." },
              { b: "Get-Command", s: "يعرض أوامر/برامج/دوال بنفس الاسم." }
            ]),
            c("warn", "taskkill /F بيقتل فورًا",
              `<p>الإغلاق القسري بـ <code>/F</code> بيقتل العملية من غير ما تديه فرصة يحفظ بياناته. استخدمه للحالات المعلقة (Not Responding) أو لما تحتاج تفك بورت بسرعة.</p>`),
            c("tip", "أي عمليات بتاكل موارد؟",
              `<p>في PowerShell: <code>Get-Process | Sort-Object CPU -Descending | Select-Object -First 5 Name, CPU, Id</code> — هيعرضلك أعلى 5 عمليات في استهلاك المعالج. غيّر <code>CPU</code> لـ <code>WorkingSet64</code> لو عايز الأكثر استهلاكًا للذاكرة.</p>`),
            q("أي أمر في CMD بيعرض كل العمليات الشغالة مع رقم الـ PID؟", [
              "tasklist",
              "taskkill",
              "netstat",
              "systeminfo"
            ], 0, "tasklist بيعرض اسم العملية والـ PID والذاكرة المستخدمة."),
            q("عايز تقفل عملية معلقة بالـ PID 12345 قسريًا. تكتب…", [
              "taskkill /PID 12345 /F",
              "kill 12345 --force",
              "tasklist /PID 12345",
              "stop /id 12345"
            ], 0, "taskkill /PID <id> /F هي الصيغة الصحيحة في CMD."),
            q("أي أمر PowerShell يعرض أعلى 5 عمليات في استهلاك الذاكرة؟", [
              "Get-Process | Sort-Object WorkingSet64 -Descending | Select-Object -First 5",
              "Get-Process -Top 5 Memory",
              "Show-Process -Memory 5",
              "tasklist -Top 5 RAM"
            ], 0, "الترتيب التنازلي بـ Sort-Object على WorkingSet64 ثم Select-Object -First 5."),
            q("إيه وظيفة Get-Command git في PowerShell؟", [
              "يعرض الأمر git ومكانه ونوعه لو متاح في PATH",
              "يشغّل git فورًا",
              "يحذف git",
              "يعرض تاريخ استخدام git"
            ], 0, "Get-Command بيدوّر عن الأوامر المتاحة وبيعرض مصدرها (Application/Alias/Function).")
          ]),

        l("win-u4l2", "تشغيل البرامج وأوامر Run الشهيرة", "🚀", 6,
          "start وcode . وexplorer . وأوامر Run — إزاي تفتح أي أداة أو فولدر أو رابط من سطر الأوامر.",
          [
            p(`<p>أمر <b>start</b> بيشغّل برنامج أو يفتح ملف أو رابط بالبرنامج الافتراضي، و<b>start .</b> بيفتح الفولدر الحالي في مستكشف الملفات. وفي PowerShell <b>Start-Process</b> و<b>explorer .</b> و<b>code .</b> بتفتح المشروع في VS Code.</p>`),
            cmd("تشغيل البرامج والروابط من CMD", String.raw`start .
start "" "https://example.com"
start "" "C:\Projects\report.pdf"
explorer C:\Projects
notepad C:\Projects\notes.txt
code .
wt
code C:\Projects\app`),
            ps("تشغيل البرامج من PowerShell", String.raw`Start-Process notepad.exe
Start-Process .\setup.exe -Wait
Start-Process powershell -Verb RunAs
Start-Process "https://example.com"
explorer .
code .`),
            p(`<p>ولما تكتب أمر في نافذة Run بعد <b>Win + R</b>، ساعات تحتاج أسماء ملفات أدوات النظام. أشهرها:</p>`),
            tb(["أمر Run", "الأداة"], [
              ["control", "لوحة التحكم"],
              ["appwiz.cpl", "إزالة أو تغيير البرامج"],
              ["ncpa.cpl", "اتصالات الشبكة"],
              ["sysdm.cpl", "خصائص النظام / متغيرات البيئة"],
              ["firewall.cpl", "جدار حماية Windows"],
              ["services.msc", "الخدمات"],
              ["devmgmt.msc", "إدارة الأجهزة"],
              ["diskmgmt.msc", "إدارة الأقراص"],
              ["eventvwr.msc", "عارض الأحداث"],
              ["taskschd.msc", "جدولة المهام"],
              ["regedit", "محرر الريجستري"],
              ["msconfig", "إعدادات النظام وبدء التشغيل"],
              ["msinfo32", "معلومات النظام"],
              ["dxdiag", "تشخيص DirectX"],
              ["taskmgr", "مدير المهام"],
              ["resmon", "مراقب الموارد"],
              ["cleanmgr", "تنظيف القرص"],
              ["mstsc", "سطح المكتب البعيد"],
              ["optionalfeatures", "ميزات Windows"],
              ["shell:startup", "فولدر بدء التشغيل"]
            ], "أدوات .msc و.cpl بتفتح أدوات إدارة الويندوز مباشرة."),
            c("tip", "start مع الروابط",
              `<p>سبب كتابة <code>start "" "URL"</code> بعلامتي تنصيص فاضيين هو إن أول وسيط بينعتبر عنوان النافذة. لو كتبت <code>start "https://..."</code> بدون "" ممكن يتعامل معه كعنوان ويعرض خطأ.</p>`),
            c("info", "code . محتاج VS Code في PATH",
              `<p>أمر <code>code .</code> بيشتغل لو Visual Studio Code مضاف للـ PATH (بيتعمل تلقائيًا مع التثبيت العادي). لو ظهر «not recognized» افتح التيرمينال من جديد أو أعد تثبيت VS Code مع خيار Add to PATH.</p>`),
            q("إيه الأمر اللي يفتح الفولدر الحالي في مستكشف الملفات من CMD؟", [
              "explorer .",
              "open .",
              "showfolder",
              "dir /open"
            ], 0, "explorer . بيفتح الفولدر الحالي في File Explorer."),
            q("إيه وظيفة الأمر code .؟", [
              "يفتح الفولدر الحالي في Visual Studio Code",
              "يشغّل الكود",
              "يعرض محتوى الملف",
              "يضغط الفولدر"
            ], 0, "code . اختصار مطورين لفتح الفولدر الحالي في VS Code."),
            q("في Run (Win+R)، أي أمر بيفتح إدارة الخدمات؟", [
              "services.msc",
              "service.exe",
              "devmgmt.msc",
              "taskmgr"
            ], 0, "services.msc لاحظ الخدمات، وdevmgmt.msc لإدارة الأجهزة، وtaskmgr لمدير المهام."),
            q("ليه بنكتب start \"\" \"https://example.com\" بعلامتي تنصيص فاضيين؟", [
              "لأن أول وسيط في start يعتبره عنوان النافذة",
              "عشان يفتح الرابط في وضع التصفح الخفي",
              "عشان ينشئ ملف جديد",
              "ده خطأ شائع والصح start URL بدون علامات"
            ], 0, "أول وسيط في start بيتعامل معه كعنوان النافذة، فبنمرر علامتي تنصيص فاضيتين وبعدها الرابط.")
          ]),

        l("win-u4l3", "الخدمات (Services)", "🔧", 7,
          "sc وnet start/stop وGet-Service — إزاي تشغّل وتوقف خدمات النظام زي SQL Server وDocker.",
          [
            p(`<p><b>الخدمة</b> (Service) برنامج بيشتغل في الخلفية من غير نافذة، زي SQL Server أو Docker Desktop أو Windows Update. الخدمة ليها <b>حالة</b> (Running / Stopped) و<b>نوع بدء</b> (Automatic / Manual / Disabled).</p>
            <p>في CMD تقدر تديرها بـ <b>sc</b> (Service Control) أو <b>net start/stop</b>. وفي PowerShell <b>Get-Service</b> و<b>Start-Service</b> و<b>Stop-Service</b>.<br>💡 نصيحة: لو عايز تعرف إذا كانت خدمة SQL Server شغالة فعلًا: <code>Get-Service -Name "MSSQLSERVER"</code>.</p>`),
            cmd("إدارة الخدمات في CMD", String.raw`sc query
sc query MSSQLSERVER
sc start MSSQLSERVER
sc stop MSSQLSERVER
sc config MSSQLSERVER start= demand
sc config MSSQLSERVER start= auto
net start
net start MSSQLSERVER
net stop MSSQLSERVER`),
            ps("إدارة الخدمات في PowerShell", String.raw`Get-Service
Get-Service -Name "MSSQLSERVER"
Get-Service | Where-Object Status -eq "Running"
Start-Service -Name "MSSQLSERVER"
Stop-Service -Name "MSSQLSERVER" -Force
Restart-Service -Name "MSSQLSERVER"
Set-Service -Name "MSSQLSERVER" -StartupType Manual
Get-Service -Name "MSSQLSERVER" | Select-Object Name, Status, StartType`),
            tb(["قيمة StartType", "معناها"], [
              ["Automatic", "بتشتغل تلقائيًا مع تشغيل الويندوز"],
              ["Automatic (Delayed Start)", "بتشتغل بعد إقلاع النظام بشوية"],
              ["Manual / Demand", "بتشتغل لما تطلبها بس (لك أو لبرنامج تاني)"],
              ["Disabled", "معطلة نهائيًا ومش هتشتغل"]
            ], "أنواع بدء الخدمات."),
            f([
              { b: "sc", s: "أداة CMD: query، start، stop، config، create، delete." },
              { b: "net start / stop", s: "أسهل وأقدم في CMD." },
              { b: "Get-Service", s: "بيعرض كل الخدمات بالحالة ونوع البدء." },
              { b: "Start-Service / Stop-Service", s: "تشغيل وإيقاف بالاسم أو بالعرض (DisplayName)." },
              { b: "Set-Service", s: "تغيير نوع البدء أو الوصف." }
            ]),
            c("info", "أسماء خدمات SQL Server",
              `<p>النسخة الافتراضية اسمها <code>MSSQLSERVER</code>. نسخة Express مثلًا اسمها <code>MSSQL$SQLEXPRESS</code>. استخدم علامات التنصيص في PowerShell لو الاسم فيه <code>$</code>.</p>`),
            c("warn", "محتاج Admin",
              `<p>تشغيل/إيقاف الخدمات غالبًا محتاج تفتح التيرمينال كـ <b>Administrator</b>. في PowerShell تقدر تشغّل: <code>Start-Process powershell -Verb RunAs</code>.</p>`),
            q("أي cmdlet في PowerShell يعرض حالة خدمة SQL Server الافتراضية؟", [
              "Get-Service -Name \"MSSQLSERVER\"",
              "Get-Process MSSQLSERVER",
              "sc query sql",
              "Test-Service MSSQL"
            ], 0, "Get-Service -Name \"MSSQLSERVER\" بيرجّع الحالة Status و StartType."),
            q("إيه أمر PowerShell لإيقاف خدمة قسريًا؟", [
              "Stop-Service -Name \"MSSQLSERVER\" -Force",
              "Stop-Service MSSQLSERVER --now",
              "sc stop -force MSSQLSERVER",
              "Disable-Service MSSQLSERVER"
            ], 0, "Stop-Service مع -Force بتوقف الخدمة حتى لو عندها تبعيات."),
            q("نوع البدء Manual معناه إن الخدمة…", [
              "بتشتغل فقط لما يتم طلب تشغيلها",
              "بتشتغل تلقائيًا مع النظام",
              "معطلة نهائيًا",
              "بتشتغل بعد كل إيقاف"
            ], 0, "Manual/Demand بتشتغل عند الطلب فقط مش تلقائيًا."),
            q("أي أمر في CMD بيعرض قائمة الخدمات الشغالة بسرعة؟", [
              "net start",
              "net stop",
              "net use",
              "net view"
            ], 0, "net start بدون اسم خدمة بيعرض كل الخدمات الشغالة حاليًا.")
          ]),

        l("win-u4l4", "المهام المجدولة والتشغيل التلقائي", "⏰", 7,
          "schtasks وGet-ScheduledTask وshell:startup — إزاي تخلي الويندوز ينفّذ مهام في مواعيد أو مع بدء التشغيل.",
          [
            p(`<p>عندك حاجة عايزة تشتغل تلقائيًا كل يوم (نسخ احتياطي، سكريبت صيانة، تشغيل سيرفر محلي)؟ استخدم <b>المهام المجدولة</b> (Task Scheduler) من التيرمينال عن طريق <b>schtasks</b> في CMD أو <b>Get-ScheduledTask</b> و<b>Register-ScheduledTask</b> في PowerShell.</p>
            <p>ولو برنامج بسيط عايزه يشتغل أول ما تسجّل الدخول على حسابك، حط اختصاره في فولدر <b>shell:startup</b>.</p>`),
            cmd("إنشاء وإدارة المهام المجدولة في CMD", String.raw`schtasks /query
schtasks /query /tn "MyBackup"
schtasks /create /tn "MyBackup" /tr "robocopy C:\Data D:\Backup /MIR" /sc daily /st 02:00
schtasks /run /tn "MyBackup"
schtasks /delete /tn "MyBackup" /f
explorer shell:startup`),
            ps("المهام المجدولة في PowerShell", String.raw`Get-ScheduledTask
Get-ScheduledTask | Where-Object State -eq "Ready"
Start-ScheduledTask -TaskName "MyBackup"
Get-ScheduledTask -TaskName "MyBackup" | Stop-ScheduledTask
Get-ScheduledTask -TaskName "MyBackup" | Enable-ScheduledTask
Get-ScheduledTask -TaskName "MyBackup" | Disable-ScheduledTask
$a = New-ScheduledTaskAction -Execute "notepad.exe" -Argument "C:\Projects\notes.txt"
$t = New-ScheduledTaskTrigger -Daily -At 9am
Register-ScheduledTask -TaskName "OpenNotes" -Action $a -Trigger $t -Description "Opens notes daily"`),
            tb(["معامل schtasks", "معناه"], [
              ["/create", "إنشاء مهمة جديدة"],
              ["/tn \"name\"", "اسم المهمة (Task Name)"],
              ["/tr \"command\"", "الأمر أو السكريبت اللي يشتغل"],
              ["/sc daily | weekly | once | onlogon", "جدولة التكرار"],
              ["/st 02:00", "وقت البدء"],
              ["/ru /rp", "المستخدم وكلمة المرور اللي المهمة تشتغل تحته"],
              ["/query / /run / /delete /f", "استعلام / تشغيل فوري / حذف"]
            ], "أهم معاملات schtasks."),
            f([
              { b: "shell:startup", s: "فولدر بدء التشغيل الخاص بحسابك — اكتبه في Win+R أو المستكشف." },
              { b: "shell:common startup", s: "فولدر بدء التشغيل لكل المستخدمين على الجهاز (محتاج Admin)." },
              { b: "taskschd.msc", s: "واجهة Task Scheduler الرسومية." },
              { b: "Get-ScheduledTask", s: "عرض كل المهام المنشأة وحالتها." }
            ]),
            c("tip", "اختبار مهمة فورًا",
              `<p>بعد إنشاء المهمة، شغّلها يدويًا للتأكد: <code>schtasks /run /tn "MyBackup"</code> أو <code>Start-ScheduledTask -TaskName "MyBackup"</code> — وبعدها راجع <code>schtasks /query /tn "MyBackup" /v</code> لمعرفة آخر نتيجة.</p>`),
            c("warn", "المهمة بتشتغل تحت أي حساب؟",
              `<p>لو المهمة هتشتغل ومستخدم الجهاز غير مسجّل دخول، لازم تحدد <code>/ru</code> و<code>/rp</code> (المستخدم وكلمة المرور). ولو عايزها تشتغل بصلاحيات Admin استخدم <code>RunLevel Highest</code> في PowerShell.</p>`),
            q("أي أمر في CMD بينشئ مهمة مجدولة يوميًا الساعة 2:00؟", [
              "schtasks /create /tn \"MyBackup\" /tr \"robocopy C:\\Data D:\\Backup /MIR\" /sc daily /st 02:00",
              "schtasks /new MyBackup daily 02:00",
              "taskcreate /name MyBackup /time 02:00",
              "worktask /add MyBackup /daily"
            ], 0, "schtasks /create مع /sc daily و/st 02:00 و/tr للأمر المطلوب."),
            q("فين تحط اختصار برنامج عشان يشتغل مع بدء تسجيل الدخول؟", [
              "فولدر shell:startup",
              "C:\\Windows\\System32",
              "مجلد Program Files",
              "فولدر Temp"
            ], 0, "shell:startup هو فولدر بدء التشغيل الخاص بالمستخدم."),
            q("أي cmdlet في PowerShell بيعرض كل المهام المجدولة؟", [
              "Get-ScheduledTask",
              "Show-Tasks",
              "List-Scheduled",
              "Task-List"
            ], 0, "Get-ScheduledTask بيعرض كل المهام وحالتها."),
            q("إيه الأمر اللي يشغّل مهمة مجدولة فورًا في PowerShell؟", [
              "Start-ScheduledTask -TaskName \"MyBackup\"",
              "Run-ScheduledTask \"MyBackup\"",
              "Get-ScheduledTask -Run",
              "schtasks /force \"MyBackup\""
            ], 0, "Start-ScheduledTask بتشغّل المهمة على طول.")
          ])
      ]
    },

    /* ================= UNIT 5 — النظام والأجهزة والمستخدمين والريجستري ================= */
    {
      id: "win-u5",
      title: "النظام والأجهزة والمستخدمين والريجستري",
      subtitle: "systeminfo وsfc وdiskpart وnet user وicacls وreg — إدارة عميقة لويندوز.",
      icon: "🖥️",
      color: "#ef4444",
      lessons: [
        l("win-u5l1", "معلومات النظام والعتاد", "📊", 6,
          "systeminfo وwhoami وGet-ComputerInfo وCIM — إزاي تعرف كل حاجة عن الجهاز والنظام.",
          [
            p(`<p>أول ما تدخل على جهاز غريب أو تحقق من بيئة تطوير، محتاج تعرف: إصدار الويندوز، المعالج، الرامات، كروت الشاشة، اسم الجهاز، والمستخدم الحالي. كل ده من التيرمينال في ثواني.</p>`),
            cmd("معلومات النظام في CMD", String.raw`systeminfo
ver
winver
hostname
whoami
echo %USERNAME%
echo %COMPUTERNAME%
wmic cpu get name
wmic computersystem get totalphysicalmemory
dxdiag
msinfo32`),
            ps("معلومات النظام بـ PowerShell", String.raw`Get-ComputerInfo
Get-CimInstance Win32_OperatingSystem | Select-Object Caption, Version, LastBootUpTime
Get-CimInstance Win32_Processor | Select-Object Name, NumberOfCores, NumberOfLogicalProcessors
Get-CimInstance Win32_PhysicalMemory | Select-Object Capacity, Speed, Manufacturer
Get-CimInstance Win32_VideoController | Select-Object Name, DriverVersion
Get-CimInstance Win32_LogicalDisk -Filter "DriveType=3"
[Environment]::OSVersion
$env:PROCESSOR_ARCHITECTURE`),
            tb(["الأمر", "بيعرض إيه"], [
              ["systeminfo", "تقرير شامل: النظام، المعالج، الرام، الشبكة، التحديثات"],
              ["ver / winver", "إصدار الويندوز"],
              ["hostname", "اسم الجهاز على الشبكة"],
              ["whoami", "اسم المستخدم الحالي بصيغة DOMAIN\\user"],
              ["Get-ComputerInfo", "تقرير PowerShell كامل عن الجهاز"],
              ["Get-CimInstance Win32_*", "الوصول لقاعدة بيانات العتاد والنظام (بديل wmic)"],
              ["dxdiag", "أداة تشخيص الصوت والفيديو وDirectX"],
              ["msinfo32", "معلومات النظام بواجهة رسومية"]
            ], "أدوات معرفة مواصفات الجهاز."),
            f([
              { b: "wmic", s: "أداة قديمة شغالة في كثير من نسخ ويندوز، لكن مايكروسوفت بتحث على استخدام Get-CimInstance بدلًا منها." },
              { b: "Get-CimInstance", s: "الطريقة الحديثة للاستعلام عن العتاد والنظام وإرجاع كائنات PowerShell." },
              { b: "DOMAIN\\user", s: "في whoami: اسم الجهاز أو الدومين وبعديه اسم المستخدم." },
              { b: "LastBootUpTime", s: "آخر مرة الجهاز اشتغل — مفيدة لمعرفة مدة التشغيل." }
            ]),
            c("tip", "قيم الرامات بالبايت",
              `<p><code>Capacity</code> في Win32_PhysicalMemory بيكون بالبايت. اقسمه على <code>1GB</code> في PowerShell: <code>(Get-CimInstance Win32_PhysicalMemory).Capacity / 1GB</code>.</p>`),
            c("info", "تحقق من متغيرات البيئة",
              `<p><code>$env:PROCESSOR_ARCHITECTURE</code> بيرجّع AMD64 أو x86، و<code>[Environment]::OSVersion</code> بيرجّع إصدار .NET Represented لنظام التشغيل.</p>`),
            q("أي أمر في CMD بيعرض تقرير شامل عن مواصفات النظام والعتاد؟", [
              "systeminfo",
              "whoami",
              "hostname",
              "ver"
            ], 0, "systeminfo تطبع تقرير كامل بالنظام والمعالج والذاكرة والشبكة."),
            q("في PowerShell، أي cmdlet بديل حديث عن wmic لمعرفة مواصفات البروسيسور؟", [
              "Get-CimInstance Win32_Processor",
              "Get-CPU",
              "Show-Processor",
              "Get-WmiCPU"
            ], 0, "Get-CimInstance Win32_Processor بيرجّع كائن فيه Name وNumberOfCores وغيرها."),
            q("أي أمر يعرض اسم المستخدم الحالي بصيغة DOMAIN\\user؟", [
              "whoami",
              "userinfo",
              "me",
              "getuser"
            ], 0, "whoami بيرجّع اسم المستخدم مع الدومين أو اسم الجهاز."),
            q("قيمة Capacity في Get-CimInstance Win32_PhysicalMemory بتكون…", [
              "بالـ Bytes",
              "بالجيجاميجابايت",
              "بالميجابايت",
              "نسبة مئوية"
            ], 0, "القيمة بالبايت، فبنقسمها على 1GB أو 1MB للتغشيل المريح.")
          ]),

        l("win-u5l2", "الأقراص والصيانة", "💽", 7,
          "chkdsk وsfc وDISM وdiskpart وGet-Volume — فحص القرص وإصلاح ملفات النظام وإدارة المساحات.",
          [
            p(`<p>مع الوقت القرص بيتملي وملفات النظام ممكن تتلف. عندك أدوات قوية: <b>chkdsk</b> لفحص وإصلاح أخطاء القرص، <b>sfc /scannow</b> لإصلاح ملفات النظام المحمية، و<b>DISM</b> لإصلاح مخزن الصور الأساسي لملفات النظام. و<b>diskpart</b> لإدارة الأقراص والأقسام (بحذر شديد!).</p>`),
            cmd("فحص وصيانة القرص في CMD", String.raw`chkdsk C:
chkdsk C: /f /r
sfc /scannow
DISM /Online /Cleanup-Image /RestoreHealth
vol C:
label C: Windows
diskpart
list disk
select disk 0
list partition
exit
format D: /fs:ntfs
defrag C: /O
cleanmgr`),
            ps("الأقراص في PowerShell", String.raw`Get-PSDrive
Get-Volume
Get-Disk
Get-Partition
Get-PhysicalDisk
Optimize-Volume -DriveLetter C -ReTrim
Get-ChildItem C:\Windows -Recurse -ErrorAction SilentlyContinue | Measure-Object -Property Length -Sum`),
            tb(["الأداة", "بتعمل إيه"], [
              ["chkdsk C: /f /r", "فحص وإصلاح أخطاء الملفات والقطاعات (محتاج Admin وقد يطلب restart)"],
              ["sfc /scannow", "فحص ملفات النظام المحمية وإصلاح التالف منها"],
              ["DISM /Online /Cleanup-Image /RestoreHealth", "إصلاح مخزن مكونات ويندوز (لو sfc فشل)"],
              ["diskpart", "إدارة الأقراص والأقسام من سطر أوامر تفاعلي"],
              ["vol C:", "يعرض اسم وحدة التخزين والرقم التسلسلي"],
              ["format D: /fs:ntfs", "تهيئة القرص (يمسح كل البيانات!)"],
              ["Optimize-Volume -ReTrim", "صيانة SSD وTRIM"],
              ["cleanmgr", "تنظيف الملفات المؤقتة ونظام القديم"]
            ], "أدوات صيانة القرص والنظام."),
            f([
              { b: "chkdsk /f", s: "يصلح أخطاء نظام الملفات." },
              { b: "chkdsk /r", s: "يدوّر على القطاعات التالفة ويستعيد المعلومات القابلة للقراءة (بطيء)." },
              { b: "sfc", s: "System File Checker — يحتاج Admin." },
              { b: "DISM", s: "لو sfc قال فيه ملفات تالفة ومقدرش يصلحها." },
              { b: "diskpart", s: "أداة خطيرة: list disk ثم select disk قبل أي أمر تعديل." }
            ]),
            c("warn", "diskpart وformat خطر جدًا",
              `<p><code>format</code> و<code>diskpart clean</code> بيمسحوا البيانات نهائيًا. راجع رقم القرص (<code>list disk</code> ومقارنة السعة) قبل أي خطوة — القرص الغلط ممكن يضيّع نظامك كله.</p>`),
            c("tip", "إصلاح كوربشن النظام بالترتيب",
              `<p>لو الويندوز فيه مشاكل غريبة: 1) <code>sfc /scannow</code>. 2) لو فشل شغّل <code>DISM /Online /Cleanup-Image /RestoreHealth</code>. 3) بعدها <code>sfc /scannow</code> تاني. الاتنين محتاجين Terminal كـ Administrator.</p>`),
            q("أي أمر يفحص ويصلح ملفات النظام المحمية في ويندوز؟", [
              "sfc /scannow",
              "chkdsk /f",
              "diskpart",
              "format C:"
            ], 0, "sfc = System File Checker و/scannow بتفحص وتصلح ملفات النظام المحمية."),
            q("لو sfc /scannow لقى ملفات تالفة ومقدرش يصلحها، تستخدم إيه؟", [
              "DISM /Online /Cleanup-Image /RestoreHealth",
              "format C: /fs:ntfs",
              "diskpart clean",
              "cleanmgr"
            ], 0, "DISM بيصلح مخزن مكونات ويندوز اللي sfc بيعتمد عليه."),
            q("إيه وظيفة chkdsk C: /f /r؟", [
              "فحص وإصلاح أخطاء الملفات وتحديد القطاعات التالفة",
              "ضغط القرص C",
              "تغيير اسم القرص",
              "نسخ الملفات لقرص آخر"
            ], 0, "/f يصلح أخطاء نظام الملفات و/r يدوّر على القطاعات التالفة."),
            q("أي أمر في PowerShell بيعرض كل محركات الأقراص المنطقية ومساحتها؟", [
              "Get-Volume",
              "Show-Drives",
              "List-Disks",
              "Get-Folder"
            ], 0, "Get-Volume بيعرض أحجام ومساحات كل الـ Volumes.")
          ]),

        l("win-u5l3", "المستخدمين والصلاحيات", "👥", 7,
          "net user وnet localgroup وwhoami /all وicacls وtakeown — إدارة الحسابات والصلاحيات.",
          [
            p(`<p>كل ملف ومجلد في ويندوز له <b>قائمة صلاحيات</b> (ACL) بتحدد مين يقدر يقرأ ويكتب ويعدّل. لو كلّفت الجهاز لأحد أو اشتغلت على سيرفر، لازم تعرف تدير المستخدمين المحليين والمجموعات والصلاحيات من التيرمينال.</p>`),
            cmd("إدارة المستخدمين والصلاحيات في CMD", String.raw`net user
net user Ali
net user Ali P@ssw0rd /add
net localgroup
net localgroup administrators
net localgroup administrators Ali /add
net accounts
whoami /all
whoami /groups
runas /user:Administrator cmd
icacls C:\Projects\app
icacls C:\Projects\app /grant Ali:(OI)(CI)F /T
takeown /f C:\Locked\file.txt
takeown /f C:\Locked\file.txt /r /d y`),
            ps("إدارة المستخدمين في PowerShell", String.raw`Get-LocalUser
New-LocalUser -Name "Ali" -Password (Read-Host -AsSecureString)
Add-LocalGroupMember -Group "Administrators" -Member "Ali"
Get-LocalGroup
Get-LocalGroupMember -Group "Administrators"
Get-Acl C:\Projects\app | Format-List
Get-ChildItem C:\Projects\app -Recurse | Get-Acl
lusrmgr.msc`),
            tb(["رمز الصلاحية", "معناه"], [
              ["F", "Full control — كل شيء"],
              ["M", "Modify — تعديل"],
              ["RX", "Read & Execute — قراءة وتشغيل"],
              ["R", "Read فقط"],
              ["W", "Write فقط"],
              ["D", "Delete"],
              ["(OI)", "Object Inherit — الصلاحية تتورّث للملفات"],
              ["(CI)", "Container Inherit — الصلاحية تتورّث للمجلدات"],
              ["/T", "طبّق على كل الملفات والمجلدات الفرعية"],
              ["/grant", "منح صلاحية"],
              ["/deny", "منع صلاحية (أقوى من المنح)"]
            ], "فهم رموز icacls مهم جدًا."),
            f([
              { b: "net localgroup administrators", s: "عرض أعضاء مجموعة المديرين المحليين." },
              { b: "whoami /groups", s: "يعرض المجموعات وامتيازات الحساب الحالي." },
              { b: "runas", s: "يشغّل برنامج تحت حساب تاني (تظهر نافذة جديدة)." },
              { b: "takeown", s: "يأخذ ملكية ملف/مجلد عشان تقدر تغيّر صلاحياته." },
              { b: "lusrmgr.msc", s: "واجهة إدارة المستخدمين المحليين." }
            ]),
            c("warn", "خد بالك مع /grant و/deny",
              `<p>أمر <code>icacls</code> بيلغي أو يضيف صلاحيات مباشرة. متستخدمش <code>/deny</code> على حسابك بالغلط — ممكن يقفل عليك ملفاتك. قبل التعديل اطبع الصلاحيات الحالية: <code>icacls path</code>.</p>`),
            c("tip", "صلاحيات لمجلد مشروع كامل",
              `<p><code>icacls C:\\Projects\\app /grant Ali:(OI)(CI)F /T</code> بيدّي Ali صلاحية كاملة على الفولدر وكل اللي جواه مع وراثة الصلاحيات.</p>`),
            q("أي أمر في CMD بيضيف المستخدم Ali لمجموعة المديرين المحليين؟", [
              "net localgroup administrators Ali /add",
              "net user Ali administrators",
              "icacls administrators /add Ali",
              "runas /add Ali administrators"
            ], 0, "net localgroup <group> <user> /add هي الصيغة الصحيحة."),
            q("في icacls، إيه معنى (OI)(CI)F؟", [
              "صلاحية Full control تتورّث للملفات (OI) والمجلدات (CI)",
              "منع كل الصلاحيات",
              "قراءة فقط للملفات",
              "حذف المجلد"
            ], 0, "OI = Object Inherit، CI = Container Inherit، F = Full control."),
            q("أي أمر يعرض كل المجموعات وصلاحيات المستخدم الحالي؟", [
              "whoami /all",
              "net user me",
              "icacls .",
              "runas /list"
            ], 0, "whoami /all بيعرض معلومات الحساب والمجموعات والامتيازات بالتفصيل."),
            q("أداة takeown بتستخدم ليه؟", [
              "أخذ ملكية (Ownership) لملف أو مجلد",
              "حذف مستخدم",
              "تغيير كلمة السر",
              "عرض الخدمات"
            ], 0, "takeown بتخلّي حسابك مالك الملف، وده يساعدك بعدها تغيّر الصلاحيات بـ icacls.")
          ]),

        l("win-u5l4", "الريجستري والطاقة والتشغيل", "🧬", 7,
          "reg وshutdown وpowercfg وgpupdate — إعدادات النظام العميقة من سطر الأوامر.",
          [
            p(`<p><b>الريجستري</b> (Registry) هي قاعدة بيانات إعدادات ويندوز والبرامج. ليها فروع (Hives) زي <code>HKCU</code> (المستخدم الحالي) و<code>HKLM</code> (الجهاز كله). تقدر تقرأ وتضيف وتحذف وتصدّر قيم من الريجستري بأمر <b>reg</b> أو من PowerShell بـ <code>Get-ItemProperty</code>.</p>
            <p>و<b>shutdown</b> للتحكم في الإيقاف/إعادة التشغيل/تسجيل الخروج، و<b>powercfg</b> لتقارير البطارية والطاقة، و<b>gpupdate / gpresult</b> لسياسات المجموعة.</p>`),
            cmd("الريجستري والطاقة والتشغيل في CMD", String.raw`reg query "HKCU\Software\Microsoft\Windows\CurrentVersion\Run"
reg query "HKLM\SOFTWARE\Microsoft\Windows NT\CurrentVersion" /v ProductName
reg add "HKCU\Software\MyApp" /v Theme /t REG_SZ /d dark /f
reg delete "HKCU\Software\MyApp" /v Theme /f
reg export "HKCU\Software\MyApp" myapp-backup.reg
reg import myapp-backup.reg
regedit
shutdown /s /t 60
shutdown /a
shutdown /r /t 0
shutdown /l
powercfg /batteryreport
powercfg /sleepstudy
powercfg /list
gpupdate /force
gpresult /r`),
            ps("الريجستري والطاقة في PowerShell", String.raw`Get-ItemProperty "HKCU:\Software\Microsoft\Windows\CurrentVersion\Run"
Set-ItemProperty -Path "HKCU:\Software\MyApp" -Name "Theme" -Value "dark"
New-ItemProperty -Path "HKCU:\Software\MyApp" -Name "Lang" -Value "ar" -PropertyType String -Force
Remove-ItemProperty -Path "HKCU:\Software\MyApp" -Name "Theme"
Restart-Computer -Force
Stop-Computer
powercfg /batteryreport
Get-ChildItem "HKLM:\SOFTWARE" | Select-Object -First 10`),
            tb(["فرع الريجستري", "بيعرض إيه"], [
              ["HKCU / HKEY_CURRENT_USER", "إعدادات المستخدم الحالي"],
              ["HKLM / HKEY_LOCAL_MACHINE", "إعدادات الجهاز كله لكل المستخدمين"],
              ["HKCR / HKEY_CLASSES_ROOT", "ربط الملفات بالبرامج (associations)"],
              ["HKU / HKEY_USERS", "كل حسابات المستخدمين المحمّلة"],
              ["HKCC / HKEY_CURRENT_CONFIG", "إعدادات العتاد الحالية"],
              ["HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run", "برامج بدء التشغيل للمستخدم الحالي"],
              ["HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run", "برامج بدء التشغيل لكل المستخدمين"]
            ], "فروع الريجستري الخمسة الرئيسية."),
            tb(["أمر shutdown", "بيعمل إيه"], [
              ["/s", "إيقاف التشغيل"],
              ["/r", "إعادة التشغيل"],
              ["/l", "تسجيل الخروج"],
              ["/h", "سكون (Hibernate)"],
              ["/t 60", "تأخير 60 ثانية قبل التنفيذ"],
              ["/a", "إلغاء إيقاف مجدول"],
              ["/f", "إغلاق البرامج المفتوحة قسريًا"],
              ["/i", "واجهة الإيقاف التفاعلية"]
            ], "shutdown من CMD للتحكم في الطاقة."),
            c("warn", "الريجستري مش لعبة",
              `<p>أي تعديل غلط في الريجستري ممكن يخرّب الويندوز. قبل أي تعديل اعمل تصدير للفرع: <code>reg export "HKCU\\Software\\MyApp" backup.reg</code>، وكل ما الريجستري تتحط فيه إعدادات يدوية يفضّل يكون ليك نسخة احتياطية.</p>`),
            c("tip", "إلغاء إيقاف كان مجدول",
              `<p>لو عملت <code>shutdown /s /t 60</code> وندمت، عندك 60 ثانية تكتب <code>shutdown /a</code> عشان تلغي الأمر.</p>`),
            q("أي أمر CMD يضيف قيمة جديدة في الريجستري؟", [
              "reg add \"HKCU\\Software\\MyApp\" /v Theme /t REG_SZ /d dark /f",
              "reg new \"HKCU\\Software\\MyApp\" Theme=dark",
              "reg set Theme dark",
              "set registry Theme dark"
            ], 0, "reg add مع /v للقيمة و/t للنوع و/d للبيانات و/f للتأكيد."),
            q("أي أمر يلغي إيقاف تشغيل كان مجدول؟", [
              "shutdown /a",
              "shutdown /c",
              "shutdown /cancel",
              "shutdown /r"
            ], 0, "shutdown /a بيلغي أي إيقاف أو إعادة تشغيل في فترة الانتظار."),
            q("أي فرع ريجستري بيحتوي على إعدادات المستخدم الحالي؟", [
              "HKCU (HKEY_CURRENT_USER)",
              "HKLM (HKEY_LOCAL_MACHINE)",
              "HKCR",
              "HKU"
            ], 0, "HKCU لإعدادات المستخدم الحالي، وHKLM لإعدادات الجهاز كلها."),
            q("إيه وظيفة powercfg /batteryreport؟", [
              "إنشاء تقرير HTML بحالة البطارية واستهلاك الطاقة",
              "إيقاف تشغيل الجهاز",
              "تغيير إعدادات الريجستري",
              "عرض إصدار ويندوز"
            ], 0, "powercfg /batteryreport بينشئ تقرير HTML عن البطارية في الفولدر الحالي.")
          ])
      ]
    },

    /* ================= UNIT 6 — PowerShell للمطورين وأدوات التطوير ================= */
    {
      id: "win-u6",
      title: "PowerShell للمطورين وأدوات التطوير",
      subtitle: "Cmdlets وأنابيب الكائنات، سكريبتات .ps1، وأوامر Git و.NET وNode وDocker وSQL وwinget.",
      icon: "🧰",
      color: "#14b8a6",
      lessons: [
        l("win-u6l1", "أساسيات PowerShell", "⚡", 7,
          "Cmdlets بصيغة Verb-Noun، الكائنات، الفلترة والترتيب، وأهم الأوامر اللي هتستخدمها كل يوم.",
          [
            p(`<p>PowerShell مش مجرد CMD محسّن — هو <b>شِل كائني</b> (Object Shell) فوق .NET. كل أمر اسمه بصيغة <b>Verb-Noun</b> زي <code>Get-Process</code> أو <code>Start-Service</code>. الناتج كائن له خصائص وأساليب، فتقدر تكمّل عليه بـ <code>Where-Object</code> و<code>Select-Object</code> و<code>Sort-Object</code>.</p>`),
            ps("أهم أوامر PowerShell الأساسية", String.raw`Get-Command
Get-Command *-Service
Get-Help Get-ChildItem
Get-Help Get-ChildItem -Examples
Get-Member
Get-Process | Get-Member
Get-ChildItem | Where-Object Length -gt 1MB
Get-ChildItem | Sort-Object Length -Descending | Select-Object -First 5 Name, Length
Get-Process | Group-Object ProcessName | Sort-Object Count -Descending | Select-Object -First 5
Get-ChildItem | Measure-Object -Property Length -Sum
Get-ChildItem | ForEach-Object { $_.Name }
Get-Alias
Get-Alias dir`),
            tb(["Alias", "الأمر الحقيقي", "ملاحظة"], [
              ["ls / dir", "Get-ChildItem", "عرض الملفات والمجلدات"],
              ["cd", "Set-Location", "تغيير الفولدر الحالي"],
              ["pwd", "Get-Location", "الفولدر الحالي"],
              ["cat / type", "Get-Content", "قراءة محتوى ملف"],
              ["rm / del", "Remove-Item", "حذف"],
              ["cp / copy", "Copy-Item", "نسخ"],
              ["mv / move", "Move-Item", "نقل"],
              ["cls / clear", "Clear-Host", "تنظيف الشاشة"],
              ["curl", "Invoke-WebRequest", "⚠️ استخدم curl.exe للـ curl الأصلي"],
              ["wget", "Invoke-WebRequest", "نفس الملاحظة"]
            ], "Aliases شائعة في PowerShell."),
            f([
              { b: "Get-Command", s: "يعرض كل الأوامر المتاحة أو يفلتر بنمط." },
              { b: "Get-Help", s: "المساعدة الرسمية — -Examples بيوريك أمثلة عملية." },
              { b: "Get-Member", s: "بيريّك خصائص وأساليب أي كائن — أهم أمر للتعلم." },
              { b: "Where-Object", s: "يفلتر الكائنات بشرط (مكافئ WHERE)." },
              { b: "Select-Object", s: "يختار خصائص أو أول/آخر N كائن." },
              { b: "ForEach-Object", s: "ينفّذ عملية على كل عنصر في الأنبوب." },
              { b: "Measure-Object", s: "يحسب عدد/مجموع/متوسط/أقل/أكبر." }
            ]),
            c("tip", "اتعلم PowerShell على الماشي",
              `<p>أي كائن مش عارف جواه إيه؟ أرسله لـ <code>| Get-Member</code>. وأي أمر مش عارف تستخدمه إزاي؟ <code>Get-Help الأمر -Examples</code>. الشرطين دول هيعلّموك أي نونص من الأوامر بنفسك.</p>`),
            q("إيه شكل أسماء أوامر PowerShell (Cmdlets)؟", [
              "Verb-Noun زي Get-Process و Start-Service",
              "كلمات مفردة زي dir وcopy",
              "حروف كبيرة زي GT وLS",
              "أرقام ورموز فقط"
            ], 0, "Cmdlets كلها بصيغة فعل-اسم زي Get-ChildItem."),
            q("أي cmdlet يعرض خصائص وأساليب الكائن اللي جاي من الأنبوب؟", [
              "Get-Member",
              "Get-Help",
              "Get-Command",
              "Show-Object"
            ], 0, "Get-Member هو أسرع طريقة تعرف بها الحقول المتاحة على الكائن."),
            q("أي أمر بيحسب مجموع أحجام الملفات في فولدر؟", [
              "Get-ChildItem | Measure-Object -Property Length -Sum",
              "Get-ChildItem -Size",
              "Measure-Length .",
              "Get-Content | sum"
            ], 0, "Measure-Object -Property Length -Sum بيجمع قيم الخاصية Length."),
            q("لو كتبت curl في PowerShell وهو نسخة 5.1، هيتنفّذ إيه؟", [
              "Invoke-WebRequest لأن curl alias ليه",
              "curl.exe الأصلي",
              "أمر غير موجود",
              "Open-URL"
            ], 0, "في PowerShell 5.1 curl هو alias لـ Invoke-WebRequest، فاستخدم curl.exe للأصلي.")
          ]),

        l("win-u6l2", "المتغيرات والسكريبتات وسياسة التنفيذ", "📜", 8,
          "متغيرات $ ومصفوفات ودوال، ملفات .ps1، وسياسة تنفيذ السكريبتات ExecutionPolicy.",
          [
            p(`<p>في PowerShell المتغيرات بتبدأ بعلامة <code>$</code> زي <code>$name = "Ali"</code>، والمصفوفة <code>@()</code>، والـ Hashtable <code>@{}</code>. وتقدر تكتب سكريبت كامل في ملف بامتداد <code>.ps1</code> وتشغّله.</p>
            <p>أول ما تحاول تشغّل <code>.ps1</code>، ممكن يقابلك خطأ «running scripts is disabled». السبب <b>سياسة التنفيذ</b> (Execution Policy) — حماية افتراضية في ويندوز.</p>`),
            ps("متغيرات وشروط ودوال في PowerShell", String.raw`$name = "Ali"
$count = 3
$items = @("a", "b", "c")
$user = @{ Name = "Ali"; Age = 25 }
$user.Name

if ($count -gt 2) { Write-Host "كبير" } else { Write-Host "صغير" }

foreach ($i in $items) { Write-Output $i }

function Get-Greeting($name) {
  return "أهلًا $name"
}
Get-Greeting "Ali"`),
            tb(["المعامل", "معناه"], [
              ["-eq / -ne", "يساوي / لا يساوي"],
              ["-gt / -ge / -lt / -le", "أكبر / أكبر أو يساوي / أصغر / أصغر أو يساوي"],
              ["-like", "مطابقة نمط فيه * و?"],
              ["-match", "مطابقة Regex"],
              ["-contains", "القائمة تحتوي على قيمة"],
              ["-and / -or / -not", "العمليات المنطقية"]
            ], "المقارنة في PowerShell بشرطات (–eq مش ==)."),
            ps("تشغيل السكريبتات وسياسة التنفيذ", String.raw`Get-ExecutionPolicy
Get-ExecutionPolicy -List
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
.\script.ps1
powershell -ExecutionPolicy Bypass -File .\script.ps1
notepad $PROFILE
. $PROFILE
Get-History
Invoke-History 3
Get-Alias`),
            f([
              { b: "RemoteSigned", s: "السكريبتات المحلية تشتغل عادي، واللي جاية من الإنترنت لازم تكون موقعة." },
              { b: "-Scope CurrentUser", s: "تطبيق السياسة على حسابك فقط بدون صلاحيات Admin." },
              { b: "Bypass", s: "تخطّي السياسة لتنفيذ ملف واحد بس — مفيد للسكريبتات المؤقتة." },
              { b: "$PROFILE", s: "ملف الإعدادات اللي بيتحمّل مع كل فتح PowerShell — حط فيه الأوامر والاختصارات الثابتة." },
              { b: "$LASTEXITCODE", s: "كود خروج آخر برنامج خارجي (0 = نجاح)." },
              { b: "$?", s: "True/False — هل آخر أمر نجح؟" }
            ]),
            c("warn", "RemoteSigned وBypass",
              `<p><code>Set-ExecutionPolicy RemoteSigned -Scope CurrentUser</code> هي الأنسب للمطور. متشغّلش <code>Unrestricted</code> على طول. و<code>Bypass</code> استخدمها للملف الواحد بس ومش للأبد.</p>`),
            c("info", "تعليقات PowerShell",
              `<p>التعليق بسطر واحد بيبدأ بـ <code>#</code>، والتعليق متعدد الأسطر بين <code>&lt;#</code> و<code>#&gt;</code>. وأوامر الـ Here-String بتبدأ بـ <code>@"</code> وتنتهي بـ <code>"@</code> في سطر لوحده.</p>`),
            q("إيه الأمر اللي يسمح بتشغيل سكريبتات PowerShell المحلية بدون منع الأمان؟", [
              "Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser",
              "Enable-Scripts -All",
              "Set-Security -Off",
              "Unblock-PowerShell"
            ], 0, "RemoteSigned مع CurrentUser هي الإعداد الآمن للمطور."),
            q("إزاي تشغّل ملف script.ps1 مع تخطي سياسة التنفيذ لمرة واحدة؟", [
              "powershell -ExecutionPolicy Bypass -File .\\script.ps1",
              "run .\\script.ps1 --force",
              "Set-ExecutionPolicy Off && .\\script.ps1",
              ".\\script.ps1 -NoPolicy"
            ], 0, "خيار -ExecutionPolicy Bypass مع -File بينفّذ الملف بدون تغيير السياسة العامة."),
            q("في PowerShell، إيه نتيجة $count -gt 2 لو $count = 5؟", [
              "True",
              "False",
              "5",
              "خطأ لأن المقارنة بـ =="
            ], 0, "5 أكبر من 2 فبتكون True، والمقارنة دائمًا بشرط زي -gt."),
            q("إيه وظيفة $PROFILE؟", [
              "ملف إعدادات بيتحمّل تلقائيًا مع كل تشغيل PowerShell",
              "ملف لحفظ الريجستري",
              "سجل الأوامر السابقة",
              "ملف تعريف المستخدم في ويندوز"
            ], 0, "لما تحط أوامر في $PROFILE بتشتغل تلقائيًا كل ما تفتح PowerShell.")
          ]),

        l("win-u6l3", "أوامر المطورين: Git و.NET وNode وDocker وSQL وSSH", "🧑‍💻", 8,
          "أوامر سطر الأوامر الأهم اللي بيستخدمها المطور اليوميًا في مشاريعه.",
          [
            p(`<p>معظم أدوات التطوير الحديثة بتشتغل من التيرمينال: <b>Git</b> لإدارة النسخ، <b>.NET CLI</b> لبناء وتشغيل مشاريع .NET، <b>Node/npm</b> للـ frontend، <b>Docker</b> للحاويات، <b>sqlcmd</b> للاتصال بـ SQL Server، و<b>ssh/scp</b> للسيرفرات.</p>`),
            cmd("أدوات التطوير من CMD", String.raw`git --version
git config --global user.name "Ali"
git config --global user.email "ali@example.com"
git init
git status
git clone https://github.com/user/repo.git
git add .
git commit -m "first commit"
git push
git pull

dotnet --info
dotnet new webapi -n MyApi
dotnet build
dotnet run
dotnet test

node -v
npm -v
npm install
npm run build

docker --version
docker ps -a
docker compose up -d
docker compose logs -f
docker compose down

ssh user@server.com
scp file.txt user@server.com:/home/user/

sqlcmd -S localhost -U sa -P "YourPassword" -Q "SELECT @@VERSION"`),
            tb(["الأداة", "أمر تحقق سريع", "مثال مفيد"], [
              ["Git", "git --version", "git clone <repo> / git status"],
              [".NET", "dotnet --list-sdks", "dotnet new webapi -n MyApi"],
              ["Node", "node -v / npm -v", "npm install && npm run dev"],
              ["Docker", "docker --version / docker info", "docker compose up -d"],
              ["SQL Server", "sqlcmd -?", "sqlcmd -S localhost -U sa -P pass -Q \"SELECT 1\""],
              ["SSH", "ssh -V", "ssh user@host"]
            ], "أوامر الفحص السريع لكل أداة."),
            ps("أوامر إضافية مفيدة في PowerShell", String.raw`dotnet --list-sdks
npm config get registry
docker ps -a --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"
docker logs -f my-container
docker exec -it my-container bash
git branch -a
git log --oneline -5
npm outdated`),
            f([
              { b: "dotnet new", s: "قوالب مشاريع: console, webapi, mvc, classlib, xunit…" },
              { b: "dotnet add package X", s: "إضافة NuGet package للمشروع." },
              { b: "npm ci", s: "تثبيت نظيف حسب package-lock.json (مناسب للـ CI)." },
              { b: "docker compose", s: "تشغيل مجموعة خدمات من ملف docker-compose.yml." },
              { b: "sqlcmd -Q", s: "تنفيذ استعلام مباشر على SQL Server." },
              { b: "scp", s: "نسخ آمن للملفات عبر SSH." }
            ]),
            c("tip", "لو أمر مش معروف",
              `<p>لو ظهر لك «'dotnet' is not recognized…»: التأكد إن الأداة متثبتة، وإن مسارها مضاف إلى PATH، وأنك فتحت نافذة تيرمينال جديدة بعد التثبيت (النوافذ القديمة مش بتحدّث الـ PATH تلقائيًا).</p>`),
            c("info", "إصدار SQL Server على الجهاز",
              `<p><code>sqlcmd -S localhost -U sa -P "pass" -Q "SELECT @@VERSION"</code> هيرجّع إصدار SQL Server. وممكن تتأكد إن الخدمة شغالة: <code>Get-Service -Name "MSSQLSERVER"</code>.</p>`),
            q("أي أمر يهيّئ مشروع .NET Web API جديد اسمه MyApi؟", [
              "dotnet new webapi -n MyApi",
              "dotnet create api MyApi",
              "new-dotnet webapi MyApi",
              "dotnet webapi --name MyApi"
            ], 0, "dotnet new webapi مع -n لاسم المشروع."),
            q("أي أمر يشغّل خدمات Docker Compose في الخلفية؟", [
              "docker compose up -d",
              "docker start --compose",
              "docker run compose",
              "compose up"
            ], 0, "up -d بيشغّل كل الخدمات في الخلفية (detached mode)."),
            q("إزاي تعرف إن خدمة SQL Server شغالة على ويندوز؟", [
              "Get-Service -Name \"MSSQLSERVER\"",
              "sqlcmd --status",
              "netstat -sql",
              "Get-SQL -Instance"
            ], 0, "Get-Service -Name \"MSSQLSERVER\" بيرجّع الحالة Status Running أو Stopped."),
            q("أي أمر يثبّت حزم npm حسب package-lock.json بشكل نظيف؟", [
              "npm ci",
              "npm clone",
              "npm lock",
              "npm install-clean"
            ], 0, "npm ci بيستخدم package-lock.json بالظبط — مثالي في الـ CI.")
          ]),

        l("win-u6l4", "winget وحل المشاكل الشائعة", "🧯", 8,
          "winget install --id ... وحلول سريعة لأشهر مشاكل المطورين على ويندوز.",
          [
            p(`<p><b>winget</b> هي أداة <b>Windows Package Manager</b> الرسمية من مايكروسوفت: بتبحث وتثبّت وتحدّث أدوات التطوير (مسار ‎.NET SDK أو Node.js أو Docker أو VS Code) بأمر واحد بدون فتح المتصفح.</p>`),
            cmd("أوامر winget الأساسية", String.raw`winget search vscode
winget show Microsoft.VisualStudioCode
winget install --id Microsoft.VisualStudioCode -e
winget install --id Microsoft.DotNet.SDK.8 -e --silent
winget install --id Git.Git -e
winget install --id OpenJS.NodeJS.LTS -e
winget list
winget upgrade
winget upgrade --all
winget uninstall --id Microsoft.VisualStudioCode
winget export -o apps.json
winget import -i apps.json`),
            tb(["الأمر / المعامل", "بيعمل إيه"], [
              ["winget search <text>", "بحث عن حزمة"],
              ["winget show --id <id>", "تفاصيل الحزمة (الإصدار، الناشر، الموقع)"],
              ["winget install --id <id> -e", "تثبيت بالـ ID بالظبط (exact)"],
              ["--silent", "تثبيت صامت بدون واجهة"],
              ["--accept-package-agreements", "قبول اتفاقية الحزمة تلقائيًا"],
              ["winget list", "الحزم المثبتة"],
              ["winget upgrade --all", "تحديث كل الحزم"],
              ["winget uninstall --id <id>", "إزالة حزمة"],
              ["winget export / import", "تصدير/استيراد قائمة الحزم لنقلها لجهاز تاني"]
            ], "أهم أوامر winget للمطور."),
            p(`<p><b>أوامر PowerShell المفيدة لمطوري Full-Stack:</b></p>`),
            tb(["الأمر", "الفايدة في تطوير الويب"], [
              ["Invoke-WebRequest -Uri <URL>", "إرسال طلب HTTP واختبار endpoints زي أداة Postman البسيطة."],
              ["Set-ExecutionPolicy RemoteSigned", "السماح بتشغيل سكريبتات PowerShell وNode.js (مثل npm/ng) بدون منع الأمان."],
              ["Get-Service -Name \"MSSQLSERVER\"", "التحقق مما إذا كانت خدمة SQL Server تعمل أم متوقفة على ويندوز."],
              ["Start-Service / Stop-Service", "تشغيل وإيقاف خدمات القاعدة أو Docker بسرعة."]
            ], "مقتطف من دليل أوامر Windows للمطورين."),
            ps("نفس الأوامر بشكلها العملي في PowerShell", String.raw`# التحقق من خدمة SQL Server وتشغيلها أو إيقافها
Get-Service -Name "MSSQLSERVER"
Start-Service -Name "MSSQLSERVER"
Stop-Service -Name "MSSQLSERVER"

# اختبار endpoint بدون Postman
Invoke-WebRequest -Uri https://localhost:5001/weatherforecast

# السماح بتشغيل سكريبتات PowerShell المحلية
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser

# عرض العمليات اللي عليها ضغط أو معلقة
Get-Process | Sort-Object CPU -Descending | Select-Object -First 5 Name, Id, CPU`),
            p(`<p><b>أشهر مشاكل المطورين على ويندوز وحلولها من التيرمينال:</b></p>`),
            tb(["المشكلة", "الحل"], [
              ["البورت 5000 مشغول (Port In Use)", "netstat -ano | findstr :5000 ثم taskkill /PID <id> /F"],
              ["'npm' is not recognized", "تأكد من التثبيت وأضف المسار لـ PATH ثم افتح تيرمينال جديد"],
              ["running scripts is disabled", "Set-ExecutionPolicy RemoteSigned -Scope CurrentUser"],
              ["مواقع مش بتفتح / DNS", "ipconfig /flushdns ثم nslookup google.com"],
              ["مشاكل شبكة غريبة", "netsh winsock reset ثم إعادة تشغيل"],
              ["Access is denied", "شغّل التيرمينال كـ Administrator أو استخدم icacls"],
              ["ملفات نظام تالفة", "sfc /scannow ثم DISM /Online /Cleanup-Image /RestoreHealth"],
              ["خدمة متوقفة", "Get-Service -Name X ثم Start-Service -Name X"]
            ], "حلول سريعة من سطر الأوامر."),
            c("info", "winget install --id Microsoft.DotNet.SDK.8",
              `<p>ده الأمر اللي بيظهر كتير في دليل المطورين لتثبيت ‎.NET 8 SDK. تقدر تبدّل الـ ID لأي حزمة تشوفها من <code>winget search</code>.</p>`),
            c("warn", "أوامر الإصلاح تحتاج Admin",
              `<p><code>sfc</code> و<code>DISM</code> و<code>netsh winsock reset</code> لازم يتشغلوا في Terminal كـ Administrator. أوامر <code>Set-ExecutionPolicy -Scope CurrentUser</code> و<code>winget install</code> غالبًا مش محتاجة Admin.</p>`),
            q("أي أمر winget يثبّت ‎.NET SDK 8؟", [
              "winget install --id Microsoft.DotNet.SDK.8 -e",
              "winget get dotnet8",
              "winget add Microsoft.DotNet.SDK.8",
              "winget install dotnet --version 8"
            ], 0, "winget install --id <PackageId> -e هو الأسلوب الأفضل للتثبيت المحدد."),
            q("ظهر لك خطأ أن البورت 5000 مستخدم. إيه الحل الصحيح؟", [
              "netstat -ano | findstr :5000 ثم taskkill /PID <id> /F",
              "shutdown /r /t 0",
              "format C: /fs:ntfs",
              "ipconfig /release"
            ], 0, "نحدد الـ PID المالك للبورت بـ netstat ثم نقفل العملية بـ taskkill."),
            q("أي أمر PowerShell يختبر endpoint ببساطة بدل Postman؟", [
              "Invoke-WebRequest -Uri https://example.com",
              "Get-Url https://example.com",
              "Test-Web https://example.com",
              "Open-Endpoint https://example.com"
            ], 0, "Invoke-WebRequest بيرسل طلب HTTP ويرجّع الحالة والمحتوى."),
            q("لو ظهر «running scripts is disabled on this system»، إيه الحل المناسب؟", [
              "Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser",
              "حذف ملف السكريبت",
              "إعادة تثبيت Node.js",
              "format C:"
            ], 0, "تغيير سياسة التنفيذ لـ RemoteSigned على مستوى المستخدم الحالي تسمح بتشغيل السكريبتات المحلية.")
          ])
      ]
    },

    /* ================= UNIT 7 — الدفعات والأمان والمشاركة والأوامر المتقدمة ================= */
    {
      id: "win-u7",
      title: "الدفعات والأمان والمشاركة والأوامر المتقدمة",
      subtitle: "ملفات .bat، حماية النظام، الوصول للملفات المشتركة والـ SSH، وحيل متقدمة لسطر أوامر ويندوز.",
      icon: "🛡️",
      color: "#ec4899",
      lessons: [
        l("win-u7l1", "سكريبتات الدفعات (Batch Scripts)", "📝", 8,
          "@echo off وset وif وfor وgoto… إزاي تكتب ملف .bat أوتوماتيكي ينجز مهام متكررة بضغطة واحدة.",
          [
            p(`<p><b>ملف الدفعات</b> (Batch File) هو ملف نصي بامتداد <code>.bat</code> أو <code>.cmd</code> فيه مجموعة أوامر CMD بتتنفذ بالترتيب لما تدوس عليه دبل كليك أو تشغّله من التيرمينال. مثالي للمهام المتكررة البسيطة: نسخ احتياطي، تشغيل مجموعة برامج، تنظيف ملفات مؤقتة، تجهيز بيئة مشروع.</p>`),
            cmd("@echo off — هيكل ملف .bat بسيط", String.raw`@echo off
title My Backup Script
set "PROJECT=C:\Projects\app"
set "BACKUP=D:\Backup\app"
set "STAMP=%date:~10,4%-%date:~4,2%-%date:~7,2%"

if not exist "%PROJECT%" (
  echo Project folder not found: %PROJECT%
  pause
  exit /b 1
)

robocopy "%PROJECT%" "%BACKUP%-%STAMP%" /E /R:2 /W:2
if %errorlevel% geq 8 (
  echo Backup failed! Error %errorlevel%
) else (
  echo Backup done successfully.
)
pause`),
            tb(["العنصر", "بيعمل إيه"], [
              ["@echo off", "يمنع طباعة الأوامر نفسها على الشاشة (يعرض النتائج بس)"],
              ["rem / ::", "تعليق (Comment) داخل السكريبت"],
              ["set \"NAME=value\"", "تعريف متغير؛ استخدمه بعد كده كـ %NAME%"],
              ["set /p NAME=prompt", "يقرأ إدخال من المستخدم"],
              ["if ... ( ... ) else ( ... )", "شرط؛ مع exist / not exist / errorlevel / == / defined"],
              ["for %%i in (...) do ...", "حلقة تكرار (لاحظ %%i في الملف و%i على التيرمينال)"],
              ["goto label", "ينقل التنفيذ لعنوان :label"],
              ["call script.bat", "يشغّل سكريبت تاني ويرجع يكمل"],
              ["exit /b 1", "يخرج من السكريبت أو الدالة بكود خروج 1 (خطأ)"],
              ["echo.", "يطبع سطر فاضي"],
              ["pause", "يستنى ضغطة مفتاح قبل ما تقفل النافذة"],
              ["%1 %2", "الوسائط (Arguments) اللي اتبعتت للسكريبت"]
            ], "أساسيات لغة الدفعات."),
            cmd("أمثلة سريعة: حلقات وشروط ووسائط", String.raw`for %%f in (*.log) do (
  echo Found: %%f
)
for /l %%n in (1,1,5) do echo Line %%n

if "%~1"=="" (
  echo Usage: cleanup.bat ^<folder^>
  exit /b 1
)

if exist "C:\Windows\System32\notepad.exe" echo OK

:menu
echo 1. Start   2. Backup   3. Exit
choice /c 123 /n /m "Choose: "
if errorlevel 3 goto end
if errorlevel 2 goto backup
goto start

:backup
robocopy C:\Data D:\Backup /MIR
goto menu

:end
exit /b 0`),
            ps("ليه PowerShell أفضل للسكريبتات الأكبر؟", String.raw`# script.ps1
param(
  [string]$Project = "C:\Projects\app",
  [string]$Backup = "D:\Backup\app"
)
$stamp = Get-Date -Format "yyyy-MM-dd"
robocopy $Project "$Backup-$stamp" /E /R:2 /W:2
if ($LASTEXITCODE -ge 8) {
  Write-Error "Backup failed: $LASTEXITCODE"
  exit 1
}
Write-Host "Backup done ✔" -ForegroundColor Green`),
            f([
              { b: "Batch (.bat)", s: "قديم وبسيط وسريع، ومشتغل على أي ويندوز بدون إعدادات. مناسب للمهام القصيرة." },
              { b: "PowerShell (.ps1)", s: "أقوى بكتير: كائنات، دوال، معالجة أخطاء، JSON، وباراميترات — لكن محتاج مراعاة سياسة التنفيذ." },
              { b: "codes in .bat", s: "الإخراج بالعربي ممكن يتلخبط في CMD إلا لو غيّرت الكودالصفحة بـ chcp 65001 (UTF-8)." },
              { b: "شغّل زي المحترف", s: "من أي مكان: .\\\\backup.bat — ومن Task Scheduler أو shell:startup للتنفيذ التلقائي." }
            ]),
            c("warn", "errorlevel في robocopy", 
              `<p>روبوكوبي بيرجّع أكواد خروج مختلفة: 0 و1 معناها نجاح (نسخ/لا تغييرات)، و<span dir="ltr">/R:2 /W:2</span> يحددوا إعادة المحاولة والانتظار أقسام. القاعدة: <code>if errorlevel 8</code> معناه فشل، و<code>errorlevel 3</code> معناه فشل جزئي.</p>`),
            c("tip", "اختبار بدون دبل كليك", 
              `<p>افتح CMD في فولدر السكريبت واكتب اسم الملف بدل الدبل كليك — هتشوف أي أخطاء على الشاشة. ولو عايز تشوف الأوامر اللي بتتنفذ فعلًا شيل <code>@echo off</code> مؤقتًا.</p>`),
            q("أي جملة في ملف .bat تمنع عرض الأوامر نفسها أثناء التنفيذ؟", [
              "@echo off",
              "echo off",
              "hidden on",
              "silent"
            ], 0, "@echo off بتخفي الأوامر وتعرض النتايج والرسائل بس."),
            q("إزاي تستخدم متغير PROJECT داخل ملف .bat؟", [
              "%PROJECT%",
              "$PROJECT",
              "{{PROJECT}}",
              "#PROJECT"
            ], 0, "في Batch المتغيرات بتتكتب بين علامتي %...%، بعكس $ في PowerShell."),
            q("إيه وظيفة pause في نهاية السكريبت؟", [
              "يستنى ضغطة من المستخدم قبل قفل النافذة",
              "يوقف السكريبت نهائيًا بدون رسالة",
              "يعيد تشغيل السكريبت من الأول",
              "يمسح الشاشة"
            ], 0, "pause بيمنع نافذة الـ CMD إنها تقفل فورًا عشان تقدر تشوف النتيجة."),
            q("في ملف Batch، حلقة التكرار بتكتب متغير الحلقة إزاي؟", [
              "for %%f in (*.log) do echo %%f",
              "for $f in (*.log) do echo $f",
              "foreach f in (*.log)",
              "for %f in (*.log) do echo %f"
            ], 0, "جوه الملف بنكتب %%f، وعلى سطر الأوامر مباشرة بنكتب %f.")
          ]),

        l("win-u7l2", "الأمان وحماية النظام", "🛡️", 8,
          "Windows Defender وBitLocker والتوقيع الرقمي والتدقيق — أوامر تحمي جهازك وتتحقق من سلامة الملفات.",
          [
            p(`<p>الأمان على ويندوز مش بس مضاد فيروسات — فيه أدوات مدمجة للتحقق من سلامة الملفات، تشفير الأقراص، مراجعة التوقيعات الرقمية، وفحص حالة الحماية كلها من التيرمينال.</p>`),
            ps("فحص Windows Defender من PowerShell", String.raw`Get-MpComputerStatus
Get-MpThreatDetection
Start-MpScan -ScanType QuickScan
Start-MpScan -ScanType FullScan
Update-MpSignature
Add-MpPreference -ExclusionPath "C:\Projects\app"
Remove-MpPreference -ExclusionPath "C:\Projects\app"
Get-MpPreference | Select-Object ExclusionPath`),
            cmd("التحقق من الملفات والتشفير في CMD", String.raw`certutil -hashfile setup.exe SHA256
certutil -hashfile iso-file.iso MD5
cipher /c C:\Secret\file.txt
cipher /e /s:D:\Private
cipher /d /s:D:\Private
manage-bde -status
manage-bde -status C:
manage-bde -on D: -RecoveryPassword
manage-bde -off D:`),
            ps("التوقيع الرقمي وBitLocker وSecure Boot وإنشاء بصمة", String.raw`Get-AuthenticodeSignature .\installer.exe | Select-Object Status, SignerCertificate
Get-FileHash .\installer.exe -Algorithm SHA256
Get-FileHash .\installer.exe -Algorithm MD5
Confirm-SecureBootUEFI
Get-BitLockerVolume
Get-Tpm
New-Item -ItemType File -Path .\secret.txt -Force | Out-Null
Set-Content .\secret.txt (New-Guid).Guid
Get-Acl .\secret.txt | Format-List
auditpol /get /category:*
gpresult /scope:computer /v | Select-String -Pattern "Audit"`),
            tb(["الأداة / الأمر", "الفايدة"], [
              ["Get-MpComputerStatus", "هل مضاد الفيروسات شغال؟ هل التعريفات محدثة؟ آخر فحص إمتى؟"],
              ["Start-MpScan -ScanType QuickScan", "فحص سريع؛ FullScan للفحص الكامل"],
              ["Add-MpPreference -ExclusionPath", "استثناء فولدر من الفحص (لأداء التطوير — بحذر!)"],
              ["certutil -hashfile file SHA256", "حساب بصمة الملف بأوامر CMD القديمة"],
              ["Get-FileHash -Algorithm SHA256", "نفس الفكرة في PowerShell وبيرجّع كائن"],
              ["Get-AuthenticodeSignature", "يعرض حالة التوقيع الرقمي لملف تنفيذي"],
              ["cipher /e", "تشفير ملفات أو فولدرات على القرص (EFS)"],
              ["manage-bde -status", "حالة تشفير BitLocker لكل الأقراص"],
              ["manage-bde -on D: -RecoveryPassword", "تفعيل BitLocker مع مفتاح استرداد"],
              ["Confirm-SecureBootUEFI", "هل Secure Boot مفعّل؟"],
              ["auditpol", "إعداد ومراجعة سياسات التدقيق (Audit Policy)"]
            ], "أدوات الأمان الأساسية على ويندوز."),
            c("warn", "الاستثناءات من مضاد الفيروسات", 
              `<p>لو أضفت فولدر مشاريعك كاستثناء لـ Defender، أي ملف ضار يتحمّل فيه مش هيتفحص. اعمل ده مؤقتًا وللفولدرات اللي أنت متأكد منها بس — ومتستخدمهوش للفولدرات المشتركة أو <code>Downloads</code>.</p>`),
            c("info", "التحقق من ملف من الإنترنت قبل تشغيله", 
              `<p>قبل ما تشغّل أداة محمّلة: قارن <code>Get-FileHash file -Algorithm SHA256</code> بالبصمة الموجودة على موقع الشركة، وبعدها شوف <code>Get-AuthenticodeSignature .\\\\file.exe</code> — التوقيع السليم بيفيد إن الملف جاي من الناشر فعلًا.</p>`),
            q("أي أمر في PowerShell بيعرض حالة Windows Defender وتحديث تعريفاته؟", [
              "Get-MpComputerStatus",
              "Get-Defender -Info",
              "Show-Antivirus",
              "Check-Virus"
            ], 0, "Get-MpComputerStatus من موديول Defender وبيعرض الحالة والتعريفات وآخر فحص."),
            q("عايز تعرف إذا كان ملف تنفيذي موقّع من ناشره ولا لأ. تستخدم…", [
              "Get-AuthenticodeSignature .\\file.exe",
              "Get-FileHash .\\file.exe",
              "icacls .\\file.exe",
              "attrib .\\file.exe"
            ], 0, "Get-AuthenticodeSignature بتفحص التوقيع الرقمي وترجّع الحالة والناشر."),
            q("أي أمر في CMD يشوف حالة تشفير BitLocker؟", [
              "manage-bde -status",
              "bitlocker -show",
              "cipher /status",
              "chkdsk C:"
            ], 0, "manage-bde -status بيعرض حالة كل الأقراص وأي واحد مفعّل عليه BitLocker."),
            q("إيه أفضل أمر للتحقق من سلامة ملف محمّل مقارنة بالبصمة على موقع الشركة؟", [
              "Get-FileHash .\\file.exe -Algorithm SHA256",
              "dir .\\file.exe",
              "type .\\file.exe",
              "start .\\file.exe"
            ], 0, "Get-FileHash مع SHA256 بتحسب البصمة وتقارنها بالبصمة الرسمية.")
          ]),

        l("win-u7l3", "المشاركة والوصول عن بُعد", "🌍", 8,
          "net share وUNC وSSH وscp وmstsc والجلسة البعيدة — إزاي تصل لملفات وسيرفرات تانية من التيرمينال.",
          [
            p(`<p>في الشبكة المحلية تقدر توصل لفولدر على جهاز تاني عن طريق مسار <b>UNC</b> زي <code>\\\\SERVER\\Share</code> أو <code>\\\\192.168.1.20\\Projects</code>، وتشارك فولدر من جهازك بأمر <b>net share</b>. وللسيرفرات عن بُعد عندك <b>SSH</b> (متوفر أصلي في ويندوز 10/11) و<b>scp</b> لنقل الملفات، و<b>mstsc</b> لسطح المكتب البعيد، و<b>WinRM/PowerShell Remoting</b> للأتمتة.</p>`),
            cmd("المشاركة والملفات والأجهزة البعيدة في CMD", String.raw`net share
net share Projects=C:\Projects /grant:Ali,FULL /remark:"Shared projects"
net share Projects /delete
net view \\192.168.1.20
net use Z: \\192.168.1.20\Projects
net use Z: /delete
dir \\192.168.1.20\Projects
mstsc /v:192.168.1.50
mstsc /v:192.168.1.50 /f
ssh user@192.168.1.50
scp .\deploy.zip user@192.168.1.50:/home/user/`),
            ps("المشاركة وSSH وWinRM في PowerShell", String.raw`Get-SmbShare
New-SmbShare -Name "Projects" -Path "C:\Projects" -FullAccess "Ali"
Remove-SmbShare -Name "Projects" -Force
Get-SmbConnection
Test-NetConnection 192.168.1.50 -Port 22
Test-NetConnection 192.168.1.50 -Port 3389

ssh-keygen -t ed25519 -C "ali@laptop"
type $env:USERPROFILE\.ssh\id_ed25519.pub | ssh user@192.168.1.50 "mkdir -p ~/.ssh && cat >> ~/.ssh/authorized_keys"

Enable-PSRemoting -Force
Enter-PSSession -ComputerName 192.168.1.50 -Credential (Get-Credential)
Invoke-Command -ComputerName 192.168.1.50 -ScriptBlock { Get-Service }
Exit-PSSession`),
            tb(["المنفذ / البروتوكول", "الاستخدام"], [
              ["UNC \\\\server\\share", "الوصول لمجلد مشترك في الشبكة"],
              ["SMB / 445", "مشاركة ملفات ويندوز (net share / Get-SmbShare)"],
              ["SSH / 22", "تيرمينال آمن للسيرفرات (ssh) ونقل الملفات (scp/sftp)"],
              ["RDP / 3389", "سطح المكتب البعيد (mstsc)"],
              ["WinRM / 5985 (HTTP) و5986 (HTTPS)", "PowerShell Remoting (Enter-PSSession / Invoke-Command)"],
              ["mklink / net use", "ربط مسار محلي أو حرف قرص بمكان تاني"]
            ], "المنافذ والبروتوكولات الشائعة للوصول عن بُعد."),
            f([
              { b: "SSH Key", s: "أأمن من كلمة السر: مفتاح عام يتحط على السيرفر ومفتاح خاص يفضل على جهازك." },
              { b: "scp", s: "نسخ آمن عبر SSH: scp file user@host:/path — بيشتغل مع OpenSSH في ويندوز." },
              { b: "mstsc /f", s: "يفتح سطح المكتب البعيد بملء الشاشة (Full screen)." },
              { b: "Enable-PSRemoting", s: "يفعّل WinRM على الجهاز عشان تقدر تدير جلسات PowerShell بعيدة (محتاج Admin)." }
            ]),
            c("tip", "اختبر البورت قبل ما تتصل", 
              `<p>لو <code>ssh</code> أو <code>mstsc</code> مش شغال، أول حاجة: <code>Test-NetConnection 192.168.1.50 -Port 22</code> (أو 3389 للـ RDP). لو <code>TcpTestSucceeded: False</code> يبقى الخدمة مقفولة أو الفايروول مانع الاتصال.</p>`),
            c("warn", "متحفظش كلمات السر في السكريبتات", 
              `<p>متحطّش كلمة سر للسيرفر جوه ملف <code>.bat</code> أو <code>.ps1</code> أو في Git. استخدم مفاتيح SSH، أو <code>Get-Credential</code>، أو Windows Credential Manager.</p>`),
            q("أي أمر في CMD بيعرض المشاركات (Shared Folders) على جهازك؟", [
              "net share",
              "net use",
              "net view",
              "netstat -share"
            ], 0, "net share بدون معاملات بيعرض كل الفولدرات اللي أنت شيرها على الجهاز."),
            q("إيه وظيفة mstsc /v:192.168.1.50؟", [
              "فتح اتصال سطح مكتب بعيد (RDP) بالجهاز المحدد",
              "نسخ ملفات للسيرفر عبر SSH",
              "عرض أجهزة الشبكة",
              "تغيير إعدادات كارت الشبكة"
            ], 0, "mstsc هي أداة Remote Desktop Connection و/v بتحدد الجهاز الهدف."),
            q("أي بورت لازم يكون متاح على السيرفر عشان SSH يشتغل؟", [
              "22",
              "3389",
              "80",
              "445"
            ], 0, "SSH على بورت 22، وRDP على 3389، وSMB على 445."),
            q("إيه الأمر الصحيح لنسخ ملف محلي لسيرفر عبر SSH؟", [
              "scp .\\deploy.zip user@192.168.1.50:/home/user/",
              "copy .\\deploy.zip ssh://user@192.168.1.50",
              "ssh copy deploy.zip user@host",
              "net use deploy.zip ssh"
            ], 0, "scp بيعتمد على SSH: المصدر محلي ثم user@host:المسار الهدف.")
          ]),

        l("win-u7l4", "أوامر متقدمة وحيل ذهبية", "✨", 8,
          "setx وclip وassoc وdriverquery وtypeperf وslmgr وغيرها — أوامر بتوسّع صندوق أدواتك وتوفّر وقتك.",
          [
            p(`<p>فيه أوامر أصغر لكنها بتعمل فرق كبير في الشغل اليومي. المجموعة الجاية بتغطي: إعداد متغيرات دائمة، نسخ الناتج للحافظة، ربط امتدادات الملفات، تشخيص الأداء والتعريفات، معلومات الترخيص، وعرض ميزات ويندوز.</p>`),
            cmd("متغيرات وربط وحافظة ووقت", String.raw`set
set PATH
set MY_VAR=hello
echo %MY_VAR%
setx MY_VAR "permanent value"
setx PATH "%PATH%;C:\Tools\bin"

echo hello world | clip
dir /b | clip

assoc .md
ftype txtfile
assoc .log=txtfile

title My Terminal
color 0A
timeout /t 5
time /t
date /t
doskey ls=dir /b $*
doskey /history`),
            cmd("أوامر تشخيص متقدمة", String.raw`driverquery
driverquery /v
driverquery /si
openfiles
openfiles /local on
typeperf "\Processor(_Total)\% Processor Time" -sc 1
typeperf -qx
powercfg /energy
powercfg /sleepstudy
wmic csproduct get name,uuid
wmic bios get serialnumber
slmgr /xpr
slmgr /dlv
winver
systeminfo | findstr /C:"OS Name" /C:"OS Version" /C:"Total Physical Memory"
dism /online /get-featureinfo /featurename:Microsoft-Windows-Subsystem-Linux`),
            ps("حيل PowerShell سريعة", String.raw`Get-Clipboard
Set-Clipboard -Value "hello"
"hello" | Set-Clipboard
Get-History
Invoke-History 5
Clear-History
$PSVersionTable
Get-ExecutionPolicy -List
Get-ComputerInfo | Select-Object WindowsProductName, WindowsVersion, OsHardwareAbstractionLayer
(Get-CimInstance Win32_BIOS).SerialNumber
Get-Date -Format "yyyy-MM-dd HH:mm:ss"
Measure-Command { 1..100000 | ForEach-Object { $_ * 2 } }
Get-ChildItem -Recurse -File | Sort-Object Length -Descending | Select-Object -First 10 FullName, @{n="MB";e={[math]::Round($_.Length/1MB,2)}}`),
            tb(["الأمر", "الاستخدام العملي"], [
              ["setx VAR value", "تعريف متغير بيئة دائم (يفضل للمستخدم الحالي؛ /M للجهاز كله)"],
              ["set", "عرض كل المتغيرات أو تعريف متغير مؤقت للجلسة الحالية"],
              ["clip", "نسخ أي ناتج للحافظة: dir | clip"],
              ["assoc / ftype", "عرض أو تعديل ربط امتدادات الملفات بأنواعها"],
              ["doskey", "اختصارات وذاكرة أوامر للجلسة"],
              ["driverquery", "قائمة تعريفات الأجهزة وحالتها"],
              ["openfiles", "الملفات المفتوحة للمستخدمين البعيدين"],
              ["typeperf", "أخذ قياسات أداء من عدادات Windows"],
              ["powercfg /energy", "تقرير طاقة بيكشف مشاكل البطارية والاستهلاك (60 ثانية)"],
              ["wmic csproduct get uuid", "رقم الجهاز الفريد (UUID) من BIOS"],
              ["slmgr /xpr", "تاريخ انتهاء ترخيص الويندوز"],
              ["dism /online /get-featureinfo", "تفاصيل ميزة ويندوز معينة (مثل WSL)"],
              ["Get-WindowsOptionalFeature -Online", "كل ميزات ويندوز الاختيارية وحالتها"],
              ["Measure-Command { ... }", "قياس زمن تنفيذ بلوك أوامر"]
            ], "صندوق أدوات متقدم بيغطي إعدادات وتشخيص وحيل يومية."),
            c("tip", "خد نسخة من PATH قبل ما تعدّله", 
              `<p>قبل <code>setx PATH \"%PATH%;C:\\Tools</code> اعمل <code>setx PATH_COPY \"%PATH%\"</code> أو انسخ القيمة في مفكرة. <code>setx</code> بيقص القيمة عند 1024 حرف في بعض النسخ — لو PATH طويل عدّله من واجهة متغيرات البيئة.</p>`),
            c("info", "أوامر بتوفّر وقت", 
              `<p><code>Get-ChildItem -Recurse -File | Sort-Object Length -Descending | Select-Object -First 10</code> بيعرض أكبر 10 ملفات في فولدر — مثالي لما تكون المساحة بتقل ومش عارف السبب.</p>`),
            q("إيه الفرق بين set وsetx؟", [
              "set للمتغير في الجلسة الحالية بس، وsetx بيحفظ المتغير بشكل دائم",
              "الاتنين نفس الحاجة",
              "setx للقراءة فقط وset للكتابة",
              "set للويندوز وsetx للينكس"
            ], 0, "set مؤقت للتيرمينال الحالي، لكن setx بيكتب في إعدادات المستخدم أو الجهاز."),
            q("عايز تنسخ ناتج أمر للحافظة (Clipboard) من CMD. تستخدم…", [
              "echo hello | clip",
              "echo hello > clipboard",
              "copy hello clip",
              "set hello /clip"
            ], 0, "أمر clip بياخد المدخل من الأنبوب ويحطه في الحافظة."),
            q("أي أمر بيعرض رقم الجهاز الفريد UUID من BIOS؟", [
              "wmic csproduct get uuid",
              "wmic cpu get uuid",
              "ipconfig /uuid",
              "systeminfo /uuid"
            ], 0, "wmic csproduct get uuid بيرجّع UUID الخاص بالجهاز."),
            q("إيه وظيفة Measure-Command في PowerShell؟", [
              "قياس الوقت اللي أخده تنفيذ بلوك أوامر",
              "قياس حجم القرص الصلب",
              "قياس عدد العمليات",
              "قياس سرعة الإنترنت"
            ], 0, "Measure-Command بتقيس زمن التنفيذ وبتفيد في مقارنة أداء الأوامر.")
          ])
      ]
    }
  ];

  const meta = {
    id: "win",
    name: "Windows",
    title: "Windows Quest — أوامر ويندوز للمطورين",
    subtitle: "دليل شامل لأوامر Windows (CMD + PowerShell)",
    icon: "🪟",
    color: "#0ea5e9",
    selectLabel: "🪟 Windows — أوامر وسطر الأوامر",
    kicker: "أوامر ويندوز للمطورين",
    description: "دليل شامل بالعربي لأوامر Windows: CMD وPowerShell، التنقل والملفات، الشبكة والبورتات واختبار الـ APIs، العمليات والخدمات والجدولة، النظام والأجهزة والمستخدمين والريجستري، أدوات المطورين (winget, dotnet, git, docker, sqlcmd, ssh, curl)، وسكريبتات الدفعات والأمان والمشاركة عن بُعد.",
    preview: "assets/images/windows-quest-preview.svg",
    lab: false,
    isNew: true,
    gamesLabel: "3 ألعاب",
    gamesBlurb: "3 ألعاب قصيرة بتغطي أوامر ويندوز: أساسيات CMD وPowerShell، الشبكة والبورتات، وأوامر المطورين وحل المشاكل. كل لعبة بتسجل أعلى نتيجة ليك.",
    examBlurb: "الامتحان بيغطي كل حاجة: أساسيات التيرمينال والتنقل، الملفات والأرشيف، الشبكة والبورتات وcurl، العمليات والخدمات والجدولة، النظام والمستخدمين والريجستري، PowerShell وأدوات المطورين وwinget، وسكريبتات الدفعات والأمان والوصول عن بُعد.",
    hero: {
      title: 'اتعلم <span class="grad-text">أوامر Windows</span><br>بأسلوب المطورين وبالعربي',
      sub: "دليل شامل لأوامر CMD وPowerShell من الصفر للاحتراف: ملفات ومجلدات، شبكة وبورتات واختبار APIs، عمليات وخدمات، مستخدمين وصلاحيات وريجستري، أدوات تطوير زي winget وdotnet وdocker وgit، وسكريبتات أمان وأتمتة — مع أسئلة تفاعلية ومشروع وامتحان بعد كل مرحلة.",
      play: '<a class="btn ghost" href="#/games">🎮 افتح الألعاب</a>',
      art: '<div class="hero-art" aria-hidden="true">' +
        '<div class="float-chip one">✅ تعلّم بالأوامر</div>' +
        '<div class="float-chip two">⚡ +XP مع كل إجابة</div>' +
        '<div class="hero-card table-card">' +
          '<div class="hc-head"><span class="hc-dot"></span><span class="hc-dot"></span><span class="hc-dot"></span><span>PowerShell</span></div>' +
          '<div class="mini-code"><span class="k">PS</span> C:\\Projects&gt; netstat -ano | findstr :5000<br><span class="c"># TCP 0.0.0.0:5000 LISTENING 12345</span><br><span class="k">PS</span>&gt; taskkill /PID 12345 /F<br><span class="s">SUCCESS: Process terminated.</span></div>' +
        "</div>" +
        '<div class="hero-card query-card">' +
          '<div class="hc-head"><span class="hc-dot"></span><span class="hc-dot"></span><span class="hc-dot"></span><span>winget</span></div>' +
          '<div class="mini-code"><span class="k">winget</span> install --id Microsoft.DotNet.SDK.8<br><span class="k">Get-Service</span> -Name <span class="s">"MSSQLSERVER"</span><br><span class="c">Status: Running</span></div>' +
        "</div>" +
      "</div>"
    }
  };

  const glossary = [
    { term: "Command Line / CLI", ar: "سطر الأوامر", def: "واجهة بتتعامل مع النظام بكتابة أوامر نصية بدل الماوس والأيقونات.", ex: "cmd.exe وPowerShell وWindows Terminal" },
    { term: "CMD (Command Prompt)", ar: "موجّه الأوامر", def: "الشِل الكلاسيكي في ويندوز (cmd.exe) بأوامر بسيطة وإخراج نصي.", ex: "dir, copy, ping, taskkill" },
    { term: "PowerShell", ar: "باور شيل", def: "شِل حديث من مايكروسوفت بأوامر Verb-Noun ومعالجة كائنات مبنية على .NET.", ex: "Get-Process, Invoke-WebRequest" },
    { term: "Windows Terminal", ar: "تيرمينال ويندوز", def: "تطبيق حديث بيجمع CMD وPowerShell وWSL وغيرهم في تابات ونوافذ منظمة.", ex: "wt" },
    { term: "Shell", ar: "الشِل", def: "البرنامج اللي بيقرأ الأوامر اللي بتكتبها وبيبعت الطلب لنظام التشغيل.", ex: "CMD, PowerShell, Bash" },
    { term: "Path", ar: "المسار", def: "عنوان الملف أو المجلد على القرص.", ex: "C:\\Users\\Ali\\Documents\\file.txt" },
    { term: "Working Directory", ar: "المجلد الحالي", def: "الفولدر اللي التيرمينال واقف فيه حاليًا، وبتتعامل معاه الأوامر النسبية.", ex: "cd C:\\Projects" },
    { term: "Absolute Path", ar: "المسار المطلق", def: "مسار كامل يبدأ من جذر القرص.", ex: "C:\\Projects\\app\\index.js" },
    { term: "Relative Path", ar: "المسار النسبي", def: "مسار يبدأ من المجلد الحالي.", ex: ".\\src\\app.js أو ..\\README.md" },
    { term: "Wildcard", ar: "رموز البدل", def: "رموز زي * و? بتطابق أي عدد من الحروف أو حرف واحد.", ex: "del *.tmp" },
    { term: "Flag / Switch", ar: "خيار الأمر", def: "معامل بيعدّل سلوك الأمر، غالبًا بيبدأ بـ / في CMD أو - في PowerShell.", ex: "dir /a، Get-ChildItem -Force" },
    { term: "Argument", ar: "وسيط الأمر", def: "قيمة أو اسم ملف/مجلد بيتابع الأمر.", ex: "copy src.txt D:\\Backup\\" },
    { term: "Pipe", ar: "الأنبوب", def: "الرمز | اللي بيبعت ناتج أمر كمدخل للأمر اللي بعده.", ex: "ipconfig | findstr IPv4" },
    { term: "Redirection", ar: "إعادة التوجيه", def: "تحويل ناتج أمر لملف أو قراءة مدخل من ملف بدل الشاشة.", ex: "dir > list.txt" },
    { term: "Stdout / Stderr", ar: "المخرجات القياسية والأخطاء", def: "قناتان منفصلتان للناتج العادي ورسائل الخطأ.", ex: "2>&1 يدمج الأخطاء مع الناتج" },
    { term: "Exit Code", ar: "كود الخروج", def: "رقم بيرجّعه البرنامج لما يخلص: 0 غالبًا يعني نجاح وغير صفر يعني خطأ.", ex: "%ERRORLEVEL% و $LASTEXITCODE" },
    { term: "Environment Variable", ar: "متغير البيئة", def: "قيمة اسمها مخزّن على النظام أو المستخدم متاحة لكل البرامج.", ex: "%USERPROFILE% و $env:PATH" },
    { term: "PATH", ar: "مسار البحث", def: "متغير بيئة فيه قائمة فولدرات بيدوّر فيها الويندوز عن الأوامر.", ex: "where git" },
    { term: "Batch Script", ar: "سكريبت الدفعات", def: "ملف .bat أو .cmd فيه أوامر CMD بتتنفذ بالتسلسل.", ex: "@echo off" },
    { term: "Execution Policy", ar: "سياسة التنفيذ", def: "إعداد أمان في PowerShell بيحدد إمكانية تشغيل السكريبتات.", ex: "RemoteSigned / Bypass" },
    { term: "Cmdlet", ar: "الأمر المصغّر", def: "أمر PowerShell أصلي بصيغة Verb-Noun.", ex: "Get-ChildItem, Stop-Process" },
    { term: "Verb-Noun", ar: "فعل-اسم", def: "قاعدة تسمية أوامر PowerShell: الفعل بيقول بتعمل إيه والاسم على إيه.", ex: "Get-ChildItem, Start-Service" },
    { term: "Alias", ar: "الاسم المختصر", def: "اسم بديل مختصر لأمر PowerShell.", ex: "dir وls وgci = Get-ChildItem" },
    { term: "Object", ar: "الكائن", def: "بنية بيانات ليها خصائص (Properties) وأساليب (Methods)، وPowerShell بيشتغل بيها.", ex: "Get-Process | Get-Member" },
    { term: ".ps1 File", ar: "ملف PowerShell", def: "ملف سكريبت PowerShell بيحتوي أوامر ومتغيرات ودوال.", ex: ".\\deploy.ps1" },
    { term: "CIM / WMI", ar: "واجهة إدارة النظام", def: "قاعدة بيانات نظام ويندوز للعتاد والنظام، بتستعلم منها بـ Get-CimInstance.", ex: "Win32_Processor, Win32_OperatingSystem" },
    { term: "Registry", ar: "الريجستري", def: "قاعدة بيانات إعدادات ويندوز والبرامج مقسمة لفروع (Hives).", ex: "HKCU, HKLM, HKCR" },
    { term: "Registry Hive", ar: "فرع الريجستري", def: "قسم رئيسي في الريجستري بيتخزن في ملف على القرص.", ex: "HKEY_CURRENT_USER" },
    { term: "Process", ar: "العملية", def: "برنامج شغال في الذاكرة، وله PID واسم ملف تنفيذي وموارد.", ex: "chrome.exe، node.exe" },
    { term: "PID", ar: "رقم العملية", def: "رقم فريد بيميز كل عملية شغالة على النظام.", ex: "taskkill /PID 12345 /F" },
    { term: "Service", ar: "الخدمة", def: "برنامج خلفي بيشتغل بدون واجهة غالبًا وبيبدأ مع النظام أو يدويًا.", ex: "MSSQLSERVER، WinDefend" },
    { term: "Startup Type", ar: "نوع بدء الخدمة", def: "تحديد إمتى الخدمة تشتغل: Automatic أو Manual أو Disabled.", ex: "Set-Service -StartupType Manual" },
    { term: "Task Scheduler", ar: "جدولة المهام", def: "أداة ويندوز لتنفيذ أوامر أو برامج تلقائيًا حسب مواعيد أو أحداث.", ex: "schtasks /create" },
    { term: "Startup Folder", ar: "فولدر بدء التشغيل", def: "فولدر أي اختصار فيه بيشتغل تلقائيًا عند تسجيل دخول المستخدم.", ex: "shell:startup" },
    { term: "Task Manager", ar: "مدير المهام", def: "أداة لمراقبة العمليات والأداء والخدمات وبرامج بدء التشغيل.", ex: "Ctrl + Shift + Esc" },
    { term: "Port", ar: "البورت / المنفذ", def: "رقم بيحدد خدمة معينة على الجهاز عشان الاتصالات توصل لها.", ex: "5000 لـ Kestrel API" },
    { term: "Listening Port", ar: "بورت مستمع", def: "بورت خدمة شغالة مستنية اتصالات داخلة عليه.", ex: "netstat -ano | findstr LISTENING" },
    { term: "Port In Use", ar: "البورت مشغول", def: "خطأ لما تحاول تشغّل خدمة على بورت فيه عملية تانية حاجزاه.", ex: "netstat ثم taskkill" },
    { term: "TCP / UDP", ar: "بروتوكولات النقل", def: "TCP موثوق وبيضمن ترتيب البيانات، وUDP أسرع بدون ضمان.", ex: "HTTP/2 على TCP، DNS على UDP" },
    { term: "IP Address", ar: "عنوان الـ IP", def: "عنوان رقمي بيميز الجهاز على الشبكة.", ex: "192.168.1.20" },
    { term: "Subnet Mask", ar: "قناع الشبكة", def: "رقم بيحدد أي جزء من الـ IP هو الشبكة وأي جزء هو الجهاز.", ex: "255.255.255.0" },
    { term: "Default Gateway", ar: "البوابة الافتراضية", def: "عنوان الراوتر اللي بيروح له الترافيك الخارج عن الشبكة المحلية.", ex: "192.168.1.1" },
    { term: "MAC Address", ar: "عنوان الـ MAC", def: "عنوان مادي فريد لكارت الشبكة.", ex: "getmac" },
    { term: "Loopback", ar: "الواجهة المحلية", def: "العنوان 127.0.0.1 أو localhost اللي بيشير للجهاز نفسه.", ex: "http://localhost:5000" },
    { term: "DNS", ar: "نظام أسماء النطاقات", def: "نظام بيترجم أسماء المواقع (الدومينات) لعناوين IP.", ex: "nslookup google.com" },
    { term: "DHCP", ar: "توزيع عناوين الشبكة", def: "بروتوكول بيدي الأجهزة عناوين IP تلقائيًا من الراوتر أو السيرفر.", ex: "ipconfig /release && ipconfig /renew" },
    { term: "Hosts File", ar: "ملف hosts", def: "ملف نصي في ويندوز بيتيح ربط دومين بعنوان IP يدويًا قبل الـ DNS.", ex: "C:\\Windows\\System32\\drivers\\etc\\hosts" },
    { term: "Firewall", ar: "جدار الحماية", def: "نظام بيراقب الاتصالات الداخلة والخارجة وبيسمح أو يمنع حسب قواعد.", ex: "netsh advfirewall / New-NetFirewallRule" },
    { term: "Inbound / Outbound Rule", ar: "قاعدة واردة / صادرة", def: "قاعدة فايروول بتتحكم في الاتصالات الداخلة للجهاز أو الخارجة منه.", ex: "dir=in / Direction Inbound" },
    { term: "Winsock", ar: "مكدس الشبكة", def: "مكون ويندوز اللي بيدير الاتصالات الشبكية؛ إعادة ضبطه بتحل مشاكل كثيرة.", ex: "netsh winsock reset" },
    { term: "UNC Path", ar: "مسار الشبكة", def: "مسار بيشير لمشاركة على جهاز تاني بيبدأ بـ \\\\server\\share.", ex: "\\\\192.168.1.20\\Projects" },
    { term: "SMB Share", ar: "مشاركة ملفات ويندوز", def: "فولدر مشترك في الشبكة عبر بروتوكول SMB.", ex: "net share / New-SmbShare" },
    { term: "RDP", ar: "سطح المكتب البعيد", def: "بروتوكول مايكروسوفت للتحكم في جهاز بعيد بواجهته الرسومية.", ex: "mstsc /v:host (بورت 3389)" },
    { term: "SSH", ar: "صفة الصدف الآمنة", def: "بروتوكول اتصال مشفر بالتيرمينال بالسيرفرات ونقل الملفات.", ex: "ssh user@host (بورت 22)" },
    { term: "SCP", ar: "النسخ الآمن", def: "أداة لنقل الملفات بين الأجهزة عبر SSH.", ex: "scp file user@host:/path" },
    { term: "WinRM", ar: "إدارة ويندوز عن بُعد", def: "خدمة مايكروسوفت لإدارة الأجهزة البعيدة واستخدام PowerShell Remoting.", ex: "Enter-PSSession (بورت 5985/5986)" },
    { term: "Symlink", ar: "رابط رمزي", def: "ملف/فولدر بيشير لملف/فولدر تاني كأنه هو.", ex: "mklink /D latest app-v2" },
    { term: "Junction", ar: "وصلة فولدر", def: "نوع رابط للفولدرات على نفس القرص غالبًا مش بيحتاج صلاحيات خاصة.", ex: "mklink /J link target" },
    { term: "Hidden / System Attribute", ar: "صفة مخفي / نظام", def: "صفات على الملف بتخليه مخفي أو نظامي من العرض العادي.", ex: "attrib +h +s file" },
    { term: "ACL", ar: "قائمة التحكم في الوصول", def: "قائمة الصلاحيات اللي بتحدد مين يقدر يعمل إيه على ملف أو فولدر.", ex: "icacls path" },
    { term: "icacls", ar: "أداة الصلاحيات", def: "أمر CMD لعرض وتعديل صلاحيات الملفات والمجلدات.", ex: "/grant Ali:(OI)(CI)F" },
    { term: "Ownership / takeown", ar: "الملكية", def: "المستخدم المالك للملف، وأمر takeown بيغيّر الملكية لحسابك.", ex: "takeown /f file /r /d y" },
    { term: "UAC", ar: "التحكم في حسابات المستخدمين", def: "ميزة أمان بتطلب موافقة المدير قبل العمليات اللي تحتاج صلاحيات عالية.", ex: "Run as administrator" },
    { term: "Local Group", ar: "المجموعة المحلية", def: "مجموعة مستخدمين على الجهاز بتمنحهم نفس الصلاحيات.", ex: "Administrators, Users" },
    { term: "BitLocker", ar: "تشفير القرص", def: "ميزة تشفير كاملة للأقراص في ويندوز لحماية البيانات لو الجهاز اتسرق.", ex: "manage-bde -status" },
    { term: "Secure Boot", ar: "الإقلاع الآمن", def: "ميزة UEFI بتمنع تشغيل أنظمة أو تعريفات غير موقعة أثناء الإقلاع.", ex: "Confirm-SecureBootUEFI" },
    { term: "Windows Defender", ar: "حماية ويندوز", def: "مضاد الفيروسات والحماية المدمج في ويندوز.", ex: "Get-MpComputerStatus / Start-MpScan" },
    { term: "Hash", ar: "البصمة الرقمية", def: "ناتج دالة تشفير بيمثل محتوى الملف بشكل فريد، وبيتستخدم للتحقق من السلامة.", ex: "SHA256 / Get-FileHash" },
    { term: "Digital Signature", ar: "التوقيع الرقمي", def: "توقيع مشفّر للملف التنفيذي بيتحقق من ناشره وسلامته.", ex: "Get-AuthenticodeSignature" },
    { term: "winget", ar: "مدير حزم ويندوز", def: "أداة مايكروسوفت الرسمية لتثبيت وتحديث وإزالة البرامج من سطر الأوامر.", ex: "winget install --id Git.Git -e" },
    { term: "NuGet", ar: "مدير حزم .NET", def: "مستودع وحزم مكتبات منصة .NET، وبتُضاف عبر dotnet add package.", ex: "dotnet add package Serilog" },
    { term: "npm", ar: "مدير حزم Node", def: "أداة تثبيت وإدارة مكتبات JavaScript/Node.js.", ex: "npm install / npm ci" },
    { term: "Docker Compose", ar: "إدارة الحاويات", def: "أداة لتعريف وتشغيل مجموعة حاويات متعددة من ملف YAML.", ex: "docker compose up -d" },
    { term: "Kestrel", ar: "سيرفر .NET", def: "سيرفر الويب المدمج في ASP.NET Core اللي بيشغّل تطبيقات .NET افتراضيًا.", ex: "البورت الافتراضي 5000" },
    { term: "CORS", ar: "مشاركة الموارد بين المصادر", def: "سياسة متصفح بتحدد هل الصفحة تقدر تطلب موارد من دومين تاني ولا لأ.", ex: "خطأ CORS مش معناه السيرفر وقع" },
    { term: "HTTP Status Code", ar: "كود حالة HTTP", def: "رقم بيرجّعه السيرفر مع الرد: 2xx نجاح، 3xx تحويل، 4xx خطأ من العميل، 5xx خطأ سيرفر.", ex: "200, 401, 403, 404, 500" },
    { term: "Troubleshooting", ar: "تشخيص المشاكل", def: "عملية تحديد سبب مشكلة تقنية خطوة بخطوة بأدوات وأوامر مناسبة.", ex: "netstat، ipconfig، sfc، Event Viewer" },
    { term: "Event Viewer", ar: "عارض الأحداث", def: "أداة ويندوز لعرض سجلات النظام والتطبيقات والأخطاء.", ex: "eventvwr.msc" },
    { term: "PowerShell Remoting", ar: "الاتصال البعيد بـ PowerShell", def: "تشغيل أوامر PowerShell على أجهزة تانية عبر WinRM.", ex: "Invoke-Command / Enter-PSSession" }
  ];

  const examExtra = [
    q("أي مما يلي يكون ناتجه كائنات (Objects) وليس نصوصًا فقط؟", ["PowerShell", "CMD", "Run", "Notepad"], 0, "PowerShell بيشتغل بكائنات مهما بدت النتيجة نصية."),
    q("الرمز 2>&1 معناه…", ["دمج رسائل الخطأ مع الناتج العادي في نفس الوجهة", "تشغيل الأمر مرتين", "تحويل الناتج لخطأ", "قراءة المدخلات من ملف"], 0, "2 هو قناة الأخطاء و1 هي الناتج العادي، والدمج بيهم بتنفيذ 2>&1."),
    q("أي أمر في CMD بيعرض شجرة كل المجلدات والملفات؟", ["tree /F", "dir /tree", "cd -tree", "list /s"], 0, "tree /F بيعرض الهيكل الهرمي شاملًا الملفات."),
    q("الأمر robocopy C:\\src D:\\dst /E بينسخ…", ["كل الفولدرات والمحتويات بما فيها الفولدرات الفاضية", "الملفات بس في المستوى الأول", "الملفات الأحدث فقط", "نسخة مرآة بتحذف الزائد في الوجهة"], 0, "/E بينسخ كل الفولدرات الفرعية والفاضية، لكنه مش بيمسح من الوجهة زي /MIR."),
    q("إيه الأمر اللي بيضيف صلاحية قراءة وتنفيذ لمستخدم على فولدر؟", ["icacls path /grant Ali:RX", "net user Ali /read", "attrib +rx path", "takeown Ali"], 0, "icacls مع /grant ورمز RX تمنح Read & Execute."),
    q("أي أداة بتعرض الملفات المفتوحة للمستخدمين البعيدين في ويندوز؟", ["openfiles", "tasklist /open", "net files", "who /open"], 0, "openfiles LLC بيعرض الملفات المفتوحة على المشاركات."),
    q("أين يوجد ملف hosts في إصدارات ويندوز الحديثة؟", ["C:\\Windows\\System32\\drivers\\etc\\hosts", "C:\\Windows\\System32\\hosts", "C:\\Windows\\drivers\\hosts", "C:\\Users\\Public\\hosts"], 0, "المسار الثابت هو System32\\drivers\\etc\\hosts."),
    q("أي cmdlet بيعرض أعضاء مجموعة Administrators المحلية؟", ["Get-LocalGroupMember -Group \"Administrators\"", "Get-Group Admins", "net localgroup /members", "Get-User -Admin"], 0, "Get-LocalGroupMember بتعرض أعضاء المجموعة المحلية."),
    q("قيمة $? في PowerShell بعد تنفيذ أمر بترجع…", ["True لو الأمر نجح وFalse لو فشل", "كود خطأ رقمي", "اسم آخر أمر", "عدد الأسطر المطبوعة"], 0, "$? حالة نجاح آخر أمر، لكن $LASTEXITCODE لكود الخروج الرقمي للبرامج الخارجية."),
    q("أي أمر PowerShell بيدوّر على أوامر متاحة بنمط معين؟", ["Get-Command *-Service", "Find-Command", "Show-Commands", "Get-Alias *-Service"], 0, "Get-Command بتدور وتفلتر الأوامر المتاحة."),
    q("أمر netsh advfirewall firewall add rule ... dir=in action=allow localport=8080 بيعمل إيه؟", ["يسمح باتصالات داخلة على البورت 8080", "يمنع كل الاتصالات الصادرة على 8080", "يفتح بورت 8080 على الراوتر", "يغلق خدمة 8080"], 0, "قاعدة inbound بسماح (allow) على TCP/8080."),
    q("أوامر مثل format وdiskpart clean لازم تتعامل معاها بحذر لأنها…", ["بتمسح البيانات نهائيًا", "بتغير لون الشاشة", "بتوقف الواي فاي", "بتلغي كلمات السر"], 0, "أدوات تجهيز وتقسيم الأقراص بتدمر البيانات الموجودة."),
    q("أي أمر في CMD بيشغّل برنامج بصلاحيات مدير؟", ["runas /user:Administrator cmd", "sudo cmd", "admin cmd /run", "start --admin cmd"], 0, "runas هي أداة ويندوز لتشغيل برنامج تحت حساب تاني، ويندوز ما فيهوش sudo أصلي."),
    q("أي أمر يمسح ذاكرة DNS المؤقتة؟", ["ipconfig /flushdns", "ipconfig /release", "netsh dns clear", "nslookup /flush"], 0, "ipconfig /flushdns بيمسح كاش الـ DNS."),
    q("أي cmdlet بيحوّل JSON لناتج جاهز للاستخدام ككائن؟", ["Invoke-RestMethod", "Get-Json", "ConvertFrom-String", "Format-Json"], 0, "Invoke-RestMethod بيرجّع الناتج ككائن جاهز لما يكون JSON."),
    q("أي المعاملات التالية في winget بتثبيت الحزمة بالإصدار المحدد؟", ["--id Package.Id -e", "--name all", "--force-any", "--source web"], 0, "‎--id تحدد معرف الحزمة بدقة و-e بتطلب مطابقة تامة."),
    q("أمر sc create MyService binPath= ... بيعمل إيه؟", ["ينشئ خدمة جديدة على ويندوز", "يعرض حالة خدمة", "يوقف عملية", "يعدل صلاحيات فولدر"], 0, "sc create بينشئ Service جديدة في Service Control Manager."),
    q("إيه الأمر اللي بيبعت طلب HTTP ويعرض الكود والمحتوى في PowerShell؟", ["Invoke-WebRequest -Uri https://example.com", "Start-HTTP https://example.com", "Get-Website https://example.com", "Test-HTTP https://example.com"], 0, "Invoke-WebRequest (iwr) هو اللفافة القياسية لطلبات HTTP."),
    q("أي أمر في CMD بيتابع ملف log بيتحدّث لحظة بلحظة؟", ["Get-Content .\\app.log -Wait -Tail 10", "type app.log /follow", "more app.log --live", "dir app.log -watch"], 0, "Get-Content -Wait بيعيد قراءة الإضافات الجديدة، و-Tail بيبدأ بآخر سطور."),
    q("إيه فايدة الأمر ipconfig /renew؟", ["طلب عنوان IP جديد من سيرفر DHCP", "إعادة تشغيل كارت الشبكة", "تغيير اسم الدومين", "مسح جدول ARP فقط"], 0, "‎/renew بيجدد استئجار عنوان الـ IP من DHCP."),
    q("أي أمر بيعرض رقم PID للمالك على بورت 5000 مع فلترة؟", ["netstat -ano | findstr :5000", "netstat -b 5000 | clip", "ipconfig /all | findstr 5000", "tasklist | findstr -p 5000"], 0, "netstat -ano بيعرض البورتات مع PID، وfindstr بيفلتر السطر المطلوب."),
    q("أي مما يلي يعتبر البديل الحديث عن wmic لاستعلام العتاد؟", ["Get-CimInstance", "Get-WmiOld", "Show-Hardware", "Get-DeviceInfo"], 0, "PowerShell بتستخدم Get-CimInstance كبديل حديث ومعتمد عن wmic."),
    q("في ملف .bat، إيه الفرق بين %1 و%*؟", ["%1 الوسيط الأول و%* كل الوسائط", "الاتنين نفس الحاجة", "%1 كل الوسائط و%* الأول", "الاتنين أسماء متغيرات"], 0, "%1 أول وسيط، %* كل الوسائط، و%~1 أول وسيط من غير علامات تنصيص."),
    q("أي أمر بيستخدم لإنشاء رابط رمزي لمجلد؟", ["mklink /D link target", "ln -s link target", "net link link target", "copy /link target"], 0, "mklink /D بيعمل Directory Symbolic Link (و/J للـ Junction)."),
    q("لو ظهر لك خطأ أن سكريبت PowerShell محظور، فإيه الحل الأنسب للمطور؟", ["Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser", "Disable-PowerShell", "حذف ملف السكريبت", "format C:"], 0, "RemoteSigned لمستخدمك الحالي هي السياسة المتوازنة والآمنة."),
    q("الأمر Get-ChildItem | Measure-Object -Property Length -Sum بيرجّع…", ["عدد الملفات ومجموع أحجامها", "أسماء الملفات فقط", "أكبر ملف فقط", "بصمة الملفات"], 0, "Measure-Object بيحسب Count وSum وأي إحصائيات أخرى على الخاصية المحددة.")
  ];

  window.WINDOWS_CONTENT = { meta: meta, units: units, glossary: glossary, examExtra: examExtra };
})();
