# 更新日志

## v1.2.0 <Badge type="tip" text="Latest" />

**2024-12-01**

### 新增
- `Nexus_SearchPattern` 特征码搜索接口，支持掩码匹配
- `Nexus_AllocateVirtualMemory` 目标进程内存分配接口
- `Nexus_CheckAntiVm` 虚拟机/沙箱环境检测
- `Nexus_CheckAntiDebug` 调试器检测

### 优化
- 物理内存读写性能提升约 30%，减少内核往返次数
- `Nexus_InitDrv` 授权校验流程优化，初始化速度更快
- `Nexus_EnumProcessModules` 支持更多边缘情况下的模块枚举

### 修复
- 修复特定情况下 CR3 解密模式读取结果不稳定的问题
- 修复 APC 注入在多线程进程中偶发失败的问题

---

## v1.1.0

**2024-10-15**

### 新增
- `Nexus_InjectDll_Apc` APC 方式 DLL 注入
- `Nexus_MouseAbsoluteMovement` 绝对坐标鼠标移动
- `Nexus_AntiScreenShot` 内核级反截图
- `Nexus_ProtectProcessPPL` 进程 PPL 保护

### 优化
- 驱动通信协议重构，稳定性大幅提升
- PDB 初始化模式适配更多 Windows 版本

### 修复
- 修复 Windows 11 23H2 下驱动加载失败的兼容性问题
- 修复 `Nexus_GetProcessModuleInfo_NoAttach` 在某些系统路径下无法查询的问题

---

## v1.0.0

**2024-08-01**

### 首次发布
- 驱动管理：`Nexus_InitDrv` / `Nexus_UnloadDrv` / `Nexus_TestComm`
- 物理内存读写：`Nexus_ReadProcessPhysicalMemory` / `Nexus_WriteProcessPhysicalMemory`
- 标准内存读写：`Nexus_ReadProcessMemory` / `Nexus_WriteProcessMemory`
- 模块查询：`Nexus_GetProcessModuleInfo_Attach` / `Nexus_GetProcessModuleInfo_NoAttach`
- 模块枚举：`Nexus_EnumProcessModules`
- DLL 注入：`Nexus_InjectDll_CreateThread`
- 输入模拟：`Nexus_MouseMove` / `Nexus_MouseDown` / `Nexus_MouseUp` / `Nexus_KeyPressed` / `Nexus_KeyRelease`
