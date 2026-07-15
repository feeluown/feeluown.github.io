(() => {
  const translations = {
    "zh-CN": {
      documentTitle: "FeelUOwn — 开源音乐播放器", metaDescription: "FeelUOwn：从桌面到移动端的开源音乐播放器。", heroEyebrow: "开源音乐播放器", heroTitle: "让音乐，随你而行。", heroDescription: "FeelUOwn 连接桌面与移动端，带来开放、可定制的音乐体验。", heroPrimary: "探索项目", heroSecondary: "查看安装方式", projectsEyebrow: "一个生态，两种体验", projectsTitle: "选择你的播放器", desktopLabel: "桌面端", desktopDescription: "稳定、易用且高度可定制的 Python 音乐播放器，支持插件、桌面歌词与丰富的播放能力。", desktopFeatureOne: "跨平台桌面体验", desktopFeatureTwo: "可扩展的音乐服务插件", desktopFeatureThree: "自由配置与自动化控制", mobileLabel: "移动端", mobileDescription: "基于 FeelUOwn 生态的 Kotlin Multiplatform 音乐播放器；Android 已可用，iOS 仍处于实验阶段。", mobileFeatureOne: "跨服务搜索与播放队列", mobileFeatureTwo: "歌词、下载与本地音乐", mobileFeatureThree: "为移动场景重新设计", projectLink: "项目主页", releaseLink: "查看 Releases", installEyebrow: "从你的系统开始", installTitle: "安装桌面端 FeelUOwn", installDescription: "为普通用户准备的快捷入口。优先选择适合你系统的预编译版本。", windowsTitle: "下载预编译版本", windowsDescription: "从 GitHub Releases 获取适用于 Windows 的最新打包版本。", goToReleases: "前往 Releases", macTitle: "预编译包优先", macDescription: "也可使用 Homebrew 安装；需要时可复制下面的命令。", archTitle: "使用系统包管理器", archDescription: "通过 AUR 安装稳定版；按需再添加音乐服务扩展。", otherLinuxPlatform: "其他 Linux", linuxTitle: "查看发行版指引", linuxDescription: "Gentoo、NixOS、Debian、openSUSE 等发行版请参考官方文档。", openDocs: "打开文档", mobileDownloadEyebrow: "随身听见更多", mobileDownloadTitle: "下载 FuoEvolve", mobileDownloadDescription: "Android 稳定版适合日常使用；Canary 来自最新的 master 构建，适合尝鲜与测试。", stableDownload: "下载稳定版", canaryDownload: "获取 Canary", footerText: "自由聆听，自由创造。", githubOrganization: "GitHub 组织 ↗", copyCommand: "复制安装命令", copySuccess: "安装命令已复制"
    },
    en: {
      documentTitle: "FeelUOwn — Open-source music players", metaDescription: "FeelUOwn: open-source music players from desktop to mobile.", heroEyebrow: "Open-source music players", heroTitle: "Music that moves with you.", heroDescription: "FeelUOwn connects desktop and mobile with an open, customizable music experience.", heroPrimary: "Explore projects", heroSecondary: "Installation guide", projectsEyebrow: "One ecosystem, two experiences", projectsTitle: "Choose your player", desktopLabel: "Desktop", desktopDescription: "A stable, user-friendly, highly customizable Python music player with plugins, desktop lyrics, and rich playback features.", desktopFeatureOne: "Cross-platform desktop experience", desktopFeatureTwo: "Extensible music-service plugins", desktopFeatureThree: "Configuration and automation freedom", mobileLabel: "Mobile", mobileDescription: "A Kotlin Multiplatform music player based on the FeelUOwn ecosystem. Android is ready; iOS remains experimental.", mobileFeatureOne: "Cross-provider search and queue", mobileFeatureTwo: "Lyrics, downloads, and local music", mobileFeatureThree: "Designed again for mobile", projectLink: "Project page", releaseLink: "View Releases", installEyebrow: "Start with your system", installTitle: "Install FeelUOwn for desktop", installDescription: "Quick paths for everyday listeners. Start with a pre-built package for your system.", windowsTitle: "Download a pre-built package", windowsDescription: "Get the newest Windows package from GitHub Releases.", goToReleases: "Go to Releases", macTitle: "Pre-built package first", macDescription: "Homebrew is also available. Copy the command when you need it.", archTitle: "Use your package manager", archDescription: "Install the stable build from AUR, then add music-service extensions as needed.", otherLinuxPlatform: "Other Linux", linuxTitle: "See distro guidance", linuxDescription: "For Gentoo, NixOS, Debian, openSUSE, and more, follow the official documentation.", openDocs: "Open documentation", mobileDownloadEyebrow: "Take more music with you", mobileDownloadTitle: "Download FuoEvolve", mobileDownloadDescription: "Android Stable is for everyday listening. Canary is built from the latest master for early testing.", stableDownload: "Download Stable", canaryDownload: "Get Canary", footerText: "Listen freely. Create freely.", githubOrganization: "GitHub organization ↗", copyCommand: "Copy install command", copySuccess: "Install command copied"
    }
  };

  const storageKey = "feeluown-language";
  const notice = document.querySelector("[data-copy-notice]");

  function preferredLanguage() {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved && translations[saved]) return saved;
    } catch (_) { /* Storage may be unavailable. */ }
    return (navigator.languages || [navigator.language || "zh-CN"]).some((language) => language.toLowerCase().startsWith("zh")) ? "zh-CN" : "en";
  }

  function setLanguage(language) {
    const content = translations[language] || translations["zh-CN"];
    document.documentElement.lang = language;
    document.title = content.documentTitle;
    document.querySelector('meta[name="description"]').setAttribute("content", content.metaDescription);
    document.querySelectorAll("[data-i18n]").forEach((element) => { element.textContent = content[element.dataset.i18n]; });
    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => { element.setAttribute("aria-label", content[element.dataset.i18nAriaLabel]); });
    document.querySelectorAll("[data-language]").forEach((button) => { button.setAttribute("aria-pressed", String(button.dataset.language === language)); });
    try { localStorage.setItem(storageKey, language); } catch (_) { /* Storage may be unavailable. */ }
  }

  function showNotice(message) {
    notice.textContent = message;
    notice.classList.add("is-visible");
    window.setTimeout(() => notice.classList.remove("is-visible"), 1800);
  }

  async function copyCommand(button) {
    const text = button.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
    } catch (_) {
      const input = document.createElement("textarea");
      input.value = text;
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.append(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }
    const language = document.documentElement.lang === "en" ? "en" : "zh-CN";
    showNotice(translations[language].copySuccess);
  }

  document.querySelectorAll("[data-language]").forEach((button) => button.addEventListener("click", () => setLanguage(button.dataset.language)));
  document.querySelectorAll("[data-copy]").forEach((button) => button.addEventListener("click", () => copyCommand(button)));
  setLanguage(preferredLanguage());
})();
