# 内存分配

在目标进程中申请或释放虚拟内存，支持多种隐蔽分配方式。

---

## Nexus_AllocateMemory

在目标进程中申请虚拟内存。

```cpp
NEXUS_SDK_API NTSTATUS WINAPI Nexus_AllocateMemory(
    ULONG        pid,
    SIZE_T       allocSize,
    ULONG        protect,
    AllocateType type,
    PULONG64     allocAddress
);
```

| 参数 | 类型 | 说明 |
|------|------|------|
| `pid` | `ULONG` | 目标进程 ID |
| `allocSize` | `SIZE_T` | 申请大小，以 `0x1000`（4KB）为基本单位 |
| `protect` | `ULONG` | 页面保护属性，如 `PAGE_EXECUTE_READWRITE` |
| `type` | `AllocateType` | 分配方式，见下方枚举说明 |
| `allocAddress` | `PULONG64` | 输出：分配到的地址 |

**返回值** — `NTSTATUS`

**示例**

```cpp
ULONG64 addr = 0;
NTSTATUS st = Nexus_AllocateMemory(
    pid,
    0x1000,
    PAGE_EXECUTE_READWRITE,
    ALLOC_BETWEEN_LEGIT_MODULES,
    &addr
);
if (NT_SUCCESS(st)) {
    printf("分配地址: 0x%llX\n", addr);
}
```

---

## Nexus_FreeMemory

释放目标进程中已分配的虚拟内存。

```cpp
NEXUS_SDK_API NTSTATUS WINAPI Nexus_FreeMemory(
    ULONG   pid,
    ULONG64 free_address,
    SIZE_T  memory_size
);
```

| 参数 | 类型 | 说明 |
|------|------|------|
| `pid` | `ULONG` | 目标进程 ID |
| `free_address` | `ULONG64` | 要释放的起始地址 |
| `memory_size` | `SIZE_T` | 释放的内存大小 |

**返回值** — `NTSTATUS`

---

## AllocateType 枚举

| 值 | 常量 | 附加 | VAD 记录 | 说明 |
|----|------|------|----------|------|
| `0` | `ALLOC_NORMAL` | 有 | 有 | 默认内核 API 申请，兼容性最佳 |
| `1` | `ALLOC_BETWEEN_LEGIT_MODULES` | 无 | 无 | 在合法模块之间的间隙分配，隐蔽性好 |
| `2` | `ALLOC_WITH_HIJACK_NULL_PFN` | 无 | 无 | 劫持空 PFN 替换页表项，极度隐蔽 |
| `3` | `ALLOC_AT_LOW_ADDRESS` | 无 | 无 | 映射 user 地址，手动挂页 |
| `4` | `ALLOC_AT_HIGH_ADDRESS` | 无 | 无 | 映射 kernel 地址，手动挂页 |
