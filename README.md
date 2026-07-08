# 学校管理系统

> 一个现代化学校管理系统，支持管理员、教师和学生三种角色，提供班级管理、学生管理、教师管理、课程管理、考勤管理、成绩管理、通知公告和投诉反馈等完整功能。

## 项目概述

本系统旨在帮助学校高效管理日常运营，实现信息化办公。系统采用前后端分离架构，前端使用 React 和 Material UI 构建现代化用户界面，后端使用 Node.js 和 Express.js 提供 RESTful API，数据库采用 MongoDB 存储数据。

## 技术架构

### 前端技术栈

- **框架**: React 19
- **路由**: React Router DOM 7
- **状态管理**: Redux Toolkit 2
- **UI 组件**: Material UI 9
- **图表库**: Recharts
- **HTTP 请求**: Axios
- **构建工具**: Vite 8

### 后端技术栈

- **框架**: Node.js + Express.js 4
- **数据库**: MongoDB + Mongoose 8
- **密码加密**: bcrypt
- **跨域处理**: CORS
- **环境变量**: dotenv

### 项目结构

```
MERN-School-Management-System-web/
├── backend/                    # 后端代码
│   ├── controllers/            # 控制器
│   ├── models/                 # 数据模型
│   ├── routes/                 # 路由配置
│   ├── index.js                # 入口文件
│   └── package.json
├── frontend/                   # 前端代码
│   ├── public/                 # 静态资源
│   ├── src/
│   │   ├── api/                # API 配置
│   │   ├── assets/             # 图片资源
│   │   ├── components/         # 通用组件
│   │   ├── pages/              # 页面组件
│   │   │   ├── admin/          # 管理员页面
│   │   │   ├── student/        # 学生页面
│   │   │   └── teacher/        # 教师页面
│   │   ├── router/             # 路由配置
│   │   ├── store/              # Redux 状态管理
│   │   │   └── slices/         # 状态切片
│   │   ├── main.jsx            # React 入口
│   │   └── index.css           # 全局样式
│   ├── vite.config.js          # Vite 配置
│   ├── jsconfig.json           # JS 配置（路径别名）
│   └── package.json
├── .gitignore
└── README.md
```

## 模块功能

### 1. 用户认证模块

- **管理员注册/登录**: 支持管理员创建账号和登录系统
- **学生登录**: 学生通过学号和姓名登录
- **教师登录**: 教师通过邮箱和密码登录

### 2. 班级管理模块

- 创建班级
- 查看班级列表
- 查看班级详情（包含学生列表）
- 删除班级（级联删除相关学生、课程和教师）

### 3. 学生管理模块

- 添加学生到班级
- 查看学生列表
- 查看学生详情（包含成绩和考勤记录）
- 更新学生信息
- 删除学生

### 4. 教师管理模块

- 添加教师并分配课程和班级
- 查看教师列表
- 查看教师详情
- 更新教师课程分配
- 删除教师

### 5. 课程管理模块

- 为班级创建课程
- 查看课程列表
- 查看课程详情
- 分配教师到课程
- 删除课程

### 6. 考勤管理模块

- 教师录入学生考勤（按科目）
- 查看学生考勤记录
- 统计考勤情况
- 清除考勤记录

### 7. 成绩管理模块

- 教师录入学生考试成绩
- 查看学生成绩记录
- 学生查看自己的成绩

### 8. 通知公告模块

- 管理员发布通知
- 查看通知列表
- 更新通知内容
- 删除通知

### 9. 投诉反馈模块

- 学生提交投诉
- 管理员查看投诉列表

## 页面设计

### 公共页面

| 页面 | 路径 | 功能描述 |
|------|------|----------|
| 首页 | `/` | 系统欢迎页面，引导用户选择角色 |
| 角色选择 | `/choose` | 选择登录角色（管理员/学生/教师） |
| 管理员登录 | `/Adminlogin` | 管理员登录表单 |
| 学生登录 | `/Studentlogin` | 学生登录表单 |
| 教师登录 | `/Teacherlogin` | 教师登录表单 |
| 管理员注册 | `/Adminregister` | 管理员注册表单 |

### 管理员页面

