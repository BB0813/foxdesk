const i18n = {
  zh: {
    productName: "FoxDesk",
    title: "指纹浏览器控制台",
    refresh: "刷新",
    profiles: "配置档案",
    profilesDesc: "管理指纹档案（Camoufox / Chromium）",
    import: "导入",
    export: "导出",
    new: "新建",
    editor: "档案编辑器",
    openDir: "目录",
    clone: "复制",
    launch: "启动",
    save: "保存",
    name: "名称",
    startupUrl: "启动网址",
    mode: "模式",
    engine: "引擎",
    engineCamoufox: "Camoufox (Firefox)",
    engineChromium: "Chromium",
    chromiumBackend: "Chromium 后端",
    backendAuto: "自动（优先 Patchright）",
    backendPatchright: "Patchright（Phase C）",
    backendPlaywright: "Playwright",
    chromiumChannel: "Chromium 通道",
    channelBundled: "捆绑 Chromium",
    probeCompare: "探测对比（跨引擎）",
    probeComparePick: "选择要对比的会话报告…",
    probeField: "字段",
    proxyGeo: "检测出口归属",
    matchEnv: "匹配环境",
    envMatched: "环境已应用",
    geoResidential: "住宅 IP",
    geoHosting: "机房/托管 IP（风控权重高）",
    geoUnknownType: "IP 类型未知",
    geoHostingWarn: "注意：这是机房 IP，部分平台风控较敏感",
    batchApplyEnv: "套用环境",
    useChromeChannel: "使用本机 Chrome",
    chromeChannelSet: "已切换为 channel=chrome（本机 Chrome）",
    channelChrome: "Google Chrome",
    channelMsedge: "Microsoft Edge",
    consistencyPolicy: "一致性策略",
    policyNormal: "普通（仅提示）",
    policyStrict: "严格（高风险拦截启动）",
    userAgent: "User-Agent",
    hardwareConcurrency: "CPU 逻辑核",
    deviceMemory: "设备内存 (GB)",
    uaChPlatform: "UA-CH Platform",
    uaChMobile: "UA-CH mobile",
    fontPack: "字体包",
    fontPackNone: "无（手动列表）",
    fontPackAuto: "自动（按 OS）",
    targetOs: "目标系统",
    userDataDir: "用户数据目录",
    locale: "语言区域",
    proxyServer: "代理地址",
    proxyUsername: "代理用户名",
    proxyPassword: "代理密码",
    addons: "扩展路径",
    extraArgs: "额外启动参数",
    notes: "备注",
    sessions: "运行会话",
    sessionsDesc: "由管理器启动和跟踪的浏览器进程",
    system: "系统与安装",
    systemDesc: "检查 Python 环境、Camoufox 包和浏览器文件",
    checking: "检查中",
    installed: "Camoufox 已安装",
    missing: "Camoufox 未安装",
    editing: "正在编辑",
    unsaved: "新档案尚未保存",
    choose: "选择一个档案后编辑",
    noProfiles: "暂无档案。点击新建开始。",
    applyFix: "一键修复",
    applied: "已应用",
    probeExport: "导出对比 JSON",
    subscriptionImport: "订阅导入（vless/订阅链接）",
    subscriptionImportBtn: "导入订阅",
    subscriptions: "代理订阅",
    subscriptionsDesc: "托管订阅链接：按间隔自动刷新节点（仅替换本订阅导入的节点）",
    subRefreshAll: "全部刷新",
    subName: "名称",
    subUrl: "订阅地址",
    subInterval: "自动刷新间隔（分钟，0=手动）",
    subAdd: "添加订阅",
    subAdded: "已添加订阅",
    subRefreshed: "已刷新",
    subDeleted: "已删除订阅",
    subConfirmDelete: "删除订阅？确定后同时删除该订阅导入的节点",
    subNoSubs: "暂无订阅",
    subNoSubsHint: "添加订阅链接后按间隔自动刷新节点",
    subLastRefresh: "上次刷新",
    subNodes: "节点",
    subNever: "未刷新过",
    subManual: "手动",
    subEnable: "自动刷新",
    subscriptionDone: "订阅导入完成",
    tabPlugins: "插件",
    pluginsTitle: "插件",
    pluginsDesc: "扩展 FoxDesk 的能力：隧道协议桥接等",
    pluginsEmpty: "暂无插件",
    pluginCoreReady: "内核就绪",
    pluginCoreMissing: "内核未下载",
    pluginDownloadCore: "下载内核",
    pluginCoreDownloaded: "内核下载完成",
    pluginNoBridges: "无运行中的桥接",
    xrayPathLabel: "xray 内核路径（留空自动检测）",
    xrayPathSave: "保存路径",
    bridgeStart: "启动桥接",
    bridgeStop: "停止桥接",
    bridgeRunning: "桥接运行中",
    bridgeStoppedMsg: "桥接已停止",
    bridgeStopped: "未桥接",
    batchQualityBtn: "检测全部质量",
    qualityBatchDone: "批量质量检测完成",
    qualityChecking: "质量检测中",
    assignMatch: "分配并匹配",
    assignMatchDone: "已分配并匹配环境",
    assignMatchNoGeo: "无归属记录",
    assignMatchHint: "分配给所选档案并按出口归属自动配平时区/语言",
    qualityCheck: "检测质量",
    qualityCheckDone: "质量检测完成",
    qualityResidential: "住宅 IP",
    qualityDatacenter: "机房 IP",
    qualityMobile: "移动 IP",
    qualityUnknown: "未知",
    noProcesses: "暂无进程",
    sessionSearch: "搜索会话…",
    noMatchingSessions: "无匹配会话",
    justNow: "刚刚",
    minutesAgo: "分钟前",
    hoursAgo: "小时前",
    actProfileCreate: "新建档案",
    actProfileUpdate: "修改档案",
    actProfileDelete: "删除档案",
    actProfileImport: "导入档案",
    actBatchUpdate: "批量修改",
    actBatchStart: "批量启动",
    actSessionLaunch: "启动会话",
    actSessionStop: "停止会话",
    actStopAll: "停止全部会话",
    actUpdateCheck: "检查更新",
    actUpdateInstall: "安装更新",
    actUpdateDownload: "下载更新",
    actRiskApply: "应用风险建议",
    actRuntimeCleanup: "清理运行时",
    actBackupRestore: "恢复备份",
    actBackupCreate: "创建备份",
    actProxyCreate: "新建代理",
    actProxyAssign: "指派代理",
    actProxyTest: "测试代理",
    actProxyHealth: "代理巡检",
    emptySessionsHint: "到「配置档案」选择一个档案点启动，运行中的浏览器会显示在这里",
    noProxiesShort: "暂无代理",
    emptyProxiesHint: "在上方填写或批量导入代理，档案可通过 ID 引用",
    noProcesses: "暂无进程。",
    profileSaved: "档案已保存",
    profileDeleted: "档案已删除",
    profileCloned: "档案已复制",
    profileImported: "档案已导入",
    exportDone: "导出已生成",
    launched: "已启动",
    stopped: "进程已停止",
    taskStarted: "任务已启动",
    openDirDone: "目录已打开",
    running: "运行中",
    stoppedTag: "已停止",
    stop: "停止",
    terminate: "终止",
    noLogs: "暂无日志",
    noActivity: "暂无操作记录",
    python: "Python",
    executable: "解释器",
    installedField: "已安装",
    version: "版本",
    path: "路径",
    unavailable: "不可用",
    yes: "是",
    no: "否",
    next: "下一步",
    done: "已完成",
    pending: "待执行",
    installStep: "安装 Python 包",
    fetchStep: "下载浏览器文件",
    testStep: "运行自检",
    tabBasic: "基础",
    tabProxy: "代理",
    tabFingerprint: "指纹环境",
    tabAdvanced: "高级",
    testProxy: "测试代理",
    testing: "测试中…",
    proxyOk: "连通",
    proxyFailed: "失败",
    exitIp: "出口 IP",
    latency: "延迟",
    downloadSource: "下载源",
    channelGithub: "GitHub 官方",
    channelGhproxy: "GitHub 镜像",
    channelCustom: "自定义镜像",
    customMirrorUrl: "自定义镜像地址",
    sessionDetail: "会话详情",
    startTime: "启动时间",
    uptime: "运行时长",
    profileSnapshot: "配置快照",
    downloadLogs: "下载日志",
    tags: "标签",
    tagsPlaceholder: "标签 (逗号分隔)",
    filterByTag: "按标签筛选",
    allTags: "全部",
    batchStart: "批量启动",
    selectedCount: "已选择 {n} 个",
    darkMode: "深色模式",
    tabProfiles: "配置档案",
    tabSessions: "运行会话",
    tabProxies: "代理池",
    tabSystem: "系统",
    searchProfiles: "搜索档案...",
    stopAll: "全部停止",
    viewLogs: "查看日志",
    taskHistory: "任务历史",
    fingerprintParams: "指纹参数",
    randomFingerprint: "随机生成",
    exportCookies: "导出 Cookie",
    importCookies: "导入 Cookie",
    activityLog: "操作日志",
    delete: "删除",
    proxyPool: "代理池",
    proxyPoolDesc: "统一管理代理，档案可引用代理 ID",
    proxyPoolSelect: "代理池引用",
    proxyManual: "手动填写 / 不使用池",
    healthCheck: "健康检查",
    selfCheck: "自检修复",
    selfCheckRunning: "正在自检修复…",
    selfCheckOk: "自检通过，环境正常",
    selfCheckRepaired: "自检完成，已自动修复 {n} 项",
    selfCheckIssues: "自检完成，仍有 {n} 项问题",
    selfCheckFailed: "自检失败",
    selfCheckStart: "已开始自检修复",
    selfCheckHint: "检查运行环境，发现问题自动补装/补下载",
    checkDataDir: "数据目录",
    checkPackage: "Camoufox 组件",
    checkGeoipExtra: "GeoIP 依赖",
    checkDatapoints: "指纹数据",
    checkBrowser: "Camoufox 浏览器",
    checkGeoipDb: "GeoIP 数据库",
    checkPending: "等待中",
    checkRunning: "进行中",
    checkOk: "正常",
    checkRepaired: "已修复",
    checkMissing: "缺失",
    checkFailed: "失败",
    checkSkipped: "已跳过",
    geoipStatus: "GeoIP 支持",
    geoipReady: "geoip2 已就绪",
    geoipMissing: "geoip2 缺失",
    geoipDbReady: "数据库已下载",
    geoipDbMissing: "数据库未下载",
    cleanupRuntime: "清理运行时",
    checkUpdate: "检查更新",
    firstRunTitle: "首次使用",
    firstRunDesc: "检测到环境未就绪，正在自动安装…",
    goSetup: "打开引导",
    setupTitle: "欢迎使用 FoxDesk",
    setupSubtitle: "正在为你准备运行环境，无需手动操作",
    setupPreparing: "准备中…",
    setupInstalling: "正在安装环境…",
    setupDownloading: "正在下载浏览器…",
    setupVerifying: "正在验证…",
    setupDone: "环境已就绪",
    setupFailed: "自动安装失败",
    setupRetry: "重试",
    setupContinue: "开始使用",
    setupHint: "首次下载浏览器文件可能需要几分钟，请保持网络畅通。",
    setupStepCheck: "环境检测",
    setupStepPackage: "安装组件",
    setupStepFetch: "下载浏览器",
    setupStepVerify: "安装校验",
    stepPending: "等待中",
    stepRunning: "进行中",
    stepDone: "已完成",
    stepSkipped: "已跳过",
    stepFailed: "失败",
    updateAvailable: "发现新版本",
    openRelease: "打开发布页",
    oneClickUpdate: "一键更新",
    updateLater: "稍后",
    updateModalDesc: "检测到新版本，可一键下载并安装",
    currentVersion: "当前版本",
    latestVersion: "最新版本",
    updateIdle: "等待操作",
    updateChecking: "正在检查更新…",
    updateDownloading: "正在下载安装包…",
    updateReady: "下载完成，可安装",
    updateInstalling: "正在启动安装程序…",
    updateUpToDate: "已是最新版本",
    updateFailed: "更新失败",
    updateHint: "下载完成后将自动打开安装程序；安装时建议先关闭当前会话。",
    updateStarted: "已开始更新",
    updateSettings: "更新设置",
    updateSettingsDesc: "国内默认走 ghproxy；可选填 GitHub Token 提高 API 配额",
    updateMirror: "更新镜像",
    mirrorGhproxy: "ghproxy（国内推荐）",
    mirrorOfficial: "GitHub 官方",
    githubToken: "GitHub Token（可选）",
    clearGithubToken: "清除已保存的 Token",
    saveSettings: "保存设置",
    settingsSaved: "设置已保存",
    exportDiagnostics: "导出诊断",
    diagnosticsExported: "诊断已导出",
    tokenFromEnv: "Token 来自环境变量（优先）",
    tokenFromStore: "Token 已保存在本机（加密）",
    tokenNone: "未配置 Token（也可正常检查更新）",
    templates: "模板",
    createFromTemplate: "从模板创建",
    unsavedChanges: "有未保存的修改，确定离开？",
    discardChanges: "放弃修改",
    keepEditing: "继续编辑",
    sessionError: "启动错误",
    wsEndpoint: "WebSocket 端点",
    copyEndpoint: "复制端点",
    copied: "已复制",
    ready: "就绪",
    failed: "失败",
    lastTest: "上次测试",
    neverTested: "未测试",
    assignProxy: "分配到所选档案",
    noProxies: "暂无代理。在上方添加或导入。",
    proxyCreated: "代理已创建",
    proxyDeleted: "代理已删除",
    proxyImported: "代理已导入",
    healthOk: "健康检查通过",
    healthFail: "健康检查未通过",
    runtimeCleaned: "运行时已清理",
    upToDate: "已是最新版本",
    templateCreated: "已从模板创建档案",
    runningBadge: "运行中",
    navigatorPlatform: "平台",
    navigatorVendor: "厂商",
    screenWidth: "屏幕宽度",
    screenHeight: "屏幕高度",
    colorDepth: "色深",
    pixelRatio: "像素比",
    webglVendor: "WebGL 厂商",
    webglRenderer: "WebGL 渲染器",
    webrtcMode: "WebRTC 模式",
    mediaDevices: "媒体设备",
    fonts: "字体",
    canvasNoise: "Canvas 噪声",
    audioNoise: "音频噪声",
    default: "默认",
    disable: "禁用",
    publicOnly: "仅公网",
    forceProxy: "强制代理",
    random: "随机",
    empty: "空",
    systemInfo: "系统信息",
    fetchBtn: "下载",
    checkFingerprint: "检测",
    bulkProxyImport: "批量导入代理（每行一个）",
    bulkProxyImportBtn: "批量导入",
    logs: "日志",
    fingerprintGenerated: "指纹已生成",
    exported: "已导出",
    imported: "已导入",
    cookies: "个 Cookie",
    modeBrowser: "浏览器",
    modeServer: "远程服务",
    osAuto: "自动",
    osWindows: "Windows",
    osMacos: "macOS",
    osLinux: "Linux",
    toggleHeadless: "无界面模式",
    togglePersistent: "持久化上下文",
    toggleHumanize: "人性化",
    toggleGeoip: "地理位置",
    toggleBlockImages: "拦截图片",
    toggleBlockWebrtc: "拦截 WebRTC",
    toggleBlockWebgl: "拦截 WebGL",
    toggleDisableCoop: "禁用 COOP",
    toggleEnableCache: "启用缓存",
    appVersion: "应用版本",
    dataDir: "数据目录",
    timezone: "时区",
    taskInstall: "安装",
    taskVersion: "版本",
    taskPath: "路径",
    taskTest: "自检",
    taskFetch: "下载",
    maxConcurrentSessions: "最大并发会话",
    uiLanguage: "界面语言",
    idleSessionMinutes: "空闲自动停止（分钟，0=关）",
    proxyAssignMode: "代理分配模式",
    proxyModeSticky: "粘性（档案绑定）",
    proxyModeRoundRobin: "轮询",
    proxyModeRandomHealthy: "随机健康",
    proxyCheckInterval: "代理巡检间隔（秒）",
    proxyAutoCheck: "启用代理自动健康检查",
    proxyHealthNow: "立即巡检",
    proxyHealthRunning: "代理巡检进行中…",
    proxyHealthDone: "代理巡检完成",
    proxyHealthStatus: "巡检状态",
    proxyHealthNever: "尚未巡检",
    proxyHealthEnabled: "自动巡检开",
    proxyHealthDisabled: "自动巡检关",
    batchStop: "批量停止",
    batchStopNone: "请先勾选要停止的会话",
    batchStopDone: "已批量停止",
    screenshotSession: "截图",
    evaluateSession: "执行表达式",
    evaluatePrompt: "输入浏览器上下文表达式（如 document.title）",
    screenshotDone: "截图已下载",
    evaluateDone: "表达式已执行",
    localBackup: "本地备份",
    localBackupDesc: "密码加密备份到 data_dir/backups（.fdk），可一键恢复",
    createBackup: "创建备份",
    backupPassword: "备份密码",
    backupIncludeProfiles: "包含 profiles 目录小文件",
    backupCreated: "备份已创建",
    backupPasswordRequired: "请输入至少 4 位备份密码",
    backupSelect: "选择备份恢复",
    restoreBackup: "恢复所选备份",
    restoreConfirm: "将覆盖当前配置（会先做 pre-restore 快照）。请先停止全部会话。继续？",
    restoreDone: "备份已恢复",
    noBackups: "暂无备份",
    navigateSession: "导航",
    probeFingerprint: "探测指纹",
    refreshEndpoint: "刷新端点",
    navigateUrlPrompt: "输入要打开的网址",
    navigateDone: "已导航",
    probeDone: "指纹探测完成",
    idleSeconds: "空闲",
    resourceHint: "资源",
    sessionsCap: "并发上限",
    fingerprintReport: "指纹报告",
    envRisks: "环境风险提示",
    envRiskNote: "仅为配置一致性提示，不保证支付/注册/订阅/风控通过",
    allChecksPassed: "检查通过",
    issues: "项问题",
    openInBrowser: "在浏览器打开",
    addonsPlaceholder: "逗号或换行分隔",
    tokenPlaceholder: "ghp_… 或留空",
    pwdPlaceholder: "至少 4 位",
    updatedCount: "项已更新",
    updateCancelled: "更新已取消",
    continueLaunch: "仍要启动吗？",
    confirmStopAll: "停止全部运行中的会话？",
    confirmBatchStop: "停止所选会话",
    confirmCleanup: "清理残留的运行时文件？",
    mirrorUrlRequired: "请输入镜像地址",
    untitled: "未命名",
    sessionExpired: "会话已过期（API 令牌已轮换），正在刷新…",
    requestTimeout: "请求超时",
    detail: "详情",
    chromiumStack: "Chromium 栈",
    patchrightReady: "Patchright 已就绪",
    patchrightMissing: "Patchright 未安装",
    playwrightReady: "Playwright 已就绪",
    playwrightMissing: "Playwright 未安装",
    chromeDetected: "本机检测到 Chrome",
    chromeMissing: "本机未检测到 Chrome",
    defaultBackend: "auto 默认后端",
    chromiumInstallHint: "Chromium 安装提示",
    suggestChromeChannel: "建议 channel=chrome（本机有 Chrome）",
    chromeChannelNoChrome: "channel=chrome 但未检测到 Chrome",
    aiProxyHint: "AI 场景：请绑定与时区/语言一致的代理；全程可见窗口",
    mediumRisks: "中风险提示",
  },
  en: {
    productName: "FoxDesk",
    title: "Fingerprint Browser Console",
    refresh: "Refresh",
    profiles: "Profiles",
    profilesDesc: "Manage fingerprint profiles (Camoufox / Chromium)",
    import: "Import",
    export: "Export",
    new: "New",
    editor: "Profile Editor",
    openDir: "Folder",
    clone: "Clone",
    launch: "Launch",
    save: "Save",
    name: "Name",
    startupUrl: "Startup URL",
    mode: "Mode",
    engine: "Engine",
    engineCamoufox: "Camoufox (Firefox)",
    engineChromium: "Chromium",
    chromiumBackend: "Chromium backend",
    backendAuto: "Auto (prefer Patchright)",
    backendPatchright: "Patchright (Phase C)",
    backendPlaywright: "Playwright",
    chromiumChannel: "Chromium channel",
    channelBundled: "Bundled Chromium",
    probeCompare: "Probe compare (cross-engine)",
    probeComparePick: "Pick a session report to compare…",
    probeField: "Field",
    proxyGeo: "Check exit geo",
    matchEnv: "Match environment",
    envMatched: "Environment applied",
    geoResidential: "residential IP",
    geoHosting: "hosting/datacenter IP (risk engines weight it)",
    geoUnknownType: "IP type unknown",
    geoHostingWarn: "Note: hosting IP — some platforms are stricter",
    batchApplyEnv: "Apply env",
    useChromeChannel: "Use local Chrome",
    chromeChannelSet: "Switched to channel=chrome (local Chrome)",
    channelChrome: "Google Chrome",
    channelMsedge: "Microsoft Edge",
    consistencyPolicy: "Consistency policy",
    policyNormal: "Normal (warnings only)",
    policyStrict: "Strict (block high risks)",
    userAgent: "User-Agent",
    hardwareConcurrency: "CPU cores",
    deviceMemory: "Device memory (GB)",
    uaChPlatform: "UA-CH platform",
    uaChMobile: "UA-CH mobile",
    fontPack: "Font pack",
    fontPackNone: "None (manual list)",
    fontPackAuto: "Auto (by OS)",
    targetOs: "Target OS",
    userDataDir: "User Data Dir",
    locale: "Locale",
    proxyServer: "Proxy Server",
    proxyUsername: "Proxy Username",
    proxyPassword: "Proxy Password",
    addons: "Addons",
    extraArgs: "Extra Args",
    notes: "Notes",
    sessions: "Sessions",
    sessionsDesc: "Browser processes launched and tracked by the manager",
    system: "System & Install",
    systemDesc: "Check Python, Camoufox package, and browser files",
    checking: "Checking",
    installed: "Camoufox installed",
    missing: "Camoufox missing",
    editing: "Editing",
    unsaved: "Unsaved new profile",
    choose: "Select a profile to edit",
    noProfiles: "No profiles yet. Create one to start.",
    applyFix: "Auto-fix",
    applied: "Applied",
    probeExport: "Export JSON",
    batchQualityBtn: "Check all quality",
    subscriptionImport: "Subscription (vless / share links)",
    subscriptionImportBtn: "Import",
    subscriptions: "Proxy subscriptions",
    subscriptionsDesc: "Managed subscription URLs — nodes auto-refresh on an interval (only nodes imported by that subscription are replaced)",
    subRefreshAll: "Refresh all",
    subName: "Name",
    subUrl: "Subscription URL",
    subInterval: "Auto-refresh interval (minutes, 0 = manual)",
    subAdd: "Add subscription",
    subAdded: "Subscription added",
    subRefreshed: "Refreshed",
    subDeleted: "Subscription deleted",
    subConfirmDelete: "Delete this subscription? Its imported nodes will also be removed",
    subNoSubs: "No subscriptions",
    subNoSubsHint: "Add a subscription URL to refresh its nodes on an interval",
    subLastRefresh: "Last refresh",
    subNodes: "nodes",
    subNever: "never refreshed",
    subManual: "manual",
    subEnable: "Auto refresh",
    subscriptionDone: "Subscription imported",
    tabPlugins: "Plugins",
    pluginsTitle: "Plugins",
    pluginsDesc: "Extend FoxDesk: tunnel protocol bridges and more",
    pluginsEmpty: "No plugins installed",
    pluginCoreReady: "core ready",
    pluginCoreMissing: "core not downloaded",
    pluginDownloadCore: "Download core",
    pluginCoreDownloaded: "Core downloaded",
    pluginNoBridges: "no running bridges",
    xrayPathLabel: "xray core path (empty = auto-detect)",
    xrayPathSave: "Save path",
    bridgeStart: "Start bridge",
    bridgeStop: "Stop bridge",
    bridgeRunning: "Bridge running",
    bridgeStoppedMsg: "Bridge stopped",
    bridgeStopped: "not bridged",
    batchQualityBtn: "Check all quality",
    qualityChecking: "Quality checking",
    qualityBatchDone: "Batch quality check done",
    assignMatch: "Assign + match",
    assignMatchDone: "Assigned and environment matched",
    assignMatchNoGeo: "no geo record",
    assignMatchHint: "Assign to selected profiles and auto-align timezone/locale with exit geo",
    qualityCheck: "Check quality",
    qualityCheckDone: "Quality check done",
    qualityResidential: "Residential IP",
    qualityDatacenter: "Datacenter IP",
    qualityMobile: "Mobile IP",
    qualityUnknown: "Unknown",
    noProcesses: "No processes",
    sessionSearch: "Search sessions…",
    noMatchingSessions: "No matching sessions",
    justNow: "just now",
    minutesAgo: "min ago",
    hoursAgo: "hr ago",
    actProfileCreate: "Profile created",
    actProfileUpdate: "Profile updated",
    actProfileDelete: "Profile deleted",
    actProfileImport: "Profiles imported",
    actBatchUpdate: "Batch update",
    actBatchStart: "Batch launch",
    actSessionLaunch: "Session launched",
    actSessionStop: "Session stopped",
    actStopAll: "All sessions stopped",
    actUpdateCheck: "Update check",
    actUpdateInstall: "Update installed",
    actUpdateDownload: "Update downloading",
    actRiskApply: "Risk suggestion applied",
    actRuntimeCleanup: "Runtime cleanup",
    actBackupRestore: "Backup restored",
    actBackupCreate: "Backup created",
    actProxyCreate: "Proxy created",
    actProxyAssign: "Proxies assigned",
    actProxyTest: "Proxy tested",
    actProxyHealth: "Proxy health check",
    emptySessionsHint: "Pick a profile in Profiles and press Launch — running browsers appear here",
    noProxiesShort: "No proxies yet",
    emptyProxiesHint: "Fill the form above or import in bulk; profiles reference them by ID",
    noProcesses: "No processes.",
    profileSaved: "Profile saved",
    profileDeleted: "Profile deleted",
    profileCloned: "Profile cloned",
    profileImported: "Profiles imported",
    exportDone: "Export generated",
    launched: "Launched",
    toggleHeadless: "Headless",
    togglePersistent: "Persistent Context",
    toggleHumanize: "Humanize",
    toggleGeoip: "GeoIP",
    toggleBlockImages: "Block Images",
    toggleBlockWebrtc: "Block WebRTC",
    toggleBlockWebgl: "Block WebGL",
    toggleDisableCoop: "Disable COOP",
    toggleEnableCache: "Enable Cache",
    stopped: "Process stopped",
    taskStarted: "Task started",
    openDirDone: "Folder opened",
    running: "running",
    stoppedTag: "stopped",
    stop: "Stop",
    terminate: "Terminate",
    noLogs: "No logs yet",
    noActivity: "No activity yet",
    python: "Python",
    executable: "Executable",
    installedField: "Installed",
    version: "Version",
    path: "Path",
    unavailable: "not available",
    yes: "yes",
    no: "no",
    next: "Next",
    done: "Done",
    pending: "Pending",
    installStep: "Install Python package",
    fetchStep: "Fetch browser binary",
    testStep: "Run self test",
    tabBasic: "Basic",
    tabProxy: "Proxy",
    tabFingerprint: "Fingerprint",
    tabAdvanced: "Advanced",
    testProxy: "Test Proxy",
    testing: "Testing...",
    proxyOk: "Connected",
    proxyFailed: "Failed",
    exitIp: "Exit IP",
    latency: "Latency",
    downloadSource: "Download Source",
    channelGithub: "GitHub Official",
    channelGhproxy: "GitHub Mirror",
    channelCustom: "Custom Mirror",
    customMirrorUrl: "Custom Mirror URL",
    sessionDetail: "Session Detail",
    startTime: "Start Time",
    uptime: "Uptime",
    profileSnapshot: "Profile Snapshot",
    downloadLogs: "Download Logs",
    tags: "Tags",
    tagsPlaceholder: "Tags (comma-separated)",
    filterByTag: "Filter by tag",
    allTags: "All",
    batchStart: "Batch Start",
    selectedCount: "{n} selected",
    darkMode: "Dark Mode",
    tabProfiles: "Profiles",
    tabSessions: "Sessions",
    tabProxies: "Proxies",
    tabSystem: "System",
    searchProfiles: "Search profiles...",
    stopAll: "Stop All",
    viewLogs: "View Logs",
    taskHistory: "Task History",
    fingerprintParams: "Fingerprint",
    randomFingerprint: "Random",
    exportCookies: "Export Cookies",
    importCookies: "Import Cookies",
    activityLog: "Activity Log",
    delete: "Delete",
    proxyPool: "Proxy Pool",
    proxyPoolDesc: "Manage proxies and reference them from profiles",
    proxyPoolSelect: "Proxy pool ref",
    proxyManual: "Manual / none",
    healthCheck: "Health Check",
    selfCheck: "Self-check & Repair",
    selfCheckRunning: "Running self-check & repair…",
    selfCheckOk: "Self-check passed — environment healthy",
    selfCheckRepaired: "Self-check done — repaired {n} item(s)",
    selfCheckIssues: "Self-check done — {n} issue(s) remain",
    selfCheckFailed: "Self-check failed",
    selfCheckStart: "Self-check repair started",
    selfCheckHint: "Check runtime and auto-install/download whatever is missing",
    checkDataDir: "Data directory",
    checkPackage: "Camoufox package",
    checkGeoipExtra: "GeoIP extra",
    checkDatapoints: "Fingerprint data",
    checkBrowser: "Camoufox browser",
    checkGeoipDb: "GeoIP database",
    checkPending: "Pending",
    checkRunning: "Running",
    checkOk: "OK",
    checkRepaired: "Repaired",
    checkMissing: "Missing",
    checkFailed: "Failed",
    checkSkipped: "Skipped",
    geoipStatus: "GeoIP support",
    geoipReady: "geoip2 ready",
    geoipMissing: "geoip2 missing",
    geoipDbReady: "database downloaded",
    geoipDbMissing: "database missing",
    cleanupRuntime: "Cleanup Runtime",
    checkUpdate: "Check Updates",
    firstRunTitle: "First Run",
    firstRunDesc: "Environment is not ready. Setting up automatically…",
    goSetup: "Open Setup",
    setupTitle: "Welcome to FoxDesk",
    setupSubtitle: "Preparing your environment — no manual steps needed",
    setupPreparing: "Preparing…",
    setupInstalling: "Installing components…",
    setupDownloading: "Downloading browser…",
    setupVerifying: "Verifying…",
    setupDone: "Environment ready",
    setupFailed: "Automatic setup failed",
    setupRetry: "Retry",
    setupContinue: "Get Started",
    setupHint: "First browser download may take a few minutes. Keep your network available.",
    setupStepCheck: "Environment check",
    setupStepPackage: "Install package",
    setupStepFetch: "Download browser",
    setupStepVerify: "Verify install",
    stepPending: "Pending",
    stepRunning: "Running",
    stepDone: "Done",
    stepSkipped: "Skipped",
    stepFailed: "Failed",
    updateAvailable: "Update available",
    openRelease: "Open Release",
    oneClickUpdate: "Update Now",
    updateLater: "Later",
    updateModalDesc: "A new version is available. Download and install in one click.",
    currentVersion: "Current",
    latestVersion: "Latest",
    updateIdle: "Waiting",
    updateChecking: "Checking for updates…",
    updateDownloading: "Downloading installer…",
    updateReady: "Ready to install",
    updateInstalling: "Launching installer…",
    updateUpToDate: "You're up to date",
    updateFailed: "Update failed",
    updateHint: "The installer will open automatically after download. Close running sessions first.",
    updateStarted: "Update started",
    updateSettings: "Update Settings",
    updateSettingsDesc: "Default mirror: ghproxy. Optional GitHub token raises API quota.",
    updateMirror: "Update mirror",
    mirrorGhproxy: "ghproxy (China)",
    mirrorOfficial: "GitHub official",
    githubToken: "GitHub token (optional)",
    clearGithubToken: "Clear saved token",
    saveSettings: "Save settings",
    settingsSaved: "Settings saved",
    exportDiagnostics: "Export diagnostics",
    diagnosticsExported: "Diagnostics exported",
    tokenFromEnv: "Token from environment variable (preferred)",
    tokenFromStore: "Token stored locally (encrypted)",
    tokenNone: "No token (update check still works)",
    templates: "Templates",
    createFromTemplate: "Create from template",
    unsavedChanges: "You have unsaved changes. Leave anyway?",
    discardChanges: "Discard",
    keepEditing: "Keep editing",
    sessionError: "Launch error",
    wsEndpoint: "WebSocket endpoint",
    copyEndpoint: "Copy endpoint",
    copied: "Copied",
    ready: "Ready",
    failed: "Failed",
    lastTest: "Last test",
    neverTested: "Never tested",
    assignProxy: "Assign to selected",
    noProxies: "No proxies yet. Add or import above.",
    proxyCreated: "Proxy created",
    proxyDeleted: "Proxy deleted",
    proxyImported: "Proxies imported",
    healthOk: "Health check passed",
    healthFail: "Health check failed",
    runtimeCleaned: "Runtime cleaned",
    upToDate: "Already up to date",
    templateCreated: "Profile created from template",
    runningBadge: "Running",
    navigatorPlatform: "Platform",
    navigatorVendor: "Vendor",
    screenWidth: "Screen Width",
    screenHeight: "Screen Height",
    colorDepth: "Color Depth",
    pixelRatio: "Pixel Ratio",
    webglVendor: "WebGL Vendor",
    webglRenderer: "WebGL Renderer",
    webrtcMode: "WebRTC Mode",
    mediaDevices: "Media Devices",
    fonts: "Fonts",
    canvasNoise: "Canvas Noise",
    audioNoise: "Audio Noise",
    default: "Default",
    disable: "Disable",
    publicOnly: "Public Only",
    forceProxy: "Force Proxy",
    random: "Random",
    empty: "Empty",
    systemInfo: "System Info",
    fetchBtn: "Fetch",
    checkFingerprint: "Check",
    bulkProxyImport: "Bulk Import Proxies (one per line)",
    bulkProxyImportBtn: "Import",
    logs: "Logs",
    fingerprintGenerated: "Fingerprint generated",
    exported: "Exported",
    imported: "Imported",
    cookies: "cookies",
    modeBrowser: "Browser",
    modeServer: "Remote Server",
    osAuto: "Auto",
    osWindows: "Windows",
    osMacos: "macOS",
    osLinux: "Linux",
    appVersion: "App Version",
    dataDir: "Data Dir",
    timezone: "Timezone",
    taskInstall: "Install",
    taskVersion: "Version",
    taskPath: "Path",
    taskTest: "Self-test",
    taskFetch: "Fetch",
    maxConcurrentSessions: "Max concurrent sessions",
    uiLanguage: "Interface language",
    idleSessionMinutes: "Idle auto-stop (minutes, 0=off)",
    proxyAssignMode: "Proxy assign mode",
    proxyModeSticky: "Sticky (profile-bound)",
    proxyModeRoundRobin: "Round-robin",
    proxyModeRandomHealthy: "Random healthy",
    proxyCheckInterval: "Proxy check interval (sec)",
    proxyAutoCheck: "Enable proxy auto health-check",
    proxyHealthNow: "Check now",
    proxyHealthRunning: "Proxy health check running…",
    proxyHealthDone: "Proxy health check finished",
    proxyHealthStatus: "Health status",
    proxyHealthNever: "Not checked yet",
    proxyHealthEnabled: "Auto-check on",
    proxyHealthDisabled: "Auto-check off",
    batchStop: "Batch stop",
    batchStopNone: "Select sessions to stop first",
    batchStopDone: "Batch stop finished",
    screenshotSession: "Screenshot",
    evaluateSession: "Evaluate",
    evaluatePrompt: "Browser-context expression (e.g. document.title)",
    screenshotDone: "Screenshot downloaded",
    evaluateDone: "Expression evaluated",
    localBackup: "Local backup",
    localBackupDesc: "Password-encrypted backups under data_dir/backups (.fdk) with restore",
    createBackup: "Create backup",
    backupPassword: "Backup password",
    backupIncludeProfiles: "Include small files under profiles/",
    backupCreated: "Backup created",
    backupPasswordRequired: "Enter a backup password (min 4 chars)",
    backupSelect: "Select backup to restore",
    restoreBackup: "Restore selected",
    restoreConfirm: "This overwrites current config (a pre-restore snapshot is saved first). Stop all sessions first. Continue?",
    restoreDone: "Backup restored",
    noBackups: "No backups yet",
    navigateSession: "Navigate",
    probeFingerprint: "Probe fingerprint",
    refreshEndpoint: "Refresh endpoint",
    navigateUrlPrompt: "URL to open",
    navigateDone: "Navigated",
    probeDone: "Fingerprint probe done",
    idleSeconds: "Idle",
    resourceHint: "Resources",
    sessionsCap: "Session cap",
    fingerprintReport: "Fingerprint report",
    envRisks: "Environment risk hints",
    envRiskNote: "Config consistency only — not a payment / signup / subscribe / anti-bot pass guarantee",
    allChecksPassed: "All checks passed",
    issues: "issue(s)",
    openInBrowser: "Open in browser",
    addonsPlaceholder: "Comma or newline separated",
    tokenPlaceholder: "ghp_… or leave empty",
    pwdPlaceholder: "At least 4 characters",
    updatedCount: "updated",
    updateCancelled: "Update cancelled",
    continueLaunch: "Continue launch?",
    confirmStopAll: "Stop ALL running sessions?",
    confirmBatchStop: "Stop selected sessions",
    confirmCleanup: "Clean up stale runtime files?",
    mirrorUrlRequired: "Please enter a mirror URL",
    untitled: "Untitled",
    sessionExpired: "Session expired (API token rotated), reloading…",
    requestTimeout: "Request timed out",
    detail: "Detail",
    chromiumStack: "Chromium stack",
    patchrightReady: "Patchright ready",
    patchrightMissing: "Patchright not installed",
    playwrightReady: "Playwright ready",
    playwrightMissing: "Playwright not installed",
    chromeDetected: "Google Chrome detected",
    chromeMissing: "Google Chrome not detected",
    defaultBackend: "auto default backend",
    chromiumInstallHint: "Chromium install hint",
    suggestChromeChannel: "Suggest channel=chrome (Chrome detected)",
    chromeChannelNoChrome: "channel=chrome but Chrome not detected",
    aiProxyHint: "AI scene: bind proxy matching timezone/locale; keep window visible",
    mediumRisks: "Medium risks",
  },
};

