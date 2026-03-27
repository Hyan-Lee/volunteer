# Volunteer App

App 端项目，基于 `uni-app` + `Vue 3` + `uview-plus` 构建，包含学生端、教师端以及课程、消息、反馈等业务页面。

## 技术栈

- uni-app
- Vue 3
- uview-plus
- Pinia
- Axios
- dayjs
- GSAP

## 项目结构

```text
.
|-- api/                 接口请求与封装
|-- components/          通用业务组件
|-- pages/               页面目录
|-- static/              静态资源
|-- store/               状态管理
|-- uni_modules/         uni-app 插件与 uview-plus
|-- App.vue              应用入口组件
|-- main.js              应用启动文件
|-- manifest.json        uni-app 配置
|-- pages.json           页面路由配置
`-- package.json         依赖配置
```

## 页面概览

- `pages/index/index` 首页
- `pages/teacherHomePage/teacherHomePage` 教师首页
- `pages/studentPage/studentPage` 学生首页
- `pages/coursesTable/coursesTable` 课程表
- `pages/selectPage/selectPage` 校区/学期选择
- `pages/teacherLeavingPage/teacherLeaving` 教师请假
- `pages/selectClassroom/selectClassroom` 教室选择
- `pages/selectTime/selectTime` 时间选择
- `pages/commentPage/commentPage` 评论页
- `pages/selectCourse/selectCourse` 课程选择
- `pages/feedBack/feedBack` 意见反馈
- `pages/messageDetail/messageDetail` 消息详情

## 安装依赖

```bash
npm install
```

## 本地开发

这是一个 `uni-app` 项目，推荐使用 HBuilderX 打开当前目录后运行到对应平台：

- H5
- 微信小程序
- App

如果使用命令行方式开发，请先确保本地已配置好 uni-app 对应环境。

## 主要依赖

- `@escook/request-miniprogram`
- `axios`
- `dayjs`
- `gsap`
- `pinia`
