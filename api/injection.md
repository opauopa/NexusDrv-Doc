# DLL 注入

提供多种 DLL 注入方式，覆盖不同场景需求。

---

## Nexus_InjectDll_CreateThread

创建远程线程方式注入 DLL。

```cpp
NEXUS_SDK_API NTSTATUS WINAPI Nexus_InjectDll_CreateThread(
    ULONG   pid,
    PWCHAR  dllPath
);
```

| 参数 | 类型 | 说明 |
|------|------|------|
| `pid` | `ULONG` | 目标进程 ID |
| `dllPath` | `PWCHAR` | DLL 文件完整路径（宽字符） |

**返回值** — `NTSTATUS`

**示例**

```cpp
NTSTATUS st = Nexus_InjectDll_CreateThread(pid, L"C:\\payload.dll");
if (NT_SUCCESS(st)) {
    printf("注入成功\n");
}
```

---

## Nexus_InjectDll_Apc

APC（异步过程调用）方式注入 DLL，隐蔽性优于远程线程。

```cpp
NEXUS_SDK_API NTSTATUS WINAPI Nexus_InjectDll_Apc(
    ULONG   pid,
    PWCHAR  dllPath
);
```

::: tip
APC 注入需要目标进程存在处于可警觉状态（Alertable Wait）的线程。若注入失败，可改用 `Nexus_InjectDll_CreateThread`。
:::

---

## Nexus_InjectDll_HijackThread

劫持线程方式注入 DLL，无需创建新线程。

```cpp
NEXUS_SDK_API NTSTATUS WINAPI Nexus_InjectDll_HijackThread(
    ULONG   pid,
    PWCHAR  dllPath
);
```

---

## 注入方式对比

| 方式 | 新建线程 | 隐蔽性 | 适用场景 |
|------|----------|--------|----------|
| `CreateThread` | 是 | 一般 | 通用，兼容性最佳 |
| `APC` | 否 | 较好 | 目标进程有可警觉线程 |
| `HijackThread` | 否 | 最好 | 隐蔽性要求高 |