const state = {
  // First run: follow the system/browser locale (zh* -> Chinese, else English);
  // an explicit choice from the 中/EN toggle always wins and is persisted.
  lang: localStorage.getItem("cm-lang") || ((navigator.language || "").toLowerCase().startsWith("zh") ? "zh" : "en"),
  theme: localStorage.getItem("cm-theme") || "dark",
  selectedSessions: new Set(),
  probeReports: [],
  plugins: [],
  profiles: [],
  selectedId: null,
  system: null,
  channels: [],
  selectedChannel: "github",
  selectedProfiles: new Set(),
  tagFilter: null,
  allTags: [],
  proxies: [],
  subscriptions: [],
  templates: [],
  sessions: [],
  sessionFilter: "",
  formSnapshot: "",
  formDirty: false,
  firstRunDismissed: localStorage.getItem("cm-first-run-dismissed") === "1",
  updateDismissedTag: localStorage.getItem("cm-update-dismissed") || "",
  viewMode: localStorage.getItem("cm-view") || "card",
  setup: null,
  setupChannel: localStorage.getItem("cm-setup-channel") || "github",
  setupPollTimer: null,
  setupAutoStarted: false,
  setupBlocking: false,
  selfCheck: null,
  selfCheckTimer: null,
  updateInfo: null,
  updatePollTimer: null,
  updateModalOpen: false,
  lastAutoUpdateCheck: 0,
  activePage: "profiles",
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));
const t = (key) => i18n[state.lang][key] || i18n.zh[key] || key;

function setLanguage(lang) {
  state.lang = lang;
  localStorage.setItem("cm-lang", lang);
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  $$("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (key) el.textContent = t(key);
  });
  $$("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder) || el.placeholder;
  });
  $$("[data-lang]").forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === lang);
  });
  renderSystem();
  renderSelfCheck();
  renderProfiles();
  renderTemplates();
  renderProxyPool();
  fillProxySelect($("#proxyPoolSelect")?.value || "");
  loadProfile(state.profiles.find((item) => item.id === state.selectedId) || null, false);
  renderIcons();
}

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("cm-theme", theme);
  const icon = document.querySelector("#themeToggle i");
  if (icon) icon.setAttribute("data-lucide", theme === "dark" ? "sun" : "moon");
  renderIcons();
}

function toggleTheme() {
  applyTheme(state.theme === "dark" ? "light" : "dark");
}

function toast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("show");
  window.clearTimeout(toast.timer);
  toast.timer = window.setTimeout(() => el.classList.remove("show"), 2800);
}

function apiToken() {
  try {
    return (window.__FOXDESK_BOOT__ && window.__FOXDESK_BOOT__.token) || "";
  } catch (_) {
    return "";
  }
}

async function api(path, options = {}) {
  const headers = {
    ...(options.body ? { "Content-Type": "application/json" } : {}),
    ...(options.headers || {}),
  };
  const token = apiToken();
  if (token) headers["X-FoxDesk-Token"] = token;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), options.timeoutMs || 30000);
  let response;
  try {
    response = await fetch(path, {
      ...options,
      headers,
      signal: controller.signal,
    });
  } catch (err) {
    if (err && err.name === "AbortError") {
      throw new Error(t("requestTimeout") || "request timed out");
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }
  if (response.status === 401) {
    // Token rotated (server restart) — reload the UI shell to get a fresh one.
    toast(t("sessionExpired") || "session expired, reloading…");
    setTimeout(() => window.location.reload(), 900);
    throw new Error(t("sessionExpired") || "session expired");
  }
  if (!response.ok) {
    let detail = response.statusText;
    try {
      const data = await response.json();
      detail = data.detail || detail;
    } catch (_) {}
    throw new Error(detail);
  }
  if (response.status === 204) return null;
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch (_) {
    return text;
  }
}

