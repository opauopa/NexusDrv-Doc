# 安装配置

## 工程配置（Visual Studio）

### 1. 添加源文件

将 `NexusDrv/` 目录整体复制到你的项目目录中，然后在 Visual Studio 中将以下文件加入项目：

- `NexusDrv/NexusDrvSDK.h`
- `NexusDrv/NexusDrvSDK.cpp`
- `NexusDrv/MemoryModule.h`
- `NexusDrv/MemoryModule.cpp`

### 2. 包含目录

在项目属性 → C/C++ → 常规 → 附加包含目录中添加：

```
$(ProjectDir)NexusDrv
```

### 3. 目标平台

确保项目平台设置为 **x64**，SDK 仅支持 64 位目标。

### 4. 运行时库

推荐使用 **多线程DLL (/MD)** 或 **多线程 (/MT)**，与 SDK 编译选项保持一致。

## 依赖 DLL

SDK 以内存加载方式自动处理驱动 DLL，无需手动部署额外文件，但需将 `Nexus-Drv-MapperLib.vmp.dll` 放置在可执行文件同目录下：

```
your_app.exe
Nexus-Drv-MapperLib.vmp.dll   ← 必须
```

## 权限要求

驱动加载需要管理员权限，请确保：

- 程序清单（.manifest）中已声明 `requireAdministrator`
- 或在调试时以管理员身份启动 Visual Studio

示例 manifest 片段：

```xml
<requestedExecutionLevel level="requireAdministrator" uiAccess="false" />
```

## CMake 项目

```cmake
add_executable(your_app main.cpp
    NexusDrv/NexusDrvSDK.cpp
    NexusDrv/MemoryModule.cpp
)
target_include_directories(your_app PRIVATE NexusDrv)
target_compile_options(your_app PRIVATE /MT)
```
