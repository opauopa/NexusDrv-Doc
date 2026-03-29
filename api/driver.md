# 驱动管理

驱动管理接口负责驱动的生命周期控制与通信测试。所有功能接口均需在 `Nexus_InitDrv` 成功后调用。

---

## Nexus_InitDrv

初始化并加载内核驱动，同时完成卡密校验与授权绑定。

```cpp
NEXUS_SDK_API NEXUS_STATUS WINAPI Nexus_InitDrv(
    const char* code,
    bool init_with_pdb = false
);
```

| 参数 | 类型 | 说明 |
|------|------|------|
| `code` | `const char*` | 授权码（卡密），不可为空 |
| `init_with_pdb` | `bool` | `true` 启用 PDB 符号初始化，默认 `false` |

**返回值** — `NEXUS_STATUS`，使用 `NEXUS_FAILED()` 宏判断。

**示例**

```cpp
NEXUS_STATUS st = Nexus_InitDrv("YOUR-LICENSE-CODE");
if (NEXUS_FAILED(st)) {
    printf("初始化失败: 0x%08X\n", st);
    return 1;
}
```

::: warning PDB 模式
`init_with_pdb = true` 时驱动会联网下载 PDB 符号文件，首次初始化耗时较长，适用于需要内核符号解析的场景。
:::

---

## Nexus_UnloadDrv

卸载内核驱动，释放相关资源。程序退出前务必调用。

```cpp
NEXUS_SDK_API NTSTATUS WINAPI Nexus_UnloadDrv();
```

**返回值** — `NTSTATUS`，`NT_SUCCESS()` 判断。

---

## Nexus_TestComm

发送心跳包，测试与驱动的通信链路是否正常。

```cpp
NEXUS_SDK_API bool WINAPI Nexus_TestComm();
```

**返回值** — `true` 通信正常，`false` 通信异常。

**示例**

```cpp
if (!Nexus_TestComm()) {
    // 通信异常，重新初始化或退出
}
```