function splitList(value) {
  return String(value || "")
    .split(/[\n,]+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function formToProfile() {
  const form = $("#profileForm");
  const data = new FormData(form);
  // Locale fields are mirrored by input listeners; either value is fine.
  const locale = ((data.get("locale") || data.get("fp_locale") || "") + "").trim();
  return {
    name: data.get("name") || t("untitled"),
    startup_url: data.get("startup_url") || "",
    mode: data.get("mode") || "browser",
    engine: data.get("engine") || "camoufox",
    chromium_backend: data.get("chromium_backend") || "auto",
    chromium_channel: data.get("chromium_channel") || "",
    consistency_policy: data.get("consistency_policy") || "normal",
    os: data.get("os") || "auto",
    headless: Boolean(data.get("headless")),
    persistent_context: Boolean(data.get("persistent_context")),
    user_data_dir: data.get("user_data_dir") || "",
    humanize: Boolean(data.get("humanize")),
    geoip: Boolean(data.get("geoip")),
    locale,
    proxy_id: data.get("proxy_id") || "",
    proxy: {
      server: data.get("proxy_server") || "",
      username: data.get("proxy_username") || "",
      password: data.get("proxy_password") || "",
    },
    block_images: Boolean(data.get("block_images")),
    block_webrtc: Boolean(data.get("block_webrtc")),
    block_webgl: Boolean(data.get("block_webgl")),
    disable_coop: Boolean(data.get("disable_coop")),
    enable_cache: Boolean(data.get("enable_cache")),
    addons: splitList(data.get("addons")),
    extra_args: splitList(data.get("extra_args")),
    tags: splitList(data.get("tags")),
    notes: data.get("notes") || "",
    // Fingerprint
    user_agent: data.get("user_agent") || "",
    navigator_platform: data.get("navigator_platform") || "",
    navigator_vendor: data.get("navigator_vendor") || "",
    screen_width: parseInt(data.get("screen_width")) || 0,
    screen_height: parseInt(data.get("screen_height")) || 0,
    screen_color_depth: parseInt(data.get("screen_color_depth")) || 0,
    device_pixel_ratio: parseFloat(data.get("device_pixel_ratio")) || 0,
    hardware_concurrency: parseInt(data.get("hardware_concurrency")) || 0,
    device_memory: parseFloat(data.get("device_memory")) || 0,
    ua_ch_platform: data.get("ua_ch_platform") || "",
    ua_ch_mobile: Boolean(data.get("ua_ch_mobile")),
    canvas_noise: Boolean(data.get("canvas_noise")),
    webgl_vendor: data.get("webgl_vendor") || "",
    webgl_renderer: data.get("webgl_renderer") || "",
    audio_noise: Boolean(data.get("audio_noise")),
    font_pack: data.get("font_pack") || "",
    fonts: splitList(data.get("fonts")),
    timezone: data.get("timezone") || "",
    webrtc_mode: data.get("webrtc_mode") || "default",
    media_devices: data.get("media_devices") || "default",
    keyboard_layout: data.get("keyboard_layout") || "",
  };
}

function captureFormSnapshot() {
  try {
    state.formSnapshot = JSON.stringify(formToProfile());
    state.formDirty = false;
  } catch (_) {
    state.formSnapshot = "";
    state.formDirty = false;
  }
}

function markFormDirty() {
  try {
    const current = JSON.stringify(formToProfile());
    state.formDirty = Boolean(state.formSnapshot) && current !== state.formSnapshot;
  } catch (_) {
    state.formDirty = true;
  }
}

function confirmDiscardIfDirty() {
  if (!state.formDirty) return true;
  return window.confirm(t("unsavedChanges"));
}

function runningProfileIds() {
  return new Set(
    (state.sessions || [])
      .filter((s) => String(s.status || "").startsWith("running"))
      .map((s) => s.profile_id)
      .filter(Boolean),
  );
}

function fillProxySelect(selectedId = "") {
  const select = $("#proxyPoolSelect");
  if (!select) return;
  const options = [`<option value="">${t("proxyManual")}</option>`].concat(
    (state.proxies || []).map((p) => {
      const label = `${p.name || p.server || p.id}${p.last_ok === true ? " ✓" : p.last_ok === false ? " ✗" : ""}`;
      return `<option value="${escapeHtml(p.id)}">${escapeHtml(label)}</option>`;
    }),
  );
  select.innerHTML = options.join("");
  select.value = selectedId || "";
}

function setCheckbox(form, name, value) {
  form.elements[name].checked = Boolean(value);
}

function defaultProfile() {
  const slug = `profile-${Date.now().toString(36)}`;
  return {
    name: state.lang === "zh" ? "新档案" : "New profile",
    startup_url: "https://browserleaks.com/javascript",
    mode: "browser",
    engine: "camoufox",
    chromium_backend: "auto",
    chromium_channel: "",
    consistency_policy: "normal",
    os: "auto",
    headless: false,
    persistent_context: true,
    // Backend will resolve under %APPDATA%/FoxDesk/profiles when relative.
    user_data_dir: `profiles/${slug}`,
    humanize: true,
    geoip: false,
    locale: "",
    proxy_id: "",
    proxy: {},
    block_images: false,
    block_webrtc: true,
    block_webgl: false,
    disable_coop: true,
    enable_cache: true,
    addons: [],
    extra_args: [],
    tags: [],
    notes: "",
    user_agent: "",
    hardware_concurrency: 0,
    device_memory: 0,
    ua_ch_platform: "",
    ua_ch_mobile: false,
    font_pack: "",
  };
}

function syncEngineUi() {
  const form = $("#profileForm");
  if (!form || !form.elements.engine) return;
  const engine = form.elements.engine.value || "camoufox";
  const channelLabel = $("#chromiumChannelLabel");
  const backendLabel = $("#chromiumBackendLabel");
  if (channelLabel) {
    channelLabel.style.display = engine === "chromium" ? "" : "none";
  }
  if (backendLabel) {
    backendLabel.style.display = engine === "chromium" ? "" : "none";
  }
  // Chromium Phase A: server mode unsupported — keep UI hint via mode option state.
  const modeSelect = form.elements.mode;
  if (modeSelect) {
    const serverOpt = Array.from(modeSelect.options || []).find((o) => o.value === "server");
    if (serverOpt) {
      serverOpt.disabled = engine === "chromium";
      if (engine === "chromium" && modeSelect.value === "server") {
        modeSelect.value = "browser";
      }
    }
  }
  // Soft label on chrome channel option when Chrome is present/missing.
  const channelSel = form.elements.chromium_channel;
  if (channelSel) {
    const chromeOpt = Array.from(channelSel.options || []).find((o) => o.value === "chrome");
    const detected = Boolean(state.system?.google_chrome?.installed);
    if (chromeOpt) {
      chromeOpt.textContent = detected ? `${t("channelChrome")} ✓` : t("channelChrome");
    }
    // One-click "use local Chrome" while engine=chromium, channel empty.
    const useBtn = $("#useChromeChannelBtn");
    if (useBtn) {
      useBtn.style.display = engine === "chromium" && detected && !channelSel.value ? "" : "none";
    }
  }
}

function loadProfile(profile, fillForm = true) {
  if (fillForm && state.formDirty && !confirmDiscardIfDirty()) return;
  state.selectedId = profile?.id || null;
  const form = $("#profileForm");
  const value = profile || defaultProfile();

  if (fillForm) {
    form.reset();
    form.elements.name.value = value.name || "";
    form.elements.startup_url.value = value.startup_url || "";
    form.elements.mode.value = value.mode || "browser";
    if (form.elements.engine) form.elements.engine.value = value.engine || "camoufox";
    if (form.elements.chromium_backend) {
      form.elements.chromium_backend.value = value.chromium_backend || "auto";
    }
    if (form.elements.chromium_channel) {
      form.elements.chromium_channel.value = value.chromium_channel || "";
    }
    if (form.elements.consistency_policy) {
      form.elements.consistency_policy.value = value.consistency_policy || "normal";
    }
    form.elements.os.value = value.os || "auto";
    form.elements.user_data_dir.value = value.user_data_dir || "";
    form.elements.locale.value = value.locale || "";
    syncEngineUi();
    fillProxySelect(value.proxy_id || "");
    form.elements.proxy_server.value = value.proxy?.server || "";
    form.elements.proxy_username.value = value.proxy?.username || "";
    form.elements.proxy_password.value = value.proxy?.password || "";
    form.elements.addons.value = (value.addons || []).join(", ");
    form.elements.extra_args.value = (value.extra_args || []).join(", ");
    form.elements.tags.value = (value.tags || []).join(", ");
    form.elements.notes.value = value.notes || "";
    // Fingerprint fields
    if (form.elements.user_agent) form.elements.user_agent.value = value.user_agent || "";
    form.elements.navigator_platform.value = value.navigator_platform || "";
    form.elements.navigator_vendor.value = value.navigator_vendor || "";
    form.elements.screen_width.value = value.screen_width || "";
    form.elements.screen_height.value = value.screen_height || "";
    form.elements.screen_color_depth.value = value.screen_color_depth || "";
    form.elements.device_pixel_ratio.value = value.device_pixel_ratio || "";
    if (form.elements.hardware_concurrency) {
      form.elements.hardware_concurrency.value = value.hardware_concurrency || "";
    }
    if (form.elements.device_memory) {
      form.elements.device_memory.value = value.device_memory || "";
    }
    if (form.elements.ua_ch_platform) {
      form.elements.ua_ch_platform.value = value.ua_ch_platform || "";
    }
    form.elements.webgl_vendor.value = value.webgl_vendor || "";
    form.elements.webgl_renderer.value = value.webgl_renderer || "";
    form.elements.timezone.value = value.timezone || "";
    if (form.elements.fp_locale) form.elements.fp_locale.value = value.locale || "";
    form.elements.webrtc_mode.value = value.webrtc_mode || "default";
    form.elements.media_devices.value = value.media_devices || "default";
    if (form.elements.font_pack) form.elements.font_pack.value = value.font_pack || "";
    form.elements.fonts.value = (value.fonts || []).join(", ");
    setCheckbox(form, "canvas_noise", value.canvas_noise !== false);
    setCheckbox(form, "audio_noise", value.audio_noise !== false);
    if (form.elements.ua_ch_mobile) setCheckbox(form, "ua_ch_mobile", value.ua_ch_mobile);
    [
      "headless",
      "persistent_context",
      "humanize",
      "geoip",
      "block_images",
      "block_webrtc",
      "block_webgl",
      "disable_coop",
      "enable_cache",
    ].forEach((name) => setCheckbox(form, name, value[name]));
    // Reset to basic tab
    $$(".tab-bar button").forEach((btn) => btn.classList.remove("active"));
    $$(".tab-content").forEach((tc) => tc.classList.remove("active"));
    const basicTab = $(".tab-bar button[data-tab='basic']");
    const basicContent = $(".tab-content[data-tab-content='basic']");
    if (basicTab) basicTab.classList.add("active");
    if (basicContent) basicContent.classList.add("active");
    // Clear proxy test result
    const proxyResult = $("#proxyResult");
    if (proxyResult) proxyResult.innerHTML = "";
    invalidateProxyGeo();
    captureFormSnapshot();
  }

  $("#editorHint").textContent = state.selectedId ? `${t("editing")} ${value.name}` : t("unsaved");
  $("#cloneBtn").disabled = !state.selectedId;
  $("#openDirBtn").disabled = !state.selectedId;
  renderProfiles();
}

function profileTags(profile) {
  const engine = profile.engine || "camoufox";
  const tags = [engine, profile.mode, profile.os, profile.headless ? "headless" : "visible"];
  if (profile.proxy?.server || profile.proxy_id) tags.push("proxy");
  if (profile.geoip) tags.push("geoip");
  if (profile.persistent_context) tags.push("persistent");
  return tags;
}

const TAG_I18N = {
  browser: { zh: "浏览器", en: "browser" },
  server: { zh: "服务端", en: "server" },
  camoufox: { zh: "Camoufox", en: "camoufox" },
  chromium: { zh: "Chromium", en: "chromium" },
  windows: { zh: "Windows", en: "Windows" },
  macos: { zh: "macOS", en: "macOS" },
  linux: { zh: "Linux", en: "linux" },
  auto: { zh: "自动", en: "auto" },
  headless: { zh: "无界面", en: "headless" },
  visible: { zh: "有界面", en: "visible" },
  proxy: { zh: "代理", en: "proxy" },
  geoip: { zh: "地理位置", en: "geoip" },
  persistent: { zh: "持久化", en: "persistent" },
};

function translateTag(tag) {
  const entry = TAG_I18N[tag];
  if (!entry) return tag;
  return entry[state.lang] || entry.en || tag;
}

function renderTagFilter() {
  const bar = $("#tagFilterBar");
  if (!bar) return;
  const allTags = new Set();
  state.profiles.forEach((p) => {
    profileTags(p).forEach((tag) => allTags.add(tag));
    (p.tags || []).forEach((tag) => allTags.add(tag));
  });
  state.allTags = [...allTags].sort();
  if (!state.allTags.length) {
    bar.style.display = "none";
    return;
  }
  bar.style.display = "flex";
  bar.innerHTML = `<button class="tag ${state.tagFilter === null ? "running" : ""}" data-tag-filter="" type="button">${t("allTags")}</button>` +
    state.allTags.map((tag) =>
      `<button class="tag ${state.tagFilter === tag ? "running" : ""}" data-tag-filter="${escapeHtml(tag)}" type="button">${escapeHtml(translateTag(tag))}</button>`
    ).join("");
  bar.querySelectorAll("[data-tag-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.tagFilter = btn.dataset.tagFilter || null;
      renderProfiles();
      renderTagFilter();
    });
  });
}

function renderProfiles() {
  const list = $("#profileList");
  if (!list) return;
  let profiles = state.profiles;
  // Apply search filter
  const searchEl = $("#profileSearch");
  const searchTerm = searchEl ? searchEl.value.trim().toLowerCase() : "";
  if (searchTerm) {
    profiles = profiles.filter((p) => {
      return (p.name || "").toLowerCase().includes(searchTerm) ||
        (p.startup_url || "").toLowerCase().includes(searchTerm) ||
        (p.notes || "").toLowerCase().includes(searchTerm) ||
        (p.tags || []).some((tag) => tag.toLowerCase().includes(searchTerm));
    });
  }
  // Apply tag filter
  if (state.tagFilter) {
    profiles = profiles.filter((p) => {
      const computed = profileTags(p);
      const user = p.tags || [];
      return computed.includes(state.tagFilter) || user.includes(state.tagFilter);
    });
  }
  renderTagFilter();
  state._runningProfileIds = runningProfileIds();
  // Table view mode
  if (state.viewMode === "table") {
    renderProfileTable(profiles);
    return;
  }
  if (!profiles.length) {
    list.innerHTML = `<div class="empty">${t("noProfiles")}</div>`;
    updateBatchBar();
    return;
  }
  const running = runningProfileIds();
  list.innerHTML = profiles
    .map(
      (profile) => `
        <article class="profile-row ${profile.id === state.selectedId ? "selected" : ""} has-batch" data-profile-id="${escapeAttr(profile.id)}">
          <input type="checkbox" class="batch-check" data-batch-id="${escapeAttr(profile.id)}" ${state.selectedProfiles.has(profile.id) ? "checked" : ""} />
          <div class="row-main">
            <div>
              <div class="row-title">${escapeHtml(profile.name)}${running.has(profile.id) ? ` <span class="live-dot" title="${t("runningBadge")}"></span>` : ""}</div>
              <div class="row-meta">${escapeHtml(profile.startup_url || "about:blank")}</div>
            </div>
            <button class="button secondary delete-profile icon-only" data-delete-id="${escapeAttr(profile.id)}" type="button" title="${t("delete")}">
              <i data-lucide="trash-2"></i>
            </button>
          </div>
          <div class="tagline">
            ${running.has(profile.id) ? `<span class="tag running">${t("runningBadge")}</span>` : ""}
            ${profileTags(profile).map((tag) => `<span class="tag">${escapeHtml(translateTag(tag))}</span>`).join("")}
            ${(profile.tags || []).map((tag) => `<span class="tag" style="background:var(--accent);color:white">${escapeHtml(tag)}</span>`).join("")}
          </div>
        </article>
      `,
    )
    .join("");

  $$(".profile-row").forEach((row) => {
    row.addEventListener("click", (event) => {
      if (event.target.closest(".delete-profile") || event.target.closest(".batch-check")) return;
      const profile = state.profiles.find((item) => item.id === row.dataset.profileId);
      loadProfile(profile);
    });
    row.addEventListener("contextmenu", (event) => {
      event.preventDefault();
      showContextMenu(event, row.dataset.profileId);
    });
  });
  $$(".delete-profile").forEach((button) => {
    button.addEventListener("click", async () => deleteProfile(button.dataset.deleteId));
  });
  $$(".batch-check").forEach((cb) => {
    cb.addEventListener("change", () => {
      if (cb.checked) state.selectedProfiles.add(cb.dataset.batchId);
      else state.selectedProfiles.delete(cb.dataset.batchId);
      updateBatchBar();
    });
  });
  renderIcons();
  updateBatchBar();
}

function updateBatchBar() {
  const bar = $("#batchBar");
  const count = $("#batchCount");
  if (!bar || !count) return;
  const n = state.selectedProfiles.size;
  if (n < 2) {
    bar.classList.add("hidden");
    return;
  }
  bar.classList.remove("hidden");
  count.textContent = t("selectedCount").replace("{n}", n);
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => {
    const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" };
    return map[char];
  });
}

function escapeAttr(value) {
  return escapeHtml(value);
}

function safeUrl(value) {
  const raw = String(value || "");
  return /^https?:\/\//i.test(raw) ? raw : "#";
}

async function loadProfiles() {
  state.profiles = await api("/api/profiles");
  if (!state.selectedId && state.profiles[0]) {
    loadProfile(state.profiles[0]);
  } else {
    const selected = state.profiles.find((item) => item.id === state.selectedId);
    if (selected) loadProfile(selected, false);
    renderProfiles();
  }
}

async function saveProfile() {
  const payload = formToProfile();
  const path = state.selectedId ? `/api/profiles/${state.selectedId}` : "/api/profiles";
  const method = state.selectedId ? "PUT" : "POST";
  const saved = await api(path, { method, body: JSON.stringify(payload) });
  state.selectedId = saved.id;
  state.formDirty = false;
  await loadProfiles();
  loadProfile(saved);
  toast(t("profileSaved"));
  return saved;
}

async function deleteProfile(id) {
  const profile = state.profiles.find((item) => item.id === id);
  const label = profile?.name || id;
  if (!confirm(`${t("delete")} "${label}"?`)) return;
  try {
    await api(`/api/profiles/${id}`, { method: "DELETE" });
    if (state.selectedId === id) state.selectedId = null;
    state.selectedProfiles?.delete(id);
    await loadProfiles();
    if (state.profiles[0]) loadProfile(state.profiles[0]);
    else loadProfile(null);
    toast(t("profileDeleted"));
  } catch (err) {
    toast(err.message || String(err));
  }
}

async function cloneSelected() {
  if (!state.selectedId) return;
  const cloned = await api(`/api/profiles/${state.selectedId}/clone`, { method: "POST", body: "{}" });
  await loadProfiles();
  loadProfile(cloned);
  toast(t("profileCloned"));
}

async function openSelectedDir() {
  if (!state.selectedId) return;
  await api(`/api/profiles/${state.selectedId}/open-data-dir`, { method: "POST", body: "{}" });
  toast(t("openDirDone"));
}

function summarizeEnvironmentRisks(result) {
  const risks = Array.isArray(result?.environment_risks) ? result.environment_risks : [];
  const high = risks.filter((r) => r.level === "high");
  const medium = risks.filter((r) => r.level === "medium");
  if (!high.length && !medium.length) return "";
  if (high.length) {
    const first = high[0]?.message || "";
    const extra = high.length > 1 ? ` (+${high.length - 1})` : "";
    return ` · ${t("envRisks")}: ${String(first).slice(0, 90)}${extra}`;
  }
  const first = medium[0]?.message || "";
  return ` · ${t("mediumRisks")}: ${String(first).slice(0, 80)}`;
}

function preflightLaunchHints() {
  // Returns [{code, text, hard}] — hard hints block with a confirm dialog.
  const form = $("#profileForm");
  if (!form) return [];
  const hints = [];
  const engine = form.elements.engine?.value || "camoufox";
  const channel = form.elements.chromium_channel?.value || "";
  const tags = String(form.elements.tags?.value || "").toLowerCase();
  const notes = String(form.elements.notes?.value || "").toLowerCase();
  const aiLike =
    /\b(ai|chatgpt|claude|gemini)\b/.test(tags) ||
    notes.includes("chatgpt") ||
    notes.includes("claude") ||
    notes.includes("gemini") ||
    notes.includes("ai workstation");
  const sysLoaded = Boolean(state.system);
  const chromeOk = Boolean(state.system?.google_chrome?.installed);
  const prOk = Boolean(state.system?.patchright_installed ?? state.system?.chromium_stack?.patchright);
  const pwOk = Boolean(state.system?.playwright_installed ?? state.system?.chromium_stack?.playwright);
  if (engine === "chromium" && sysLoaded) {
    if (!prOk && !pwOk) {
      hints.push({
        code: "chromium_stack_missing",
        hard: true,
        text: `${t("chromiumInstallHint")}: pip install playwright patchright && playwright install chromium && patchright install chromium`,
      });
    } else if (!prOk) {
      hints.push({
        code: "patchright_missing",
        hard: true,
        text: `${t("patchrightMissing")}: pip install patchright && patchright install chromium`,
      });
    }
    if (channel === "chrome" && !chromeOk) {
      hints.push({ code: "chrome_channel_no_chrome", hard: true, text: t("chromeChannelNoChrome") });
    } else if (!channel && chromeOk) {
      hints.push({ code: "suggest_chrome_channel", hard: false, text: t("suggestChromeChannel") });
    }
  }
  if (aiLike) {
    hints.push({ code: "ai_proxy_hint", hard: false, text: t("aiProxyHint") });
  }
  return hints;
}

async function launchSelected() {
  if (!state.selectedId) {
    await saveProfile();
  }
  const hints = preflightLaunchHints();
  const hard = hints.filter((h) => h.hard);
  if (hard.length) {
    const ok = confirm(`${hard.map((h) => h.text).join("\n")}\n\n${t("continueLaunch")}`);
    if (!ok) return;
  } else if (hints.length) {
    // Non-blocking toast for suggestions
    toast(hints[0].text);
  }
  try {
    const result = await api("/api/sessions", {
      method: "POST",
      body: JSON.stringify({ profile_id: state.selectedId }),
    });
    toast(`${t("launched")} ${result.label}${summarizeEnvironmentRisks(result)}`);
    await loadSessions();
  } catch (err) {
    toast(err.message || String(err));
  }
}

