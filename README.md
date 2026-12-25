# 净界模块分发站

jjspoof（净界进程伪装）模块的官方静态分发站。浏览器可直接打开，同时提供机器可读的 version.json，供环境控制（jingjie_env）联网拉取时校验与下载。

## 文件

- index.html：下载页，列出版本与安装包入口
- version.json：版本清单（版本号、文件名、大小、SHA256、下载地址），给 jingjie_env 校验用
- jjspoof-v0.2.2-test-closed-noui.zip：进程伪装模块安装包（闭源，无独立 WebUI）
- assets/style.css：样式
- assets/app.js：移动端导航 + 动态读取 version.json 渲染版本信息
- assets/favicon.svg：站点图标

## 用法

浏览器访问：直接打开 index.html 即可看到版本信息并下载安装包。

jingjie_env 联网拉取：jingjie_env spoof install 会从本站的 version.json 读取版本与 SHA256，下载对应安装包后自行解包覆盖到 /data/adb/modules/jjspoof/ 并触发重启。此流程绕开安装包自带的 update-binary，兼容 SukiSU Nova / KernelSU 系。

## 部署

直接上传整个目录到任意静态托管（GitHub Pages、nginx、caddy 等）即可，不需要构建。version.json 和安装包必须与 index.html 同目录，jingjie_env 按相对地址拉取。

## 更新模块

1. 替换同目录下的 jjspoof-*.zip
2. 计算新包的 SHA256 与大小，更新 version.json
3. 同步更新 index.html 中的下载链接
4. 重新上传整个目录
