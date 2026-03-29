# 免责声明与快速上手

::: danger 免责声明 / Disclaimer
**在使用 Nexus-Driver 之前，请仔细阅读并同意以下条款。一旦使用本产品，即视为您已阅读、理解并同意本声明的全部内容。**

1. **合法用途**：Nexus-Driver 是一款面向合法软件开发与安全研究的内核通信框架。本驱动本身为安全驱动，不包含任何恶意代码，不对系统造成破坏性操作。
2. **使用责任**：使用者须确保其使用行为符合所在地区的法律法规。因违规使用本产品所引发的任何法律责任、经济损失或其他后果，由使用者本人独立承担，与 Nexus-Driver 开发团队无关。
3. **禁止行为**：严禁将本产品用于未经授权的系统入侵、数据窃取、破坏他人计算机系统或其他任何违法用途。
4. **版权保护**：未经许可，禁止对本产品进行逆向工程、反编译、修改或用于商业分发。
5. **风险自担**：内核驱动涉及系统底层操作，使用者需具备相应技术能力，因操作不当导致的系统问题由使用者自行负责。
6. **无担保声明**：本产品按「现状」提供，开发团队不对其适用性、稳定性作出任何明示或暗示的担保。
:::

Nexus-Driver 是一个基于 Windows 内核的高性能驱动通信 SDK，提供物理内存读写、模块查询、输入模拟、进程保护、DLL 注入等能力，驱动以映射方式加载，主驱动为 shellcode 形式，完全无模块特征。

## 环境要求

- Windows 10 / 11 x64（含 25H2）
- 请关闭windows安全中心的纂改保护或实时保护，以免干扰驱动加载和通信
- Visual Studio 2019+（MSVC，x64 目标）
- 管理员权限运行
- 有效的 Nexus-Driver 授权码（卡密）

## 集成 SDK

将以下文件加入你的项目：

```
NexusDrv/
├── NexusDrvSDK.h       # 接口声明与类型定义
├── NexusDrvSDK.cpp     # 实现
└── MemoryModule.cpp/.h # 内存模块加载器
```

同目录放置运行时依赖：

```
your_app.exe
Nexus-Drv-MapperLib.vmp.dll
```

## 第一个程序

```cpp
#include "NexusDrv/NexusDrvSDK.h"
#include <iostream>

int main() {
    // 1. 从内存加载 SDK 模块（推荐）
    if (!Nexus_InitializeModuleWithMemory()) {
        std::cout << "模块加载失败" << std::endl;
        return 1;
    }

    // 2. 初始化驱动（传入卡密）
    NEXUS_STATUS status = Nexus_InitDrv("YOUR-LICENSE-CODE");
    if (NEXUS_FAILED(status)) {
        std::cout << "驱动初始化失败: 0x" << std::hex << status << std::endl;
        return 1;
    }

    // 3. 测试通信
    bool ok = Nexus_TestComm();
    std::cout << "通信状态: " << (ok ? "正常" : "异常") << std::endl;

    // 4. 读取目标进程内存
    ULONG pid = 1234;
    Nexus_InitRWProcess(pid, FALSE);

    int value = 0;
    Nexus_ReadProcessPhysicalMemory(pid, 0x12345678, &value, sizeof(value));
    std::cout << "读取值: " << value << std::endl;

    // 5. 卸载驱动
    Nexus_UnloadDrv();
    return 0;
}
```

## 初始化流程

```
Nexus_InitializeModuleWithMemory()
        │
        ▼
  Nexus_InitDrv(code)
        │
        ▼
  Nexus_TestComm()  ← 验证通信正常
        │
        ▼
  Nexus_InitRWProcess(pid, needFuckCr3)  ← 每次切换目标进程时调用
        │
        ▼
  读写 / 注入 / 输入模拟 ...
        │
        ▼
  Nexus_UnloadDrv()
```

## 判断成功的宏

```cpp
// NEXUS_STATUS 使用专用宏
if (NEXUS_FAILED(Nexus_InitDrv(code))) { /* 失败处理 */ }

// NTSTATUS 使用 Windows 标准宏
if (!NT_SUCCESS(Nexus_ReadProcessPhysicalMemory(...))) { /* 失败处理 */ }
```

> 完整状态码列表请参见 [状态码说明](./status-codes)。