async function exportProfiles() {
  const data = await api("/api/profiles/export");
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `camoufox-profiles-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  toast(t("exportDone"));
}

async function importProfiles(file) {
  const text = await file.text();
  const parsed = JSON.parse(text);
  const profiles = Array.isArray(parsed) ? parsed : parsed.profiles;
  if (!Array.isArray(profiles)) {
    throw new Error("Invalid profile export");
  }
  await api("/api/profiles/import", {
    method: "POST",
    body: JSON.stringify({ profiles, replace: false }),
  });
  await loadProfiles();
  toast(t("profileImported"));
}

function renderInstallFlow() {
  const flow = $("#installFlow");
  if (!flow || !state.system?.install_flow) return;
  const labels = {
    install: t("installStep"),
    fetch: t("fetchStep"),
    test: t("testStep"),
  };
  flow.innerHTML = state.system.install_flow
    .map((step, index) => {
      const done = Boolean(step.done);
      const current = !done && state.system.install_flow.slice(0, index).every((item) => item.done);
      return `
        <button class="install-step ${done ? "done" : ""} ${current ? "current" : ""}" data-flow-task="${escapeAttr(step.task)}" type="button">
          <span class="step-index">${done ? "✓" : index + 1}</span>
          <span>
            <strong>${escapeHtml(labels[step.task] || step.label)}</strong>
            <small>${done ? t("done") : current ? t("next") : t("pending")}</small>
          </span>
        </button>
      `;
    })
    .join("");

  $$("[data-flow-task]").forEach((button) => {
    button.addEventListener("click", async () => {
      try {
        await startTask(button.dataset.flowTask);
      } catch (error) {
        toast(error.message);
      }
    });
  });
}

function renderSystem() {
  const status = $("#installStatus");
  const grid = $("#systemGrid");
  const sys = state.system;
  if (!status || !grid) return;
  status.textContent = sys?.camoufox_installed ? t("installed") : sys ? t("missing") : t("checking");
  status.classList.toggle("good", Boolean(sys?.camoufox_installed));
  status.classList.toggle("bad", Boolean(sys && !sys.camoufox_installed));

  const version = (sys?.camoufox_version?.stdout || sys?.camoufox_version?.stderr || t("unavailable") || "").trim() || t("unavailable");
  const path = (sys?.camoufox_path?.stdout || sys?.camoufox_path?.stderr || t("unavailable") || "").trim() || t("unavailable");
  const mirror = sys?.update_mirror || sys?.settings?.update_mirror || "ghproxy";
  const tokenSet = Boolean(sys?.github_token_set || sys?.settings?.github_token_set);
  const geo = sys?.geoip || {};
  const geoipLine = `${geo.geoip2_available ? t("geoipReady") : t("geoipMissing")} · ${geo.mmdb_valid ? t("geoipDbReady") : t("geoipDbMissing")}`;
  const stack = sys?.chromium_stack || {};
  const chrome = sys?.google_chrome || {};
  const pr = sys?.patchright_installed ?? stack.patchright;
  const pw = sys?.playwright_installed ?? stack.playwright;
  const chromiumLine = [
    pw ? t("playwrightReady") : t("playwrightMissing"),
    pr ? t("patchrightReady") : t("patchrightMissing"),
    chrome.installed ? t("chromeDetected") : t("chromeMissing"),
    stack.default_backend ? `${t("defaultBackend")}: ${stack.default_backend}` : "",
  ]
    .filter(Boolean)
    .join(" · ");
  const installHint =
    stack.hint ||
    (!pr
      ? "pip install patchright && patchright install chromium"
      : !pw
        ? "pip install playwright && playwright install chromium"
        : "");
  grid.innerHTML = `
    <dt>${t("appVersion")}</dt><dd>${escapeHtml(sys?.app_version || "")}</dd>
    <dt>${t("python")}</dt><dd>${escapeHtml(sys?.python || "")}</dd>
    <dt>${t("executable")}</dt><dd>${escapeHtml(sys?.executable || "")}</dd>
    <dt>${t("installedField")}</dt><dd>${sys?.camoufox_installed ? t("yes") : t("no")}</dd>
    <dt>${t("version")}</dt><dd>${escapeHtml(version)}</dd>
    <dt>${t("path")}</dt><dd>${escapeHtml(path)}</dd>
    <dt>${t("geoipStatus")}</dt><dd>${escapeHtml(geoipLine)}</dd>
    <dt>${t("chromiumStack")}</dt><dd>${escapeHtml(chromiumLine || t("unavailable"))}</dd>
    <dt>${t("chromiumInstallHint")}</dt><dd style="font-family:ui-monospace,monospace;font-size:12px">${escapeHtml(installHint || "—")}</dd>
    <dt>${t("dataDir")}</dt><dd>${escapeHtml(sys?.data_dir || "")}</dd>
    <dt>${t("updateMirror")}</dt><dd>${escapeHtml(mirror)}</dd>
    <dt>GitHub Token</dt><dd>${tokenSet ? t("yes") : t("no")}</dd>
  `;
  const brandVer = $("#brandVersion");
  if (brandVer) brandVer.textContent = sys?.app_version ? `v${sys.app_version}` : "";
  renderInstallFlow();
  renderSettingsForm();
  syncEngineUi();
}

function renderSettingsForm() {
  const settings = state.system?.settings || {};
  const mirrorSel = $("#updateMirrorSelect");
  if (mirrorSel) {
    mirrorSel.value = settings.update_mirror || state.system?.update_mirror || "ghproxy";
  }
  const hint = $("#settingsTokenHint");
  if (hint) {
    const src = settings.github_token_source || "none";
    if (src === "env") hint.textContent = t("tokenFromEnv");
    else if (src === "stored") hint.textContent = `${t("tokenFromStore")} ${settings.github_token_preview || ""}`.trim();
    else hint.textContent = t("tokenNone");
  }
  const clear = $("#clearGithubToken");
  if (clear) clear.checked = false;
  const tokenInput = $("#githubTokenInput");
  if (tokenInput && !tokenInput.dataset.dirty) tokenInput.value = "";
  const maxSessions = $("#maxConcurrentSessions");
  if (maxSessions) maxSessions.value = String(settings.max_concurrent_sessions ?? 8);
  const idleMin = $("#idleSessionMinutes");
  if (idleMin) idleMin.value = String(settings.idle_session_minutes ?? 0);
  const assignMode = $("#proxyAssignMode");
  if (assignMode) assignMode.value = settings.proxy_assign_mode || "sticky";
  const interval = $("#proxyCheckInterval");
  if (interval) interval.value = String(settings.proxy_check_interval_sec ?? 300);
  const autoCheck = $("#proxyAutoCheck");
  if (autoCheck) autoCheck.checked = settings.proxy_auto_check !== false;
}

async function loadSystem() {
  state.system = await api("/api/system");
  if (state.system?.selfcheck) {
    state.selfCheck = state.system.selfcheck;
    if (state.selfCheck.status === "running" && !state.selfCheckTimer) {
      state.selfCheckTimer = window.setInterval(pollSelfCheck, 1000);
    }
  }
  renderSystem();
  renderSelfCheck();
  updateFirstRunBanner();
}

async function saveSettings() {
  const mirror = $("#updateMirrorSelect")?.value || "ghproxy";
  const clear = Boolean($("#clearGithubToken")?.checked);
  const tokenRaw = ($("#githubTokenInput")?.value || "").trim();
  const body = {
    update_mirror: mirror,
    clear_github_token: clear,
    max_concurrent_sessions: Number($("#maxConcurrentSessions")?.value || 8),
    idle_session_minutes: Number($("#idleSessionMinutes")?.value || 0),
    proxy_assign_mode: $("#proxyAssignMode")?.value || "sticky",
    proxy_check_interval_sec: Number($("#proxyCheckInterval")?.value || 300),
    proxy_auto_check: Boolean($("#proxyAutoCheck")?.checked),
  };
  if (!clear && tokenRaw) body.github_token = tokenRaw;
  const result = await api("/api/settings", {
    method: "PUT",
    body: JSON.stringify(body),
  });
  const tokenInput = $("#githubTokenInput");
  if (tokenInput) {
    tokenInput.value = "";
    delete tokenInput.dataset.dirty;
  }
  toast(t("settingsSaved"));
  await loadSystem();
  return result;
}

async function exportDiagnostics() {
  const result = await api("/api/system/diagnostics", { method: "POST", body: "{}" });
  toast(`${t("diagnosticsExported")}: ${result.path || ""}`);
  return result;
}

async function createBackup() {
  const password = ($("#backupPasswordInput")?.value || "").trim();
  if (password.length < 4) {
    toast(t("backupPasswordRequired"));
    return null;
  }
  const include = Boolean($("#backupIncludeProfiles")?.checked);
  const result = await api("/api/system/backup", {
    method: "POST",
    body: JSON.stringify({ password, include_profiles_dirs: include }),
  });
  const hint = $("#backupHint");
  if (hint) {
    hint.textContent = `${result.path || ""}${result.warning ? ` · ${result.warning}` : ""}`;
  }
  toast(`${t("backupCreated")}: ${result.path || ""}`);
  await loadBackups();
  return result;
}

async function loadBackups() {
  const sel = $("#backupSelect");
  if (!sel) return null;
  try {
    const data = await api("/api/system/backups");
    const items = data.items || [];
    if (!items.length) {
      sel.innerHTML = `<option value="">${t("noBackups")}</option>`;
      return data;
    }
    sel.innerHTML = items
      .map((item) => {
        const sizeKb = item.size ? Math.round(item.size / 1024) : 0;
        const label = `${item.name} (${item.kind || "file"}, ${sizeKb} KB)`;
        return `<option value="${escapeHtml(item.path)}">${escapeHtml(label)}</option>`;
      })
      .join("");
    return data;
  } catch (err) {
    sel.innerHTML = `<option value="">${t("noBackups")}</option>`;
    return null;
  }
}

async function restoreBackup() {
  const password = ($("#backupPasswordInput")?.value || "").trim();
  if (password.length < 4) {
    toast(t("backupPasswordRequired"));
    return null;
  }
  const path = ($("#backupSelect")?.value || "").trim();
  if (!path) {
    toast(t("noBackups"));
    return null;
  }
  if (!confirm(t("restoreConfirm"))) return null;
  const result = await api("/api/system/backup/restore", {
    method: "POST",
    body: JSON.stringify({ password, path, overwrite: true }),
  });
  const hint = $("#backupHint");
  if (hint) {
    hint.textContent = `${t("restoreDone")}: ${result.restored?.length || 0} files` +
      (result.pre_restore_snapshot ? ` · snapshot ${result.pre_restore_snapshot}` : "");
  }
  toast(t("restoreDone"));
  await Promise.all([loadSystem(), loadProfiles(), loadProxies(), loadBackups()]);
  return result;
}

function formatProxyHealthHint(status) {
  if (!status) return "";
  const enabled = status.enabled ? t("proxyHealthEnabled") : t("proxyHealthDisabled");
  const interval = status.interval_seconds != null ? `${status.interval_seconds}s` : "—";
  const running = status.running_pass ? ` · ${t("proxyHealthRunning")}` : "";
  const summary = status.last_summary || {};
  let last = t("proxyHealthNever");
  if (status.last_run_at) {
    const when = new Date(Number(status.last_run_at) * 1000).toLocaleString();
    last = `${when} · ok=${summary.passed ?? 0} fail=${summary.failed ?? 0}`;
  }
  return `${t("proxyHealthStatus")}: ${enabled} · ${interval}${running} · ${last}`;
}

async function loadProxyHealthStatus() {
  const hint = $("#proxyHealthHint");
  if (!hint) return null;
  try {
    const status = await api("/api/proxies/health-status");
    hint.textContent = formatProxyHealthHint(status);
    return status;
  } catch (_) {
    return null;
  }
}

// Batch quality-check: run test+classification for every pool proxy.
async function batchQualityCheck() {
  const items = state.proxies || [];
  if (!items.length) {
    toast(t("noProxiesShort"));
    return;
  }
  const btn = $("#batchQualityBtn");
  const hint = $("#proxyHealthHint");
  btn.disabled = true;
  let done = 0;
  let residential = 0;
  let datacenter = 0;
  try {
    for (const item of items) {
      done += 1;
      if (hint) hint.textContent = `${t("qualityChecking")}: ${done}/${items.length} · ${item.name || item.server || ""}`;
      try {
        const result = await api(`/api/proxies/${escapeAttr(item.id)}/quality-check`, {
          method: "POST",
          body: "{}",
        });
        if (result.ok) {
          if (result.quality?.quality === "residential" || result.quality?.quality === "mobile") residential += 1;
          else if (result.quality?.quality === "datacenter") datacenter += 1;
        }
      } catch (_) {}
    }
    const label = (q) => (q === "residential" || q === "mobile" ? t("qualityResidential") : q === "datacenter" ? t("qualityDatacenter") : t("qualityUnknown"));
    toast(`${t("qualityBatchDone")}: ${items.length} · ${label("residential")} ${residential} · ${label("datacenter")} ${datacenter}`);
  } finally {
    btn.disabled = false;
    if (hint) hint.textContent = "";
  }
  await loadProxies();
}

async function runProxyHealthNow() {
  toast(t("proxyHealthRunning"));
  const result = await api("/api/proxies/health-check", { method: "POST", body: "{}" });
  const hint = $("#proxyHealthHint");
  if (hint) {
    if (result.error && !result.checked) {
      hint.textContent = result.error;
    } else {
      hint.textContent = `${t("proxyHealthDone")}: ok=${result.passed ?? 0} fail=${result.failed ?? 0}`;
    }
  }
  toast(
    result.error && !result.checked
      ? result.error
      : `${t("proxyHealthDone")}: ${result.passed ?? 0}/${result.checked ?? 0}`,
  );
  await Promise.all([loadProxies(), loadProxyHealthStatus()]);
  return result;
}

async function loadSessionResources() {
  const el = $("#sessionResourceHint");
  if (!el) return null;
  try {
    const data = await api("/api/system/resources");
    const mem = data.manager_memory_mb != null ? `${Number(data.manager_memory_mb).toFixed(1)} MB` : "—";
    const idle = data.idle_session_minutes ? `${data.idle_session_minutes}m` : "off";
    el.textContent = `${t("resourceHint")}: ${data.running_sessions ?? 0}/${data.max_concurrent_sessions ?? "?"} · mem ${mem} · idle ${idle}`;
    return data;
  } catch (_) {
    el.textContent = "";
    return null;
  }
}

async function startTask(name) {
  const task = await api(`/api/tasks/${name}`, { method: "POST", body: JSON.stringify({ args: [] }) });
  toast(`${t("taskStarted")}: ${task.label}`);
  await loadTasks();
}

function updateSessionBatchBar(sessions) {
  const bar = $("#sessionBatchBar");
  const count = $("#sessionBatchCount");
  if (!bar || !count) return;
  const runningIds = new Set((sessions || []).filter((s) => String(s.status || "").startsWith("running")).map((s) => s.id));
  for (const id of [...state.selectedSessions]) {
    if (!runningIds.has(id)) state.selectedSessions.delete(id);
  }
  const n = state.selectedSessions.size;
  if (n > 0) {
    bar.classList.remove("hidden");
    count.textContent = `${n}`;
  } else {
    bar.classList.add("hidden");
    count.textContent = "0";
  }
}

async function batchStopSessions() {
  const ids = [...state.selectedSessions];
  if (!ids.length) {
    toast(t("batchStopNone"));
    return;
  }
  if (!confirm(`${t("confirmBatchStop")} (${ids.length})`)) return;
  try {
    const result = await api("/api/sessions/batch-stop", {
      method: "POST",
      body: JSON.stringify({ process_ids: ids }),
    });
    state.selectedSessions.clear();
    toast(`${t("batchStopDone")}: ${result.stopped ?? 0}`);
    await loadSessions();
  } catch (err) {
    toast(err.message);
  }
}

// --- Probe report rendering + cross-engine compare ---
function _flattenProbe(report, prefix = "") {
  const out = {};
  for (const [key, value] of Object.entries(report || {})) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === "object" && !Array.isArray(value)) {
      Object.assign(out, _flattenProbe(value, path));
    } else {
      out[path] = Array.isArray(value) ? value.join(", ") : String(value);
    }
  }
  return out;
}

function _probeEngineLabel(entry) {
  const engine = (entry.engine || "chromium").toLowerCase();
  return engine.startsWith("camoufox") || engine.includes("firefox") ? "Camoufox" : "Chromium";
}

function renderProbeReport(item, report) {
  const others = state.probeReports.filter((r) => r.processId !== item.id);
  if (!others.length) {
    return `<pre class="log" style="max-height:140px">${escapeHtml(JSON.stringify(report, null, 2))}</pre>`;
  }
  const options = others
    .map((r) => `<option value="${escapeAttr(r.processId)}">${escapeHtml(_probeEngineLabel(r) + " · " + r.label + " · " + new Date(r.at).toLocaleTimeString())}</option>`)
    .join("");
  return `
    <details class="probe-compare">
      <summary style="cursor:pointer;font-size:12px;font-weight:650;color:var(--muted);padding:4px 0">${t("probeCompare")}</summary>
      <div style="display:flex;gap:8px;align-items:center;margin:6px 0">
        <select class="probe-compare-select" data-probe-id="${escapeAttr(item.id)}" style="max-width:420px;min-height:28px;font-size:12px">
          <option value="">${t("probeComparePick")}</option>
          ${options}
        </select>
      </div>
      <div class="probe-compare-body" data-compare-for="${escapeAttr(item.id)}"></div>
    </details>`;
}

function renderProbeDiff(baseId, otherId) {
  const base = state.probeReports.find((r) => r.processId === baseId);
  const other = state.probeReports.find((r) => r.processId === otherId);
  if (!base || !other) return "";
  const a = _flattenProbe(base.report);
  const b = _flattenProbe(other.report);
  const keys = [...new Set([...Object.keys(a), ...Object.keys(b)])].sort();
  const rows = keys
    .map((k) => {
      const va = a[k] ?? "—";
      const vb = b[k] ?? "—";
      const diff = va !== vb;
      return `<tr style="${diff ? "background:var(--surface-strong)" : ""}">
        <td style="padding:3px 8px;font-family:var(--mono);font-size:11px">${escapeHtml(k)}</td>
        <td style="padding:3px 8px">${escapeHtml(va)}</td>
        <td style="padding:3px 8px${diff ? ";font-weight:650" : ""}">${escapeHtml(vb)}</td>
      </tr>`;
    })
    .join("");
  return `<div style="display:flex;justify-content:flex-end;margin:4px 0">
      <button class="button secondary probe-export" data-base="${escapeAttr(base.processId)}" data-other="${escapeAttr(other.processId)}" type="button" style="min-height:26px;padding:2px 10px;font-size:11px">${t("probeExport")}</button>
    </div>
    <table style="width:100%;border-collapse:collapse;font-size:12px">
    <thead><tr>
      <th style="text-align:left;padding:3px 8px">${t("probeField")}</th>
      <th style="text-align:left;padding:3px 8px">${escapeHtml(_probeEngineLabel(base))}</th>
      <th style="text-align:left;padding:3px 8px">${escapeHtml(_probeEngineLabel(other))}</th>
    </tr></thead><tbody>${rows}</tbody></table>`;
}

function renderProcesses(selector, processes, stopLabel = t("stop"), isSession = false) {
  const list = $(selector);
  // Preserve user-expanded detail panes across polling re-renders.
  const openDetails = new Set(
    $$(".session-detail.open").map((el) => el.id).filter(Boolean)
  );
  const logScroll = new Map(
    $$("pre.log").map((el) => {
      const pane = el.closest(".session-detail");
      return pane?.id ? [pane.id, el.scrollTop] : null;
    }).filter(Boolean)
  );
  if (!processes.length) {
    list.innerHTML = `<div class="empty"><strong>${t("noProcesses")}</strong><span class="empty-hint">${t("emptySessionsHint")}</span></div>`;
    return;
  }
  list.innerHTML = processes
    .map((item) => {
      const running = item.status === "running";
      const failed = Boolean(item.failed || item.error_message);
      const started = item.started_at ? new Date(item.started_at * 1000) : null;
      const uptimeSec = item.started_at ? Math.max(0, Math.floor((Date.now() - item.started_at * 1000) / 1000)) : null;
      const uptimeStr = uptimeSec != null
        ? `${Math.floor(uptimeSec / 3600)}h ${Math.floor((uptimeSec % 3600) / 60)}m ${uptimeSec % 60}s`
        : "—";
      const statusTag = failed
        ? `<span class="tag failed">${t("failed")}</span>`
        : running
          ? `<span class="tag running">${item.ready ? t("ready") : t("running")}</span>`
          : `<span class="tag failed">${t("stoppedTag")}</span>`;
      const errorBlock = item.error_message
        ? `<div class="session-error"><strong>${t("sessionError")}:</strong> ${escapeHtml(item.error_message)}</div>`
        : "";
      const wsBlock = item.ws_endpoint
        ? `<div class="session-ws">
             <span>${t("wsEndpoint")}: <code>${escapeHtml(item.ws_endpoint)}</code></span>
             <button class="button secondary copy-ws" data-ws="${escapeHtml(item.ws_endpoint)}" type="button" style="min-height:28px;font-size:12px">${t("copyEndpoint")}</button>
           </div>`
        : "";
      const isServer = (item.mode || "browser") === "server";
      const sessionActions =
        isSession && running
          ? `<div class="button-row" style="padding:0 0 6px;gap:6px;flex-wrap:wrap">
               ${
                 isServer
                   ? `<button class="button secondary session-endpoint" data-process-id="${escapeAttr(item.id)}" type="button" style="min-height:28px;font-size:12px">${t("refreshEndpoint")}</button>`
                   : `<button class="button secondary session-navigate" data-process-id="${escapeAttr(item.id)}" type="button" style="min-height:28px;font-size:12px">${t("navigateSession")}</button>
               <button class="button secondary session-probe" data-process-id="${escapeAttr(item.id)}" type="button" style="min-height:28px;font-size:12px">${t("probeFingerprint")}</button>
               <button class="button secondary session-screenshot" data-process-id="${escapeAttr(item.id)}" type="button" style="min-height:28px;font-size:12px">${t("screenshotSession")}</button>
               <button class="button secondary session-evaluate" data-process-id="${escapeAttr(item.id)}" type="button" style="min-height:28px;font-size:12px">${t("evaluateSession")}</button>`
               }
             </div>`
          : "";
      const fpReport = item.fingerprint_report
        ? renderProbeReport(item, item.fingerprint_report)
        : "";
      const idleStr =
        isSession && item.idle_seconds != null
          ? ` · ${t("idleSeconds")} ${Math.max(0, Number(item.idle_seconds) || 0)}s`
          : "";
      const batchCheck =
        isSession && running
          ? `<input type="checkbox" class="session-batch-check" data-session-id="${escapeAttr(item.id)}" ${state.selectedSessions.has(item.id) ? "checked" : ""} />`
          : "";
      return `
        <article class="process-row ${failed ? "has-error" : ""}" data-process-id="${escapeAttr(item.id)}" ${isSession ? 'style="cursor:pointer"' : ""}>
          <div class="row-main">
            <div style="display:flex;gap:10px;align-items:flex-start">
              ${batchCheck}
              <div>
                <div class="row-title">${escapeHtml(item.label)}</div>
                <div class="row-meta">pid ${item.pid} · ${escapeHtml(item.status)} · ${uptimeStr}${item.mode ? ` · ${escapeHtml(item.mode)}` : ""}${idleStr}</div>
              </div>
            </div>
            <div style="display:flex;gap:6px;align-items:center">
              ${isSession ? `<button class="button secondary expand-detail icon-only" data-detail-id="${escapeAttr(item.id)}" type="button" title="${t("detail")}"><i data-lucide="chevron-down"></i></button>` : ""}
              <button class="button ${running ? "danger" : "secondary"} stop-process" data-process-id="${escapeAttr(item.id)}" type="button" ${running ? "" : "disabled"}>
                ${stopLabel}
              </button>
            </div>
          </div>
          <div class="tagline">${statusTag}</div>
          ${errorBlock}
          ${wsBlock}
          ${sessionActions}
          <div class="session-detail" id="detail-${escapeAttr(item.id)}">
            <div class="session-meta-grid">
              <dt>${t("startTime")}</dt>
              <dd>${started ? started.toLocaleString() : "—"}</dd>
              <dt>${t("uptime")}</dt>
              <dd>${uptimeStr}</dd>
              ${item.ws_endpoint ? `<dt>${t("wsEndpoint")}</dt><dd><code>${escapeHtml(item.ws_endpoint)}</code></dd>` : ""}
              ${item.error_message ? `<dt>${t("sessionError")}</dt><dd style="color:var(--danger)">${escapeHtml(item.error_message)}</dd>` : ""}
              ${item.fingerprint_report ? `<dt>${t("fingerprintReport")}</dt><dd>${t("ready")}</dd>` : ""}
            </div>
            ${fpReport}
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
              <span style="font-size:13px;font-weight:650;color:var(--muted)">${t("logs")}</span>
              <button class="button secondary download-logs" data-log-id="${escapeAttr(item.id)}" type="button" style="min-height:28px;font-size:12px">
                <i data-lucide="download"></i> ${t("downloadLogs")}
              </button>
            </div>
            <pre class="log">${escapeHtml((item.logs || []).slice(-120).join("\n") || t("noLogs"))}</pre>
          </div>
        </article>
      `;
    })
    .join("");

  openDetails.forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.classList.add("open");
      const log = el.querySelector("pre.log");
      if (log && logScroll.has(id)) log.scrollTop = logScroll.get(id);
    }
  });

  $$(".stop-process").forEach((button) => {
    button.addEventListener("click", async (e) => {
      e.stopPropagation();
      await api(`/api/processes/${button.dataset.processId}/stop`, { method: "POST", body: "{}" });
      toast(t("stopped"));
      await Promise.all([loadSessions(), loadTasks()]);
    });
  });
  $$(".expand-detail").forEach((button) => {
    button.addEventListener("click", (e) => {
      e.stopPropagation();
      const detail = $(`#detail-${button.dataset.detailId}`);
      if (detail) detail.classList.toggle("open");
    });
  });
  $$(".download-logs").forEach((button) => {
    button.addEventListener("click", async (e) => {
      e.stopPropagation();
      try {
        const headers = {};
        const token = apiToken();
        if (token) headers["X-FoxDesk-Token"] = token;
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 30000);
        const response = await fetch(`/api/sessions/${escapeAttr(button.dataset.logId)}/logs/download`, {
          method: "GET",
          headers,
          signal: controller.signal,
        }).finally(() => clearTimeout(timeoutId));
        if (response.status === 401) {
          toast(t("sessionExpired"));
          setTimeout(() => window.location.reload(), 900);
          throw new Error(t("sessionExpired"));
        }
        if (!response.ok) {
          let detail = response.statusText;
          try {
            const data = await response.json();
            detail = data.detail || detail;
          } catch (_) {}
          throw new Error(detail);
        }
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `session-${button.dataset.logId.slice(0, 8)}.log`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
      } catch (err) {
        toast(err.message);
      }
    });
  });
  $$(".session-batch-check").forEach((cb) => {
    cb.addEventListener("click", (e) => e.stopPropagation());
    cb.addEventListener("change", () => {
      const id = cb.dataset.sessionId;
      if (!id) return;
      if (cb.checked) state.selectedSessions.add(id);
      else state.selectedSessions.delete(id);
      updateSessionBatchBar(processes);
    });
  });
  $$(".copy-ws").forEach((button) => {
    button.addEventListener("click", async (e) => {
      e.stopPropagation();
      try {
        await navigator.clipboard.writeText(button.dataset.ws || "");
        toast(t("copied"));
      } catch (_) {
        toast(button.dataset.ws || "");
      }
    });
  });
  $$(".session-navigate").forEach((button) => {
    button.addEventListener("click", async (e) => {
      e.stopPropagation();
      const url = prompt(t("navigateUrlPrompt"), "https://");
      if (!url) return;
      try {
        const result = await api(`/api/sessions/${button.dataset.processId}/navigate`, {
          method: "POST",
          body: JSON.stringify({ url }),
        });
        toast(result.ok === false ? result.error || t("failed") : `${t("navigateDone")}: ${result.url || url}`);
        await loadSessions();
      } catch (err) {
        toast(err.message);
      }
    });
  });
  $$(".session-probe").forEach((button) => {
    button.addEventListener("click", async (e) => {
      e.stopPropagation();
      try {
        const result = await api(`/api/sessions/${button.dataset.processId}/fingerprint`, {
          method: "POST",
          body: "{}",
        });
        toast(result.ok === false ? result.error || t("failed") : t("probeDone"));
        await loadSessions();
      } catch (err) {
        toast(err.message);
      }
    });
  });
  $$(".session-endpoint").forEach((button) => {
    button.addEventListener("click", async (e) => {
      e.stopPropagation();
      try {
        const result = await api(`/api/sessions/${button.dataset.processId}/endpoint`, {
          method: "POST",
          body: "{}",
        });
        if (result.ws_endpoint) {
          toast(`${t("wsEndpoint")}: ${result.ws_endpoint}`);
        } else {
          toast(result.error || t("failed"));
        }
        await loadSessions();
      } catch (err) {
        toast(err.message);
      }
    });
  });
  $$(".session-screenshot").forEach((button) => {
    button.addEventListener("click", async (e) => {
      e.stopPropagation();
      try {
        const result = await api(`/api/sessions/${button.dataset.processId}/screenshot`, {
          method: "POST",
          body: JSON.stringify({ full_page: false }),
        });
        if (!result.ok || !result.image_base64) {
          toast(result.error || t("failed"));
          return;
        }
        const bin = atob(result.image_base64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
        const blob = new Blob([bytes], { type: result.mime || "image/png" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `session-${String(button.dataset.processId).slice(0, 8)}.png`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
        toast(t("screenshotDone"));
      } catch (err) {
        toast(err.message);
      }
    });
  });
  $$(".session-evaluate").forEach((button) => {
    button.addEventListener("click", async (e) => {
      e.stopPropagation();
      const expression = prompt(t("evaluatePrompt"), "document.title");
      if (expression == null || !String(expression).trim()) return;
      try {
        const result = await api(`/api/sessions/${button.dataset.processId}/evaluate`, {
          method: "POST",
          body: JSON.stringify({ expression: String(expression).trim() }),
        });
        if (result.ok === false) {
          toast(result.error || t("failed"));
          return;
        }
        const preview =
          typeof result.value === "string"
            ? result.value
            : JSON.stringify(result.value, null, 2);
        toast(`${t("evaluateDone")}: ${String(preview || "").slice(0, 180)}`);
      } catch (err) {
        toast(err.message);
      }
    });
  });
  if (isSession) updateSessionBatchBar(processes);
  renderIcons();
}

function updateSessionBadge(sessions) {
  const badge = $("#sessionBadge");
  if (!badge) return;
  const running = (sessions || []).filter((s) => String(s.status || "").startsWith("running")).length;
  if (running > 0) {
    badge.textContent = String(running);
    badge.classList.remove("hidden");
  } else {
    badge.classList.add("hidden");
  }
}

async function loadSessions() {
  const sessions = await api("/api/sessions");
  state.sessions = sessions;
  updateSessionBadge(sessions);
  applySessionFilter();
  // Harvest probe reports for the cross-engine compare view (keep last 24).
  for (const item of sessions || []) {
    if (!item.fingerprint_report) continue;
    const prev = state.probeReports.find((r) => r.processId === item.id);
    if (prev) {
      prev.report = item.fingerprint_report;
      prev.engine = item.engine || prev.engine;
    } else {
      state.probeReports.unshift({
        processId: item.id,
        profileId: item.profile_id || "",
        label: item.label || "",
        engine: item.engine || "",
        report: item.fingerprint_report,
        at: Date.now(),
      });
      if (state.probeReports.length > 24) state.probeReports.pop();
    }
  }
  renderProcesses("#sessionList", sessions, t("stop"), true);
  loadSessionResources().catch(() => {});
  // Keep profile running badges fresh without full reload
  if ($("#profileList")) {
    renderProfiles();
  }
}

// Filter the session list locally (label / pid / engine / mode / tags).
function applySessionFilter() {
  const sessions = state.sessions || [];
  const q = (state.sessionFilter || "").trim().toLowerCase();
  const visible = q
    ? sessions.filter((s) =>
        [
          s.label,
          s.id,
          s.pid != null ? String(s.pid) : "",
          s.engine,
          s.mode,
          (s.tags || []).join(" "),
        ]
          .join(" ")
          .toLowerCase()
          .includes(q)
      )
    : sessions;
  const list = $("#sessionList");
  if (q && !visible.length) {
    list.innerHTML = `<div class="empty"><strong>${t("noMatchingSessions")}</strong><span class="empty-hint">${escapeHtml(q)}</span></div>`;
    return;
  }
  renderProcesses("#sessionList", visible, t("stop"), true);
}

async function loadTasks() {
  const tasks = await api("/api/tasks");
  renderProcesses("#taskList", tasks, t("terminate"), false);
}

async function loadChannels() {
  try {
    state.channels = await api("/api/channels");
    renderChannels();
  } catch (_) {}
}

function renderChannels() {
  const selector = $("#channelSelector");
  const customRow = $("#channelCustomRow");
  if (!selector) return;
  selector.innerHTML = state.channels
    .map((ch) => `<button type="button" class="${ch.id === state.selectedChannel ? "active" : ""}" data-channel="${escapeAttr(ch.id)}">${(() => { const k = "channel" + ch.id.charAt(0).toUpperCase() + ch.id.slice(1); const dict = i18n[state.lang] || i18n.zh; return dict[k] !== undefined ? t(k) : escapeHtml(ch.name); })()}</button>`)
    .join("");
  selector.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedChannel = btn.dataset.channel;
      renderChannels();
      if (customRow) customRow.style.display = btn.dataset.channel === "custom" ? "block" : "none";
    });
  });
}

