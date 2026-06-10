# 焕新官网静态项目

这是一个纯静态官网项目，使用 HTML、Tailwind CSS CDN 和原生 JavaScript，无需安装依赖、无需后端、无需数据库。

## 项目结构

```text
huanxin/
├── index.html          # 首页
├── services.html       # 服务套餐页
├── compliance.html     # 合规服务声明
├── faq.html            # 常见问题
├── about.html          # 关于我们
├── privacy.html        # 隐私政策
├── assets/
│   └── js/
│       └── main.js     # 导航、滚动、返回顶部等交互
└── README.md           # 部署和修改说明
```

## 本地预览

直接双击 `index.html` 即可在浏览器打开。也可以把整个目录拖到浏览器窗口中查看。

## 常用修改位置

1. 腾讯表单链接
   - 搜索 `TODO: 替换为腾讯表单链接`
   - 将 `href="#"` 改成实际腾讯表单地址。

2. 微信支付二维码或客服二维码
   - 搜索 `TODO: 替换二维码图片`
   - 当前使用 `https://picsum.photos/...` 占位图，替换为真实图片地址或本地图片路径。

3. 客服邮箱和服务时间
   - 搜索 `service@huanxin.example`
   - 搜索 `工作日 10:00-19:00`

4. 图片占位
   - 所有图片都使用 `picsum.photos`。
   - 搜索 `TODO: 替换为真实业务图片`。

## 一键部署到 Vercel

1. 将本项目上传到 GitHub 仓库。
2. 打开 [Vercel](https://vercel.com/) 并登录。
3. 点击 `Add New...`，选择 `Project`。
4. 选择刚上传的 GitHub 仓库。
5. Framework Preset 选择 `Other`。
6. Build Command 留空。
7. Output Directory 留空或填写 `.`。
8. 点击 `Deploy`。

部署完成后，Vercel 会生成一个可访问的网址。后续只要更新 GitHub 仓库，Vercel 会自动重新部署。

## 合规提醒

站点文案已按“账号找回注销、隐私信息隐藏、内容私密化、搜索结果压制”范围设计，不承诺结果，不涉及企业舆情或第三方内容处理。正式上线前，建议由律师复核合规声明、隐私政策、服务协议和购买表单。
