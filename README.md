# FoxDesk

本地双引擎指纹浏览器管理器 — 免费、开源、隐私优先。

**当前版本：`1.6.5`（Stable）**

**语言 / Language：** 中文 | [English](README.en.md)

<p align="center">
  <img src="static/logo.png" width="120" alt="FoxDesk Logo">
</p>

## 功能特性

- **双引擎** — 档案级选择 Camoufox（Firefox）或 Chromium（Playwright/Patchright，auto 优先 Patchright）
- **Profile 管理** — 创建、编辑、克隆、导入导出、标签分组
- **指纹控制** — 参数编辑 + 随机生成 + 运行中探测报告 + 静态一致性评分
- **会话控制** — 启动/停止/日志、**实时导航**、并发上限、空闲自动停止
- **Server 模式** — 尽量捕获 `ws_endpoint`，便于外部 Playwright 连接
- **代理池** — 健康巡检、粘性/轮询/随机健康分配；密码 DPAPI 加密
- **Cookie 管理** — 导出 SQLite Cookie；导入 JSON / Netscape，下次启动注入
- **场景模板** — 纯净 / 电商 / 自动化 / 社媒 / 调研 / 移动窗口 等
- **代理环境匹配** — 出口 IP 归属检测（住宅/机房）、一键匹配时区/语言、批量套用环境设置
- **本地备份** — 密码加密 `.fdk` 导出/恢复（恢复前自动快照）
- **自检修复** — 系统页一键检查运行环境，发现问题自动补装/补下载（依赖包、Camoufox 浏览器、GeoIP 数据库）
- **应用内更新** — GitHub Release + **ghproxy** + 可选 Token + SHA256
- **诊断导出** — 系统页一键导出脱敏诊断包
- **本机 API 令牌** — UI 注入 `X-FoxDesk-Token`
- **首次引导 / 托盘 / 双语 / 安装包**

## 平台支持

| 平台 | 状态 | 安装方式 |
|---|---|---|
| Windows x64 | ✅ 完整（Setup / 便携 / 自动更新） | `FoxDesk-x.y.z-Setup.exe` |
| Linux x64 | ✅ 实验性（便携 tar.gz；GUI 需 WebKit/GTK 运行库） | `FoxDesk-linux-x64.tar.gz` |
| macOS Apple Silicon | ✅ 实验性（原生 arm64 `.app`，ad-hoc 签名） | `FoxDesk-macos-arm64-x.y.z.zip` |
| macOS Intel | ✅ 实验性（原生 x86_64 `.app`，ad-hoc 签名） | `FoxDesk-macos-x64-x.y.z.zip` |

**macOS 安装**：

```bash
# 自动识别 Apple Silicon / Intel，下载并校验最新版本，安装到 ~/Applications
bash tools/install-macos.sh
# 指定版本：bash tools/install-macos.sh 1.6.5
```

也可以从 Release 下载对应架构的 zip，解压后把 `FoxDesk.app` 拖到「应用程序」。首次被 Gatekeeper 拦截时右键 `FoxDesk.app` →「打开」即可；当前 CI 使用 ad-hoc 签名，尚未使用 Apple Developer ID 公证。

Linux 运行 GUI 需要 `libwebkit2gtk-4.1` 与 GTK3（`sudo apt install libwebkit2gtk-4.1-dev gir1.2-gtk-3.0`）；无 GUI 环境可用 `./FoxDesk --serve <port>` + 浏览器访问。macOS 使用系统 Cocoa WebView，数据目录为 `~/Library/Application Support/FoxDesk`。

## 快速开始

```bash
git clone https://github.com/BB0813/foxdesk.git
cd foxdesk
python -m pip install -r requirements.txt
# GeoIP：requirements.txt 已含 camoufox[geoip] 依赖；GeoLite2-City.mmdb
# 首次安装/首次启动开启 geoip 的档案时自动下载（约 48 MB）到数据目录 geoip/
# Camoufox 浏览器：应用内「系统」页 Install / Fetch，或按 Camoufox 文档
# 可选 Chromium 双引擎（1.4.0 / Phase A–C）：
#   playwright install chromium
#   patchright install chromium   # Phase C 推荐；档案 chromium_backend=auto 会优先使用
python desktop.py
# 或
python -m uvicorn backend.app:app --host 127.0.0.1 --port 8765 --reload
```

Windows 也可双击 `Start-FoxDesk.bat`（旧名 `Start-CamoufoxManager.bat` 仍可用）；macOS 源码目录可双击 `Start-FoxDesk.command`。

**1.4.0** 含双引擎与 Patchright 后端；**不**提供过检/支付保证。调研与门禁见 `docs/research/`（`phase-c-status.md` / `phase-d-status.md`）。

### 卸载 / 重装清理

- **1.1.0+** 默认安装到：`%LOCALAPPDATA%\Programs\FoxDesk`（一般无需管理员）
- 卸载时可选择是否删除用户数据：`%APPDATA%\FoxDesk`（旧版 `CamoufoxManager` 会自动迁移）
- 旧版若装在 `C:\Program Files\FoxDesk`，请以管理员运行：

```powershell
powershell -ExecutionPolicy Bypass -File tools/clean-foxdesk.ps1 -Yes
# 或右键管理员运行 tools/purge-foxdesk-admin.bat
```

## 构建 Windows 安装包

```bat
build.bat
```

产物：

- 便携版：`dist/FoxDesk/FoxDesk.exe`
- 安装包：`installer_output/FoxDesk-1.6.5-Setup.exe`

### CI/CD

