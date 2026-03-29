# 模块初始化

在调用任何驱动接口之前，必须先完成模块初始化，将 SDK 的 DLL 加载到内存并获取所有函数指针。

---

## Nexus_InitializeModuleWithMemory

从内存加载 SDK 模块（推荐方式，无需外部文件路径）。

```cpp
NEXUS_SDK_API bool WINAPI Nexus_InitializeModuleWithMemory();
```

**返回值** — `true` 成功，`false` 失败。

**示例**

```cpp
if (!Nexus_InitializeModuleWithMemory()) {
    // 模块加载失败，退出
    return 1;
}
```

---

## Nexus_InitializeModule

从指定路径加载 SDK 模块。

```cpp
NEXUS_SDK_API bool WINAPI Nexus_InitializeModule(const char* dllPath);
```

| 参数 | 类型 | 说明 |
|------|------|------|
| `dllPath` | `const char*` | DLL 文件的完整路径 |

**返回值** — `true` 成功，`false` 失败。

**示例**

```cpp
if (!Nexus_InitializeModule("C:\\Nexus\\Nexus-Drv-MapperLib.vmp.dll")) {
    return 1;
}
```

::: tip 推荐
优先使用 `Nexus_InitializeModuleWithMemory()`，无需暴露 DLL 磁盘路径，隐蔽性更佳。
:::
