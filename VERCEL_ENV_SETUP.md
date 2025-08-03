# Vercel 环境变量配置指南

## 🔐 设置访问密码

### 步骤 1: 访问 Vercel 项目设置

1. 打开浏览器，访问 [Vercel Dashboard](https://vercel.com/dashboard)
2. 找到并点击 `zicash-investment-plan` 项目
3. 点击顶部的 **"Settings"** 选项卡
4. 在左侧菜单中选择 **"Environment Variables"**

### 步骤 2: 添加密码环境变量

1. 点击 **"Add New"** 按钮
2. 填写环境变量信息：
   - **Name**: `VITE_ACCESS_PASSWORD`
   - **Value**: 您的自定义密码（例如：`your_secure_password_2025`）
   - **Environment**: 选择要应用的环境
     - ✅ **Production** (生产环境)
     - ✅ **Preview** (预览环境)
     - ✅ **Development** (开发环境)

3. 点击 **"Save"** 保存

### 步骤 3: 重新部署

环境变量添加后，需要重新部署才能生效：

#### 方法一：通过 Vercel Dashboard
1. 在项目页面点击 **"Deployments"** 选项卡
2. 找到最新的部署记录
3. 点击右侧的 **"..."** 菜单
4. 选择 **"Redeploy"**

#### 方法二：通过命令行
```bash
vercel --prod
```

## 🔧 当前部署信息

- **项目名称**: zicash-investment-plan
- **生产环境 URL**: https://zicash-investment-plan-oeiw421yt-prayerts-projects.vercel.app
- **默认密码**: `demo_password_change_me`

## 📋 密码管理最佳实践

### 推荐的密码格式
- 长度：至少 12 个字符
- 包含：大小写字母、数字、特殊字符
- 示例：`Zicash2025@Secure!`

### 安全建议
1. **定期更换密码**：建议每 3-6 个月更换一次
2. **使用强密码**：避免使用简单的密码
3. **限制知情人员**：只有授权人员才应该知道密码
4. **记录变更**：记录密码更换的时间和原因

### 密码更换流程
1. 在 Vercel 中更新 `VITE_ACCESS_PASSWORD` 环境变量
2. 重新部署项目
3. 通知所有授权用户新密码
4. 验证新密码是否生效

## 🚨 故障排除

### 问题：密码更改后仍然使用旧密码
**解决方案**：
1. 确认环境变量已正确保存
2. 重新部署项目
3. 清除浏览器缓存
4. 等待 CDN 缓存更新（通常 1-2 分钟）

### 问题：环境变量不生效
**解决方案**：
1. 检查变量名是否正确：`VITE_ACCESS_PASSWORD`
2. 确认已选择正确的环境（Production/Preview/Development）
3. 重新部署项目
4. 检查构建日志是否有错误

### 问题：忘记密码
**解决方案**：
1. 在 Vercel 环境变量设置中查看当前密码
2. 如果无法查看，设置新密码并重新部署
3. 如果没有设置环境变量，使用默认密码：`demo_password_change_me`

## 📞 技术支持

如果遇到配置问题，请检查：
1. Vercel 项目设置是否正确
2. 环境变量名称是否准确
3. 是否已重新部署项目
4. 浏览器是否已清除缓存

---

**注意**：环境变量更改后，需要重新部署才能生效。建议在非工作时间进行密码更换，以避免影响用户访问。
