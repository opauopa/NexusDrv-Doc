# 特征码搜索

在目标进程的指定模块中搜索特征码（Pattern Scan），返回第一个匹配地址。

---

## Nexus_PatternSearch

```cpp
NEXUS_SDK_API NTSTATUS WINAPI Nexus_PatternSearch(
    ULONG        pid,
    PWCHAR       moduleName,
    const char*  pattern,
    const char*  mask,
    const char*  secName,
    PULONG64     addr
);
```

| 参数 | 类型 | 说明 |
|------|------|------|
| `pid` | `ULONG` | 目标进程 ID |
| `moduleName` | `PWCHAR` | 模块名称（宽字符），如 `L"game.exe"` |
| `pattern` | `const char*` | 特征字节序列 |
| `mask` | `const char*` | 掩码字符串，`x` 表示精确匹配，`?` 表示通配 |
| `secName` | `const char*` | 要搜索的节名称，如 `".text"`，传 `nullptr` 搜索全模块 |
| `addr` | `PULONG64` | 输出：找到的第一个匹配地址 |

**返回值** — `NTSTATUS`，成功且找到时返回 `STATUS_SUCCESS`，未找到返回非零值。

**示例**

```cpp
// 搜索特征: 48 8B 05 ?? ?? ?? ?? 48 85 C0
const char* pattern = "\x48\x8B\x05\x00\x00\x00\x00\x48\x85\xC0";
const char* mask    = "xxx????xxx";

ULONG64 result = 0;
NTSTATUS st = Nexus_PatternSearch(
    pid,
    L"game.exe",
    pattern,
    mask,
    ".text",
    &result
);

if (NT_SUCCESS(st)) {
    printf("找到地址: 0x%llX\n", result);
}
```

## 掩码格式说明

| 字符 | 含义 |
|------|------|
| `x` | 该字节必须与 pattern 中对应字节完全匹配 |
| `?` | 该字节为通配符，匹配任意值 |

掩码长度必须与 pattern 字节数相同。