```bash
git tag v1.6.5
git push origin v1.6.5
```

- Workflow：`.github/workflows/build.yml`
- 产物：Setup.exe + portable zip + **SHA256SUMS**
- 含 `beta|alpha|rc` 的版本标记为 pre-release

## 安全与威胁模型（请阅读）

FoxDesk 是**本机桌面工具**：

| 项 | 行为 |
|---|---|
| 监听地址 | 仅 `127.0.0.1`（不要改成 `0.0.0.0` 暴露到局域网） |
| API 鉴权 | 每个进程随机 `X-FoxDesk-Token`，由首页注入给 UI |
| 数据存储 | Windows `%APPDATA%\FoxDesk` / macOS `~/Library/Application Support/FoxDesk` / Linux `~/.config/FoxDesk`（旧版目录自动迁移） |
| 代理密码 | 本机加密存储（Windows DPAPI；非 Windows 为机器本地混淆） |
| 自动更新 | 默认 ghproxy 镜像；可选 GitHub Token；存在 `SHA256SUMS` 时校验哈希 |

**不要**把本服务端口映射到公网。本机恶意软件仍可能读取数据目录。

## 环境质量实测（内部对照，非保证）

2026-08-28 静态指纹对照实测（探针：webdriver / CDP 痕迹 / iframe·Worker 一致性 / 通知一致性 / UA-CH，详见 [docs/research/phase-d-gap-matrix.md](docs/research/phase-d-gap-matrix.md) §2.5–2.6）：

- **FoxDesk Chromium（patchright）与商业对照 GoLogin Orbita 150 结果一致**：所有可自动化静态探针均未发现泄漏（webdriver=false、无 CDP Runtime 痕迹、srcdoc iframe 与 Worker 内指纹一致、通知权限面一致）
- 与真机 Google Chrome 151 基线对照后，已修复 UA-CH GREASE 品牌串与 platformVersion 两处过时值
- 以上仅为静态层测量，**不构成**过检/注册/支付/订阅任何形式的保证；已知边界（全版本号截断、内核级伪装差异）见 gap-matrix

## 研发状态（Phase D backlog 摘要）

方向对标 Multilogin / GoLogin（仅产品北极星，不承诺对齐）。当前状态见 `docs/research/`：

| 项 | 状态 |
|---|---|
| D-B1/B2 CDP 与 iframe/Worker 一致性调研 | done（维持 patchright 主路径；探针落地） |
| D-B3 权限/Notification 默认面 | done（一致性对齐，不伪造授权） |
| D-B4 TLS/JA3 侧面 | done（栈不改 TLS，风险是版本偏移） |
| D-B5 channel=chrome 一键建议 | done |
| D-B6 代理质量提示（住宅/机房） | done |
| D-B7 Chrome 大版本跟版流水线 | done（UA 池 157 + 月度 drift-check CI） |
| D-B8 自维护补丁 Chromium 内核 | **未触发**（书面条件见 backlog；D1 三方对照无 HARD_FAIL 缺口） |

## 已知限制

- Server 模式在部分 Camoufox 版本下仍可能延迟/无法捕获 `ws_endpoint`（可点「刷新端点」）
- 指纹检测为静态一致性评分，**不是**反检测保证；Chromium + Patchright 仅降低部分自动化标记，**不保证**对齐商业指纹浏览器或支付通过
- 无 Token 时仍可能遇到 GitHub 限流；1.2.0+ 会回退网页/Atom + ghproxy
- 会话 `evaluate` / 截图仅限 browser 模式本地控制通道，**不是**远程 RPA 沙箱
- 从旧版升级：建议直接装 1.6.5；Program Files 旧安装请先卸载

完整变更见 [CHANGELOG.md](CHANGELOG.md)。

## 技术栈

| 组件 | 技术 |
|---|---|
| 后端 | Python 3.12+ / FastAPI / Pydantic |
| 桌面壳 | pywebview + Windows WebView2 |
| 前端 | 原生 HTML/CSS/JS |
| 浏览器 | Camoufox（Firefox）+ Chromium（Playwright / Patchright） |
| 数据 | Windows `%APPDATA%\FoxDesk` / macOS `~/Library/Application Support/FoxDesk` / Linux `$XDG_CONFIG_HOME/FoxDesk`（本地 JSON；旧版目录自动迁移） |
| 打包 | PyInstaller + Inno Setup |
| CI/CD | GitHub Actions |

## 项目结构

```
foxdesk/
├── desktop.py              # 桌面启动器 / frozen worker 入口
├── backend/                # FastAPI + setup/update/proxy
├── static/                 # 前端
├── tools/                  # 清理脚本
├── foxdesk.spec            # PyInstaller
├── installer.iss           # Inno Setup
└── .github/workflows/      # CI 打包发布
```

## License

见 [LICENSE](LICENSE)。


## 更新与 GitHub Token

- **默认镜像**：`ghproxy`（可在系统页改为 GitHub 官方）
- **可选 Token**（提高 `api.github.com` 配额，非必须）：
  1. 环境变量 `FOXDESK_GITHUB_TOKEN` 或 `GITHUB_TOKEN`（推荐，不写进仓库）
  2. 或在 **系统 → 更新设置** 粘贴 Personal Access Token（本机加密保存）
- **请勿**把 Token 提交到 git / 打包进安装包

创建 Token（需你自己的 GitHub 账号）：
https://github.com/settings/tokens  
权限只需 **public_repo** 读公开 Release 即可（classic）或 fine-grained 对 `BB0813/foxdesk` 只读 Contents/Metadata。
