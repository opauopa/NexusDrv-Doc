# 输入模拟

内核级输入模拟接口，完全规避用户态输入监控。

---

## 鼠标接口

### Nexus_MouseMove

相对坐标移动鼠标。

```cpp
NEXUS_SDK_API VOID WINAPI Nexus_MouseMove(long x, long y);
```

| 参数 | 说明 |
|------|------|
| `x` | 水平偏移（正数向右，负数向左） |
| `y` | 垂直偏移（正数向下，负数向上） |

---

### Nexus_MouseAbsoluteMovement

绝对坐标定位鼠标。

```cpp
NEXUS_SDK_API VOID WINAPI Nexus_MouseAbsoluteMovement(long x, long y);
```

---

### Nexus_MouseDown

按下鼠标左键。

```cpp
NEXUS_SDK_API VOID WINAPI Nexus_MouseDown();
```

---

### Nexus_MouseUp

抬起鼠标左键。

```cpp
NEXUS_SDK_API VOID WINAPI Nexus_MouseUp();
```

---

### Nexus_MouseClick

模拟完整鼠标点击（按下 + 抬起）。

```cpp
NEXUS_SDK_API VOID WINAPI Nexus_MouseClick(
    DWORD buttonFlag,
    long  x,
    long  y,
    DWORD moveFlag
);
```

| 参数 | 类型 | 说明 |
|------|------|------|
| `buttonFlag` | `DWORD` | 鼠标按键标志，见下方常量表 |
| `x` | `long` | X 坐标 |
| `y` | `long` | Y 坐标 |
| `moveFlag` | `DWORD` | 移动标志：`MOUSE_MOVE_RELATIVE` 或 `MOUSE_MOVE_ABSOLUTE` |

**鼠标按键标志常量**

| 常量 | 值 | 说明 |
|------|----|------|
| `MOUSE_LEFT_BUTTON_DOWN` | `0x0001` | 左键按下 |
| `MOUSE_LEFT_BUTTON_UP` | `0x0002` | 左键抬起 |
| `MOUSE_RIGHT_BUTTON_DOWN` | `0x0004` | 右键按下 |
| `MOUSE_RIGHT_BUTTON_UP` | `0x0008` | 右键抬起 |
| `MOUSE_MIDDLE_BUTTON_DOWN` | `0x0010` | 中键按下 |
| `MOUSE_MIDDLE_BUTTON_UP` | `0x0020` | 中键抬起 |

**示例**

```cpp
// 移动到 (960, 540) 并左键点击
Nexus_MouseAbsoluteMovement(960, 540);
Sleep(10);
Nexus_MouseDown();
Sleep(20);
Nexus_MouseUp();

// 或使用 MouseClick 一步完成
Nexus_MouseClick(
    MOUSE_LEFT_BUTTON_DOWN | MOUSE_LEFT_BUTTON_UP,
    960, 540,
    MOUSE_MOVE_ABSOLUTE
);
```

---

## 键盘接口

### Nexus_KeyPressed

模拟键盘按键按下。

```cpp
NEXUS_SDK_API VOID WINAPI Nexus_KeyPressed(DWORD KeyCode);
```

### Nexus_KeyRelease

模拟键盘按键抬起。

```cpp
NEXUS_SDK_API VOID WINAPI Nexus_KeyRelease(DWORD KeyCode);
```

**示例**

```cpp
// 按下并释放 W 键
Nexus_KeyPressed(0x57);
Sleep(50);
Nexus_KeyRelease(0x57);
```

**常用虚拟键码**

| 键 | 键码 | 键 | 键码 |
|----|------|----|------|
| W/A/S/D | `0x57/0x41/0x53/0x44` | 空格 | `0x20` |
| F1–F12 | `0x70`–`0x7B` | Enter | `0x0D` |
| Shift | `0x10` | Ctrl | `0x11` |
| Alt | `0x12` | Esc | `0x1B` |
