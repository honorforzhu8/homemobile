@echo off
echo ========================================
echo 部署到 CloudBase
echo ========================================
echo.

cd /d "%~dp0"
echo 当前目录: %CD%
echo.

echo 步骤 1: 构建项目...
call npm run build
if %errorlevel% neq 0 (
    echo 构建失败！
    pause
    exit /b 1
)

echo.
echo 步骤 2: 部署到 CloudBase...
echo 环境 ID: %1
if "%1"=="" (
    echo 错误: 请提供环境 ID
    echo 用法: deploy.bat <环境ID>
    pause
    exit /b 1
)

call tcb hosting deploy dist -e %1
if %errorlevel% neq 0 (
    echo 部署失败！
    pause
    exit /b 1
)

echo.
echo ========================================
echo 部署完成！
echo ========================================
pause
