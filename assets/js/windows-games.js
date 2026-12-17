/* ============================================================
   Windows Quest — Games
   Appended to the existing window.Games engine.
   ============================================================ */
(function () {
  "use strict";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* ----------------------------- rounds ----------------------------- */
  const BASICS = [
    {
      q: "أي أمر يعرض محتويات الفولدر الحالي في CMD؟",
      code: "dir",
      options: ["dir", "ls", "list", "show"], answer: 0,
      explain: "CMD بيستخدم dir، بينما ls اختصار لـ Get-ChildItem في PowerShell."
    },
    {
      q: "إزاي ترجع خطوة للخلف في المجلدات؟",
      code: "cd ..",
      options: ["cd ..", "cd \\", "cd -", "cd back"], answer: 0,
      explain: "cd .. للفولدر الأب، وcd \\ لجذر القرص الحالي."
    },
    {
      q: "إيه وظيفة الرمز | في سطر الأوامر؟",
      options: ["تمرير ناتج أمر كمدخل للأمر اللي بعده", "تكرار الأمر الأخير", "حذف الملفات المؤقتة", "إيقاف الأمر الحالي"], answer: 0,
      explain: "الأنبوب (Pipe) بيربط الأوامر ببعضها: ناتج الأول يدخل كمدخل للتاني."
    },
    {
      q: "أي رمز بيكتب ناتج الأمر في ملف ويمسح المحتوى القديم؟",
      code: "ipconfig > net.txt",
      options: [">", ">>", "<", "2>&1"], answer: 0,
      explain: "> بتكتب من الأول (تمسح القديم)، و>> بتضيف في آخر الملف."
    },
    {
      q: "إيه اللي يتميز بيه PowerShell عن CMD؟",
      options: ["أوامره بصيغة Verb-Noun وبيشتغل بالكائنات", "بيشتغل على لينكس بس", "مفيهوش أنابيب", "أوامره كلها اختصارات"], answer: 0,
      explain: "PowerShell شِل كائني بأوامر زي Get-Process و Stop-Service."
    },
    {
      q: "أي أمر في PowerShell بيعرض الملفات المخفية كمان؟",
      code: "Get-ChildItem -Force",
      options: ["Get-ChildItem -Force", "Get-ChildItem -All", "dir /hidden", "Get-Files -Hidden"], answer: 0,
      explain: "في PowerShell: -Force; وفي CMD: dir /a."
    },
    {
      q: "أي اختصار بيفتح نافذة Run في ويندوز؟",
      options: ["Win + R", "Ctrl + R", "Win + E", "Alt + R"], answer: 0,
      explain: "Win + R بتفتح Run؛ منها تكتب cmd أو powershell أو regedit."
    },
    {
      q: "في CMD، إزاي تطلب المساعدة لأمر taskkill؟",
      code: "taskkill /?",
      options: ["taskkill /?", "taskkill --help", "taskkill -h", "help taskkill /all"], answer: 0,
      explain: "في CMD معظم الأوامر بتقبل /? لعرض المساعدة، وفي PowerShell: Get-Help."
    },
    {
      q: "أي أمر في PowerShell يعرض أول 5 نتايج من قائمة؟",
      code: "Get-Process | Select-Object -First 5",
      options: ["Select-Object -First 5", "Get-First 5", "Top-Object 5", "Where-Object -First 5"], answer: 0,
      explain: "Select-Object -First 5 بتاخد أول 5 كائنات من الأنبوب."
    },
    {
      q: "أي وصف صحيح للأمر mkdir projects؟",
      options: ["ينشئ فولدر جديد اسمه projects", "ينتقل لفولدر projects", "يحذف فولدر projects", "يعرض محتويات projects"], answer: 0,
      explain: "mkdir (وفي PowerShell: New-Item -ItemType Directory) بيعمل فولدر جديد."
    },
    {
      q: "في PowerShell، إيه ناتج $env:USERPROFILE؟",
      options: ["مسار فولدر المستخدم الحالي", "اسم المستخدم فقط", "قائمة البرامج المثبتة", "إصدار الويندوز"], answer: 0,
      explain: "$env:USERPROFILE = C:\\Users\\YourName، ومقابلها في CMD: %USERPROFILE%."
    },
    {
      q: "الرمز && بين أمرين معناه…",
      options: ["شغّل الأمر التاني لو الأول نجح", "شغّل الاتنين بالتوازي", "أعد تشغيل الأول", "شغّل الأمر التاني دائمًا"], answer: 0,
      explain: "&& شرط نجاح الأمر الأول؛ ; بتشغّل التاني مهما كانت النتيجة."
    }
  ];

  const NETWORK = [
    {
      q: "عايز تعرف إعدادات الشبكة وعنوان الـ IP والبوابة. تكتب…",
      code: "ipconfig /all",
      options: ["ipconfig /all", "netstat -ano", "nslookup", "getmac"], answer: 0,
      explain: "ipconfig /all بيعرض كل تفاصيل كروت الشبكة بما فيها IP والـ Gateway والـ DNS."
    },
    {
      q: "مين حاجز البورت 5000؟ أي أمر يوريك الـ PID؟",
      code: "netstat -ano | findstr :5000",
      options: ["netstat -ano | findstr :5000", "ping localhost:5000", "ipconfig /port 5000", "tasklist /port 5000"], answer: 0,
      explain: "netstat -ano بيعرض البورتات مع PID، والفلترة بـ findstr بتجيب سطر البورت."
    },
    {
      q: "بعد معرفة الـ PID 12345، إزاي تقفل العملية قسريًا؟",
      code: "taskkill /PID 12345 /F",
      options: ["taskkill /PID 12345 /F", "kill 12345", "stop-process -id 12345 --kill", "del /pid 12345"], answer: 0,
      explain: "في CMD: taskkill /PID <id> /F، وفي PowerShell: Stop-Process -Id 12345 -Force."
    },
    {
      q: "أي أمر في ويندوز 10/11 هو curl الأصلي في PowerShell؟",
      code: "curl.exe -i https://example.com",
      options: ["curl.exe", "curl", "iwr.exe", "wget.exe"], answer: 0,
      explain: "في PowerShell 5.1 الأمر curl اختصار لـ Invoke-WebRequest، فاستخدم curl.exe للأصلي."
    },
    {
      q: "أي cmdlet بيختبر هل البورت 443 مفتوح على سيرفر؟",
      code: "Test-NetConnection google.com -Port 443",
      options: ["Test-NetConnection google.com -Port 443", "Test-Connection google.com -Port 443", "ping google.com:443", "nslookup google.com 443"], answer: 0,
      explain: "Test-NetConnection مع -Port بتعمل اختبار اتصال TCP حقيقي على البورت."
    },
    {
      q: "مواقع مش بتفتح رغم أن ping 8.8.8.8 شغال. أول حل تجربه؟",
      code: "ipconfig /flushdns",
      options: ["ipconfig /flushdns", "taskkill /IM chrome.exe /F", "chkdsk C: /f", "format C:"], answer: 0,
      explain: "لو الـ IP شغال والدومينات مش بتفتح، غالبًا مشكلة DNS وكاش الـ DNS بيتمسح بـ flushdns."
    },
    {
      q: "أي cmdlet بيرسل طلب HTTP ويرجّع كائن JSON جاهز للاستخدام؟",
      code: "$user = Invoke-RestMethod https://api.github.com/users/octocat",
      options: ["Invoke-RestMethod", "Invoke-WebRequest فقط", "Get-Content -Uri", "Start-HTTP"], answer: 0,
      explain: "Invoke-RestMethod (irm) بتحوّل JSON تلقائيًا لكائن PowerShell."
    },
    {
      q: "أي أمر بيوريك كل الراوترات (Hops) اللي الحزم بتعدي عليها؟",
      code: "tracert google.com",
      options: ["tracert google.com", "ping -t google.com", "nslookup google.com", "route print"], answer: 0,
      explain: "tracert بيتتبع المسار خطوة بخطوة، وping -t بينج مستمر."
    },
    {
      q: "أي أمر في PowerShell بيفتح قاعدة فايروول للسماح بالبورت 8080؟",
      code: "New-NetFirewallRule -DisplayName \"Allow 8080\" -Direction Inbound -Protocol TCP -LocalPort 8080 -Action Allow",
      options: ["New-NetFirewallRule ... -LocalPort 8080 -Action Allow", "Set-FirewallPort 8080 -Open", "Enable-Firewall -Port 8080", "netsh wlan allow 8080"], answer: 0,
      explain: "New-NetFirewallRule بتنشئ قاعدة Inbound بسماح على TCP/8080 (محتاجة Admin)."
    },
    {
      q: "فين ملف hosts في ويندوز؟",
      options: ["C:\\Windows\\System32\\drivers\\etc\\hosts", "C:\\Windows\\hosts.txt", "C:\\Users\\Public\\hosts", "C:\\Program Files\\hosts"], answer: 0,
      explain: "المسار الثابت: C:\\Windows\\System32\\drivers\\etc\\hosts."
    },
    {
      q: "خطأ ERR_CONNECTION_REFUSED معناه…",
      options: ["مفيش خدمة شغالة على البورت المستهدف", "السيرفر رجّع 500", "الملف مش موجود", "كلمة السر غلط"], answer: 0,
      explain: "رفض الاتصال معناه إن مفيش حد بيسمع على البورت ده أصلًا."
    },
    {
      q: "بورت SSH وRDP على الترتيب…",
      options: ["22 و3389", "3389 و22", "80 و443", "445 و22"], answer: 0,
      explain: "SSH = 22، RDP = 3389، SMB = 445، HTTP/HTTPS = 80/443."
    }
  ];

  const DEV = [
    {
      q: "إيه الأمر اللي يعرض حالة خدمة SQL Server الافتراضية؟",
      code: "Get-Service -Name \"MSSQLSERVER\"",
      options: ["Get-Service -Name \"MSSQLSERVER\"", "Get-Process MSSQLSERVER", "sqlcmd --status", "sc show sql"], answer: 0,
      explain: "Get-Service -Name \"MSSQLSERVER\" بترجّع Status (Running/Stopped) و StartType."
    },
    {
      q: "أي أمر winget بيثبت ‎.NET SDK 8؟",
      code: "winget install --id Microsoft.DotNet.SDK.8 -e",
      options: ["winget install --id Microsoft.DotNet.SDK.8 -e", "winget get dotnet-sdk 8", "winget add Microsoft.DotNet.SDK.8", "winget install dotnet8"], answer: 0,
      explain: "winget install --id <PackageId> -e بيثبت الحزمة بمعرفها بالظبط."
    },
    {
      q: "أي أمر ينشئ مشروع .NET Web API جديد اسمه MyApi؟",
      code: "dotnet new webapi -n MyApi",
      options: ["dotnet new webapi -n MyApi", "dotnet create webapi MyApi", "dotnet new api --name MyApi", "new-dotnet webapi MyApi"], answer: 0,
      explain: "dotnet new webapi -n <Name> هي الصيغة الصحيحة."
    },
    {
      q: "أي أمر يشغّل كل خدمات Docker Compose في الخلفية؟",
      code: "docker compose up -d",
      options: ["docker compose up -d", "docker compose start --all", "docker run compose up", "compose start -d"], answer: 0,
      explain: "up -d (detached) بيشغّل الحاويات في الخلفية."
    },
    {
      q: "أي أمر npm بيثبت الحزم بدقة حسب package-lock.json؟",
      code: "npm ci",
      options: ["npm ci", "npm install --loose", "npm lock", "npm get"], answer: 0,
      explain: "npm ci بيعمل Clean Install مطابق للـ lockfile — المناسب للـ CI/CD."
    },
    {
      q: "أي أمر git بيعرض آخر 5 كوميتات بسطر لكل واحد؟",
      code: "git log --oneline -5",
      options: ["git log --oneline -5", "git show -5", "git last 5", "git history --short"], answer: 0,
      explain: "git log --oneline -5 بيعرض آخر 5 كوميتات بشكل مختصر."
    },
    {
      q: "ظهر «running scripts is disabled on this system» لما شغّلت ملف .ps1. الحل…",
      code: "Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser",
      options: ["Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser", "حذف ملف السكريبت", "إعادة تثبيت PowerShell", "format C:"], answer: 0,
      explain: "RemoteSigned لمستخدمك الحالي تسمح بتشغيل سكريبتاتك المحلية وبتطلب توقيع اللي جاي من النت."
    },
    {
      q: "أي أمر في PowerShell بيعرض أعلى 5 عمليات استهلاكًا للمعالج؟",
      code: "Get-Process | Sort-Object CPU -Descending | Select-Object -First 5 Name, CPU, Id",
      options: ["Sort-Object CPU -Descending ثم Select-Object -First 5", "Get-Process -Top 5 CPU", "tasklist | top 5", "Select-Process -Max 5"], answer: 0,
      explain: "بنرتب الكائنات تنازليًا على CPU ونختار أول 5."
    },
    {
      q: "أي أمر يمسح فولدر old-folder بكل محتوياته في CMD؟",
      code: "rmdir /s /q old-folder",
      options: ["rmdir /s /q old-folder", "del old-folder", "rmdir old-folder", "erase old-folder /all"], answer: 0,
      explain: "/s بيشمل الفولدرات الفرعية و/q بيلغي سؤال التأكيد."
    },
    {
      q: "أي أمر ينسخ فولدر مشروع كامل لنسخة احتياطية مرآة (Mirror)؟",
      code: "robocopy C:\\Projects\\app D:\\Backup\\app /MIR",
      options: ["robocopy C:\\Projects\\app D:\\Backup\\app /MIR", "copy C:\\Projects\\app D:\\Backup\\app", "xcopy /mirror", "move C:\\Projects\\app D:\\Backup\\app"], answer: 0,
      explain: "robocopy مع /MIR بيعمل مرآة كاملة (بنسخ الجديد ويمسح أي حاجة مش موجودة في المصدر من الهدف)."
    },
    {
      q: "أي أمر يفحص ويصلح ملفات النظام المحمية في ويندوز؟",
      code: "sfc /scannow",
      options: ["sfc /scannow", "chkdsk /scan", "dism /online /scan", "systeminfo /fix"], answer: 0,
      explain: "sfc /scannow (System File Checker) محتاج Admin؛ ولو فشل استخدم DISM /Online /Cleanup-Image /RestoreHealth."
    },
    {
      q: "أي أمر يخفي ملف secret.txt في CMD؟",
      code: "attrib +h secret.txt",
      options: ["attrib +h secret.txt", "type secret.txt", "del secret.txt /a", "copy secret.txt /hidden"], answer: 0,
      explain: "attrib +h بيضيف صفة Hidden، وattrib -h بيشيلها."
    }
  ];

  /* ----------------------------- engine ----------------------------- */
  function introHTML(def, best) {
    return '<div class="game-top"><div class="gt-title"><span class="g-ico">' + def.ico + '</span><div><h1>' + def.title + '</h1><p>' + def.tag + '</p></div></div>' +
      '<div class="game-score-row"><div class="score-box"><b>0</b><span>النقاط</span></div>' +
      '<div class="score-box best"><b>' + (best || 0) + '</b><span>الأفضل</span></div>' +
      '<div class="score-box streak"><b>0</b><span>متتالية</span></div></div></div>' +
      '<div class="game-panel"><div class="game-intro">' +
        '<span class="gi-ico">' + def.ico + '</span><h2>' + def.title + '</h2><p>' + def.desc + '</p>' +
        '<div class="rules">' + def.rules.map(function (r) { return '<div class="rule"><span>✔</span><span>' + r + '</span></div>'; }).join("") + '</div>' +
        '<button class="btn primary" data-start>ابدأ اللعب ←</button>' +
      '</div></div>';
  }

  function topHTML(def, best, score, streak) {
    return '<div class="game-top"><div class="gt-title"><span class="g-ico">' + def.ico + '</span><div><h1>' + def.title + '</h1><p>' + def.tag + '</p></div></div>' +
      '<div class="game-score-row"><div class="score-box"><b id="g-score">' + score + '</b><span>النقاط</span></div>' +
      '<div class="score-box best"><b>' + (best || 0) + '</b><span>الأفضل</span></div>' +
      '<div class="score-box streak"><b id="g-streak">' + streak + '</b><span>متتالية</span></div></div></div>';
  }

  function endHTML(def, score, best, xp, msg) {
    return '<div class="game-panel"><div class="game-end">' +
      (xp > 0 ? '<div class="xp-gain">⚡ +' + xp + ' XP</div>' : "") +
      '<div class="ge-score">' + score + '</div>' +
      '<h2>' + (score >= best ? "رقم قياسي جديد! 🏆" : "خلصت اللعبة! 🎉") + '</h2>' +
      '<p>' + msg + '</p>' +
      '<div class="game-actions" style="justify-content:center">' +
        '<button class="btn primary" data-again>العب تاني</button>' +
        '<a class="btn ghost" href="#/games">كل الألعاب</a>' +
      '</div></div></div>';
  }

  function mountChoice(def, root, api, ROUNDS, label, ico) {
    const wrap = document.createElement("div");
    wrap.className = "game-shell fade-in";
    root.appendChild(wrap);
    let score = 0, streak = 0, round = 0, best = api.best(def.id);

    function start() {
      score = 0; streak = 0; round = 0; best = api.best(def.id);
      draw();
    }

    function draw() {
      if (round >= ROUNDS.length) return finish();
      const raw = ROUNDS[round];
      const mixed = shuffle(raw.options.map(function (o, i) {
        return { label: o, correct: i === raw.answer };
      }));
      let answered = false;

      wrap.innerHTML = topHTML(def, best, score, streak) +
        '<div class="game-panel">' +
          '<div class="scenario-card"><div class="sc-tag">' + ico + " " + label + ' · ' + (round + 1) + "/" + ROUNDS.length + '</div>' +
            "<h3>" + esc(raw.q) + "</h3></div>" +
          (raw.code ? '<pre class="php-game-code">' + esc(raw.code) + "</pre>" : "") +
          '<div class="choice-grid">' + mixed.map(function (o, i) {
            return '<button class="choice-btn" data-i="' + i + '">' + esc(o.label) + "</button>";
          }).join("") + '</div>' +
          '<div id="g-fb"></div>' +
        '</div>';

      wrap.querySelectorAll(".choice-btn").forEach(function (btn, i) {
        btn.addEventListener("click", function () {
          if (answered) return;
          answered = true;
          const opt = mixed[i];
          wrap.querySelectorAll(".choice-btn").forEach(function (b, j) {
            b.disabled = true;
            if (mixed[j].correct) b.classList.add("correct");
            else if (j === i) b.classList.add("wrong");
          });
          if (opt.correct) { score += 10; streak += 1; }
          else { streak = 0; }
          const sc = wrap.querySelector("#g-score"); if (sc) sc.textContent = score;
          const st = wrap.querySelector("#g-streak"); if (st) st.textContent = streak;
          wrap.querySelector("#g-fb").innerHTML = '<div class="game-feedback ' + (opt.correct ? "" : "bad") + '">' +
            (opt.correct ? '<b>صح ✔ +10</b> ' : '<b>مش صح ✘</b> ') + esc(raw.explain) + "</div>" +
            '<div class="game-actions"><button class="btn primary" id="g-next">' +
              (round === ROUNDS.length - 1 ? "شوف النتيجة" : "التالي ←") + "</button></div>";
          wrap.querySelector("#g-next").addEventListener("click", function () { round++; draw(); });
        });
      });
    }

    function finish() {
      const res = api.submit(def.id, score);
      best = res.best;
      const msg = score === ROUNDS.length * 10
        ? "إجابات كاملة! ممتاز — أنت فاهم الأوامر كويس."
        : "كل جولة بتثبت الأمر أكتر. راجع الشرح وجرّب تاني.";
      wrap.innerHTML = endHTML(def, score, res.best, res.xp, msg);
      const again = wrap.querySelector("[data-again]");
      if (again) again.addEventListener("click", start);
    }

    wrap.innerHTML = introHTML(def, best);
    const startBtn = wrap.querySelector("[data-start]");
    if (startBtn) startBtn.addEventListener("click", start);
  }

  const WINDOWS_GAMES = [
    {
      id: "win-basics", subject: "win", ico: "💻", title: "أساسيات التيرمينال",
      tag: "CMD وPowerShell، تنقل، أنابيب، واختصارات", color: "#0ea5e9",
      desc: "أسئلة سريعة على أساسيات سطر الأوامر في ويندوز: dir وcd والأنابيب وإعادة التوجيه والفرق بين CMD وPowerShell.",
      rules: ["12 سؤال اختيار من متعدد.", "الإجابة الصح = 10 نقاط.", "السلسلة بتزيد مع كل إجابة صح متتالية.", "بعد كل سؤال هتشوف الشرح."],
      _rounds: BASICS, _label: "أساسيات التيرمينال", _ico: "💻"
    },
    {
      id: "win-network", subject: "win", ico: "🌐", title: "الشبكة والبورتات",
      tag: "ipconfig، netstat، curl، واختبار APIs", color: "#8b5cf6",
      desc: "اختبر معرفتك بأوامر الشبكة: تشخيص الاتصال، اكتشاف البورت المشغول، اختبار الـ APIs بـ curl وPowerShell، وقواعد جدار الحماية.",
      rules: ["12 جولة.", "اقرأ السؤال أو الكود وحدد الإجابة الصح.", "الإجابة الصح = 10 نقاط.", "الشرح بيوضح سبب الإجابة."],
      _rounds: NETWORK, _label: "الشبكة والبورتات", _ico: "🌐"
    },
    {
      id: "win-dev", subject: "win", ico: "🧰", title: "أوامر المطورين",
      tag: "خدمات، عمليات، winget، و.NET وDocker", color: "#14b8a6",
      desc: "من إدارة الخدمات والعمليات لحد winget وdotnet وDocker وrobocopy وsfc: لعبة بتثبت أهم أوامر المطور اليومية.",
      rules: ["12 جولة.", "ركز في الأمر المطلوب في السؤال.", "الإجابة الصح = 10 نقاط.", "بعد كل جولة هتشوف التصحيح."],
      _rounds: DEV, _label: "أوامر المطورين", _ico: "🧰"
    }
  ];

  const base = window.Games;
  if (!base || !Array.isArray(base.list)) return;
  base.list.push.apply(base.list, WINDOWS_GAMES);
  const originalMount = base.mount;
  base.mount = function (id, root, api) {
    const def = WINDOWS_GAMES.find(function (g) { return g.id === id; });
    if (def) return mountChoice(def, root, api, def._rounds, def._label, def._ico);
    return originalMount(id, root, api);
  };
})();
