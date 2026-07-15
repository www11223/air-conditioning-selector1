@echo off
chcp 65001 >nul
title 空调选型工具 - 开发服务器

echo ============================================
echo    空调选型工具 - 启动脚本
echo ============================================
echo.

:menu
echo 请选择要执行的操作：
echo.
echo   [1] 启动开发服务器 (开发模式)
echo   [2] 构建生产版本
echo   [3] 预览构建结果
echo   [4] 检查TypeScript类型
echo   [5] 停止所有Node.js服务
echo   [6] 退出
echo.
set /p choice=请输入选项 (1-6): 

if "%choice%"=="1" goto dev
if "%choice%"=="2" goto build
if "%choice%"=="3" goto preview
if "%choice%"=="4" goto check
if "%choice%"=="5" goto stop
if "%choice%"=="6" goto exit

echo.
echo 无效选项，请重新输入！
echo.
pause
cls
goto menu

:dev
echo.
echo 正在启动开发服务器...
echo.
echo 访问地址: http://localhost:5173/
echo.
echo 按 Ctrl+C 停止服务器
echo.
set PATH=D:\12\node;%PATH%
npm run dev
pause
cls
goto menu

:build
echo.
echo 正在构建生产版本...
echo.
set PATH=D:\12\node;%PATH%
npm run build
echo.
echo 构建完成！产物位于 dist/ 目录
echo.
pause
cls
goto menu

:preview
echo.
echo 正在预览构建结果...
echo.
echo 访问地址: http://localhost:4173/
echo.
echo 按 Ctrl+C 停止预览
echo.
set PATH=D:\12\node;%PATH%
npm run preview
pause
cls
goto menu

:check
echo.
echo 正在检查TypeScript类型...
echo.
set PATH=D:\12\node;%PATH%
npm run check
echo.
pause
cls
goto menu

:stop
echo.
echo 正在停止所有Node.js服务...
echo.
taskkill /F /IM node.exe 2>nul
echo.
echo 已停止所有Node.js进程
echo.
pause
cls
goto menu

:exit
echo.
echo 退出中...
echo.
exit