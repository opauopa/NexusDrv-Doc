# 状态码说明

## NEXUS_STATUS

`Nexus_InitDrv` 返回 `NEXUS_STATUS` 类型，用于描述初始化结果：

| 值 | 常量名 | 说明 |
|----|--------|------|
| `0` | `NEXUS_SUCCESS` | 初始化成功 |
| 非零 | 错误码 | 初始化失败，参考下方错误说明 |

## NTSTATUS

大部分内存读写、模块查询、注入接口返回标准 Windows `NTSTATUS` 值：

| 值 | 说明 |
|----|------|
| `0x00000000` | `STATUS_SUCCESS` — 操作成功 |
| `0xC0000005` | `STATUS_ACCESS_VIOLATION` — 访问违例，地址无效 |
| `0xC0000034` | `STATUS_OBJECT_NAME_NOT_FOUND` — 对象不存在 |
| `0xC000000D` | `STATUS_INVALID_PARAMETER` — 参数无效 |

使用 `NT_SUCCESS(status)` 宏判断是否成功：

```cpp
NTSTATUS status = Nexus_ReadProcessPhysicalMemory(pid, addr, buf, size);
if (!NT_SUCCESS(status)) {
    // 处理错误
    printf("失败: 0x%08X\n", status);
}
```

## 初始化模式常量

```cpp
#define INIT_VIA_NORMAL  false   // 标准初始化
#define INIT_VIA_PDB     true    // PDB 符号模式
```

## 内存分配标志

| 常量 | 说明 |
|------|------|
| `ALLOC_NORMAL` | 普通内存分配 |

## 鼠标标志

| 常量 | 说明 |
|------|------|
| `MOUSE_MOVE_RELATIVE` | 相对坐标移动 |
| `MOUSE_MOVE_ABSOLUTE` | 绝对坐标移动 |
