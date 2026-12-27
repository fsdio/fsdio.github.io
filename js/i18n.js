const I18N = {
  en: {
    nav: { home: "Home", roadmap: "Roadmap", projects: "Projects", learning: "Learning Log", about: "About" },
    lang: { en: "English", id: "Indonesian", switch: "Change language" },
    status: { completed: "Completed", inProgress: "In Progress", planned: "Planned" },

    hero: {
      prompt: "C:\\> whoami",
      properties: {
        title: "System Properties",
        user: "User",
        role: "Role",
        focus: "Focus",
        mission: "Mission",
        progress: "Progress",
        since: "Started",
        status: "Status",
        online: "Online — learning in public"
      },
      buttons: { roadmap: "Open Roadmap", projects: "Projects", github: "GitHub" }
    },
    marquee: {
      welcome: "Welcome to my homepage!",
      bestViewed: "Best viewed with any browser",
      guestbook: "Sign the guestbook",
      plainHtml: "Hand-coded with plain HTML, CSS and JavaScript",
      y2k: "Y2K compliant"
    },
    mission: { title: "Current Mission", progressLabel: "Mission progress", started: "Started", hint: "Honest progress only." },
    tech: { title: "Technology Focus", hint: "Tools I actually use" },
    recent: { title: "Recently Learned", viewLog: "View learning log", empty: "No entries yet." },
    featured: { title: "Featured Projects", github: "GitHub", detail: "Details", viewAll: "View all projects", empty: "Nothing here yet." },

    roadmap: {
      title: "Learning Roadmap",
      subtitle: "My learning journey organized by technology. Nothing is marked complete until it is actually done.",
      springBoot: "Spring Boot",
      svelte: "Svelte",
      summaryTitle: "Progress Summary",
      total: "Topics",
      completed: "Completed",
      inProgress: "In progress",
      planned: "Planned",
      percent: "complete",
      note: "Statuses are updated by hand when a topic has real, working code behind it.",
      categoryProgress: "{done}/{total} done"
    },

    project: {
      title: "Projects",
      subtitle: "Real implementations from my learning journey — nothing here is a mockup.",
      technologies: "Technologies",
      concepts: "Concepts",
      openRepo: "Open repository",
      groups: { main: "Main Projects", personal: "Personal Repositories", openSource: "Open Source Contributions" },
      contributionType: "Contribution type",
      notable: "Notable contributions",
      empty: "No projects listed yet."
    },

    learning: {
      title: "Learning Log",
      subtitle: "A chronological engineering journal. Dated, honest, incremental.",
      empty: "The log is empty. First entry coming soon.",
      count: "{count} entries",
      countOne: "1 entry",
      tags: "Tags"
    },

    about: {
      title: "About",
      intro: "I'm {name}, a {role} focused on building and understanding enterprise backend systems.",
      experience: "Experience / Focus",
      exploring: "Currently Exploring",
      philosophy: "Philosophy",
      contact: "Contact",
      statsTitle: "This Site",
      stats: { projects: "Projects", repos: "Personal repos", contributions: "Contributions", topics: "Roadmap topics", logEntries: "Log entries" },
      viewProjects: "View projects",
      github: "GitHub",
      linkedin: "LinkedIn",
      propertiesTitle: "Profile"
    },

    footer: {
      copyright: "Rahmat Sunjani",
      madeWith: "Hand-coded with plain HTML, CSS and JavaScript.",
      visitors: "You are visitor",
      signGuestbook: "Sign the guestbook",
      source: "Source code",
      lastUpdated: "Last updated {date}",
      underConstruction: "Under construction — always.",
      bestViewed: "Best viewed with any browser",
      badges: { plainHtml: "PLAIN HTML", noFrameworks: "NO FRAMEWORKS", githubPages: "GITHUB PAGES" }
    },

    os: {
      brand: "fsdioOS",
      edition: "98",
      start: "Start",
      startMenu: "Start menu",
      programs: "Programs",
      documents: "Documents",
      settings: "Settings",
      shutdownLabel: "Shut Down…",
      language: "Language",
      languageValue: "Language: {lang}",
      themeValue: "Theme: {theme}",
      crtValue: "CRT Effect: {state}",
      on: "On",
      off: "Off",
      guestbookLabel: "Guestbook",
      readme: "README.txt",
      help: "Help",
      themes: { win98: "Windows 98", mac: "Mac OS Classic", y2k: "Y2K Chrome" },

      status: { ready: "Ready" },

      taskbar: {
        showDesktop: "Show desktop",
        tray: "System tray",
        visitors: "Visitors",
        clock: "System clock",
        window: "Window",
        minimize: "Minimize window",
        maximize: "Maximize window",
        restore: "Restore window",
        close: "Close window"
      },

      menu: {
        file: "File",
        edit: "Edit",
        view: "View",
        go: "Go",
        help: "Help",
        newWindow: "New Window",
        closeWindow: "Close Window",
        exit: "Exit fsdioOS…",
        copyLink: "Copy Page Address",
        reload: "Reload Page",
        theme: "Theme",
        language: "Language",
        crt: "CRT Effect",
        aboutOs: "About fsdioOS…",
        shortcuts: "Keyboard Shortcuts…",
        guestbook: "Guestbook…",
        source: "Source Code",
        home: "Home",
        roadmap: "Roadmap",
        projects: "Projects",
        learning: "Learning Log",
        about: "About"
      },

      desktop: {
        icons: "Desktop icons",
        hint: "Click an icon to open it.",
        closed: "Window closed",
        closedText: "The {page} window is closed. Reopen it from the desktop or the Start menu.",
        reopen: "Reopen window",
        goHome: "Go to Home",
        watermark: "fsdioOS 98 — build {build}"
      },

      boot: {
        starting: "Starting fsdioOS…",
        hint: "Press any key or tap to continue",
        memory: "Memory test: 65,536 KB OK",
        devices: "Detecting devices: HTML, CSS, JavaScript",
        loading: "Loading desktop…"
      },

      files: {
        home: "C:\\fsdio\\index.html",
        roadmap: "C:\\fsdio\\roadmap.html",
        projects: "C:\\fsdio\\projects.html",
        learning: "C:\\fsdio\\learning.html",
        about: "C:\\fsdio\\about.html"
      },

      dialog: { ok: "OK", close: "Close", cancel: "Cancel" },

      about: {
        title: "About fsdioOS",
        intro: "A hand-built, framework-free portfolio dressed as an operating system from 1998.",
        systemInfo: "System information",
        os: "System",
        version: "Version",
        build: "Build",
        display: "Display",
        theme: "Theme",
        processor: "Processor",
        memory: "Memory",
        storage: "Storage",
        processorValue: "Human curiosity, 1 core",
        memoryValue: "65,536 KB — plenty",
        storageValue: "Static files, no database",
        credits: "Credits",
        fontCredit: "Pixel font: MS Sans Serif by “lou” (Fontstruct, CC BY-SA 3.0).",
        uiCredit: "Interface patterns inspired by 98.css by Jordan Scales (MIT).",
        iconCredit: "Every icon on this desktop is hand-drawn SVG — no image files.",
        links: "Links",
        source: "Source code",
        site: "Website",
        close: "Close"
      },

      shortcuts: {
        title: "Keyboard Shortcuts",
        intro: "A few shortcuts for getting around this desktop.",
        pages: "Jump to pages 1–5",
        language: "Switch language",
        theme: "Cycle theme",
        help: "Open this dialog",
        minimize: "Minimize window",
        close: "Close window",
        closeDialog: "Close dialog or menu",
        note: "Shortcuts pause while you are typing in a field."
      },

      guestbook: {
        label: "Guestbook",
        title: "Guestbook",
        intro: "Leave a note for future visitors. Entries are saved in this browser only — there is no server.",
        name: "Name",
        namePlaceholder: "Your name or alias",
        message: "Message",
        messagePlaceholder: "Say hello…",
        submit: "Sign guestbook",
        empty: "No entries yet. Be the first to sign!",
        note: "Saved in this browser only. Max {max} characters.",
        saved: "Thanks! Your entry has been added.",
        errorName: "Please enter a name.",
        errorMessage: "Please write a message.",
        count: "{count} entries",
        countOne: "1 entry",
        anonymous: "Anonymous visitor",
        close: "Close"
      },

      shutdown: {
        title: "Shut Down fsdioOS",
        safe: "It is now safe to turn off your computer.",
        hint: "Or, more practically, restart the desktop.",
        restart: "Restart",
        back: "Back to desktop"
      },

      toast: {
        copied: "Page address copied to the clipboard.",
        theme: "Theme changed to {theme}.",
        language: "Language changed to {lang}.",
        crt: "CRT effect turned {state}.",
        guestbook: "Guestbook entry saved.",
        error: "That did not work. Try again."
      },

      a11y: {
        skip: "Skip to desktop content",
        desktopIcons: "Desktop icons",
        taskbar: "Taskbar",
        tray: "System tray",
        window: "Application window",
        menubar: "Application menu",
        startMenu: "Start menu",
        counter: "Visitor counter"
      }
    }
  },

  id: {
    nav: { home: "Beranda", roadmap: "Roadmap", projects: "Proyek", learning: "Catatan Belajar", about: "Tentang" },
    lang: { en: "English", id: "Indonesia", switch: "Ganti bahasa" },
    status: { completed: "Selesai", inProgress: "Sedang Berjalan", planned: "Direncanakan" },

    hero: {
      prompt: "C:\\> siapa saya",
      properties: {
        title: "Properti Sistem",
        user: "Pengguna",
        role: "Peran",
        focus: "Fokus",
        mission: "Misi",
        progress: "Progres",
        since: "Mulai",
        status: "Status",
        online: "Daring — belajar terbuka"
      },
      buttons: { roadmap: "Buka Roadmap", projects: "Proyek", github: "GitHub" }
    },
    marquee: {
      welcome: "Selamat datang di halaman saya!",
      bestViewed: "Terbaik dilihat dengan browser apa pun",
      guestbook: "Isi buku tamu",
      plainHtml: "Ditulis tangan dengan HTML, CSS, dan JavaScript murni",
      y2k: "Siap Y2K"
    },
    mission: { title: "Misi Saat Ini", progressLabel: "Progres misi", started: "Mulai", hint: "Hanya progres yang jujur." },
    tech: { title: "Fokus Teknologi", hint: "Alat yang benar-benar saya pakai" },
    recent: { title: "Baru Dipelajari", viewLog: "Lihat catatan belajar", empty: "Belum ada catatan." },
    featured: { title: "Proyek Unggulan", github: "GitHub", detail: "Detail", viewAll: "Lihat semua proyek", empty: "Belum ada proyek." },

    roadmap: {
      title: "Roadmap Belajar",
      subtitle: "Perjalanan belajar saya yang diorganisir berdasarkan teknologi. Tidak ada yang ditandai selesai sebelum benar-benar selesai.",
      springBoot: "Spring Boot",
      svelte: "Svelte",
      summaryTitle: "Ringkasan Progres",
      total: "Topik",
      completed: "Selesai",
      inProgress: "Sedang berjalan",
      planned: "Direncanakan",
      percent: "selesai",
      note: "Status diperbarui manual setelah sebuah topik punya kode nyata yang berjalan.",
      categoryProgress: "{done}/{total} selesai"
    },

    project: {
      title: "Proyek",
      subtitle: "Implementasi nyata dari perjalanan belajar saya — tidak ada yang hanya mockup.",
      technologies: "Teknologi",
      concepts: "Konsep",
      openRepo: "Buka repositori",
      groups: { main: "Proyek Utama", personal: "Repositori Pribadi", openSource: "Kontribusi Open Source" },
      contributionType: "Jenis kontribusi",
      notable: "Kontribusi penting",
      empty: "Belum ada proyek."
    },

    learning: {
      title: "Catatan Belajar",
      subtitle: "Jurnal rekayasa kronologis. Bertanggal, jujur, bertahap.",
      empty: "Catatan masih kosong. Entri pertama segera hadir.",
      count: "{count} entri",
      countOne: "1 entri",
      tags: "Tag"
    },

    about: {
      title: "Tentang",
      intro: "Saya {name}, seorang {role} yang fokus membangun dan memahami sistem backend enterprise.",
      experience: "Pengalaman / Fokus",
      exploring: "Sedang Dieksplorasi",
      philosophy: "Filosofi",
      contact: "Kontak",
      statsTitle: "Situs Ini",
      stats: { projects: "Proyek", repos: "Repo pribadi", contributions: "Kontribusi", topics: "Topik roadmap", logEntries: "Entri catatan" },
      viewProjects: "Lihat proyek",
      github: "GitHub",
      linkedin: "LinkedIn",
      propertiesTitle: "Profil"
    },

    footer: {
      copyright: "Rahmat Sunjani",
      madeWith: "Ditulis tangan dengan HTML, CSS, dan JavaScript murni.",
      visitors: "Anda pengunjung ke",
      signGuestbook: "Isi buku tamu",
      source: "Kode sumber",
      lastUpdated: "Terakhir diperbarui {date}",
      underConstruction: "Sedang dibangun — selalu.",
      bestViewed: "Terbaik dilihat dengan browser apa pun",
      badges: { plainHtml: "HTML MURNI", noFrameworks: "TANPA FRAMEWORK", githubPages: "GITHUB PAGES" }
    },

    os: {
      brand: "fsdioOS",
      edition: "98",
      start: "Mulai",
      startMenu: "Menu Mulai",
      programs: "Program",
      documents: "Dokumen",
      settings: "Pengaturan",
      shutdownLabel: "Matikan…",
      language: "Bahasa",
      languageValue: "Bahasa: {lang}",
      themeValue: "Tema: {theme}",
      crtValue: "Efek CRT: {state}",
      on: "Aktif",
      off: "Mati",
      guestbookLabel: "Buku Tamu",
      readme: "README.txt",
      help: "Bantuan",
      themes: { win98: "Windows 98", mac: "Mac OS Klasik", y2k: "Y2K Chrome" },

      status: { ready: "Siap" },

      taskbar: {
        showDesktop: "Tampilkan desktop",
        tray: "Baki sistem",
        visitors: "Pengunjung",
        clock: "Jam sistem",
        window: "Jendela",
        minimize: "Perkecil jendela",
        maximize: "Perbesar jendela",
        restore: "Kembalikan jendela",
        close: "Tutup jendela"
      },

      menu: {
        file: "Berkas",
        edit: "Edit",
        view: "Tampilan",
        go: "Buka",
        help: "Bantuan",
        newWindow: "Jendela Baru",
        closeWindow: "Tutup Jendela",
        exit: "Keluar dari fsdioOS…",
        copyLink: "Salin Alamat Halaman",
        reload: "Muat Ulang Halaman",
        theme: "Tema",
        language: "Bahasa",
        crt: "Efek CRT",
        aboutOs: "Tentang fsdioOS…",
        shortcuts: "Pintasan Papan Tombol…",
        guestbook: "Buku Tamu…",
        source: "Kode Sumber",
        home: "Beranda",
        roadmap: "Roadmap",
        projects: "Proyek",
        learning: "Catatan Belajar",
        about: "Tentang"
      },

      desktop: {
        icons: "Ikon desktop",
        hint: "Klik ikon untuk membukanya.",
        closed: "Jendela ditutup",
        closedText: "Jendela {page} telah ditutup. Buka kembali dari desktop atau menu Mulai.",
        reopen: "Buka kembali jendela",
        goHome: "Ke Beranda",
        watermark: "fsdioOS 98 — build {build}"
      },

      boot: {
        starting: "Memulai fsdioOS…",
        hint: "Tekan tombol apa saja atau ketuk untuk melanjutkan",
        memory: "Uji memori: 65.536 KB OK",
        devices: "Mendeteksi perangkat: HTML, CSS, JavaScript",
        loading: "Memuat desktop…"
      },

      files: {
        home: "C:\\fsdio\\index.html",
        roadmap: "C:\\fsdio\\roadmap.html",
        projects: "C:\\fsdio\\projects.html",
        learning: "C:\\fsdio\\learning.html",
        about: "C:\\fsdio\\about.html"
      },

      dialog: { ok: "OK", close: "Tutup", cancel: "Batal" },

      about: {
        title: "Tentang fsdioOS",
        intro: "Portofolio buatan tangan tanpa framework, didandani seperti sistem operasi tahun 1998.",
        systemInfo: "Informasi sistem",
        os: "Sistem",
        version: "Versi",
        build: "Build",
        display: "Layar",
        theme: "Tema",
        processor: "Prosesor",
        memory: "Memori",
        storage: "Penyimpanan",
        processorValue: "Rasa ingin tahu, 1 inti",
        memoryValue: "65.536 KB — cukup",
        storageValue: "Berkas statis, tanpa basis data",
        credits: "Kredit",
        fontCredit: "Fonta piksel: MS Sans Serif oleh “lou” (Fontstruct, CC BY-SA 3.0).",
        uiCredit: "Pola antarmuka terinspirasi oleh 98.css karya Jordan Scales (MIT).",
        iconCredit: "Semua ikon di desktop ini digambar tangan sebagai SVG — tanpa berkas gambar.",
        links: "Tautan",
        source: "Kode sumber",
        site: "Situs web",
        close: "Tutup"
      },

      shortcuts: {
        title: "Pintasan Papan Tombol",
        intro: "Beberapa pintasan untuk menjelajahi desktop ini.",
        pages: "Lompat ke halaman 1–5",
        language: "Ganti bahasa",
        theme: "Ganti tema",
        help: "Buka dialog ini",
        minimize: "Perkecil jendela",
        close: "Tutup jendela",
        closeDialog: "Tutup dialog atau menu",
        note: "Pintasan nonaktif saat Anda mengetik di kolom isian."
      },

      guestbook: {
        label: "Buku Tamu",
        title: "Buku Tamu",
        intro: "Tinggalkan pesan untuk pengunjung berikutnya. Entri hanya disimpan di browser ini — tidak ada server.",
        name: "Nama",
        namePlaceholder: "Nama atau alias Anda",
        message: "Pesan",
        messagePlaceholder: "Sapa dulu…",
        submit: "Tanda tangan",
        empty: "Belum ada entri. Jadilah yang pertama!",
        note: "Hanya tersimpan di browser ini. Maksimal {max} karakter.",
        saved: "Terima kasih! Entri Anda sudah ditambahkan.",
        errorName: "Silakan isi nama.",
        errorMessage: "Silakan tulis pesan.",
        count: "{count} entri",
        countOne: "1 entri",
        anonymous: "Pengunjung anonim",
        close: "Tutup"
      },

      shutdown: {
        title: "Matikan fsdioOS",
        safe: "Sekarang aman untuk mematikan komputer Anda.",
        hint: "Atau, lebih praktis, mulai ulang desktopnya.",
        restart: "Mulai ulang",
        back: "Kembali ke desktop"
      },

      toast: {
        copied: "Alamat halaman disalin ke papan klip.",
        theme: "Tema diubah ke {theme}.",
        language: "Bahasa diubah ke {lang}.",
        crt: "Efek CRT {state}.",
        guestbook: "Entri buku tamu tersimpan.",
        error: "Gagal. Coba lagi."
      },

      a11y: {
        skip: "Lompat ke konten desktop",
        desktopIcons: "Ikon desktop",
        taskbar: "Taskbar",
        tray: "Baki sistem",
        window: "Jendela aplikasi",
        menubar: "Menu aplikasi",
        startMenu: "Menu Mulai",
        counter: "Penghitung pengunjung"
      }
    }
  }
};

export default I18N;
