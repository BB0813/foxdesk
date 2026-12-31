# -*- mode: python ; coding: utf-8 -*-
# FoxDesk PyInstaller Spec

from pathlib import Path

import sys as _sys

from PyInstaller.utils.hooks import collect_all, collect_data_files, collect_submodules

ROOT = Path(SPECPATH)

# Version from VERSION file (used by macOS BUNDLE Info.plist)
try:
    APP_VERSION = (ROOT / 'VERSION').read_text(encoding='utf-8').strip()
except OSError:
    APP_VERSION = '0.0.0'

datas = [
    ('static', 'static'),
    ('backend', 'backend'),
    ('plugins', 'plugins'),
]
binaries = []
hiddenimports = [
    'uvicorn',
    'uvicorn.logging',
    'uvicorn.loops',
    'uvicorn.loops.auto',
    'uvicorn.protocols',
    'uvicorn.protocols.http',
    'uvicorn.protocols.http.auto',
    'uvicorn.protocols.websockets',
    'uvicorn.protocols.websockets.auto',
    'uvicorn.lifespan',
    'uvicorn.lifespan.on',
    'fastapi',
    'pydantic',
    'pydantic.deprecated.decorator',
    'starlette',
    'starlette.routing',
    'starlette.responses',
    'starlette.staticfiles',
    'starlette.middleware',
    'starlette.middleware.cors',
    'webview',
    'camoufox',
    'camoufox.__main__',
    'camoufox.sync_api',
    'camoufox.async_api',
    'camoufox.server',
    'camoufox.utils',
    'camoufox.fingerprints',
    'camoufox.pkgman',
    'camoufox.addons',
    'camoufox.locale',
    'camoufox.ip',
    'camoufox.webgl',
    'camoufox.exceptions',
    'camoufox.warnings',
    'camoufox.__version__',
    # GeoIP support for the camoufox `geoip` toggle (camoufox[geoip] extra).
    # camoufox.locale does `try: import geoip2.database` at import time; if
    # these are missing ALLOW_GEOIP is False and geoip profiles fail.
    'geoip2',
    'geoip2.database',
    'geoip2.errors',
    'geoip2.models',
    'geoip2.records',
    'geoip2._internal',
    'maxminddb',
    'maxminddb.extension',
    'browserforge',
    'browserforge.fingerprints',
    'browserforge.headers',
    'browserforge.download',
    'browserforge.bayesian_network',
    'apify_fingerprint_datapoints',
    'multipart',
    'anyio',
    'anyio._backends',
    'anyio._backends._asyncio',
    'orjson',
    'click',
    'yaml',
    'platformdirs',
    'requests',
    'tqdm',
    'playwright',
    'playwright.sync_api',
    'playwright.async_api',
    'patchright',
    'patchright.sync_api',
    'patchright.async_api',
    'language_tags',
    'screeninfo',
    'ua_parser',
    'numpy',
    'lxml',
    'socks',
    'backend',
    'backend.app',
    'backend.camoufox_worker',
    'backend.chromium_worker',
    'backend.fingerprint_presets',
    'backend.geoip_db',
    'backend.self_check',
    'backend.process_utils',
    'backend.proxy_pool',
    'backend.proxy_quality',
    'backend.templates_data',
    'backend.setup_manager',
    'backend.update_manager',
    'backend.models',
    'backend.core',
    'backend.local_auth',
    'backend.engine_meta',
    'backend.engine_tools',
    'backend.profile_logic',
    'backend.proxy_test',
    'backend.cookie_io',
    'backend.backup_util',
    'backend.wiring',
    'backend.routes',
    'backend.routes.pages',
    'backend.routes.system',
    'backend.routes.profiles',
    'backend.routes.sessions',
    'backend.routes.proxies',
    'backend.routes.backups',
    'pystray',
    'pystray._base',
    'pystray._win32',
    'PIL',
    'PIL.Image',
]

