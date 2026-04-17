# CloudBase 部署说明

## 前置条件

1. 已安装 CloudBase CLI：`npm install -g @cloudbase/cli`
2. 已登录腾讯云账号：`tcb login`
3. 已创建 CloudBase 环境（获取环境 ID）

## 部署步骤

### 1. 登录腾讯云（如未登录）

```bash
tcb login
```

按提示在浏览器中完成授权登录。

### 2. 部署到默认环境

```bash
npm run deploy
```

### 3. 部署到指定环境

```bash
npm run deploy:env <环境ID>
```

例如：
```bash
npm run deploy:env my-env-123
```

## 获取环境 ID

登录腾讯云控制台：https://console.cloud.tencent.com/tcb/env

在"环境"页面中查看您的环境 ID。

## 常用命令

```bash
# 查看部署状态
tcb hosting list

# 删除文件
tcb hosting delete <文件路径> -e <环境ID>

# 查看访问链接
tcb hosting detail -e <环境ID>
```

## 注意事项

- 部署前会自动执行 `npm run build` 构建
- 构建输出目录为 `dist`
- PWA 相关文件会自动包含在部署中
- 首次部署需要等待 CDN 生效，约 1-5 分钟
