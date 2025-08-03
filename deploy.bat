@echo off
chcp 65001 >nul
echo.
echo 🚀 开始部署 Zicash 投资计划书到 Vercel...
echo.

REM 检查环境
echo 📋 检查环境...

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Node.js 未安装，请先安装 Node.js
    pause
    exit /b 1
)

where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ npm 未安装，请先安装 npm
    pause
    exit /b 1
)

where git >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Git 未安装，请先安装 Git
    pause
    exit /b 1
)

echo ✅ 环境检查通过
echo.

REM 安装依赖
echo 📦 安装项目依赖...
call npm install
if %errorlevel% neq 0 (
    echo ❌ 依赖安装失败
    pause
    exit /b 1
)

REM 构建项目
echo.
echo 🔨 构建项目...
call npm run build
if %errorlevel% neq 0 (
    echo ❌ 构建失败，请检查错误信息
    pause
    exit /b 1
)

echo ✅ 构建成功
echo.

REM 检查 Vercel CLI
where vercel >nul 2>nul
if %errorlevel% neq 0 (
    echo 📥 安装 Vercel CLI...
    call npm install -g vercel
)

REM Git 提交
echo 📝 提交代码更改...
git add .
git commit -m "Deploy: Update Zicash Investment Plan"

REM 部署
echo.
echo 🚀 开始部署到 Vercel...
echo 请按照提示完成登录和配置...
echo.

call vercel

echo.
echo 🎉 部署完成！
echo.
echo 📋 部署信息：
echo    - 项目名称: zicash-investment-plan
echo    - 框架: Vite + React
echo    - 构建目录: dist
echo.
echo 🌐 您的网站将在几分钟内可用
echo 📱 支持的功能：
echo    ✅ 响应式设计
echo    ✅ 深色科技风主题
echo    ✅ 键盘导航 (←→↑↓空格)
echo    ✅ 触摸滑动
echo    ✅ 交互式图表
echo    ✅ 流畅动画
echo.
echo 🔗 要获取部署 URL，请运行: vercel ls
echo.
pause
