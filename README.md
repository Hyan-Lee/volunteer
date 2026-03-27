# Volunteer

志愿服务项目，包含 Web 端与 App 端两个前端应用。

## 项目简介

项目围绕志愿服务场景构建，覆盖用户注册登录、活动参与、志愿服务、组织管理、奖励反馈，以及教师端、学生端、课程与消息等业务页面。

## 技术栈

### Web 端

- React 18
- TypeScript
- Vite
- React Router
- Redux Toolkit
- Zustand
- Tailwind CSS
- Axios
- dayjs
- ECharts
- Lucide React

### App 端

- uni-app
- Vue 3
- uview-plus
- Pinia
- Axios
- dayjs
- GSAP
- `@escook/request-miniprogram`

## 项目结构

```text
.
|-- apps/
|   |-- web/                  Web 前端
|   |   |-- public/
|   |   |-- src/
|   |   |   |-- pages/
|   |   |   |-- router/
|   |   |   |-- store/
|   |   |   `-- utils/
|   |   `-- package.json
|   `-- app/                  uni-app 前端
|       |-- api/
|       |-- components/
|       |-- pages/
|       |-- static/
|       |-- store/
|       |-- uni_modules/
|       `-- package.json
`-- README.md
```

## 功能模块

### Web 端

- 登录、注册
- 首页
- 用户中心
- 活动管理与活动展示
- 志愿者与志愿服务页面
- 奖励页面
- 组织页面
- 角色选择
- 反馈页面

### App 端

- 首页
- 教师首页
- 学生首页
- 课程表
- 校区选择
- 课程选择
- 教室选择
- 时间选择
- 评论页
- 消息详情
- 教师请假
- 意见反馈

## 路由与页面

### Web 端主要路由

- `/login`
- `/register`
- `/index`
- `/user`
- `/active`
- `/activity`
- `/reward`
- `/organization`
- `/volunt`
- `/volunteer`
- `/role`
- `/feedback`

### App 端主要页面

- `pages/index/index`
- `pages/teacherHomePage/teacherHomePage`
- `pages/studentPage/studentPage`
- `pages/coursesTable/coursesTable`
- `pages/selectPage/selectPage`
- `pages/selectCourse/selectCourse`
- `pages/selectClassroom/selectClassroom`
- `pages/selectTime/selectTime`
- `pages/commentPage/commentPage`
- `pages/messageDetail/messageDetail`
- `pages/teacherLeavingPage/teacherLeaving`
- `pages/feedBack/feedBack`

## 本地运行

### Web 端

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

### App 端

```bash
cd apps/app
npm install
```

推荐使用 HBuilderX 打开 `apps/app` 目录进行运行和调试，可编译到 H5、微信小程序和 App 端。
