# 内存读写

提供多种内存读写方式，无需附加目标进程，支持 CR3 解密模式。

---

## Nexus_InitRWProcess

初始化目标进程的读写上下文，切换目标进程时需重新调用。

```cpp
NEXUS_SDK_API NTSTATUS WINAPI Nexus_InitRWProcess(
    ULONG pid,
    BOOLEAN needFuckCr3
);
```

| 参数 | 类型 | 说明 |
|------|------|------|
| `pid` | `ULONG` | 目标进程 ID |
| `needFuckCr3` | `BOOLEAN` | 是否启用 CR3 解密（用于读写受 EAC 等保护的进程） |

**返回值** — `NTSTATUS`

---

## Nexus_GetProcessCr3

获取目标进程的页目录基址（CR3）值。

```cpp
NEXUS_SDK_API ULONG64 WINAPI Nexus_GetProcessCr3(
    ULONG pid,
    BOOLEAN needFuckCr3 = FALSE
);
```

**返回值** — 进程 CR3 值，失败返回 `0`。

---

## Nexus_ReadProcessPhysicalMemory

物理内存读取（无附加），性能最优，为推荐方式。

```cpp
NEXUS_SDK_API NTSTATUS WINAPI Nexus_ReadProcessPhysicalMemory(
    ULONG   pid,
    ULONG64 address,
    PVOID   buffer,
    SIZE_T  size
);
```

| 参数 | 类型 | 说明 |
|------|------|------|
| `pid` | `ULONG` | 目标进程 ID |
| `address` | `ULONG64` | 目标虚拟地址 |
| `buffer` | `PVOID` | 接收数据的缓冲区 |
| `size` | `SIZE_T` | 读取字节数 |

**返回值** — `NTSTATUS`

**示例**

```cpp
float hp = 0.f;
NTSTATUS st = Nexus_ReadProcessPhysicalMemory(pid, hpAddr, &hp, sizeof(hp));
if (NT_SUCCESS(st)) {
    printf("HP: %.1f\n", hp);
}
```

---

## Nexus_WriteProcessPhysicalMemory

物理内存写入（无附加）。

```cpp
NEXUS_SDK_API NTSTATUS WINAPI Nexus_WriteProcessPhysicalMemory(
    ULONG   pid,
    ULONG64 address,
    PVOID   buffer,
    SIZE_T  size
);
```

参数含义与 `Nexus_ReadProcessPhysicalMemory` 相同，`buffer` 为要写入的数据。

---

## Nexus_InvlpgReadProcessPhysicalMemory

刷页方式读取物理内存（无附加），适用于部分物理读写失效的场景。

```cpp
NEXUS_SDK_API NTSTATUS WINAPI Nexus_InvlpgReadProcessPhysicalMemory(
    ULONG   pid,
    ULONG64 address,
    PVOID   buffer,
    SIZE_T  size
);
```

---

## Nexus_InvlpgWriteProcessPhysicalMemory

刷页方式写入物理内存（无附加）。

```cpp
NEXUS_SDK_API NTSTATUS WINAPI Nexus_InvlpgWriteProcessPhysicalMemory(
    ULONG   pid,
    ULONG64 address,
    PVOID   buffer,
    SIZE_T  size
);
```

---

## 读写方式对比

| 方式 | 函数前缀 | 附加进程 | 适用场景 |
|------|----------|----------|----------|
| 物理读写 | `Nexus_ReadProcessPhysicalMemory` | 无 | 通用，性能最佳 |
| 刷页读写 | `Nexus_InvlpgReadProcessPhysicalMemory` | 无 | 物理读写失效时备用 |
| CR3 解密 | `needFuckCr3 = TRUE` | 无 | EAC 等加密 CR3 场景 |
