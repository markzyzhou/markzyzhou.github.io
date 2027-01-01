# Mark 的个人网站

## 改内容
所有文字都在 `src/data/profile.ts`。代表项目在 `projects`，技能在 `skills`。

## 本地预览（需要 Node 22.23.4 或更新）
```bash
npm install
npm run dev
```

## 免费上线到 GitHub Pages
1. 在 GitHub 新建一个公开仓库，名字用 `markzyzhou.github.io`，不要勾选添加 README。
2. 在仓库的 Settings > Pages 里，把 Source 设为 GitHub Actions。
3. 在这个文件夹里运行：
```bash
git init -b main
git add .
git commit -m "First version"
git remote add origin https://github.com/markzyzhou/markzyzhou.github.io.git
git push -u origin main
```
4. 等 Actions 页面里的任务变绿，打开 `https://markzyzhou.github.io`。

以后改完内容，`git push` 就会自动更新。