# Ship package code + non-Python data (zip/json/yml) required at runtime.
# browserforge depends on apify_fingerprint_datapoints data/*.zip — missing these
# breaks frozen first-run with FileNotFoundError under _internal/.
for pkg in (
    'camoufox',
    'browserforge',
    'apify_fingerprint_datapoints',
    # geoip2/maxminddb: copy dist-info metadata too (geoip2.__init__ reads
    # its version via importlib.metadata) + maxminddb's C extension binary.
    'geoip2',
    'maxminddb',
    'language_tags',
    'playwright',
    'patchright',
    'certifi',
    *(['pythonnet', 'clr_loader'] if _sys.platform == 'win32' else []),
):
    try:
        pkg_datas, pkg_binaries, pkg_hidden = collect_all(pkg)
        datas += pkg_datas
        binaries += pkg_binaries
        hiddenimports += pkg_hidden
        print(f'[foxdesk.spec] collect_all({pkg}): datas={len(pkg_datas)} binaries={len(pkg_binaries)} hidden={len(pkg_hidden)}')
    except Exception as exc:
        print(f'[foxdesk.spec] collect_all({pkg}) skipped: {exc}')
        try:
            extra = collect_data_files(pkg)
            datas += extra
            print(f'[foxdesk.spec] collect_data_files({pkg}): {len(extra)}')
        except Exception as exc2:
            print(f'[foxdesk.spec] collect_data_files({pkg}) skipped: {exc2}')

for pkg in (
    'camoufox',
    'browserforge',
    'apify_fingerprint_datapoints',
    'maxminddb',
    'playwright',
    'patchright',
    *(['pythonnet', 'clr_loader'] if _sys.platform == 'win32' else []),
):
    try:
        hiddenimports += collect_submodules(pkg)
    except Exception:
        pass

# Only geoip2.database is used (camoufox.locale); skip geoip2.webservice so
# PyInstaller does not drag in its aiohttp dependency.
hiddenimports = [name for name in hiddenimports if name != 'geoip2.webservice']

if _sys.platform == 'win32':
    hiddenimports += [
        'clr',
        'clr_loader',
        'pythonnet',
        'webview.platforms.winforms',
    ]

# de-dup while preserving order
_seen = set()
_unique_hidden = []
for name in hiddenimports:
    if name and name not in _seen:
        _seen.add(name)
        _unique_hidden.append(name)
hiddenimports = _unique_hidden

# Host site-packages often contain ML/IDE stacks that Analysis would drag in
# via accidental imports (e.g. camoufox/browserforge optional paths). Keep the
# portable tree lean — FoxDesk does not need torch/scipy/IPython at runtime.
excludes = [
    'torch',
    'torchvision',
    'torchaudio',
    'transformers',
    'tensorboard',
    'scipy',
    'pandas',
    'numba',
    'llvmlite',
    'jedi',
    'IPython',
    'ipykernel',
    'notebook',
    'matplotlib',
    'sklearn',
    'scikit-learn',
    'cv2',
    'tensorflow',
    'keras',
    'mypy',
    'pytest',
    'black',
    'isort',
    'ruff',
    'undetected_playwright',
    # geoip2.webservice imports aiohttp; unused by FoxDesk (database mode only).
    'geoip2.webservice',
]

a = Analysis(
    ['desktop.py'],
    pathex=[str(ROOT)],
    binaries=binaries,
    datas=datas,
    hiddenimports=hiddenimports,
    hookspath=[],
    hooksconfig={},
    runtime_hooks=[],
    excludes=excludes,
    noarchive=False,
)

pyz = PYZ(a.pure)

exe = EXE(
    pyz,
    a.scripts,
    [],
    exclude_binaries=True,
    name='FoxDesk',
    debug=False,
    bootloader_ignore_signals=False,
    strip=False,
    upx=True,
    console=False,
    disable_windowed_traceback=False,
    argv_emulation=False,
    target_arch=None,
    codesign_identity=None,
    entitlements_file=None,
    icon=str(ROOT / 'static' / 'logo.ico') if (ROOT / 'static' / 'logo.ico').exists() else None,
)

coll = COLLECT(
    exe,
    a.binaries,
    a.datas,
    strip=False,
    upx=True,
    upx_exclude=[],
    name='FoxDesk',
)

# macOS: wrap the onedir build into a proper .app bundle (windowed builds
# produce one automatically in PyInstaller 6; BUNDLE gives it a name,
# identifier and Info.plist so the crash reports carry the version).

if _sys.platform == 'darwin':
    _mac_icon = ROOT / 'static' / 'logo.icns'
    app = BUNDLE(
        coll,
        name='FoxDesk.app',
        icon=str(_mac_icon) if _mac_icon.exists() else None,
        bundle_identifier='com.foxdesk.app',
        info_plist={
            'CFBundleName': 'FoxDesk',
            'CFBundleDisplayName': 'FoxDesk',
            'CFBundleShortVersionString': APP_VERSION,
            'CFBundleVersion': APP_VERSION,
            'CFBundlePackageType': 'APPL',
            'LSMinimumSystemVersion': '12.0',
            'NSHighResolutionCapable': True,
            'NSSupportsAutomaticGraphicsSwitching': True,
        },
    )

