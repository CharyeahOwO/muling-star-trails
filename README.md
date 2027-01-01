# 故事仍在继续 · 星轨与蝶

慕棱的个人博客搬迁纪念页，纪念 2026.01.09 — 2027.01.01

页面保留横屏与竖屏两张插画、手写标题、星光效果和原画模式，点击「前往新站点」可访问[拾光物语](https://blog.nyaovo.com/)

## 使用 Docker 部署

镜像为 `ghcr.io/charyeahowo/muling-star-trails:latest`，支持 Linux AMD64 和 ARM64，容器监听 `8080` 端口

```sh
docker pull ghcr.io/charyeahowo/muling-star-trails:latest
docker run -d --pull=always --name muling-star-trails --restart unless-stopped \
  -p 127.0.0.1:8080:8080 ghcr.io/charyeahowo/muling-star-trails:latest
```

浏览器打开 [http://127.0.0.1:8080](http://127.0.0.1:8080) 即可查看，也可将同一主机的反向代理指向该地址

如果服务器无法直接连接 GHCR，可以从 [Releases](https://github.com/CharyeahOwO/muling-star-trails/releases/latest) 下载与服务器架构匹配的镜像包

```sh
docker load -i muling-star-trails-linux-amd64.tar.gz
docker run -d --name muling-star-trails --restart unless-stopped \
  -p 127.0.0.1:8080:8080 ghcr.io/charyeahowo/muling-star-trails:latest
```

ARM64 设备请将文件名中的 `amd64` 替换为 `arm64`

## 更新页面

网页、插画、字体和字体许可均在 `site/` 下，可直接编辑，无需前端构建步骤

推送到 `main` 或在「Actions」页手动运行工作流后，GitHub Actions 会用仓库自带的 `GITHUB_TOKEN` 发布 `sha-<提交号前12位>` 镜像，拉取 ARM64 镜像核对静态文件，并在 AMD64 容器中逐项验证 HTTP 响应，检查通过后再更新 `latest`

要固定到某次发布，可使用工作流摘要中的版本标签或镜像摘要

## 本地构建

```sh
docker build -t muling-star-trails .
docker run --rm -p 127.0.0.1:8080:8080 muling-star-trails
```