| 页面 | 路径 | 功能描述 |
|------|------|----------|
| 仪表盘 | `/Admin/dashboard` | 系统概览和统计数据 |
| 个人资料 | `/Admin/profile` | 管理员个人信息 |
| 添加班级 | `/Admin/addclass` | 创建新班级 |
| 班级列表 | `/Admin/classes` | 查看所有班级 |
| 班级详情 | `/Admin/classes/class/:id` | 查看班级详细信息 |
| 添加学生 | `/Admin/addstudents` | 添加学生到系统 |
| 学生列表 | `/Admin/students` | 查看所有学生 |
| 学生详情 | `/Admin/students/student/:id` | 查看学生详细信息 |
| 学生考勤 | `/Admin/students/student/attendance/:id` | 查看学生考勤 |
| 学生成绩 | `/Admin/students/student/marks/:id` | 查看学生成绩 |
| 添加教师 | `/Admin/teachers/addteacher/:id` | 添加教师 |
| 教师列表 | `/Admin/teachers` | 查看所有教师 |
| 教师详情 | `/Admin/teachers/teacher/:id` | 查看教师详细信息 |
| 添加课程 | `/Admin/addsubject/:id` | 为班级添加课程 |
| 课程列表 | `/Admin/subjects` | 查看所有课程 |
| 课程详情 | `/Admin/subjects/subject/:classID/:subjectID` | 查看课程详情 |
| 添加通知 | `/Admin/addnotice` | 发布新通知 |
| 通知列表 | `/Admin/notices` | 查看所有通知 |
| 投诉列表 | `/Admin/complains` | 查看学生投诉 |

### 学生页面

| 页面 | 路径 | 功能描述 |
|------|------|----------|
| 仪表盘 | `/Student/dashboard` | 学生个人概览 |
| 个人资料 | `/Student/profile` | 学生个人信息 |
| 课程列表 | `/Student/subjects` | 查看选修课程 |
| 考勤记录 | `/Student/attendance` | 查看个人考勤 |
| 提交投诉 | `/Student/complain` | 提交投诉反馈 |

### 教师页面

| 页面 | 路径 | 功能描述 |
|------|------|----------|
| 仪表盘 | `/Teacher/dashboard` | 教师工作台 |
| 个人资料 | `/Teacher/profile` | 教师个人信息 |
| 班级详情 | `/Teacher/classdetails` | 查看所教班级 |
| 学生列表 | `/Teacher/students` | 查看班级学生 |
| 提交投诉 | `/Teacher/complain` | 提交投诉反馈 |

## API 接口设计

### 管理员接口

| 方法 | 路径 | 功能 |
|------|------|------|
| POST | `/AdminReg` | 管理员注册 |
| POST | `/AdminLogin` | 管理员登录 |
| GET | `/Admin/:id` | 获取管理员详情 |
| DELETE | `/Admin/:id` | 删除管理员（级联删除所有数据） |
| PUT | `/Admin/:id` | 更新管理员信息 |

### 学生接口

| 方法 | 路径 | 功能 |
|------|------|------|
| POST | `/StudentReg` | 学生注册 |
| POST | `/StudentLogin` | 学生登录 |
| GET | `/Students/:id` | 获取学校所有学生 |
| GET | `/Student/:id` | 获取学生详情 |
| PUT | `/Student/:id` | 更新学生信息 |
| DELETE | `/Student/:id` | 删除单个学生 |
| DELETE | `/Students/:id` | 删除学校所有学生 |
| DELETE | `/StudentsClass/:id` | 删除班级所有学生 |
| PUT | `/StudentAttendance/:id` | 更新学生考勤 |
| PUT | `/UpdateExamResult/:id` | 更新学生成绩 |
| PUT | `/RemoveStudentAtten/:id` | 清除学生所有考勤 |
| PUT | `/RemoveStudentSubAtten/:id` | 清除学生某科目考勤 |
| PUT | `/RemoveAllStudentsAtten/:id` | 清除学校所有学生考勤 |
| PUT | `/RemoveAllStudentsSubAtten/:id` | 清除学校学生某科目考勤 |

### 教师接口

| 方法 | 路径 | 功能 |
|------|------|------|
| POST | `/TeacherReg` | 教师注册 |
| POST | `/TeacherLogin` | 教师登录 |
| GET | `/Teachers/:id` | 获取学校所有教师 |
| GET | `/Teacher/:id` | 获取教师详情 |
| PUT | `/Teacher/:id` | 更新教师信息 |
| PUT | `/TeacherSubject` | 更新教师授课科目 |
| POST | `/TeacherAttendance/:id` | 教师考勤记录 |
| DELETE | `/Teacher/:id` | 删除单个教师 |
| DELETE | `/Teachers/:id` | 删除学校所有教师 |
| DELETE | `/TeachersClass/:id` | 删除班级所有教师 |

### 班级接口

| 方法 | 路径 | 功能 |
|------|------|------|
| POST | `/SclassCreate` | 创建班级 |
| GET | `/SclassList/:id` | 获取学校班级列表 |
| GET | `/Sclass/:id` | 获取班级详情 |
| GET | `/Sclass/Students/:id` | 获取班级学生列表 |
| DELETE | `/Sclass/:id` | 删除单个班级 |
| DELETE | `/Sclasses/:id` | 删除学校所有班级 |

### 课程接口

| 方法 | 路径 | 功能 |
|------|------|------|
| POST | `/SubjectCreate` | 创建课程 |
| GET | `/AllSubjects/:id` | 获取学校所有课程 |
| GET | `/ClassSubjects/:id` | 获取班级课程列表 |
| GET | `/FreeSubjectList/:id` | 获取未分配教师的课程 |
| GET | `/Subject/:id` | 获取课程详情 |
| DELETE | `/Subject/:id` | 删除单个课程 |
| DELETE | `/Subjects/:id` | 删除学校所有课程 |
| DELETE | `/SubjectsClass/:id` | 删除班级所有课程 |

