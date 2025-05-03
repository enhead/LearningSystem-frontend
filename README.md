# LearningSystem-Frontend

> 本部分只包含前端部分，整个项目地址在这里：https://gitee.com/enhead/learning-system.git 这里只放关于部署和基础的介绍部分，详细介绍部分放在[完整项目](https://gitee.com/enhead/learning-system.git)中。需要说明，部分界面是 mock 数据，后续会标出

基于 `@umijs/max` 构建的在线学习系统前端项目。本项目采用现代化的前端技术栈，提供流畅的用户体验和丰富的学习功能。

## 项目背景

本项目是一个智能化的在线学习系统，旨在通过人工智能技术提升教学质量和学习效率。系统采用多种先进技术，实现了以下创新功能：

### 智能知识图谱构建

- 引入自然语言识别算法，实现自底向上的知识图谱自动构建
- 通过智能分析学习内容，自动建立知识点之间的关联关系
- 提供可视化的知识网络展示，帮助学习者更好地理解知识结构

### 智能问答系统

- 基于分词算法和朴素贝叶斯分类算法，实现精准的智能问答
- 整合外部知识库资源，扩展问答系统的知识范围
- 支持自然语言交互，提供即时、准确的答案

### 教务数据智能采集

- 采用自动化、抓包和网络请求等多种爬虫技术
- 实现教务数据的高效采集与深度整合
- 构建完整的数字孪生体，为教学管理提供数据支持

### 智能课堂监控

- 基于行为识别算法，实时监控课堂状态
- 引入人脸搜索技术，实现课堂考勤自动化
- 提供课堂行为分析，帮助教师优化教学方式

### 数据可视化展示

- 提供多种数据维度的可视化展示
- 构建用户画像，实现个性化学习推荐
- 通过直观的图表展示学习进度和效果

## 技术栈

- 🚀 框架：React 18
- 🎨 UI 框架：Ant Design 5.x
- 📦 构建工具：UmiJS 4.x
- 🎯 类型检查：TypeScript
- 📊 数据可视化：ECharts、Ant Design Plots
- 🎉 动画效果：AnimeJS
- 🎨 样式：TailwindCSS
- 📝 代码规范：ESLint + Prettier

> - 📱 响应式设计，支持多端适配
> - 🔐 完整的用户认证系统
> - 📊 丰富的数据可视化展示
> - 🎨 现代化的 UI 设计
> - ⚡️ 开发时热更新
> - 🔍 TypeScript 类型检查

## 快速开始

### 环境要求

- Node.js >= 14
- npm >= 6

### 安装

```bash
# 克隆项目
git clone https://gitee.com/enhead/LearningSystem-frontend.git

# 进入项目目录
cd LearningSystem-frontend

# 安装依赖
npm install
```

### 开发

```bash
# 启动开发服务器
npm run dev
```

### 切换乘 mock 数据测试（暂时不连接后端）

> 就是模拟数据，不用连接后端模拟接口在后端没搞好的时候可以测试下

**开启/关闭 mock**

- 在 `.umirc.ts` 中配置 `mock: {}/false`

> 文件代码中有注释，自己去看吧

### Git 提交规范

本项目使用约定式提交规范（Conventional Commits），提交信息格式如下：

```bash
<type>(<scope>): <subject>

<body>

<footer>
```

#### 提交类型（type）

- `feat`: 新功能
- `fix`: 修复 bug
- `docs`: 文档更新
- `style`: 代码格式（不影响代码运行的变动）
- `refactor`: 重构（既不是新增功能，也不是修改 bug 的代码变动）
- `perf`: 性能优化
- `test`: 测试相关
- `build`: 构建相关
- `ci`: CI 配置相关
- `chore`: 其他修改

#### 示例

```bash
# 新功能
git commit -m "feat(user): 添加用户登录功能"

# 修复 bug
git commit -m "fix(auth): 修复登录验证失败的问题"

# 文档更新
git commit -m "docs(readme): 更新项目说明文档"

# 代码格式
git commit -m "style: 格式化代码"

# 重构
git commit -m "refactor(api): 重构 API 请求模块"
```

### 构建

```bash
# 构建生产环境版本
npm run build
```

## 项目结构

```
LearningSystem-frontend/
├── src/                # 源代码目录
├── mock/               # 模拟数据
├── public/             # 静态资源
├── .umirc.ts          # UmiJS 配置
├── tailwind.config.js  # TailwindCSS 配置
└── package.json       # 项目配置文件
```