async function channelFetch() {
  const channel = state.channels.find((ch) => ch.id === state.selectedChannel);
  if (!channel) return;
  if (channel.id === "custom") {
    const url = $("#customMirrorInput")?.value?.trim();
    if (!url) return toast(t("mirrorUrlRequired"));
    await api("/api/channels", { method: "PUT", body: JSON.stringify({ id: "custom", prefix: url }) });
  }
  const result = await api(`/api/channels/${state.selectedChannel}/fetch`, { method: "POST", body: JSON.stringify({ args: [] }) });
  toast(`${t("taskStarted")}: ${result.label}`);
  await loadTasks();
}

async function testProxy() {
  const form = $("#profileForm");
  const data = new FormData(form);
  const server = data.get("proxy_server") || "";
  const username = data.get("proxy_username") || "";
  const password = data.get("proxy_password") || "";
  if (!server) {
    toast(t("proxyFailed"));
    return;
  }
  const resultEl = $("#proxyResult");
  const btn = $("#testProxyBtn");
  btn.disabled = true;
  resultEl.innerHTML = `<span class="proxy-result" style="background:var(--surface-strong);color:var(--muted)">${t("testing")}</span>`;
  try {
    const result = await api("/api/proxy/test", {
      method: "POST",
      body: JSON.stringify({ server, username, password }),
    });
    if (result.ok) {
      resultEl.innerHTML = `<span class="proxy-result ok">${t("proxyOk")} · ${t("exitIp")}: ${escapeHtml(result.exit_ip)} · ${t("latency")}: ${escapeHtml(result.latency_ms)}ms</span>`;
    } else {
      resultEl.innerHTML = `<span class="proxy-result fail">${t("proxyFailed")} · ${escapeHtml(result.error)}</span>`;
    }
  } catch (err) {
    resultEl.innerHTML = `<span class="proxy-result fail">${t("proxyFailed")} · ${escapeHtml(err.message)}</span>`;
  } finally {
    btn.disabled = false;
  }
}

// --- Proxy geo + one-click environment matching ---
let lastProxyGeo = null;

function invalidateProxyGeo() {
  lastProxyGeo = null;
  const btn = $("#matchEnvBtn");
  if (btn) btn.style.display = "none";
}

async function fetchProxyGeo() {
  const form = $("#profileForm");
  const data = new FormData(form);
  const server = data.get("proxy_server") || "";
  const username = data.get("proxy_username") || "";
  const password = data.get("proxy_password") || "";
  if (!server) return toast(t("proxyFailed"));
  const resultEl = $("#proxyResult");
  const btn = $("#proxyGeoBtn");
  btn.disabled = true;
  resultEl.innerHTML = `<span class="proxy-result" style="background:var(--surface-strong);color:var(--muted)">${t("testing")}</span>`;
  try {
    const geo = await api("/api/proxy/geo", {
      method: "POST",
      body: JSON.stringify({ server, username, password }),
    });
    if (!geo.ok) {
      lastProxyGeo = null;
      $("#matchEnvBtn").style.display = "none";
      resultEl.innerHTML = `<span class="proxy-result fail">${t("proxyFailed")} · ${escapeHtml(geo.error)}</span>`;
      return;
    }
    lastProxyGeo = geo;
    const ctype = geo.connection_type === "residential" ? t("geoResidential")
      : (geo.connection_type === "datacenter" || geo.connection_type === "hosting") ? t("geoHosting")
      : t("geoUnknownType");
    resultEl.innerHTML = `<span class="proxy-result ok">${escapeHtml(geo.country || "")} (${escapeHtml(geo.country_code || "")}) · ${t("timezone")}: ${escapeHtml(geo.timezone || "?")} · ${ctype}${geo.org ? " · " + escapeHtml(geo.org) : ""}</span>`;
    $("#matchEnvBtn").style.display = "";
  } catch (err) {
    lastProxyGeo = null;
    resultEl.innerHTML = `<span class="proxy-result fail">${t("proxyFailed")} · ${escapeHtml(err.message)}</span>`;
  } finally {
    btn.disabled = false;
  }
}

function matchProxyEnv() {
  if (!lastProxyGeo) return;
  const form = $("#profileForm");
  if (lastProxyGeo.timezone && form.elements.timezone) {
    form.elements.timezone.value = lastProxyGeo.timezone;
  }
  if (lastProxyGeo.suggested_locale && form.elements.locale) {
    form.elements.locale.value = lastProxyGeo.suggested_locale;
    if (form.elements.fp_locale) form.elements.fp_locale.value = lastProxyGeo.suggested_locale;
  }
  markFormDirty();
  toast(
    `${t("envMatched")}: ${lastProxyGeo.timezone || "?"} / ${lastProxyGeo.suggested_locale || "?"}` +
      (lastProxyGeo.connection_type !== "residential" ? ` · ${t("geoHostingWarn")}` : "")
  );
}

// --- Batch apply timezone/locale/font pack ---
async function batchApplyEnv() {
  const ids = [...state.selectedProfiles];
  if (!ids.length) return;
  const tz = $("#batchTimezoneInput")?.value?.trim() || "";
  const locale = $("#batchLocaleInput")?.value?.trim() || "";
  const fontPack = $("#batchFontPackSelect")?.value;
  const body = { profile_ids: ids };
  if (tz) body.timezone = tz;
  if (locale) body.locale = locale;
  if (fontPack !== undefined && fontPack !== null && fontPack !== "") body.font_pack = fontPack;
  try {
    const result = await api("/api/profiles/batch-update", {
      method: "POST",
      body: JSON.stringify(body),
    });
    toast(`${t("envMatched")}: ${result.updated} / ${ids.length}`);
    await loadProfiles();
    updateBatchBar();
  } catch (err) {
    toast(err.message);
  }
}

async function batchStart() {
  const ids = [...state.selectedProfiles];
  if (ids.length < 2) return;
  try {
    const result = await api("/api/sessions/batch", {
      method: "POST",
      body: JSON.stringify({ profile_ids: ids }),
    });
    toast(`${t("batchStart")}: ${result.started} / ${ids.length}`);
    state.selectedProfiles.clear();
    updateBatchBar();
    renderProfiles();
    await loadSessions();
  } catch (err) {
    toast(err.message);
  }
}

// --- Random Fingerprint ---
async function randomFingerprint() {
  try {
    const result = await api("/api/fingerprint/generate?target_os=auto", { method: "POST", body: "{}" });
    const form = $("#profileForm");
    if (result.navigator_platform) form.elements.navigator_platform.value = result.navigator_platform;
    if (result.navigator_vendor) form.elements.navigator_vendor.value = result.navigator_vendor;
    if (result.screen_width) form.elements.screen_width.value = result.screen_width;
    if (result.screen_height) form.elements.screen_height.value = result.screen_height;
    if (result.screen_color_depth) form.elements.screen_color_depth.value = result.screen_color_depth;
    if (result.device_pixel_ratio) form.elements.device_pixel_ratio.value = result.device_pixel_ratio;
    if (result.webgl_vendor) form.elements.webgl_vendor.value = result.webgl_vendor;
    if (result.webgl_renderer) form.elements.webgl_renderer.value = result.webgl_renderer;
    if (result.timezone) form.elements.timezone.value = result.timezone;
    if (result.locale) {
      if (form.elements.fp_locale) form.elements.fp_locale.value = result.locale;
      if (form.elements.locale) form.elements.locale.value = result.locale;
    }
    if (result.webrtc_mode) form.elements.webrtc_mode.value = result.webrtc_mode;
    if (result.media_devices) form.elements.media_devices.value = result.media_devices;
    toast(t("fingerprintGenerated"));
  } catch (err) {
    toast(err.message);
  }
}

