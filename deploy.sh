#!/bin/bash

# Zicash 投资计划书 - 快速部署脚本

echo "🚀 开始部署 Zicash 投资计划书到 Vercel..."

# 检查是否安装了必要的工具
echo "📋 检查环境..."

# 检查 Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js 未安装，请先安装 Node.js"
    exit 1
fi

# 检查 npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm 未安装，请先安装 npm"
    exit 1
fi

# 检查 git
if ! command -v git &> /dev/null; then
    echo "❌ Git 未安装，请先安装 Git"
    exit 1
fi

echo "✅ 环境检查通过"

# 安装依赖
echo "📦 安装项目依赖..."
npm install

# 构建项目
echo "🔨 构建项目..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ 构建失败，请检查错误信息"
    exit 1
fi

echo "✅ 构建成功"

# 检查是否安装了 Vercel CLI
if ! command -v vercel &> /dev/null; then
    echo "📥 安装 Vercel CLI..."
    npm install -g vercel
fi

# Git 提交（如果有更改）
echo "📝 提交代码更改..."
git add .
git commit -m "Deploy: Update Zicash Investment Plan" || echo "没有新的更改需要提交"

# 部署到 Vercel
echo "🚀 开始部署到 Vercel..."
echo "请按照提示完成登录和配置..."

vercel

echo ""
echo "🎉 部署完成！"
echo ""
echo "📋 部署信息："
echo "   - 项目名称: zicash-investment-plan"
echo "   - 框架: Vite + React"
echo "   - 构建目录: dist"
echo ""
echo "🌐 您的网站将在几分钟内可用"
echo "📱 支持的功能："
echo "   ✅ 响应式设计"
echo "   ✅ 深色科技风主题"
echo "   ✅ 键盘导航 (←→↑↓空格)"
echo "   ✅ 触摸滑动"
echo "   ✅ 交互式图表"
echo "   ✅ 流畅动画"
echo ""
echo "🔗 要获取部署 URL，请运行: vercel ls"
echo ""
