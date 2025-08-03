# Zicash 投资计划书 - Vercel 部署指南

## 🚀 快速部署到 Vercel

### 方法一：通过 Vercel CLI（推荐）

#### 1. 确保项目已准备就绪
项目已经配置好了所有必要的文件：
- ✅ `vercel.json` - Vercel 配置文件
- ✅ `package.json` - 包含正确的构建脚本
- ✅ `.gitignore` - 忽略不必要的文件
- ✅ 项目已构建测试通过

#### 2. 登录 Vercel
```bash
vercel login
```
选择您偏好的登录方式：
- GitHub（推荐）
- Google
- Email
- 其他方式

#### 3. 部署项目
```bash
vercel
```

在部署过程中，Vercel 会询问以下问题：
- **Set up and deploy?** → `Y`
- **Which scope?** → 选择您的账户
- **Link to existing project?** → `N`
- **What's your project's name?** → `zicash-investment-plan`
- **In which directory is your code located?** → `./`

#### 4. 生产部署
```bash
vercel --prod
```

### 方法二：通过 Vercel 网站部署

#### 1. 推送到 GitHub
如果还没有推送到 GitHub：
```bash
# 创建 GitHub 仓库后
git remote add origin https://github.com/YOUR_USERNAME/zicash-investment-plan.git
git branch -M main
git push -u origin main
```

#### 2. 连接 Vercel
1. 访问 [vercel.com](https://vercel.com)
2. 使用 GitHub 账户登录
3. 点击 "New Project"
4. 选择您的 GitHub 仓库
5. 配置项目设置：
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

#### 3. 部署
点击 "Deploy" 按钮，Vercel 会自动：
- 安装依赖
- 构建项目
- 部署到全球 CDN

## 📋 项目配置详情

### Vercel 配置 (`vercel.json`)
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

### 构建脚本 (`package.json`)
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

## 🔧 环境变量配置

### 必需的环境变量

#### VITE_ACCESS_PASSWORD
- **用途**: 设置投资计划书的访问密码
- **默认值**: `demo_password_change_me`
- **配置方法**:

1. 进入 Vercel 项目 Dashboard
2. 点击 "Settings" 选项卡
3. 选择 "Environment Variables"
4. 添加新的环境变量：
   - **Name**: `VITE_ACCESS_PASSWORD`
   - **Value**: 您的自定义密码（例如：`your_secure_password_2025`）
   - **Environment**: 选择 `Production`, `Preview`, `Development`（根据需要）
5. 点击 "Save"
6. 重新部署项目使环境变量生效

### 安全建议
- 使用强密码（建议包含字母、数字、特殊字符）
- 定期更换密码
- 不要在代码中硬编码密码
- 确保只有授权人员知道密码

## 🌐 自定义域名

部署完成后，您可以：
1. 使用 Vercel 提供的免费域名（如：`zicash-investment-plan.vercel.app`）
2. 配置自定义域名：
   - 在项目设置中点击 "Domains"
   - 添加您的域名
   - 按照指示配置 DNS

## 📱 功能特性

部署后的网站将包含：
- ✅ 深色科技风主题设计
- ✅ 完整的12页投资计划书内容
- ✅ 响应式设计（支持手机、平板、桌面）
- ✅ 多种导航方式：
  - 侧边栏菜单
  - 底部导航栏
  - 键盘快捷键（←→↑↓空格）
  - 触摸滑动手势
- ✅ 流畅的页面转场动画
- ✅ 交互式数据可视化图表
- ✅ 进度指示器和页面计数

## 🚀 性能优化

项目已经包含以下优化：
- **代码分割**: Vite 自动进行代码分割
- **资源压缩**: 生产构建时自动压缩
- **CDN 分发**: Vercel 全球 CDN 加速
- **缓存策略**: 静态资源长期缓存
- **响应式图片**: 自适应不同设备

## 📊 部署后验证

部署完成后，请验证以下功能：
1. **页面加载**: 所有页面正常显示
2. **导航功能**: 各种导航方式正常工作
3. **响应式设计**: 在不同设备上正常显示
4. **动画效果**: 页面转场和交互动画流畅
5. **图表显示**: 数据可视化图表正常渲染

## 🔄 持续部署

配置完成后，每次推送到 main 分支都会自动触发部署：
```bash
git add .
git commit -m "Update content"
git push origin main
```

## 📞 支持

如果遇到部署问题：
1. 检查 Vercel 部署日志
2. 确认构建命令和输出目录正确
3. 验证所有依赖都在 `package.json` 中
4. 查看 Vercel 官方文档：https://vercel.com/docs

---

**预期部署 URL**: `https://zicash-investment-plan.vercel.app`

部署完成后，您将获得一个专业的投资计划书展示网站，可以直接分享给投资人查看！