// --- Cookie Export/Import ---
async function exportCookies() {
  if (!state.selectedId) return;
  try {
    const result = await api(`/api/profiles/${state.selectedId}/cookies`);
    const blob = new Blob([JSON.stringify(result.cookies, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `cookies-${state.selectedId.slice(0, 8)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    toast(`${t("exported")} ${result.count} ${t("cookies")}`);
  } catch (err) {
    toast(err.message);
  }
}

async function importCookies() {
  if (!state.selectedId) return;
  const input = document.createElement("input");
  input.type = "file";
  input.accept = ".json,.txt,.cookies";
  input.onchange = async () => {
    const file = input.files[0];
    if (!file) return;
    try {
      const text = await file.text();
      let body;
      const name = (file.name || "").toLowerCase();
      if (name.endsWith(".json") || text.trim().startsWith("[") || text.trim().startsWith("{")) {
        const data = JSON.parse(text);
        const cookies = Array.isArray(data) ? data : data.cookies || [];
        body = { cookies };
      } else {
        body = { text, format: "netscape" };
      }
      const result = await api(`/api/profiles/${state.selectedId}/cookies`, {
        method: "POST",
        body: JSON.stringify(body),
      });
      toast(`${t("imported")} ${result.count ?? 0} ${t("cookies")}`);
    } catch (err) {
      toast(err.message);
    }
  };
  input.click();
}

// --- Proxy Pool ---
async function loadProxies() {
  try {
    state.proxies = await api("/api/proxies");
  } catch (_) {
    state.proxies = [];
  }
  fillProxySelect($("#proxyPoolSelect")?.value || "");
  renderProxyPool();
  loadProxyHealthStatus().catch(() => {});
  loadSubscriptions().catch(() => {});
}

// ── Managed subscriptions (auto-refresh) ──
async function loadSubscriptions() {
  try {
    const data = await api("/api/proxies/subscriptions");
    state.subscriptions = data.subscriptions || [];
  } catch (_) {
    state.subscriptions = [];
  }
  renderSubscriptions();
}

function renderSubscriptions() {
  const list = $("#subscriptionList");
  if (!list) return;
  const subs = state.subscriptions || [];
  if (!subs.length) {
    list.innerHTML = `<div class="empty"><strong>${t("subNoSubs")}</strong><span class="empty-hint">${t("subNoSubsHint")}</span></div>`;
    return;
  }
  list.innerHTML = subs
    .map((s) => {
      const statusTag =
        s.last_status === "ok"
          ? `<span class="tag running"><i data-lucide="check"></i>${t("subLastRefresh")} ${escapeHtml(String(s.last_count || 0))} ${t("subNodes")}</span>`
          : s.last_status === "error"
            ? `<span class="tag failed"><i data-lucide="alert-triangle"></i>${escapeHtml(s.last_error || "error")}</span>`
            : `<span class="tag">${t("subNever")}</span>`;
      const intervalStr = (s.interval_minutes || 0) > 0 ? `${s.interval_minutes}m` : t("subManual");
      return `
        <article class="plugin-row" data-sub-id="${escapeAttr(s.id)}">
          <div class="row-main">
            <div style="min-width:0">
              <div class="row-title">${escapeHtml(s.name || s.url)}</div>
              <div class="row-meta" title="${escapeAttr(s.url)}" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(s.url)}</div>
              <div class="tagline" style="padding:6px 0 0">
                <span class="tag p0"><i data-lucide="clock"></i>${escapeHtml(intervalStr)}</span>
                ${statusTag}
              </div>
            </div>
            <div style="display:flex;gap:7px;align-items:center;flex-wrap:wrap">
              <label style="display:flex;align-items:center;gap:6px;margin:0;font-size:12px;color:var(--muted)">
                <input type="checkbox" class="sub-toggle" ${s.enabled ? "checked" : ""} />
                <span>${t("subEnable")}</span>
              </label>
              <button class="button secondary sub-refresh" type="button" style="min-height:28px;font-size:12px">${t("refresh")}</button>
              <button class="button danger sub-delete" type="button" style="min-height:28px;font-size:12px">${t("delete")}</button>
            </div>
          </div>
        </article>`;
    })
    .join("");
  renderIcons();
}

function renderProxyPool() {
  const list = $("#proxyPoolList");
  if (!list) return;
  if (!state.proxies.length) {
    list.innerHTML = `<div class="empty"><strong>${t("noProxiesShort")}</strong><span class="empty-hint">${t("emptyProxiesHint")}</span></div>`;
    return;
  }
  list.innerHTML = state.proxies
    .map((p) => {
      const isTunnel = p.kind === "tunnel";
      const bridgeStatus = isTunnel && p.bridge_port
        ? `<span class="tag running"><i data-lucide="radio"></i>SOCKS :${escapeHtml(String(p.bridge_port))}</span>`
        : isTunnel
          ? `<span class="tag"><i data-lucide="unlink"></i>${t("bridgeStopped")}</span>`
          : "";
      const typeTag = isTunnel
        ? `<span class="tag p0">VLESS</span>`
        : "";
      const bridgeBtn = isTunnel
        ? `<button class="button secondary proxy-bridge" data-proxy-id="${escapeHtml(p.id)}" data-action="${p.bridge_running ? "stop" : "start"}" type="button">${p.bridge_running ? t("bridgeStop") : t("bridgeStart")}</button>`
        : "";
      const testTag =
        p.last_ok === true
          ? `<span class="tag running">${t("proxyOk")}${p.last_exit_ip ? ` · ${escapeHtml(p.last_exit_ip)}` : ""}</span>`
          : p.last_ok === false
            ? `<span class="tag failed">${t("proxyFailed")}</span>`
            : `<span class="tag">${t("neverTested")}</span>`;
      // Exit-IP quality + geo (persisted by quality-check / proxy-geo)
      const geo = p.last_geo && p.last_geo.ok !== false ? p.last_geo : null;
      const geoBits = [];
      if (geo?.country || geo?.country_code) {
        geoBits.push(`${geo.country || ""}${geo.country_code ? ` (${geo.country_code})` : ""}`.trim());
      }
      if (geo?.timezone) geoBits.push(geo.timezone);
      const geoTag = geoBits.length
        ? `<span class="tag"><i data-lucide="map-pin"></i>${escapeHtml(geoBits.join(" · "))}</span>`
        : "";
      const qualityClass = p.quality === "residential" || p.quality === "mobile"
        ? "running"
        : p.quality === "datacenter"
          ? "failed"
          : "";
      const qualityLabel = p.quality === "residential"
        ? t("qualityResidential")
        : p.quality === "mobile"
          ? t("qualityMobile")
          : p.quality === "datacenter"
            ? t("qualityDatacenter")
            : "";
      const qualityTag = qualityLabel
        ? `<span class="tag ${qualityClass}"><i data-lucide="shield-half"></i>${qualityLabel}</span>`
        : "";
      return `
        <article class="process-row" data-proxy-id="${escapeHtml(p.id)}">
          <div class="row-main">
            <div>
              <div class="row-title">${escapeHtml(p.name || p.server || p.id)}</div>
              <div class="row-meta">${escapeHtml(p.server || "")}${p.username ? ` · ${escapeHtml(p.username)}` : ""}</div>
            </div>
            <div style="display:flex;gap:6px;align-items:center">
              ${bridgeBtn}
              <button class="button secondary proxy-quality" data-proxy-id="${escapeHtml(p.id)}" type="button">${t("qualityCheck")}</button>
              <button class="button secondary proxy-test" data-proxy-id="${escapeHtml(p.id)}" type="button">${t("testProxy")}</button>
              <button class="button secondary proxy-assign" data-proxy-id="${escapeHtml(p.id)}" type="button">${t("assignProxy")}</button>
              <button class="button secondary proxy-assign-match" data-proxy-id="${escapeHtml(p.id)}" type="button" title="${t("assignMatchHint")}">${t("assignMatch")}</button>
              <button class="button danger proxy-delete icon-only" data-proxy-id="${escapeHtml(p.id)}" type="button" title="${t("delete")}"><i data-lucide="trash-2"></i></button>
            </div>
          </div>
          <div class="tagline">${typeTag}${testTag}${geoTag}${qualityTag}${bridgeStatus}</div>
        </article>
      `;
    })
    .join("");

  $$(".proxy-test").forEach((btn) => {
    btn.addEventListener("click", async () => {
      btn.disabled = true;
      try {
        const result = await api(`/api/proxies/${btn.dataset.proxyId}/test`, { method: "POST", body: "{}" });
        toast(result.ok ? `${t("proxyOk")} ${result.exit_ip || ""}` : `${t("proxyFailed")}: ${result.error || ""}`);
        await loadProxies();
      } catch (err) {
        toast(err.message);
      } finally {
        btn.disabled = false;
      }
    });
  });
  $$(".proxy-bridge").forEach((btn) => {
    btn.addEventListener("click", async () => {
      btn.disabled = true;
      try {
        const action = btn.dataset.action === "stop" ? "stop" : "start";
        const result = await api(`/api/proxies/${escapeAttr(btn.dataset.proxyId)}/bridge`, {
          method: "POST",
          body: JSON.stringify({ action }),
        });
        if (result.ok) {
          toast(result.running ? `${t("bridgeRunning")}: SOCKS :${result.port}` : t("bridgeStoppedMsg"));
        } else {
          toast(`${t("proxyFailed")}: ${result.error || ""}`);
        }
        await loadProxies();
      } catch (err) {
        toast(err.message);
      } finally {
        btn.disabled = false;
      }
    });
  });
  $("#subscriptionImportBtn")?.addEventListener("click", async () => {
    const url = $("#subscriptionUrlInput")?.value?.trim() || "";
    if (!url) return toast(t("mirrorUrlRequired"));
    const btn = $("#subscriptionImportBtn");
    btn.disabled = true;
    try {
      const result = await api("/api/proxies/import-subscription", {
        method: "POST",
        body: JSON.stringify({ url }),
      });
      toast(`${t("subscriptionDone")}: ${result.imported}/${result.fetched_lines}`);
      $("#subscriptionUrlInput").value = "";
      await loadProxies();
    } catch (err) {
      toast(err.message);
    } finally {
      btn.disabled = false;
    }
  });
  // Managed subscriptions (auto-refresh)
  $("#subAddBtn")?.addEventListener("click", async () => {
    const url = $("#subUrlInput")?.value?.trim() || "";
    if (!url) return toast(t("mirrorUrlRequired"));
    const btn = $("#subAddBtn");
    btn.disabled = true;
    try {
      const result = await api("/api/proxies/subscriptions", {
        method: "POST",
        body: JSON.stringify({
          url,
          name: $("#subNameInput")?.value?.trim() || "",
          interval_minutes: Number($("#subIntervalInput")?.value || 360),
        }),
      });
      const sub = result.subscription || {};
      if (result.ok) {
        toast(`${t("subAdded")}: ${result.imported ?? 0} ${t("subNodes")}`);
      } else {
        toast(`${t("proxyFailed")}: ${result.error || ""}`);
      }
      $("#subUrlInput").value = "";
      $("#subNameInput").value = "";
      await loadProxies();
      const hint = $("#subscriptionHint");
      if (hint && sub.last_error) hint.textContent = sub.last_error;
      else if (hint) hint.textContent = "";
    } catch (err) {
      toast(err.message);
    } finally {
      btn.disabled = false;
    }
  });
  $("#subRefreshAllBtn")?.addEventListener("click", async () => {
    const btn = $("#subRefreshAllBtn");
    btn.disabled = true;
    try {
      await api("/api/proxies/subscriptions/refresh-all", { method: "POST", body: "{}" });
      await loadProxies();
      toast(t("subRefreshed"));
    } catch (err) {
      toast(err.message);
    } finally {
      btn.disabled = false;
    }
  });
  $("#subscriptionList")?.addEventListener("click", async (e) => {
    const row = e.target.closest?.("[data-sub-id]");
    if (!row) return;
    const subId = row.dataset.subId;
    if (e.target.closest(".sub-refresh")) {
      try {
        const result = await api(`/api/proxies/subscriptions/${encodeURIComponent(subId)}/refresh`, {
          method: "POST",
          body: "{}",
        });
        if (!result.ok) toast(`${t("proxyFailed")}: ${result.error || ""}`);
        else toast(`${t("subRefreshed")}: ${result.imported ?? 0} ${t("subNodes")}`);
        await loadProxies();
      } catch (err) {
        toast(err.message);
      }
    } else if (e.target.closest(".sub-delete")) {
      const removeNodes = confirm(t("subConfirmDelete"));
      try {
        await api(`/api/proxies/subscriptions/${encodeURIComponent(subId)}?delete_nodes=${removeNodes}`, {
          method: "DELETE",
        });
        await loadProxies();
        toast(t("subDeleted"));
      } catch (err) {
        toast(err.message);
      }
    }
  });
  $("#subscriptionList")?.addEventListener("change", async (e) => {
    const toggle = e.target.closest?.(".sub-toggle");
    if (!toggle) return;
    const row = toggle.closest("[data-sub-id]");
    if (!row) return;
    try {
      await api(`/api/proxies/subscriptions/${encodeURIComponent(row.dataset.subId)}`, {
        method: "PATCH",
        body: JSON.stringify({ enabled: toggle.checked }),
      });
    } catch (err) {
      toast(err.message);
      toggle.checked = !toggle.checked;
    }
  });
  $$(".proxy-quality").forEach((btn) => {
    btn.addEventListener("click", async () => {
      btn.disabled = true;
      try {
        const result = await api(`/api/proxies/${btn.dataset.proxyId}/quality-check`, { method: "POST", body: "{}" });
        if (!result.ok) {
          toast(`${t("proxyFailed")}: ${result.test?.error || ""}`);
        } else {
          const q = result.quality?.quality || "unknown";
          const label = q === "residential" ? t("qualityResidential") : q === "mobile" ? t("qualityMobile") : q === "datacenter" ? t("qualityDatacenter") : t("qualityUnknown");
          toast(`${t("qualityCheckDone")}: ${label}${result.quality?.org ? ` · ${result.quality.org}` : ""}`);
        }
        await loadProxies();
      } catch (err) {
        toast(err.message);
      } finally {
        btn.disabled = false;
      }
    });
  });
  $$(".proxy-delete").forEach((btn) => {
    btn.addEventListener("click", async () => {
      if (!confirm(t("delete") + "?")) return;
      await api(`/api/proxies/${btn.dataset.proxyId}`, { method: "DELETE" });
      toast(t("proxyDeleted"));
      await loadProxies();
    });
  });
  $$(".proxy-assign").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const ids = [...state.selectedProfiles];
      if (!ids.length && state.selectedId) ids.push(state.selectedId);
      if (!ids.length) {
        toast(t("choose"));
        return;
      }
      await api("/api/proxies/assign", {
        method: "POST",
        body: JSON.stringify({ profile_ids: ids, proxy_id: btn.dataset.proxyId }),
      });
      toast(t("profileSaved"));
      await loadProfiles();
    });
  });
  renderIcons();
}

async function addProxyFromForm() {
  const name = $("#proxyNameInput")?.value?.trim() || "";
  const server = $("#proxyServerInput")?.value?.trim() || "";
  const username = $("#proxyUserInput")?.value?.trim() || "";
  const password = $("#proxyPassInput")?.value || "";
  if (!server) {
    toast(t("proxyFailed"));
    return;
  }
  await api("/api/proxies", {
    method: "POST",
    body: JSON.stringify({ name, server, username, password }),
  });
  $("#proxyNameInput").value = "";
  $("#proxyServerInput").value = "";
  $("#proxyUserInput").value = "";
  $("#proxyPassInput").value = "";
  toast(t("proxyCreated"));
  await loadProxies();
}

async function importProxyPool() {
  const textarea = $("#proxyPoolImportInput");
  if (!textarea) return;
  const lines = textarea.value.split("\n").map((l) => l.trim()).filter(Boolean);
  if (!lines.length) return;
  const result = await api("/api/proxies/import", {
    method: "POST",
    body: JSON.stringify({ lines, replace: false }),
  });
  textarea.value = "";
  toast(`${t("proxyImported")}: ${result.count}`);
  await loadProxies();
}

// --- Templates ---
async function loadTemplates() {
  try {
    state.templates = await api("/api/templates");
  } catch (_) {
    state.templates = [];
  }
  renderTemplates();
}

function renderTemplates() {
  const bar = $("#templateBar");
  if (!bar) return;
  if (!state.templates.length) {
    bar.innerHTML = "";
    bar.style.display = "none";
    return;
  }
  bar.style.display = "flex";
  bar.innerHTML = state.templates
    .map((tpl) => {
      const name = typeof tpl.name === "object" ? tpl.name[state.lang] || tpl.name.en || tpl.id : tpl.name;
      const desc = typeof tpl.description === "object" ? tpl.description[state.lang] || tpl.description.en || "" : tpl.description || "";
      return `<button type="button" class="template-chip" data-template-id="${escapeHtml(tpl.id)}" title="${escapeHtml(desc)}">${escapeHtml(name)}</button>`;
    })
    .join("");
  bar.querySelectorAll("[data-template-id]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        const created = await api(`/api/templates/${btn.dataset.templateId}/create`, { method: "POST", body: "{}" });
        toast(t("templateCreated"));
        await loadProfiles();
        loadProfile(created);
      } catch (err) {
        toast(err.message);
      }
    });
  });
}

// --- Guided first-run setup (auto install environment) ---
function setupStepLabel(id) {
  const map = {
    check: t("setupStepCheck"),
    package: t("setupStepPackage"),
    fetch: t("setupStepFetch"),
    verify: t("setupStepVerify"),
  };
  return map[id] || id;
}

function setupStatusLabel(status, currentStep) {
  if (status === "done") return t("setupDone");
  if (status === "failed") return t("setupFailed");
  if (currentStep === "package") return t("setupInstalling");
  if (currentStep === "fetch") return t("setupDownloading");
  if (currentStep === "verify") return t("setupVerifying");
  return t("setupPreparing");
}

function renderSetupWizard() {
  const overlay = $("#setupOverlay");
  if (!overlay) return;
  const setup = state.setup || {};
  const steps = setup.steps || [];
  const progress = Number(setup.progress || 0);
  const fill = $("#setupProgressFill");
  const pct = $("#setupProgressPct");
  const statusText = $("#setupStatusText");
  const stepsEl = $("#setupSteps");
  const logEl = $("#setupLog");
  const retryBtn = $("#setupRetryBtn");
  const continueBtn = $("#setupContinueBtn");

  if (fill) fill.style.width = `${Math.max(0, Math.min(100, progress))}%`;
  if (pct) pct.textContent = `${Math.max(0, Math.min(100, progress))}%`;
  if (statusText) statusText.textContent = setupStatusLabel(setup.status, setup.current_step);

  if (stepsEl) {
    const statusLabel = (st) => {
      if (st === "done") return t("stepDone");
      if (st === "skipped") return t("stepSkipped");
      if (st === "failed") return t("stepFailed");
      if (st === "running") return t("stepRunning");
      return t("stepPending");
    };
    stepsEl.innerHTML = steps
      .map((step) => {
        const st = step.status || "pending";
        const icon =
          st === "done" || st === "skipped"
            ? "✓"
            : st === "failed"
              ? "!"
              : st === "running"
                ? "…"
                : "·";
        return `<li class="${escapeHtml(st)}">
          <span class="step-icon">${icon}</span>
          <span>${escapeHtml(setupStepLabel(step.id) || step.label || step.id)}</span>
          <span class="step-status" data-status="${escapeHtml(st)}">${escapeHtml(statusLabel(st))}</span>
          ${step.detail ? `<div class="step-detail">${escapeHtml(step.detail)}</div>` : ""}
        </li>`;
      })
      .join("");
  }

  if (logEl) {
    const logs = setup.logs || [];
    logEl.textContent = logs.slice(-80).join("\n") || "…";
    logEl.scrollTop = logEl.scrollHeight;
  }

  $$("[data-setup-channel]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.setupChannel === state.setupChannel);
    btn.disabled = setup.status === "running";
  });

  if (retryBtn) retryBtn.disabled = setup.status === "running";
  if (continueBtn) {
    const ready = setup.status === "done" || (state.system && state.system.camoufox_installed && !state.system.needs_setup);
    continueBtn.disabled = !ready;
  }

  if (state.setupBlocking) overlay.classList.remove("hidden");
  else overlay.classList.add("hidden");
  renderIcons();
}

function showSetupWizard(blocking = true) {
  state.setupBlocking = blocking;
  renderSetupWizard();
}

function hideSetupWizard() {
  state.setupBlocking = false;
  stopSetupPolling();
  $("#setupOverlay")?.classList.add("hidden");
}

function stopSetupPolling() {
  if (state.setupPollTimer) {
    window.clearInterval(state.setupPollTimer);
    state.setupPollTimer = null;
  }
}

async function pollSetupStatus() {
  try {
    state.setup = await api("/api/setup/status");
    renderSetupWizard();
    if (state.setup.status === "done") {
      stopSetupPolling();
      await loadSystem();
      // Auto-enter app after short delay so user sees success state
      window.setTimeout(() => {
        if (state.setup?.status === "done") hideSetupWizard();
      }, 700);
    } else if (state.setup.status === "failed") {
      stopSetupPolling();
    }
  } catch (_) {
    // keep polling; transient errors during long fetch are possible
  }
}

async function startGuidedSetup({ force = false } = {}) {
  showSetupWizard(true);
  try {
    state.setup = await api("/api/setup/start", {
      method: "POST",
      body: JSON.stringify({
        channel: state.setupChannel || "github",
        auto: true,
        force,
      }),
    });
    state.setupAutoStarted = true;
    renderSetupWizard();
    stopSetupPolling();
    state.setupPollTimer = window.setInterval(pollSetupStatus, 1200);
    await pollSetupStatus();
  } catch (err) {
    toast(err.message);
    state.setup = {
      status: "failed",
      error: err.message,
      steps: [],
      logs: [err.message],
      progress: 0,
    };
    renderSetupWizard();
  }
}

async function maybeAutoSetup() {
  const sys = state.system;
  if (!sys) return;
  const needs = Boolean(sys.needs_setup || sys.first_run || !sys.camoufox_installed);
  const setup = sys.setup || state.setup || {};
  if (setup.status === "running") {
    state.setup = setup;
    showSetupWizard(true);
    if (!state.setupPollTimer) {
      state.setupPollTimer = window.setInterval(pollSetupStatus, 1200);
    }
    return;
  }
  if (needs) {
    // Force guided setup — do not allow silent dismiss on first install
    if (!state.setupAutoStarted || setup.status === "failed" || setup.status === "idle") {
      await startGuidedSetup({ force: setup.status === "failed" });
    } else {
      state.setup = setup;
      showSetupWizard(true);
    }
    return;
  }
  // Ready: only show wizard if user opened it manually
  if (!state.setupBlocking) {
    hideSetupWizard();
  }
}

function updateFirstRunBanner() {
  // Legacy banner removed — guided overlay handles first-run.
  maybeAutoSetup().catch(() => {});
}

async function runHealthCheck() {
  const el = $("#healthResult");
  try {
    if (el) el.textContent = t("checking") + "...";
    const result = await api("/api/system/health", { method: "POST", body: "{}" });
    const ok = Boolean(result.ok);
    const detail = result.error
      || (result.checks ? `path=${result.checks.path_value || "?"} · ${result.checks.version || ""}` : "")
      || result.detail
      || "";
    if (el) {
      el.innerHTML = ok
        ? `<span style="color:var(--success)">${t("healthOk")}</span> · ${escapeHtml(detail)}`
        : `<span style="color:var(--danger)">${t("healthFail")}</span> · ${escapeHtml(detail || JSON.stringify(result.checks || result))}`;
    }
    toast(ok ? t("healthOk") : t("healthFail"));
    await loadSystem();
  } catch (err) {
    if (el) el.innerHTML = `<span style="color:var(--danger)">${escapeHtml(err.message)}</span>`;
    toast(err.message);
  }
}

async function runCleanupRuntime() {
  if (!confirm(t("confirmCleanup"))) return;
  try {
    const result = await api("/api/system/cleanup-runtime", { method: "POST", body: "{}" });
    toast(`${t("runtimeCleaned")}: ${result.removed ?? 0}`);
  } catch (err) {
    toast(err.message);
  }
}

// --- Self-check & auto-repair ---
function selfCheckItemLabel(id) {
  const map = {
    data_dir: t("checkDataDir"),
    package: t("checkPackage"),
    geoip_extra: t("checkGeoipExtra"),
    datapoints: t("checkDatapoints"),
    browser: t("checkBrowser"),
    geoip_db: t("checkGeoipDb"),
  };
  return map[id] || id;
}

function selfCheckStatusLabel(status) {
  const map = {
    pending: t("checkPending"),
    running: t("checkRunning"),
    ok: t("checkOk"),
    repaired: t("checkRepaired"),
    missing: t("checkMissing"),
    failed: t("checkFailed"),
    skipped: t("checkSkipped"),
  };
  return map[status] || status;
}

function renderSelfCheck() {
  const panel = $("#selfCheckPanel");
  const btn = $("#selfCheckBtn");
  const sc = state.selfCheck;
  if (btn) btn.disabled = sc?.status === "running";
  if (!panel) return;
  if (!sc || sc.status === "idle") {
    panel.classList.add("hidden");
    return;
  }
  panel.classList.remove("hidden");
  const summary = sc.summary || {};
  const total = Number(summary.total || (sc.checks || []).length || 0);
  const repaired = Number(summary.repaired || 0);
  const issues = Number(summary.issues || 0);
  const running = sc.status === "running";
  const summaryEl = $("#selfCheckSummary");
  const statusEl = $("#selfCheckStatusText");
  if (summaryEl) {
    summaryEl.classList.remove("ok", "warn", "fail");
    if (running) {
      summaryEl.textContent = t("selfCheckRunning");
      if (statusEl) statusEl.textContent = t("selfCheckHint");
    } else if (sc.status === "done" && issues === 0) {
      summaryEl.textContent = repaired > 0
        ? t("selfCheckRepaired").replace("{n}", repaired)
        : t("selfCheckOk");
      summaryEl.classList.add("ok");
      if (statusEl) {
        statusEl.textContent = repaired > 0
          ? `${t("checkRepaired")} ${repaired}/${total}`
          : `${t("checkOk")} ${summary.ok || total}/${total}`;
      }
    } else if (sc.status === "done") {
      summaryEl.textContent = t("selfCheckIssues").replace("{n}", issues);
      summaryEl.classList.add("fail");
      if (statusEl) statusEl.textContent = `${t("checkFailed")} ${issues}/${total}`;
    } else {
      summaryEl.textContent = sc.error ? `${t("selfCheckFailed")}: ${sc.error}` : t("selfCheckFailed");
      summaryEl.classList.add("fail");
      if (statusEl) statusEl.textContent = "";
    }
  }
  const listEl = $("#selfCheckList");
  if (listEl) {
    listEl.innerHTML = (sc.checks || [])
      .map((item) => {
        const st = item.status || "pending";
        const icon = st === "ok" || st === "repaired" ? "✓" : st === "failed" ? "!" : st === "missing" ? "?" : st === "running" ? "…" : "·";
        const detail = [item.detail, item.action].filter(Boolean).join(" · ");
        return `<li class="selfcheck-item ${escapeAttr(st)}">
          <span class="selfcheck-dot">${icon}</span>
          <span>
            <strong>${escapeHtml(selfCheckItemLabel(item.id))} — ${escapeHtml(selfCheckStatusLabel(st))}</strong>
            ${detail ? `<small>${escapeHtml(detail)}</small>` : ""}
          </span>
        </li>`;
      })
      .join("");
  }
  const logEl = $("#selfCheckLog");
  if (logEl) {
    const logs = sc.logs || [];
    logEl.textContent = logs.slice(-80).join("\n") || "…";
    logEl.scrollTop = logEl.scrollHeight;
  }
}

function stopSelfCheckPolling() {
  if (state.selfCheckTimer) {
    window.clearInterval(state.selfCheckTimer);
    state.selfCheckTimer = null;
  }
}

async function pollSelfCheck() {
  try {
    state.selfCheck = await api("/api/system/selfcheck/status");
    renderSelfCheck();
    if (state.selfCheck.status !== "running") {
      stopSelfCheckPolling();
      const summary = state.selfCheck.summary || {};
      if (state.selfCheck.status === "done") {
        if ((summary.issues || 0) === 0) {
          toast((summary.repaired || 0) > 0
            ? t("selfCheckRepaired").replace("{n}", summary.repaired)
            : t("selfCheckOk"));
        } else {
          toast(t("selfCheckIssues").replace("{n}", summary.issues));
        }
      } else if (state.selfCheck.status === "failed") {
        toast(state.selfCheck.error || t("selfCheckFailed"));
      }
      await loadSystem();
    }
  } catch (_) {
    // transient error while polling; keep polling
  }
}

async function runSelfCheck() {
  try {
    stopSelfCheckPolling();
    state.selfCheck = await api("/api/system/selfcheck/run", {
      method: "POST",
      body: JSON.stringify({ repair: true }),
    });
    toast(t("selfCheckStart"));
    renderSelfCheck();
    state.selfCheckTimer = window.setInterval(pollSelfCheck, 1000);
    await pollSelfCheck();
  } catch (err) {
    toast(err.message);
    renderSelfCheck();
  }
}

function updateStatusLabel(info) {
  const status = info?.status || "idle";
  const map = {
    idle: t("updateIdle"),
    checking: t("updateChecking"),
    available: t("updateAvailable"),
    downloading: t("updateDownloading"),
    ready: t("updateReady"),
    installing: t("updateInstalling"),
    up_to_date: t("updateUpToDate"),
    failed: t("updateFailed"),
  };
  return map[status] || status;
}

function applyUpdateInfo(info) {
  if (!info) return;
  state.updateInfo = info;
  const releaseUrl = info.release_url || "https://github.com/BB0813/foxdesk/releases";
  const banner = $("#updateBanner");
  const text = $("#updateBannerText");
  const link = $("#updateBannerLink");
  const showBanner =
    info.update_available &&
    info.latest &&
    info.latest !== state.updateDismissedTag &&
    !["up_to_date", "checking"].includes(info.status);

  if (text && info.latest) text.textContent = `${info.current || ""} → ${info.latest}`;
  if (link) link.href = safeUrl(releaseUrl);
  if (banner) banner.classList.toggle("hidden", !showBanner);

  const openBtn = $("#updateOpenReleaseBtn");
  if (openBtn) openBtn.href = safeUrl(releaseUrl);

  $("#updateCurrentVer") && ($("#updateCurrentVer").textContent = info.current || "—");
  $("#updateLatestVer") && ($("#updateLatestVer").textContent = info.latest || "—");
  $("#updateStatusText") && ($("#updateStatusText").textContent = updateStatusLabel(info));
  const pct = Math.max(0, Math.min(100, Number(info.progress) || 0));
  $("#updateProgressPct") && ($("#updateProgressPct").textContent = `${pct}%`);
  const fill = $("#updateProgressFill");
  if (fill) fill.style.width = `${pct}%`;

  const logEl = $("#updateLog");
  if (logEl && Array.isArray(info.logs)) {
    logEl.textContent = info.logs.slice(-40).join("\n");
    logEl.scrollTop = logEl.scrollHeight;
  }

  const busy = ["checking", "downloading", "installing"].includes(info.status);
  const nowBtn = $("#updateNowBtn");
  if (nowBtn) {
    nowBtn.disabled = busy;
    if (info.status === "ready") nowBtn.textContent = t("updateReady");
    else if (info.status === "downloading") nowBtn.textContent = t("updateDownloading");
    else if (info.status === "installing") nowBtn.textContent = t("updateInstalling");
    else if (!info.can_one_click && info.update_available) nowBtn.textContent = t("openRelease");
    else nowBtn.textContent = t("oneClickUpdate");
  }
  if (info.error && state.updateModalOpen) {
    // keep error visible in log already
  }
  renderIcons();
}

function showUpdateModal(force = false) {
  const overlay = $("#updateOverlay");
  if (!overlay) return;
  const info = state.updateInfo;
  if (!force && info?.latest && info.latest === state.updateDismissedTag) return;
  state.updateModalOpen = true;
  overlay.classList.remove("hidden");
  applyUpdateInfo(info || {});
  renderIcons();
}

function hideUpdateModal() {
  state.updateModalOpen = false;
  $("#updateOverlay")?.classList.add("hidden");
  stopUpdatePoll();
}

function stopUpdatePoll() {
  if (state.updatePollTimer) {
    window.clearInterval(state.updatePollTimer);
    state.updatePollTimer = null;
  }
}

function startUpdatePoll() {
  stopUpdatePoll();
  state.updatePollTimer = window.setInterval(async () => {
    try {
      const info = await api("/api/system/updates/status");
      applyUpdateInfo(info);
      if (["ready", "failed", "up_to_date", "available", "idle"].includes(info.status)) {
        if (info.status === "ready") {
          // leave poll briefly then stop; user may click install or auto-install
          stopUpdatePoll();
        } else if (info.status !== "available") {
          stopUpdatePoll();
        }
      }
    } catch (_) {
      /* ignore transient poll errors */
    }
  }, 900);
}

async function checkForUpdates(silent = false, force = false) {
  try {
    // Avoid burning GitHub quota: silent auto-checks at most once per 30 minutes in UI.
    if (silent && !force && state.lastAutoUpdateCheck && Date.now() - state.lastAutoUpdateCheck < 30 * 60 * 1000) {
      return state.updateInfo;
    }
    const result = await api("/api/system/updates/check", {
      method: "POST",
      // Manual button forces a fresh lookup; silent boot check may use server cache.
      body: JSON.stringify({ force: !silent || force }),
    });
    applyUpdateInfo(result);
    state.lastAutoUpdateCheck = Date.now();

    if (result.update_available && result.latest && result.latest !== state.updateDismissedTag) {
      if (!silent) {
        showUpdateModal(true);
        toast(`${t("updateAvailable")}: ${result.latest}`);
      } else if (!state.setupBlocking && !state.updateModalOpen) {
        // Auto-popup once per newer tag when not dismissed and setup done
        showUpdateModal(false);
      }
    } else {
      if (!silent) {
        if (result.status === "failed") toast(result.error || t("updateFailed"));
        else toast(t("updateUpToDate"));
      }
      if (!result.update_available) {
        $("#updateBanner")?.classList.add("hidden");
      }
    }
    return result;
  } catch (err) {
    if (!silent) toast(err.message);
    return null;
  }
}

async function startOneClickUpdate() {
  try {
    showUpdateModal(true);
    let info = state.updateInfo;
    if (!info?.update_available && !info?.asset_url) {
      info = await checkForUpdates(true);
    }
    if (!info?.update_available) {
      toast(t("updateUpToDate"));
      return;
    }
    if (!info.can_one_click && info.release_url) {
      window.open(safeUrl(info.release_url), "_blank", "noopener,noreferrer");
      toast(t("openRelease"));
      return;
    }
    const dl = await api("/api/system/updates/download", { method: "POST", body: "{}" });
    applyUpdateInfo(dl);
    startUpdatePoll();
    toast(t("updateStarted"));

    // Wait until ready then install; give up if the update dialog is closed
    const updateOverlay = $("#updateOverlay");
    const waitReady = async () => {
      for (let i = 0; i < 600; i++) {
        if (updateOverlay && !updateOverlay.open) throw new Error(t("updateCancelled") || "update cancelled");
        const st = await api("/api/system/updates/status");
        applyUpdateInfo(st);
        if (st.status === "ready") return st;
        if (st.status === "failed") throw new Error(st.error || t("updateFailed"));
        await new Promise((r) => setTimeout(r, 800));
      }
      throw new Error(t("updateFailed"));
    };
    const ready = await waitReady();
    stopUpdatePoll();
    const installed = await api("/api/system/updates/install", {
      method: "POST",
      body: JSON.stringify({ exit_after: true }),
    });
    applyUpdateInfo(installed);
    toast(t("updateInstalling"));
  } catch (err) {
    stopUpdatePoll();
    toast(err.message || t("updateFailed"));
    try {
      const st = await api("/api/system/updates/status");
      applyUpdateInfo(st);
    } catch (_) {}
  }
}

function onProxyPoolSelectChange() {
  const select = $("#proxyPoolSelect");
  if (!select) return;
  const proxy = state.proxies.find((p) => p.id === select.value);
  const form = $("#profileForm");
  if (!form) return;
  if (proxy) {
    form.elements.proxy_server.value = proxy.server || "";
    form.elements.proxy_username.value = proxy.username || "";
    form.elements.proxy_password.value = proxy.password || "";
    invalidateProxyGeo();
  }
  markFormDirty();
}

// --- Context Menu ---
let contextProfileId = null;

function showContextMenu(e, profileId) {
  e.preventDefault();
  contextProfileId = profileId;
  const menu = $("#contextMenu");
  menu.style.display = "block";
  menu.style.left = `${Math.min(e.clientX, window.innerWidth - 200)}px`;
  menu.style.top = `${Math.min(e.clientY, window.innerHeight - 250)}px`;
  renderIcons();
}

function hideContextMenu() {
  const menu = $("#contextMenu");
  if (menu) menu.style.display = "none";
  contextProfileId = null;
}

async function handleContextAction(action) {
  const targetId = contextProfileId;
  if (!targetId) return;
  hideContextMenu();
  const profile = state.profiles.find((p) => p.id === targetId);
  if (!profile) return;
  switch (action) {
    case "launch":
      try {
        const launched = await api("/api/sessions", {
          method: "POST",
          body: JSON.stringify({ profile_id: targetId }),
        });
        toast(`${t("launched")} ${profile.name}${summarizeEnvironmentRisks(launched)}`);
        await loadSessions();
      } catch (err) { toast(err.message); }
      break;
    case "edit":
      loadProfile(profile);
      break;
    case "clone":
      try {
        const cloned = await api(`/api/profiles/${targetId}/clone`, { method: "POST", body: "{}" });
        await loadProfiles();
        loadProfile(cloned);
        toast(t("profileCloned"));
      } catch (err) { toast(err.message); }
      break;
    case "export":
      try {
        const data = await api("/api/profiles/export");
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `foxdesk-profiles-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
        toast(t("exportDone"));
      } catch (err) { toast(err.message); }
      break;
    case "open-dir":
      try {
        await api(`/api/profiles/${targetId}/open-data-dir`, { method: "POST", body: "{}" });
        toast(t("openDirDone"));
      } catch (err) { toast(err.message); }
      break;
    case "delete":
      if (confirm(`${t("delete")} "${profile.name}"?`)) {
        try {
          await api(`/api/profiles/${targetId}`, { method: "DELETE" });
          if (state.selectedId === targetId) state.selectedId = null;
          state.selectedProfiles?.delete(targetId);
          await loadProfiles();
          if (state.profiles[0]) loadProfile(state.profiles[0]);
          else loadProfile(null);
          toast(t("profileDeleted"));
        } catch (err) { toast(err.message); }
      }
      break;
  }
}

// --- Activity Log ---
// --- Activity log: timeline with humanized actions, grouped repeats ---
const ACTIVITY_META = {
  profile_create: { key: "actProfileCreate", icon: "user-plus", tone: "ok" },
  profile_update: { key: "actProfileUpdate", icon: "user-pen", tone: "" },
  profile_delete: { key: "actProfileDelete", icon: "trash-2", tone: "bad" },
  profile_import: { key: "actProfileImport", icon: "file-up", tone: "" },
  batch_update: { key: "actBatchUpdate", icon: "layers", tone: "" },
  batch_start: { key: "actBatchStart", icon: "play", tone: "" },
  session_launch: { key: "actSessionLaunch", icon: "play", tone: "ok" },
  sessions_stop_all: { key: "actStopAll", icon: "square", tone: "bad" },
  session_stop: { key: "actSessionStop", icon: "square", tone: "bad" },
  update_check: { key: "actUpdateCheck", icon: "refresh-cw", tone: "mute" },
  update_install: { key: "actUpdateInstall", icon: "download", tone: "ok" },
  update_download: { key: "actUpdateDownload", icon: "download", tone: "" },
  risk_suggestion_apply: { key: "actRiskApply", icon: "shield-check", tone: "warn" },
  runtime_cleanup: { key: "actRuntimeCleanup", icon: "eraser", tone: "" },
  backup_restore: { key: "actBackupRestore", icon: "archive-restore", tone: "warn" },
  backup_create: { key: "actBackupCreate", icon: "archive", tone: "ok" },
  proxy_create: { key: "actProxyCreate", icon: "globe", tone: "" },
  proxy_assign: { key: "actProxyAssign", icon: "link", tone: "" },
  proxy_test: { key: "actProxyTest", icon: "activity", tone: "" },
  proxy_health_check: { key: "actProxyHealth", icon: "heart-pulse", tone: "mute" },
};

function timeAgoStr(iso) {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return String(iso || "");
  const mins = Math.floor((Date.now() - then) / 60000);
  if (mins < 1) return t("justNow");
  if (mins < 60) return `${mins} ${t("minutesAgo")}`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} ${t("hoursAgo")}`;
  const d = new Date(then);
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getMonth() + 1}-${d.getDate()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function activityChips(detail) {
  const text = String(detail || "").trim();
  if (!text) return "";
  const chips = [];
  const re = /(\w+)=("[^"]*"|'[^']*'|\[[^\]]*\]|\S+)/g;
  let matched = false;
  let m;
  while ((m = re.exec(text)) !== null) {
    matched = true;
    let val = m[2].replace(/^['"]|['"]$/g, "");
    if (/^[0-9a-f]{8}-[0-9a-f]{4}/i.test(val)) val = val.slice(0, 8) + "…";
    if (val.length > 34) val = val.slice(0, 34) + "…";
    chips.push(`<span class="act-chip"><b>${escapeHtml(m[1])}</b>${escapeHtml(val)}</span>`);
  }
  if (!matched) {
    let val = text;
    if (/^[0-9a-f]{8}-[0-9a-f]{4}/i.test(val)) val = val.slice(0, 8) + "…";
    chips.push(`<span class="act-chip">${escapeHtml(val.length > 40 ? val.slice(0, 40) + "…" : val)}</span>`);
  }
  return `<div class="act-chips">${chips.join("")}</div>`;
}

async function loadActivity() {
  try {
    const entries = await api("/api/activity?limit=50");
    const el = $("#activityList");
    if (!el) return;
    if (!entries.length) {
      el.innerHTML = `<div class="empty">${t("noActivity")}</div>`;
      renderIcons();
      return;
    }
    const items = entries.slice().reverse(); // newest first
    // Collapse consecutive repeats of the same action (e.g. update_check).
    const groups = [];
    for (const e of items) {
      const last = groups[groups.length - 1];
      if (last && last.action === e.action && items.indexOf(e) - items.indexOf(last.e) === 1) {
        last.count += 1;
        continue;
      }
      groups.push({ action: e.action, e, count: 1 });
    }
    el.innerHTML = groups.map((g) => {
      const meta = ACTIVITY_META[g.action] || { key: "", icon: "history", tone: "" };
      const label = meta.key && i18n[state.lang] && i18n[state.lang][meta.key] !== undefined
        ? t(meta.key)
        : escapeHtml(g.action);
      const count = g.count > 1 ? `<span class="act-count">×${g.count}</span>` : "";
      return `<div class="act-row tone-${meta.tone || "mute"}">
        <span class="act-icon"><i data-lucide="${meta.icon}"></i></span>
        <div class="act-body">
          <div class="act-head"><span class="act-label">${label}</span>${count}<span class="act-time" title="${escapeHtml(g.e.time)}">${timeAgoStr(g.e.time)}</span></div>
          ${activityChips(g.e.detail)}
        </div>
      </div>`;
    }).join("");
    renderIcons();
  } catch (_) {}
}

// --- Table View Toggle ---
state.viewMode = localStorage.getItem("cm-view") || "card";
{
  const btn = $("#viewToggleBtn");
  if (btn) {
    const icon = btn.querySelector("i");
    if (icon) icon.setAttribute("data-lucide", state.viewMode === "card" ? "list" : "layout-grid");
  }
}

function toggleView() {
  state.viewMode = state.viewMode === "card" ? "table" : "card";
  localStorage.setItem("cm-view", state.viewMode);
  const btn = $("#viewToggleBtn");
  if (btn) {
    const icon = btn.querySelector("i");
    if (icon) icon.setAttribute("data-lucide", state.viewMode === "card" ? "list" : "layout-grid");
  }
  renderProfiles();
  renderIcons();
}

function renderProfileTable(profiles) {
  const list = $("#profileList");
  if (!list) return;
  if (!profiles.length) {
    list.innerHTML = `<div class="empty">${t("noProfiles")}</div>`;
    updateBatchBar();
    return;
  }
  let html = `<table class="profile-table"><thead><tr>
    <th style="width:30px"></th>
    <th>${t("name")}</th>
    <th>${t("targetOs")}</th>
    <th>${t("proxyServer")}</th>
    <th>${t("tags")}</th>
    <th style="width:40px"></th>
  </tr></thead><tbody>`;
  profiles.forEach((p) => {
    const proxy = p.proxy?.server || "—";
    const proxyShort = proxy.length > 24 ? proxy.slice(0, 24) + "…" : proxy;
    const tags = (p.tags || []).join(", ") || "—";
    const runningBadge = state._runningProfileIds?.has(p.id)
      ? ` <span class="tag running" style="margin-left:6px">${t("runningBadge")}</span>` : "";
    html += `<tr data-profile-id="${escapeAttr(p.id)}" class="${p.id === state.selectedId ? "selected" : ""}">
      <td><input type="checkbox" class="batch-check" data-batch-id="${escapeAttr(p.id)}" ${state.selectedProfiles.has(p.id) ? "checked" : ""} /></td>
      <td title="${escapeHtml(p.name)}"><strong>${escapeHtml(p.name)}</strong><br><span style="color:var(--subtle);font-size:11px">${escapeHtml(p.startup_url || "")}</span></td>
      <td>${escapeHtml(p.os)}</td>
      <td title="${escapeHtml(proxy)}" style="color:${p.proxy?.server ? "var(--primary)" : "var(--subtle)"}">${escapeHtml(proxyShort)}</td>
      <td>${escapeHtml(tags)}${runningBadge}</td>
      <td><button class="button secondary icon-only delete-profile" data-delete-id="${escapeAttr(p.id)}" style="width:28px;min-height:28px" title="${t("delete")}"><i data-lucide="trash-2"></i></button></td>
    </tr>`;
  });
  html += "</tbody></table>";
  list.innerHTML = html;

  list.querySelectorAll("tr[data-profile-id]").forEach((row) => {
    row.addEventListener("click", (e) => {
      if (e.target.closest(".delete-profile") || e.target.closest(".batch-check")) return;
      const profile = state.profiles.find((item) => item.id === row.dataset.profileId);
      loadProfile(profile);
    });
    row.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      showContextMenu(e, row.dataset.profileId);
    });
  });
  list.querySelectorAll(".delete-profile").forEach((btn) => {
    btn.addEventListener("click", (e) => { e.stopPropagation(); deleteProfile(btn.dataset.deleteId); });
  });
  list.querySelectorAll(".batch-check").forEach((cb) => {
    cb.addEventListener("change", () => {
      if (cb.checked) state.selectedProfiles.add(cb.dataset.batchId);
      else state.selectedProfiles.delete(cb.dataset.batchId);
      updateBatchBar();
    });
  });
  renderIcons();
  updateBatchBar();
}

// --- Fingerprint Check ---
// Pad a label to a fixed visual width so mono key columns stay aligned with
// mixed-language labels (CJK/fullwidth chars occupy 2 terminal columns).
function padVis(s, w) {
  s = String(s);
  let vis = 0;
  for (const ch of s) vis += ch.codePointAt(0) > 0x2e7f ? 2 : 1;
  return vis >= w ? s : s + " ".repeat(w - vis);
}

async function checkFingerprint() {
  if (!state.selectedId) return;
  const el = $("#fpCheckResult");
  try {
    el.innerHTML = `<span style="color:var(--muted);font-size:13px">${t("checking")}...</span>`;
    el.classList.add("open");
    const result = await api(`/api/profiles/${state.selectedId}/fingerprint-check`);
    const scoreColor = result.score >= 80 ? "var(--success)" : result.score >= 50 ? "var(--warning)" : "var(--danger)";
    const issues = result.issues || [];
    const risks = (result.environment_risks || []).filter((r) => r.level !== "info");
    const APPLICABLE = ["chromium_bundled_build", "timezone_geo_mismatch"];
    const KEY_W = 14;
    // Rendered as a log-style mono block (same treatment as session logs):
    // plain pre-wrapped text can never exceed the panel width.
    const lines = [];
    if (issues.length) {
      lines.push(`<span class="fp-log-title">── ${escapeHtml(t("issues"))}</span>`);
      issues.forEach((i) => lines.push(`<span class="fp-lvl-medium">•</span> ${escapeHtml(i)}`));
      lines.push("");
    }
    if (risks.length) {
      lines.push(`<span class="fp-log-title">── ${escapeHtml(t("envRisks"))}</span>`);
      risks.forEach((r) => {
        const sev = r.level === "high" ? "high" : r.level === "medium" ? "medium" : r.level === "low" ? "low" : "info";
        const fixBtn = APPLICABLE.includes(r.code)
          ? `  <button class="button secondary apply-suggestion" data-code="${escapeAttr(r.code)}" data-profile-id="${escapeAttr(state.selectedId)}" type="button">${escapeHtml(t("applyFix"))}</button>`
          : "";
        lines.push(`<span class="fp-lvl-${sev}">${escapeHtml(padVis(String(r.level).toUpperCase(), 8))}</span>${escapeHtml(r.message || "")}${fixBtn}`);
      });
      lines.push("");
    }
    lines.push(`<span class="fp-log-title">── ${escapeHtml(t("tabFingerprint"))}</span>`);
    [
      ["Proxy", escapeHtml(String(result.checks.proxy || "—"))],
      ["geoip", result.checks.geoip ? "on" : "off"],
      [t("navigatorPlatform"), escapeHtml(result.checks.platform)],
      [t("navigatorVendor"), escapeHtml(result.checks.vendor)],
      [`${t("screenWidth")}×${t("screenHeight")}`, escapeHtml(result.checks.screen)],
      ["WebGL", escapeHtml(result.checks.webgl)],
      ["Canvas", result.checks.canvas_noise ? `${t("canvasNoise")} ✓` : "—"],
      ["Audio", result.checks.audio_noise ? `${t("audioNoise")} ✓` : "—"],
      ["WebRTC", `${escapeHtml(String(result.checks.webrtc_mode || ""))}${result.checks.block_webrtc ? " · block" : ""}`],
      [t("timezone"), escapeHtml(result.checks.timezone)],
      [t("locale"), escapeHtml(result.checks.locale)],
    ].forEach(([k, v]) => lines.push(`${escapeHtml(padVis(k, KEY_W))}${v}`));
    el.innerHTML = `
      <div class="fp-result">
        <div class="fp-result-header">
          <div class="fp-score-bar"><div class="fp-score-fill" style="width:${escapeHtml(result.score)}%;background:${scoreColor}"></div></div>
          <span class="fp-score-num" style="color:${scoreColor}">${escapeHtml(result.score)}</span>
          <span class="fp-score-label">/100 · ${issues.length === 0 ? "✓ " + t("allChecksPassed") : `${issues.length} ${t("issues")}`}</span>
          <a href="${safeUrl(result.check_url)}" target="_blank" rel="noopener noreferrer" style="margin-left:auto;font-size:12px">${t("openInBrowser")} →</a>
        </div>
        ${result.udd_warning ? `<div class="session-error" style="margin:0 0 8px">${escapeHtml(result.udd_warning)}</div>` : ""}
        <pre class="log fp-result-log">${lines.join("\n")}</pre>
        <p class="fp-note">${escapeHtml(result.note || t("envRiskNote"))}</p>
      </div>`;
  } catch (err) {
    el.innerHTML = `<span style="color:var(--danger);font-size:13px">${escapeHtml(err.message)}</span>`;
  }
}

// --- Bulk Proxy Import ---
async function bulkProxyImport() {
  const textarea = $("#bulkProxyInput");
  const resultEl = $("#bulkProxyResult");
  if (!textarea) return;
  const lines = textarea.value.split("\n").map((l) => l.trim()).filter(Boolean);
  if (!lines.length) return;
  try {
    const result = await api("/api/profiles/bulk-proxy", {
      method: "POST",
      body: JSON.stringify({ proxies: lines, profile_ids: [] }),
    });
    resultEl.textContent = `✓ ${result.updated} ${t("updatedCount")}`;
    textarea.value = "";
    await loadProfiles();
  } catch (err) {
    resultEl.textContent = `✗ ${err.message}`;
  }
}

// --- Stop All Sessions ---
async function stopAllSessions() {
  if (!confirm(t("confirmStopAll"))) return;
  try {
    const result = await api("/api/sessions/stop-all", { method: "POST", body: "{}" });
    toast(`${t("stopped")}: ${result.stopped}`);
    await loadSessions();
  } catch (err) {
    toast(err.message);
  }
}

async function refreshAll() {
  await Promise.all([
    loadSystem(),
    loadProxies(),
    loadTemplates(),
    loadProfiles(),
    loadSessions(),
    loadTasks(),
    loadChannels(),
    loadBackups(),
  ]);
  await maybeAutoSetup();
  // Skip update popup while first-run setup is blocking the UI
  if (!state.setupBlocking) {
    checkForUpdates(true).catch(() => {});
  }
  renderIcons();
}

function renderIcons() {
  // lucide.createIcons() always scans the whole document; skip entirely when
  // there are no unrendered <i data-lucide> stubs (typical poll tick).
  // Lucide merges data-lucide onto the rendered <svg>, so match the
  // unrendered <i> stubs only — otherwise this rescans the doc every tick.
  if (window.lucide && $("i[data-lucide]")) {
    window.lucide.createIcons();
  }
  // Re-apply translations to any dynamically rendered content
  $$("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (key) el.textContent = t(key);
  });
  // Translate select options
  $$("[data-i18n-option]").forEach((el) => {
    const key = el.dataset.i18nOption;
    if (key) el.textContent = t(key);
  });
}

// --- Plugins page ---
async function loadPlugins() {
  const el = $("#pluginList");
  if (!el) return;
  try {
    state.plugins = await api("/api/plugins");
    renderPlugins();
  } catch (err) {
    el.innerHTML = `<div class="empty">${escapeHtml(err.message)}</div>`;
  }
}

function renderPlugins() {
  const el = $("#pluginList");
  if (!el) return;
  if (!state.plugins.length) {
    el.innerHTML = `<div class="empty"><strong>${t("pluginsEmpty")}</strong></div>`;
    return;
  }
  el.innerHTML = state.plugins
    .map((p) => {
      const core = p.state?.core || {};
      const bridges = p.state?.bridges || [];
      const coreLine = core.ready
        ? `<span class="tag running"><i data-lucide="check"></i>${t("pluginCoreReady")}</span>
           <span class="act-chip" title="${escapeAttr(core.binary || "")}">${escapeHtml(core.binary || "")}</span>`
        : `<span class="tag failed"><i data-lucide="alert-triangle"></i>${t("pluginCoreMissing")}</span>`;
      const bridgeList = bridges.length
        ? bridges.map((b) => `<span class="tag running"><i data-lucide="radio"></i>SOCKS :${escapeHtml(String(b.port))}</span>`).join("")
        : `<span class="tag">${t("pluginNoBridges")}</span>`;
      const canDownload = typeof p.state?.core?.ready === "boolean" && !core.ready;
      return `
        <article class="plugin-row" data-plugin-id="${escapeAttr(p.id)}">
          <div class="row-main">
            <div style="min-width:0">
              <div class="row-title">${escapeHtml(p.name)} <span class="act-chip">v${escapeHtml(p.version)}</span></div>
              <div class="row-meta">${escapeHtml(p.description || "")}</div>
              <div class="tagline" style="padding:6px 0 0">
                ${(p.protocols || []).map((pr) => `<span class="tag p0">${escapeHtml(pr.toUpperCase())}</span>`).join("")}
                ${coreLine}
              </div>
              <div class="tagline" style="padding:6px 0 0">${bridgeList}</div>
            </div>
            <div style="display:flex;gap:7px;align-items:center;flex-wrap:wrap">
              ${canDownload ? `<button class="button primary plugin-download-core" data-plugin-id="${escapeAttr(p.id)}" type="button"><i data-lucide="download"></i>${t("pluginDownloadCore")}</button>` : ""}
            </div>
            ${p.id === "xray-bridge" ? `
            <div style="display:flex;gap:8px;align-items:center;margin-top:8px;flex-wrap:wrap">
              <label style="flex:1;min-width:240px;margin:0">
                <span data-i18n="xrayPathLabel">${t("xrayPathLabel")}</span>
                <input id="xrayPathInput" value="${escapeAttr(core.binary || "")}" placeholder="xray.exe" style="font-family:var(--mono);font-size:12px" />
              </label>
              <button class="button secondary" id="xrayPathSaveBtn" type="button">${t("xrayPathSave")}</button>
            </div>` : ""}
          </div>
        </article>`;
    })
    .join("");
  renderIcons();
  $("#xrayPathSaveBtn")?.addEventListener("click", saveXrayPath);
  $$(".plugin-download-core").forEach((btn) => {
    btn.addEventListener("click", async () => {
      btn.disabled = true;
      try {
        const result = await api(`/api/plugins/${escapeAttr(btn.dataset.pluginId)}/core`, {
          method: "POST",
          body: JSON.stringify({ action: "download" }),
        });
        toast(result.ok ? `${t("pluginCoreDownloaded")}` : `${t("proxyFailed")}: ${result.error || ""}`);
        await loadPlugins();
      } catch (err) {
        toast(err.message);
      } finally {
        btn.disabled = false;
      }
    });
  });
}

async function saveXrayPath() {
  const value = $("#xrayPathInput")?.value?.trim() ?? null;
  if (value === null) return;
  try {
    await api("/api/settings", {
      method: "PUT",
      body: JSON.stringify({ xray_path: value }),
    });
    toast(t("profileSaved"));
    await loadPlugins();
  } catch (err) {
    toast(err.message);
  }
}

function switchPage(page) {
  state.activePage = page;
  $$(".tab-nav button").forEach((b) => b.classList.remove("active"));
  $$(".tab-page").forEach((p) => p.classList.remove("active"));
  const btn = $(`.tab-nav button[data-page="${page}"]`);
  const target = $(`.tab-page[data-page="${page}"]`);
  if (btn) btn.classList.add("active");
  if (target) target.classList.add("active");
  if (page === "sessions") loadSessions();
  if (page === "proxies") loadProxies();
  if (page === "plugins") loadPlugins();
  if (page === "system") {
    loadSystem();
    loadTasks();
    loadChannels();
    loadActivity();
  }
  renderIcons();
}

function bindEvents() {
  $("#refreshBtn").addEventListener("click", refreshAll);
  $("#refreshSessionsBtn").addEventListener("click", loadSessions);
  const sessionSearch = $("#sessionSearchInput");
  if (sessionSearch) {
    sessionSearch.value = state.sessionFilter || "";
    sessionSearch.addEventListener("input", () => {
      state.sessionFilter = sessionSearch.value;
      applySessionFilter();
    });
  }
  $("#newProfileBtn").addEventListener("click", () => loadProfile(null));
  document.addEventListener("change", (e) => {
    const select = e.target.closest?.(".probe-compare-select");
    if (!select) return;
    const baseId = select.dataset.probeId;
    const body = document.querySelector(`[data-compare-for="${CSS.escape(baseId)}"]`);
    if (body) body.innerHTML = select.value ? renderProbeDiff(baseId, select.value) : "";
  });
  document.addEventListener("click", (e) => {
    const btn = e.target.closest?.(".probe-export");
    if (!btn) return;
    const base = state.probeReports.find((r) => r.processId === btn.dataset.base);
    const other = state.probeReports.find((r) => r.processId === btn.dataset.other);
    if (!base || !other) return;
    const payload = {
      exported_at: new Date().toISOString(),
      base: { label: base.label, engine: base.engine, report: base.report },
      compare: { label: other.label, engine: other.engine, report: other.report },
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `probe-compare-${base.processId.slice(0, 8)}-${other.processId.slice(0, 8)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  });
  document.addEventListener("click", async (e) => {
    const btn = e.target.closest?.(".apply-suggestion");
    if (!btn) return;
    const code = btn.dataset.code;
    const profileId = btn.dataset.profileId;
    btn.disabled = true;
    try {
      await api(`/api/profiles/${escapeAttr(profileId)}/apply-suggestion`, {
        method: "POST",
        body: JSON.stringify({ code }),
      });
      toast(`${t("applied")}: ${code}`);
      await loadProfiles();
      checkFingerprint();
    } catch (err) {
      toast(err.message);
    } finally {
      btn.disabled = false;
    }
  });
  $("#themeToggle").addEventListener("click", toggleTheme);
  $("#testProxyBtn").addEventListener("click", testProxy);
  $("#proxyGeoBtn")?.addEventListener("click", fetchProxyGeo);
  $("#matchEnvBtn")?.addEventListener("click", matchProxyEnv);
  $("#batchApplyEnvBtn")?.addEventListener("click", batchApplyEnv);
  $("#channelFetchBtn").addEventListener("click", channelFetch);
  $("#batchStartBtn").addEventListener("click", batchStart);
  $("#randomFpBtn")?.addEventListener("click", randomFingerprint);
  $("#exportCookiesBtn")?.addEventListener("click", exportCookies);
  $("#importCookiesBtn")?.addEventListener("click", importCookies);
  $("#viewToggleBtn")?.addEventListener("click", toggleView);
  $("#checkFpBtn")?.addEventListener("click", checkFingerprint);
  $("#bulkProxyBtn")?.addEventListener("click", bulkProxyImport);
  $("#stopAllBtn")?.addEventListener("click", stopAllSessions);
  $("#batchStopSessionsBtn")?.addEventListener("click", () => batchStopSessions().catch((e) => toast(e.message)));
  $("#proxyAddBtn")?.addEventListener("click", () => addProxyFromForm().catch((e) => toast(e.message)));
  $("#proxyImportBtn")?.addEventListener("click", () => importProxyPool().catch((e) => toast(e.message)));
  $("#templateBtn")?.addEventListener("click", () => {
    const bar = $("#templateBar");
    if (!bar) return;
    bar.classList.toggle("open");
    if (!state.templates.length) loadTemplates();
    else renderTemplates();
  });
  $("#selfCheckBtn")?.addEventListener("click", () => runSelfCheck());
  $("#healthCheckBtn")?.addEventListener("click", runHealthCheck);
  $("#cleanupRuntimeBtn")?.addEventListener("click", runCleanupRuntime);
  $("#checkUpdateBtn")?.addEventListener("click", () => checkForUpdates(false));
  $("#saveSettingsBtn")?.addEventListener("click", () => saveSettings().catch((e) => toast(e.message)));
  $("#exportDiagnosticsBtn")?.addEventListener("click", () => exportDiagnostics().catch((e) => toast(e.message)));
  $("#createBackupBtn")?.addEventListener("click", () => createBackup().catch((e) => toast(e.message)));
  $("#restoreBackupBtn")?.addEventListener("click", () => restoreBackup().catch((e) => toast(e.message)));
  $("#refreshBackupsBtn")?.addEventListener("click", () => loadBackups().catch((e) => toast(e.message)));
  $("#proxyHealthNowBtn")?.addEventListener("click", () => runProxyHealthNow().catch((e) => toast(e.message)));
  $("#batchQualityBtn")?.addEventListener("click", () => batchQualityCheck().catch((e) => toast(e.message)));
  $("#xrayPathSaveBtn")?.addEventListener("click", saveXrayPath);
  $("#githubTokenInput")?.addEventListener("input", (e) => {
    e.target.dataset.dirty = "1";
  });
  $("#setupRetryBtn")?.addEventListener("click", () => startGuidedSetup({ force: true }));
  $("#setupContinueBtn")?.addEventListener("click", async () => {
    try {
      await api("/api/setup/complete", { method: "POST", body: "{}" });
    } catch (_) {}
    hideSetupWizard();
    await loadSystem();
    toast(t("setupDone"));
    checkForUpdates(true).catch(() => {});
  });
  $$("[data-setup-channel]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (state.setup?.status === "running") return;
      state.setupChannel = btn.dataset.setupChannel || "github";
      localStorage.setItem("cm-setup-channel", state.setupChannel);
      renderSetupWizard();
    });
  });
  $("#updateDismissBtn")?.addEventListener("click", () => {
    const tag = state.updateInfo?.latest || $("#updateBannerText")?.textContent?.split("→").pop()?.trim() || "";
    state.updateDismissedTag = tag;
    localStorage.setItem("cm-update-dismissed", tag);
    $("#updateBanner")?.classList.add("hidden");
    hideUpdateModal();
  });
  $("#updateBannerUpdateBtn")?.addEventListener("click", () => startOneClickUpdate());
  $("#updateNowBtn")?.addEventListener("click", () => startOneClickUpdate());
  $("#updateLaterBtn")?.addEventListener("click", () => {
    const tag = state.updateInfo?.latest || "";
    if (tag) {
      state.updateDismissedTag = tag;
      localStorage.setItem("cm-update-dismissed", tag);
    }
    hideUpdateModal();
  });
  $("#updateModalCloseBtn")?.addEventListener("click", () => hideUpdateModal());
  $("#proxyPoolSelect")?.addEventListener("change", onProxyPoolSelectChange);

  // Context menu
  document.addEventListener("click", hideContextMenu);
  $$(".ctx-item").forEach((item) => {
    item.addEventListener("click", () => handleContextAction(item.dataset.action));
  });
  $("#saveBtn").addEventListener("click", async () => {
    try {
      await saveProfile();
    } catch (error) {
      toast(error.message);
    }
  });
  $("#launchBtn").addEventListener("click", async () => {
    try {
      await launchSelected();
    } catch (error) {
      toast(error.message);
    }
  });
  $("#cloneBtn").addEventListener("click", async () => {
    try {
      await cloneSelected();
    } catch (error) {
      toast(error.message);
    }
  });
  $("#openDirBtn").addEventListener("click", async () => {
    try {
      await openSelectedDir();
    } catch (error) {
      toast(error.message);
    }
  });
  $("#exportBtn").addEventListener("click", async () => {
    try {
      await exportProfiles();
    } catch (error) {
      toast(error.message);
    }
  });
  $("#importBtn").addEventListener("click", () => $("#importFile").click());
  $("#importFile").addEventListener("change", async (event) => {
    const [file] = event.target.files;
    if (!file) return;
    try {
      await importProfiles(file);
    } catch (error) {
      toast(error.message);
    } finally {
      event.target.value = "";
    }
  });
  $$("[data-task]").forEach((button) => {
    button.addEventListener("click", async () => {
      try {
        await startTask(button.dataset.task);
      } catch (error) {
        toast(error.message);
      }
    });
  });
  $$("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.lang));
  });
  // Settings-page language selector (same store as the sidebar toggle)
  const uiLangSelect = $("#uiLanguageSelect");
  if (uiLangSelect) {
    uiLangSelect.value = state.lang;
    uiLangSelect.addEventListener("change", () => setLanguage(uiLangSelect.value));
  }
  // Page tab switching
  $$(".tab-nav button[data-page]").forEach((btn) => {
    btn.addEventListener("click", () => switchPage(btn.dataset.page));
  });
  // Tab switching
  $$(".tab-bar button").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".tab-bar button").forEach((b) => b.classList.remove("active"));
      $$(".tab-content").forEach((tc) => tc.classList.remove("active"));
      btn.classList.add("active");
      const content = $(`.tab-content[data-tab-content="${btn.dataset.tab}"]`);
      if (content) content.classList.add("active");
    });
  });
  // Profile search
  const searchEl = $("#profileSearch");
  if (searchEl) {
    let debounce;
    searchEl.addEventListener("input", () => {
      clearTimeout(debounce);
      debounce = setTimeout(() => renderProfiles(), 150);
    });
  }
  // Keep locale fields mirrored across Basic / Fingerprint tabs
  const form = $("#profileForm");
  if (form) {
    form.addEventListener("input", markFormDirty);
    form.addEventListener("change", markFormDirty);
    if (form.elements.engine) {
      form.elements.engine.addEventListener("change", () => {
        syncEngineUi();
        markFormDirty();
      });
    }
    if (form.elements.chromium_channel) {
      form.elements.chromium_channel.addEventListener("change", syncEngineUi);
    }
    const useChromeBtn = $("#useChromeChannelBtn");
    if (useChromeBtn) {
      useChromeBtn.addEventListener("click", () => {
        if (form.elements.chromium_channel) {
          form.elements.chromium_channel.value = "chrome";
          syncEngineUi();
          markFormDirty();
          toast(t("chromeChannelSet"));
        }
      });
    }
    syncEngineUi();
      ["proxy_server", "proxy_username", "proxy_password"].forEach((fieldName) => {
      const field = form.elements[fieldName];
      if (field) field.addEventListener("input", invalidateProxyGeo);
    });
    if (form.elements.locale && form.elements.fp_locale) {
      form.elements.locale.addEventListener("input", () => {
        form.elements.fp_locale.value = form.elements.locale.value;
      });
      form.elements.fp_locale.addEventListener("input", () => {
        form.elements.locale.value = form.elements.fp_locale.value;
      });
    }
  }
  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.tagName === "SELECT") return;
    const ctrl = e.ctrlKey || e.metaKey;
    if (ctrl && e.key === "1") { e.preventDefault(); switchPage("profiles"); }
    if (ctrl && e.key === "2") { e.preventDefault(); switchPage("sessions"); }
    if (ctrl && e.key === "3") { e.preventDefault(); switchPage("proxies"); }
    if (ctrl && e.key === "4") { e.preventDefault(); switchPage("system"); }
    if (ctrl && e.key === "n") { e.preventDefault(); loadProfile(null); }
    if (ctrl && e.key === "s") { e.preventDefault(); saveProfile().catch((err) => toast(err.message)); }
  });
  window.addEventListener("beforeunload", (e) => {
    if (!state.formDirty) return;
    e.preventDefault();
    e.returnValue = "";
  });
}

bindEvents();
applyTheme(state.theme);
setLanguage(state.lang);
refreshAll().catch((error) => toast(error.message));
// Polling strategy (lazy by page):
// - sessions always poll (top-bar running badge + sessions page live logs)
// - tasks only poll while the system page is visible (they render nowhere else)
// - everything pauses while the window is hidden (tray mode) — the backend
//   keeps sessions alive; the UI simply stops fetching data nobody sees.
window.setInterval(() => {
  if (document.hidden) return;
  const jobs = [loadSessions()];
  if (state.activePage === "system") jobs.push(loadTasks());
  Promise.all(jobs).catch(() => {});
}, 4000);
