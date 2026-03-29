# 模块信息

提供用户进程模块与内核模块的查询接口，支持附加与无附加两种方式。

---

## Nexus_GetProcessModuleInfo_Attach

以附加方式获取目标进程主模块基址。

```cpp
NEXUS_SDK_API NTSTATUS WINAPI Nexus_GetProcessModuleInfo_Attach(
    ULONG    pid,
    PULONG64 retModuleAddress
);
```

| 参数 | 类型 | 说明 |
|------|------|------|
| `pid` | `ULONG` | 目标进程 ID |
| `retModuleAddress` | `PULONG64` | 输出：模块基址 |

**返回值** — `NTSTATUS`

---

## Nexus_GetProcessModuleInfo_NoAttach

无附加方式获取目标进程指定模块的基址与大小（推荐）。

```cpp
NEXUS_SDK_API NTSTATUS WINAPI Nexus_GetProcessModuleInfo_NoAttach(
    ULONG    pid,
    PWCHAR   moduleName,
    PULONG64 retModuleAddress,
    SIZE_T*  retModuleSize
);
```

| 参数 | 类型 | 说明 |
|------|------|------|
| `pid` | `ULONG` | 目标进程 ID |
| `moduleName` | `PWCHAR` | 模块名称（宽字符），如 `L"game.exe"` |
| `retModuleAddress` | `PULONG64` | 输出：模块基址 |
| `retModuleSize` | `SIZE_T*` | 输出：模块大小 |

**返回值** — `NTSTATUS`

**示例**

```cpp
ULONG64 base = 0;
SIZE_T  size = 0;
NTSTATUS st = Nexus_GetProcessModuleInfo_NoAttach(
    pid, L"game.exe", &base, &size
);
if (NT_SUCCESS(st)) {
    printf("基址: 0x%llX  大小: 0x%llX\n", base, size);
}
```

---

## Nexus_GetKernelModuleInfo

获取内核模块（驱动）的基址与大小。

```cpp
NEXUS_SDK_API NTSTATUS WINAPI Nexus_GetKernelModuleInfo(
    PCHAR    moduleName,
    PULONG64 retModuleAddress,
    SIZE_T*  retModuleSize
);
```

| 参数 | 类型 | 说明 |
|------|------|------|
| `moduleName` | `PCHAR` | 内核模块名称（ANSI），如 `"ntoskrnl.exe"` |
| `retModuleAddress` | `PULONG64` | 输出：模块基址 |
| `retModuleSize` | `SIZE_T*` | 输出：模块大小 |

**示例**

```cpp
ULONG64 ntBase = 0;
SIZE_T  ntSize = 0;
Nexus_GetKernelModuleInfo("ntoskrnl.exe", &ntBase, &ntSize);
printf("ntoskrnl 基址: 0x%llX\n", ntBase);
```