### 通知接口

| 方法 | 路径 | 功能 |
|------|------|------|
| POST | `/NoticeCreate` | 创建通知 |
| GET | `/NoticeList/:id` | 获取通知列表 |
| PUT | `/Notice/:id` | 更新通知 |
| DELETE | `/Notice/:id` | 删除单个通知 |
| DELETE | `/Notices/:id` | 删除学校所有通知 |

### 投诉接口

| 方法 | 路径 | 功能 |
|------|------|------|
| POST | `/ComplainCreate` | 创建投诉 |
| GET | `/ComplainList/:id` | 获取投诉列表 |

## 数据模型

### Admin（管理员）

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| name | String | 是 | 管理员姓名 |
| email | String | 是 | 邮箱（唯一） |
| password | String | 是 | 密码 |
| schoolName | String | 是 | 学校名称（唯一） |
| role | String | 否 | 角色，默认 Admin |

### Student（学生）

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| name | String | 是 | 学生姓名 |
| rollNum | Number | 是 | 学号 |
| password | String | 是 | 密码 |
| sclassName | ObjectId | 是 | 所属班级 |
| school | ObjectId | 是 | 所属学校 |
| role | String | 否 | 角色，默认 Student |
| examResult | Array | 否 | 考试成绩数组 |
| attendance | Array | 否 | 考勤记录数组 |

### Teacher（教师）

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| name | String | 是 | 教师姓名 |
| email | String | 是 | 邮箱（唯一） |
| password | String | 是 | 密码 |
| school | ObjectId | 是 | 所属学校 |
| teachSubject | ObjectId | 否 | 授课科目 |
| teachSclass | ObjectId | 是 | 授课班级 |
| role | String | 否 | 角色，默认 Teacher |
| attendance | Array | 否 | 考勤记录数组 |

### Sclass（班级）

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| sclassName | String | 是 | 班级名称 |
| school | ObjectId | 是 | 所属学校 |

### Subject（课程）

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| subName | String | 是 | 课程名称 |
| subCode | String | 是 | 课程代码 |
| sessions | String | 是 | 课时数 |
| sclassName | ObjectId | 是 | 所属班级 |
| school | ObjectId | 是 | 所属学校 |
| teacher | ObjectId | 否 | 授课教师 |

### Notice（通知）

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| title | String | 是 | 通知标题 |
| details | String | 是 | 通知内容 |
| date | Date | 是 | 发布日期 |
| school | ObjectId | 是 | 所属学校 |

### Complain（投诉）

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| user | ObjectId | 是 | 投诉学生 |
| date | Date | 是 | 投诉日期 |
| complaint | String | 是 | 投诉内容 |
| school | ObjectId | 是 | 所属学校 |

## 安装与启动

### 环境要求

- Node.js >= 18.x
- MongoDB（本地或 Atlas 云服务）

### 后端安装

```bash
cd backend
npm install
```

创建 `.env` 文件：

```env
MONGO_URL=mongodb://127.0.0.1/smsproject
SECRET_KEY=your_secret_key_here
```

启动后端：

```bash
npm start
```

后端服务运行在 `http://localhost:5000`

### 前端安装

```bash
cd frontend
npm install
```

创建 `.env` 文件（Vite 环境变量）：

```env
VITE_BASE_URL=http://localhost:5000
```

启动前端开发服务器：

```bash
npm run dev
```

前端运行在 `http://localhost:5173`

构建生产版本：

```bash
npm run build
```

### MongoDB 配置

#### 本地 MongoDB

1. 安装 MongoDB Community Server 和 Compass
2. 启动 MongoDB 服务：`mongod`
3. 使用连接字符串：`mongodb://127.0.0.1:27017/smsproject`

#### MongoDB Atlas（云端）

1. 在 [MongoDB Atlas](https://mongodb.com/atlas) 创建账号和免费集群
2. 获取连接字符串并替换 `.env` 中的 `MONGO_URL`

## 使用说明

### 首次使用

1. 访问 `http://localhost:5173`
2. 点击 "Admin Register" 注册管理员账号
3. 使用管理员账号登录
4. 创建班级、添加课程、添加教师和学生

### 角色权限

- **管理员**: 拥有系统全部权限，可以管理所有数据
- **教师**: 可以查看自己授课班级的学生，录入考勤和成绩
- **学生**: 可以查看自己的课程、考勤和成绩，提交投诉

## 项目特点

- 响应式设计，支持桌面和移动端
- 使用 Material UI 组件库，界面美观
- 前后端分离架构，易于维护和扩展
- 完整的 CRUD 操作支持
- 数据关联和级联删除
- 密码加密存储
- 路径别名配置（`@/`），简化模块引用

## 许可证

MIT License
