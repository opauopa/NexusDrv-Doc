# 快速上手

本节将引导你从零开始接入 NexusDrv SDK，完成驱动初始化并执行第一次内存读取。

## 环境要求

- Windows 10 / 11 x64
- Visual Studio 2019+（MSVC 工具链）
- 管理员权限运行
- 有效的 NexusDrv 授权码（卡密）

## 获取 SDK

将以下文件添加到你的项目：

```
NexusDrv/
├── NexusDrvSDK.h       # 接口声明
├── NexusDrvSDK.cpp     # 实现文件
└── MemoryModule.cpp/.h # 内存模块加载器
```

## 第一个程序

```cpp
#include "NexusDrv/NexusDrvSDK.h"
#include <iostream>

int main() {
    // 1. 初始化驱动（传入授权码）
    NEXUS_STATUS status = Nexus_InitDrv("你的授权码");
    if (status != NEXUS_SUCCESS) {
        std::cout << "驱动初始化失败: " << status << std::endl;
        return 1;
    }
    std::cout << "驱动初始化成功" << std::endl;

    // 2. 测试通信
    bool ok = Nexus_TestComm();
    std::cout << "通信状态: " << (ok ? "正常" : "异常") << std::endl;

    // 3. 读取目标进程内存
    ULONG pid = 1234; // 目标进程 PID
    Nexus_InitRWProcess(pid, FALSE);

    int value = 0;
    ULONG64 targetAddr = 0x12345678;
    Nexus_ReadProcessPhysicalMemory(pid, targetAddr, &value, sizeof(value));
    std::cout << "读取值: " << value << std::endl;

    // 4. 卸载驱动
    Nexus_UnloadDrv();
    return 0;
}
```

## 初始化模式

`Nexus_InitDrv` 第二个参数控制初始化方式：

| 参数值 | 说明 |
|--------|------|
| `false`（默认） | 标准初始化，通用性最佳 |
| `true` | PDB 模式，适用于需要符号解析的场景 |

## 下一步

- 查看 [安装配置](./installation) 了解项目工程配置细节
- 查看 [状态码说明](./status-codes) 了解所有返回值含义
- 查看 [API 参考](/api/driver) 探索完整接口
