---
layout: home

hero:
  name: Nexus-Driver
  text: 基于Windows内核实现的驱动级别内核操作库，旨在于保护系统安全。完美兼容Win10-Win11_x64全系统版本，采用隐蔽非常规通信方式。支持AXE/BE/EAC/Np等主流反作弊，提供丰富的内核级功能接口，满足多样化需求。
  image:
    src: /logo.png
    alt: NexusDrv
  actions:
    - theme: brand
      text: 快速上手
      link: /api/overview
    - theme: alt
      text: 查看示例代码
      link: https://github.com

features:
  - icon: ⚡
    title: 驱动云下发
    details: 驱动采用云编译混淆方式下发，保证一机一特征，完美规避静态特征扫描。
  - icon: 🗺️
    title: 非常规映射加载方式
    details: 驱动采用映射方式加载,主驱动为shellcode形式，完全无模块特征，驱动内存经过处理，可绕过pte scan(内核扫页)和nmi stack walk(中断扫内核堆栈)
  - icon: 🖥️
    title: 多系统版本支持
    details: 驱动支持Windows win10-win11 25h2版本，涵盖主流系统环境，满足不同用户需求。
  - icon: 🧠
    title: 多种内存读写方式
    details: 支持多种读写方式:物理读写/刷页读写/附加强读写等多种方式，百万读写不到2秒。支持cr3解密(可读写eac)
  - icon: 🖱️
    title: 内核级别鼠标键盘模拟
    details: 内核级鼠标与键盘模拟，支持相对/绝对移动、按键按下抬起，完美规避用户态检测。
  - icon: 🛡️
    title: 进程保护
    details: 对进程实现PPL保护，以及内核级别反调试，虚拟机检测等多种保护措施，保障进程安全。
  - icon: 💉
    title: DLL 注入
    details: 支持 APC/HijackThread/createThread等多种注入方式，覆盖主流注入场景，接口简洁易用。
---
