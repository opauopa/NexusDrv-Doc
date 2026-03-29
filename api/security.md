# 安全检测

提供进程保护、反截图及运行环境检测接口。

---

## Nexus_ProtectProcessPPL

为指定进程添加或移除 PPL（Protected Process Light）保护，防止进程被强制终止。

```cpp
NEXUS_SDK_API NTSTATUS WINAPI Nexus_ProtectProcessPPL(
    ULONG   pid,
    BOOLEAN isProtect
);
```

| 参数 | 类型 | 说明 |
|------|------|------|
| `pid` | `ULONG` | 目标进程 ID |
| `isProtect` | `BOOLEAN` | `TRUE` 添加保护，`FALSE` 移除保护 |

**返回值** — `NTSTATUS`

**示例**

```cpp
ULONG myPid = GetCurrentProcessId();
Nexus_ProtectProcessPPL(myPid, TRUE);
// ... 关键逻辑 ...
Nexus_ProtectProcessPPL(myPid, FALSE); // 退出前移除
```

::: warning
程序退出前必须移除 PPL 保护，否则系统可能无法正常回收进程资源。
:::

---

## Nexus_AntiScreenShot

启用内核级反截图，使目标窗口在截图/录屏工具中显示为黑屏。

```cpp
NEXUS_SDK_API NTSTATUS WINAPI Nexus_AntiScreenShot(
    HWND  hwnd,
    DWORD dwAffinity = WDA_EXCLUDEFROMCAPTURE
);
```

| 参数 | 类型 | 说明 |
|------|------|------|
| `hwnd` | `HWND` | 顶级窗口句柄，必须用 `FindWindowA` 获取 |
| `dwAffinity` | `DWORD` | 窗口显示亲和性，默认 `WDA_EXCLUDEFROMCAPTURE` |

::: warning 重要
`hwnd` 必须是顶级窗口句柄。传入子窗口句柄将导致调用无效。
:::

**示例**

```cpp
HWND hwnd = FindWindowA(nullptr, "目标窗口标题");
if (hwnd) Nexus_AntiScreenShot(hwnd);
```

---

## Nexus_KillProcess

强制结束目标进程。

```cpp
NEXUS_SDK_API NTSTATUS WINAPI Nexus_KillProcess(ULONG pid);
```

| 参数 | 类型 | 说明 |
|------|------|------|
| `pid` | `ULONG` | 目标进程 ID |

**返回值** — `NTSTATUS`

---

## Nexus_CheckAntiVm

检测当前运行环境是否为虚拟机或沙箱。

```cpp
NEXUS_SDK_API bool WINAPI Nexus_CheckAntiVm();
```

**返回值** — `true` 表示检测到虚拟机/沙箱环境。

---

## Nexus_CheckAntiDebug

检测当前进程是否正在被调试。

```cpp
NEXUS_SDK_API bool WINAPI Nexus_CheckAntiDebug();
```

**返回值** — `true` 表示检测到调试器。

**综合环境检测示例**

```cpp
if (Nexus_CheckAntiVm()) {
    MessageBoxA(nullptr, "不支持在虚拟机中运行", "错误", MB_OK);
    return 1;
}
if (Nexus_CheckAntiDebug()) {
    ExitProcess(0);
}
```
