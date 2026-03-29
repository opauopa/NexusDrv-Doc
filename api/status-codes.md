# 状态码说明

## NEXUS_STATUS

`Nexus_InitDrv` 及模块初始化接口返回 `NEXUS_STATUS`，使用 `NEXUS_SUCCESS()` / `NEXUS_FAILED()` 宏判断结果。

```cpp
#define NEXUS_SUCCESS(status) ((NEXUS_STATUS)(status) == NEXUS_STATUS::NEXUS_SUCCESS)
#define NEXUS_FAILED(status)  ((NEXUS_STATUS)(status) != NEXUS_STATUS::NEXUS_SUCCESS)
```

### 系统级错误

| 值 | 常量 | 说明 |
|----|------|------|
| `0x00000000` | `NEXUS_SUCCESS` | 成功 |
| `0xE0000001` | `NEXUS_ERROR_NO_ADMIN` | 无管理员权限 |
| `0xE0000002` | `NEXUS_ERROR_ENV_ABNORMAL` | 环境异常 |
| `0xE0000003` | `NEXUS_ERROR_UNSUPPORTED_SYSTEM` | 不支持的系统版本 |
| `0xE0000004` | `NEXUS_ERROR_DRIVER_INIT_FAILED` | 驱动初始化失败 |
| `0xE0000006` | `NEXUS_ERROR_PDB_LOAD` | PDB 下载失败 |
| `0xE0000007` | `NEXUS_ERROR_COMM_FAILED` | 通信失败 |
| `0xE0000008` | `NEXUS_ERROR_MAP_FAILED` | 映射驱动失败 |
| `0xE0000009` | `NEXUS_ERROR_LOAD_FAILED` | 壳驱动加载失败 |
| `0xE000000A` | `NEXUS_ERROR_UNLOAD_FAILED` | 壳驱动卸载失败 |
| `0xE000000B` | `NEXUS_ERROR_INVALID_PARAMETER` | 无效参数 |
| `0xE000000C` | `NEXUS_ERROR_FORCR_UPDATE` | 强制更新 |
| `0xE000FFFF` | `NEXUS_ERROR_UNKNOWN` | 未知异常 |

### 卡密与授权错误

| 值 | 常量 | 说明 |
|----|------|------|
| `0xE0002733` | `NEXUS_ERROR_CARD_NOT_EXIST` | 卡密不存在 |
| `0xE0002734` | `NEXUS_ERROR_CARD_DISABLED` | 卡密被禁用 |
| `0xE0002735` | `NEXUS_ERROR_MISSING_MACHINE_CODE` | 缺少机器码参数 |
| `0xE0002736` | `NEXUS_ERROR_MACHINE_CODE_FAILED` | 机器码校验失败 |
| `0xE0002737` | `NEXUS_ERROR_CARD_PARENT_DISABLED` | 上级权限被关闭 |
| `0xE0002738` | `NEXUS_ERROR_CARD_EXPIRED` | 卡密已到期 |
| `0xE0002739` | `NEXUS_ERROR_ALREADY_LOGGED_IN` | 已在其他设备登录 |
| `0xE000273A` | `NEXUS_ERROR_IP_NOT_IN_WHITELIST` | IP 不在绑定列表内 |
| `0xE000273B` | `NEXUS_ERROR_IP_NOT_IN_DEVICE_LIST` | IP 不在设备绑定列表内 |
| `0xE000273C` | `NEXUS_ERROR_CARD_NOT_EXIST_COMMON` | 卡密不存在（通用） |
| `0xE000273D` | `NEXUS_ERROR_CARD_DISABLED_COMMON` | 卡密被禁用（通用） |
| `0xE000273E` | `NEXUS_ERROR_CARD_NOT_USED` | 卡密未使用 |
| `0xE0002740` | `NEXUS_ERROR_MISSING_MACHINE_CODE_COMMON` | 缺少机器码参数（通用） |
| `0xE0002741` | `NEXUS_ERROR_MACHINE_CODE_FAILED_COMMON` | 机器码校验失败（通用） |
| `0xE0002742` | `NEXUS_ERROR_TOKEN_VERIFY_FAILED` | 用户 token 校验失败 |
| `0xE0002743` | `NEXUS_ERROR_LOGGED_IN_OTHER_DEVICE` | 已在其他设备登录 |
| `0xE0002744` | `NEXUS_ERROR_LOGIN_STATE_INVALID` | 登录状态失效 |
| `0xE0002745` | `NEXUS_ERROR_FORCED_OFFLINE` | 被强制下线 |
| `0xE0002746` | `NEXUS_ERROR_TOKEN_INVALID` | 用户 token 失效 |
| `0xE000005A` | `NEXUS_ERROR_INSUFFICIENT_POINTS` | 积分数量不足 |

## NTSTATUS

内存读写、模块查询、注入等接口返回标准 Windows `NTSTATUS`，使用 `NT_SUCCESS()` 宏判断：

```cpp
NTSTATUS st = Nexus_ReadProcessPhysicalMemory(pid, addr, buf, size);
if (!NT_SUCCESS(st)) {
    printf("失败: 0x%08X\n", st);
}
```

| 值 | 说明 |
|----|------|
| `0x00000000` | `STATUS_SUCCESS` — 成功 |
| `0xC0000005` | `STATUS_ACCESS_VIOLATION` — 访问违例 |
| `0xC000000D` | `STATUS_INVALID_PARAMETER` — 参数无效 |
| `0xC0000034` | `STATUS_OBJECT_NAME_NOT_FOUND` — 对象不存在 |
