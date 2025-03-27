@echo off
echo === EasyPaper 部署脚本 ===
echo 这个脚本将帮助您部署网站到Vercel

REM 检查是否已安装Vercel CLI
call vercel --version > nul 2>&1
if %errorlevel% neq 0 (
    echo Vercel CLI未安装，正在安装...
    call npm install -g vercel
)

echo === 部署到Vercel ===
echo.
echo 如果您尚未登录Vercel，接下来会提示您登录
echo.

REM 清理缓存
if exist .vercel\output rmdir /s /q .vercel\output

REM 登录并部署
call vercel --prod

echo.
echo 部署完成！您的网站已更新。
echo 请访问 https://www.easypaper.me 查看您的网站。
echo.

pause 