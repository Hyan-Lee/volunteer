# Volunteer Monorepo

这是一个包含 Web 端与 App 端的志愿服务项目仓库，整理后适合直接初始化 Git 并推送到远程仓库。

## 仓库结构

```text
.
|-- apps/
|   |-- web/                React + TypeScript + Vite Web 端
|   `-- app/                uni-app + Vue 3 + uView Plus App 端
|-- .gitignore
`-- README.md
```

## 为什么这样调整

- 用 `apps/` 统一收纳多个前端项目，远程仓库结构更清晰。
- 把原来的 `volunteer-react` 重命名为 `apps/web`，命名更直观。
- 把原来的 `uview - 副本` 重命名为 `apps/app`，避免目录名包含“副本”影响协作。
- 保留了 App 原有的嵌套 Git 历史，已改名为 `apps/app/.git-backup`，避免与新的仓库根目录 Git 冲突。
- 在根目录补充统一的 `.gitignore`，避免把 `node_modules`、构建产物、HBuilderX 本地文件一起提交。

## 技术栈

### Web 端

- React 18
- TypeScript
- Vite
- Redux Toolkit / Zustand
- Tailwind CSS
- Axios
- ECharts

### App 端

- uni-app
- Vue 3
- uview-plus
- Pinia
- Axios
- dayjs
- GSAP

## 功能概览

### Web 端页面

- 登录 / 注册
- 首页
- 用户中心
- 活动与反馈
- 奖励
- 组织管理
- 志愿者 / 志愿服务相关页面
- 角色选择

### App 端页面

- 首页
- 教师首页
- 学生首页
- 课程表
- 校区 / 课程 / 教室 / 时间选择
- 留言与消息详情
- 评论
- 教师请假
- 反馈

## 本地开发

### 1. Web 端

```bash
cd apps/web
npm install
npm run dev
```

常用命令：

```bash
npm run build
npm run lint
npm run check
```

### 2. App 端

```bash
cd apps/app
npm install
```

推荐使用 HBuilderX 打开 `apps/app` 目录运行，按需编译到：

- H5
- 微信小程序
- App

如果你使用命令行方式开发，请确保本地已配置好 uni-app 对应环境。

## 推送到远程仓库前建议

1. 在仓库根目录执行 `git init`。
2. 检查 `apps/app/.git-backup` 是否还需要保留。
3. 确认没有把 `node_modules`、`dist`、`unpackage` 等目录加入暂存区。
4. 添加远程仓库后再执行首次提交与推送。

示例：

```bash
git init
git add .
git commit -m "chore: reorganize repo structure"
git remote add origin <your-remote-url>
git branch -M main
git push -u origin main
```

## 说明

- 目前仓库已经按多应用项目结构整理完成。
- 如果后续还会增加后端、接口文档或设计稿，可以继续扩展为 `services/`、`docs/`、`packages/` 等目录。
