# Live Server 设置局域网访问

## 一、目标

让 VS Code Live Server 不仅本机可访问，也能让同一局域网内的手机、平板等设备访问。

Live Server 默认只监听 `127.0.0.1`，所以其他设备访问不到。

---

## 二、核心原理

把 Live Server 的监听地址从：

```text
127.0.0.1
```

改为：

```text
0.0.0.0
```

`0.0.0.0` 表示监听本机所有网络接口。  
本机仍可用 `127.0.0.1:5500` 访问，局域网设备则用电脑的真实局域网 IP 访问。

---

## 三、推荐配置

在 VS Code 的 `settings.json` 中加入：

```json
{
  "liveServer.settings.host": "0.0.0.0",
  "liveServer.settings.useLocalIp": true,
  "liveServer.settings.port": 5500
}
```

说明：

- `host: "0.0.0.0"`：允许局域网访问
- `useLocalIp: true`：启动时自动使用局域网 IP 生成访问地址
- `port: 5500`：指定端口，默认通常也是 5500

保存后需要**重启 Live Server**。

---

## 四、三种方式

### 方式 A：修改 VS Code 设置

打开 VS Code 设置，搜索：

```text
liveServer.settings.host
```

改为：

```text
0.0.0.0
```

或在 `settings.json` 中写入：

```json
{
  "liveServer.settings.host": "0.0.0.0",
  "liveServer.settings.port": 5500
}
```

然后重启 Live Server。

---

### 方式 B：使用命令行

在项目根目录执行：

```bash
npx live-server --host=0.0.0.0 --port=5500
```

注意：

- 这是独立的 npm 包 `live-server`，不是 VS Code 插件
- 需要本机安装 Node.js
- 适合不想改 VS Code 配置时使用

---

### 方式 C：手动改浏览器地址

右键 HTML 文件 → `Open with Live Server`，然后把浏览器地址栏中的：

```text
127.0.0.1:5500
```

手动改成：

```text
192.168.x.x:5500
```

注意：  
方式 C **不是独立的改法**，它依赖方式 A 已把 `host` 设置为 `0.0.0.0`。否则即使手动改 IP，手机也访问不到。

---

## 五、访问步骤

### 1. 确认电脑局域网 IP

Windows：

```bash
ipconfig
```

找到当前网络适配器下的 `IPv4 地址`，例如：

```text
192.168.1.100
```

macOS / Linux：

```bash
ifconfig
```

或：

```bash
ip addr
```

### 2. 手机访问

手机和电脑连接同一个 Wi-Fi，然后在手机浏览器输入：

```text
http://192.168.1.100:5500
```

如果打开了具体页面，可能需要带上路径：

```text
http://192.168.1.100:5500/index.html
```

---

## 六、验证是否生效

Windows 执行：

```bash
netstat -ano | findstr :5500
```

如果看到：

```text
0.0.0.0:5500
```

说明监听成功。

如果仍然是：

```text
127.0.0.1:5500
```

说明配置没生效，或者 Live Server 没有重启。

---

## 七、常见问题排查

| 问题                       | 排查方式                                                |
| -------------------------- | ------------------------------------------------------- |
| 手机访问不到               | 确认手机和电脑在同一个 Wi-Fi                            |
| 配置改了没效果             | 重启 Live Server，甚至重开 VS Code                      |
| 监听地址仍是 127.0.0.1     | 检查 `settings.json` 是否写对，确认已保存               |
| Windows 防火墙拦截         | 放行 `node.exe`，或为 TCP 5500 添加入站规则             |
| 端口被占用                 | Live Server 可能自动改用 5501、5502，手机要用实际端口   |
| 路由器限制                 | 检查是否开启 AP 隔离、访客网络隔离                      |
| 访问 `0.0.0.0:5500` 正常吗 | 本机可能打开，但手机应访问真实局域网 IP，不是 `0.0.0.0` |

---

## 八、最小可用流程

1. 在 `settings.json` 写入：

```json
{
  "liveServer.settings.host": "0.0.0.0",
  "liveServer.settings.useLocalIp": true,
  "liveServer.settings.port": 5500
}
```

2. 重启 Live Server。
3. 查看电脑局域网 IP，例如 `192.168.1.100`。
4. 手机连接同一 Wi-Fi。
5. 手机浏览器访问：

```text
http://192.168.1.100:5500
```

6. 若失败，先查防火墙，再用 `netstat` 确认是否监听在 `0.0.0.0:5500`。
