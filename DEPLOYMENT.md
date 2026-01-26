# 📦 Naruto Utils 部署指南

## ✅ 构建完成

项目已成功构建，生产文件位于 `dist/` 目录：
- `bundle.js` (255 KB) - 应用主文件
- `index.html` - 入口HTML文件
- `bundle.js.LICENSE.txt` - 许可证信息

## 🚀 部署选项

### 1. Vercel 部署 (推荐)

#### 通过 Web 界面部署:
1. 访问 [vercel.com](https://vercel.com)
2. 登录并点击 "New Project"
3. 从 GitHub 导入项目
4. 设置构建命令：`npm run build`
5. 设置输出目录：`dist`
6. 点击 "Deploy"

#### 通过 CLI 部署:
```bash
# 1. 登录 Vercel
npx vercel login

# 2. 部署项目
npx vercel --prod

# 3. 按照提示配置项目
```

### 2. Netlify 部署

#### 拖拽部署:
1. 访问 [netlify.com](https://netlify.com)
2. 将 `dist/` 文件夹直接拖拽到部署区域
3. 等待部署完成

#### Git 集成部署:
1. 连接 GitHub 仓库
2. 构建命令：`npm run build`
3. 发布目录：`dist`

### 3. GitHub Pages 部署

```bash
# 安装 gh-pages
npm install --save-dev gh-pages

# 添加部署脚本到 package.json
# "deploy": "gh-pages -d dist"

# 部署
npm run deploy
```

### 4. 其他平台

项目的 `dist/` 目录可以部署到任何支持静态网站的平台：
- Firebase Hosting
- AWS S3 + CloudFront
- Cloudflare Pages
- Surge.sh

## 🌐 本地测试

生产构建已在本地启动：http://localhost:3000

你可以测试所有功能，包括新增的谷歌翻译跳转。

## 📁 项目结构

```
naruto-utils/
├── dist/           # 构建输出目录
│   ├── index.html
│   ├── bundle.js
│   └── bundle.js.LICENSE.txt
├── src/            # 源代码
├── vercel.json     # Vercel 配置
└── package.json    # 项目配置
```

## ⚠️ 注意事项

1. 构建文件稍微超出推荐大小限制，可考虑代码分割优化
2. 确保部署平台支持 SPA 路由重定向到 index.html
3. 所有外部链接（如谷歌翻译）使用 HTTPS 协议

## 🔗 配置文件

项目已包含 `vercel.json` 配置文件，确保：
- 正确的构建设置
- SPA 路由支持
- 静态文件服务