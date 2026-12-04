# 汝小瓷 · 非遗 IP 工坊官网（ruxiaoci-website）

以汝瓷文化为主题的非遗 IP 展示静态网站，围绕 IP 形象「汝小瓷」，介绍汝瓷历史、工坊故事、手作体验与文创商城，并提供预约体验与联系表单入口。

## 技术栈

- 原生 HTML5 / CSS3 / 原生 JavaScript
- 无前端框架、无构建工具、无后端依赖
- 响应式布局，可直接在浏览器中打开

## 目录结构

```
ruxiaoci-website/
├── index.html            # 首页（IP 入口卡片）
├── ip-intro.html         # IP 介绍
├── ip-detail.html        # 汝瓷介绍
├── workshop-story.html   # 工坊故事
├── handmade.html         # 手作体验
├── mall.html             # 文创商城
├── product-detail.html   # 商品详情
├── booking.html          # 预约体验
├── contact.html          # 联系我们
├── script.js             # 页面交互脚本
├── style.css             # 全站样式
└── images/               # Logo、IP 形象、商品与 Banner 等素材
```

## 页面功能

| 页面文件 | 功能说明 |
| --- | --- |
| `index.html` | 首页，展示 IP 形象与四大功能入口卡片 |
| `ip-intro.html` | IP 形象介绍，支持小图点击切换高清大图 |
| `ip-detail.html` | 汝瓷历史、工艺与纹样介绍 |
| `workshop-story.html` | 工坊传承与匠心故事 |
| `handmade.html` | 手作体验项目介绍 |
| `mall.html` | 文创商城，分类切换浏览 |
| `product-detail.html` | 单个商品详情展示 |
| `booking.html` | 手作体验预约入口 |
| `contact.html` | 联系表单与留言提交 |

## 交互说明（`script.js`）

- 轮播图自动播放，鼠标悬停时暂停、离开后恢复；
- IP 介绍页小图点击切换对应高清大图；
- 商城分类按钮点击切换高亮状态；
- 联系表单前端拦截提交并弹出成功提示。

## 本地运行

直接用浏览器打开 `index.html` 即可；也可以在目录下启动一个本地静态服务：

```bash
python3 -m http.server 8000
# 浏览器访问 http://localhost:8000
```

## 部署

站点为纯静态页面，可托管到 GitHub Pages、Vercel、Netlify 或任意静态服务器，将站点根目录指向仓库根目录即可。
