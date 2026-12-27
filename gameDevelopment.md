---
layout: page
permalink: /gameDevelopment/index.html
title: 游戏开发
---

<div id="page-toc" class="toc"></div>

<div class="lang-zh" markdown="1">

# 商业游戏

## Halloween: The Game

**Unreal Engine 5 · 游戏系统 · 性能优化 · 编辑器工具**

这是一款支持单人和多人模式的恐怖动作游戏。我与海外研发团队协作，参与核心玩法开发和性能优化，并为关卡策划、场景美术和 QA 开发工具。

### 游戏系统开发与性能优化

- 开发摩托车逃生机制，玩家集齐火花塞、维修包和钥匙后，可解锁摩托车并骑车逃离。
- 参与道具收集系统开发，排查涉及 Gameplay Ability System（GAS）、物理碰撞和资源加载的问题。
- 参与排查和修复游戏内电网系统及后端玩家进度存储中的问题。
- 使用 Unreal Insights 定位性能瓶颈，优化游戏运行效率。
- 基于项目现有的目标导向行动规划（GOAP）架构，开展游戏 AI 技术预研并开发玩法原型。

### 编辑器与调试工具

- 开发 **Actor Palette**，让关卡设计师跨地图浏览和复用 Actor，保留属性和子 Actor 层级，减少重复配置。
- 开发 **Item Spawn Locator**，支持按 ID 或 Tag 筛选随机道具生成点，在关卡中定位并显示结果。我为核心功能编写了自动化测试。
- 使用 Dear ImGui 开发游戏内调试工具，方便 QA 快速验证物品收集和成就解锁流程。

[**在 Steam 查看 →**](https://store.steampowered.com/app/3219630/)

<div>
<img src="/images/gameDev/halloween-1280.webp" srcset="/images/gameDev/halloween-768.webp 768w, /images/gameDev/halloween-1280.webp 1280w" sizes="(min-width: 1158px) 820px, (min-width: 1000px) calc(90vw - 222px), (min-width: 912px) 820px, 90vw" width="1280" height="730" alt="Halloween: The Game 中的夜间墓园场景" loading="lazy">
</div>

## Bullet Hell IRL

**Unreal Engine 5 · Mass ECS · Niagara · 性能优化**

在这款 Meta Quest 3/3S 混合现实游戏中，玩家需要在现实空间里移动，躲避密集弹幕。开发中的一项挑战是让大量弹幕同时更新和检测碰撞，同时保持稳定的帧率。

### 弹幕性能优化

- 用 Mass ECS 批量更新弹幕，替代每个 Actor 单独执行 Tick 的方式。
- 采用 SoA 数据布局，将同类数据连续存放，减少批量更新时的内存访问开销。
- 分析 CPU 和 GPU 瓶颈，优化碰撞检测、渲染批次和 Niagara 粒子效果。

在 Quest 设备上，**500 余发子弹同时运行时，帧率稳定在 72 FPS**。

[**在 Meta 商店查看 →**](https://www.meta.com/experiences/bullet-hell-irl/25795163460147854/)

<div>
<img src="/images/gameDev/bullet-hell-irl.webp" alt="Bullet Hell IRL 混合现实弹幕场景" loading="lazy">
</div>

## Superhero IRL

**Unreal Engine 5 · 多人对战 · 混合现实**

这款 Meta Quest 3/3S 派对游戏将玩家的现实动作融入虚拟对战。玩家可以出拳、格挡和闪避，在多人对局中使用不同的角色技能。

[**在 Meta 商店查看 →**](https://www.meta.com/experiences/superhero-irl/23870439482625848/)

<div>
<img src="/images/gameDev/superhero-irl.webp" alt="Superhero IRL 混合现实对战画面" loading="lazy">
</div>

### 两款 Quest 游戏中的其他个人贡献

- 基于 GAS 开发战斗系统，处理技能调度、多阶段伤害和状态叠加。
- 在服务器权威架构下同步 VR 姿态、技能状态和战斗事件，通过数据压缩、插值与客户端预测减轻延迟和抖动的影响。
- 实现虚拟场景与现实空间的自动对齐及多人共享空间同步，集成 Meta Scene API 和身体追踪功能。

---

# VR 交互与游戏原型

## Unity VR 画笔

在 Quest 2 上使用 Unity 和 Oculus Integration 开发空间绘画工具。我负责笔刷渲染和笔画数据管理，用户可以在绘制过程中调整颜色和笔刷大小。

<iframe title="Unity3D VR Brush Demo" src="//player.bilibili.com/player.html?bvid=BV1fX4y1x7bM&page=1&autoplay=0" loading="lazy" allowfullscreen></iframe>

## Unity VR 弓箭游戏

使用 Unity、Quest 2 和 SteamVR 制作的 VR 交互原型。视频展示了玩家与气球、木块等不同场景物体的交互效果。

<iframe title="Unity3D VR Archery Game Demo" src="//player.bilibili.com/player.html?bvid=BV1eu411J7NR&page=1&autoplay=0" loading="lazy" allowfullscreen></iframe>

## UE4 VR 激光剑游戏

基于 UE4、VDS 和 Quest 2 制作的动作游戏原型。演示重点是玩家挥动控制器时，虚拟激光剑如何跟随手部动作。

<iframe title="UE4 VR Laser Sword Game Demo" src="//player.bilibili.com/player.html?bvid=BV1Q94y1B7RT&page=1&autoplay=0" loading="lazy" allowfullscreen></iframe>

---

# 独立游戏 Demo

## UE5 2D 游戏

使用 UE5 和 PaperZD 制作 2D 角色动画与操作原型。玩家可以使用 Xbox 手柄或键盘控制角色。

<iframe title="UE5 2D Game Demo" src="//player.bilibili.com/player.html?isOutside=true&aid=113145527999412&bvid=BV1My49eoEmt&cid=25658923290&p=1&autoplay=0" loading="lazy" allowfullscreen></iframe>

## Unity 移动端 FPS 游戏

在 Unity 中为移动端第一人称游戏实现触屏操作。演示展示了玩家如何通过屏幕控件移动和射击。

<iframe title="Unity3D Mobile FPS Game Demo" src="//player.bilibili.com/player.html?bvid=BV11X4y1s7p6&page=1&autoplay=0" loading="lazy" allowfullscreen></iframe>

## UE4 FPS 游戏

使用 UE4 制作的第一人称游戏原型，展示基础射击玩法和场景交互。

<iframe title="UE4 FPS Game Demo" src="//player.bilibili.com/player.html?bvid=BV1bP411k7mN&page=1&autoplay=0" loading="lazy" allowfullscreen></iframe>

</div>

<div class="lang-en" markdown="1">

# Commercial Games

## Halloween: The Game

**Unreal Engine 5 · Gameplay Systems · Performance Optimization · Editor Tools**

This horror action game supports single-player and multiplayer modes. I worked with an international team on core gameplay and performance optimization and built tools for level designers, environment artists, and QA.

### Gameplay systems and performance optimization

- Implemented a motorcycle escape mechanic. Players can unlock the motorcycle and ride it to safety after collecting a spark plug, a repair kit, and a key.
- Contributed to the item collection system and investigated issues involving the Gameplay Ability System (GAS), physics collisions, and asset loading.
- Helped diagnose and fix issues in the in-game power grid and the backend system that saves player progress.
- Used Unreal Insights to identify runtime bottlenecks and optimize performance.
- Explored game AI techniques and built gameplay prototypes using the project's existing Goal-Oriented Action Planning (GOAP) architecture.

### Editor and debugging tools

- Built **Actor Palette** so designers could browse and reuse Actors across maps without having to recreate their properties or child Actor hierarchies.
- Developed **Item Spawn Locator** to filter random item spawn points by ID or tag and visualize the results in the level. I also wrote automated tests for the core functionality.
- Built in-game debugging tools with Dear ImGui to help QA test item collection and achievement unlocks.

[**View on Steam →**](https://store.steampowered.com/app/3219630/)

<div>
<img src="/images/gameDev/halloween-1280.webp" srcset="/images/gameDev/halloween-768.webp 768w, /images/gameDev/halloween-1280.webp 1280w" sizes="(min-width: 1158px) 820px, (min-width: 1000px) calc(90vw - 222px), (min-width: 912px) 820px, 90vw" width="1280" height="730" alt="A cemetery at night in Halloween: The Game" loading="lazy">
</div>

## Bullet Hell IRL

**Unreal Engine 5 · Mass ECS · Niagara · Performance Optimization**

In this mixed reality game for Meta Quest 3/3S, players physically move around the room to dodge dense projectile patterns. The engineering challenge was to update hundreds of projectiles and check for collisions while maintaining a steady frame rate.

### Projectile performance

- Replaced per-Actor ticks with batch updates using Mass ECS.
- Used a structure-of-arrays (SoA) layout to keep similar data contiguous and reduce memory access costs during updates.
- Profiled CPU and GPU workloads and optimized collision detection, render batching, and Niagara particle effects.

The game maintained **72 FPS with over 500 active projectiles** on Quest hardware.

[**View on Meta Store →**](https://www.meta.com/experiences/bullet-hell-irl/25795163460147854/)

<div>
<img src="/images/gameDev/bullet-hell-irl.webp" alt="Bullet Hell IRL Meta Quest MR game screenshot" loading="lazy">
</div>

## Superhero IRL

**Unreal Engine 5 · Multiplayer · Mixed Reality**

In this mixed reality party game for Meta Quest 3/3S, players use physical movements to punch, block, and dodge while combining their characters’ abilities in multiplayer matches.

[**View on Meta Store →**](https://www.meta.com/experiences/superhero-irl/23870439482625848/)

<div>
<img src="/images/gameDev/superhero-irl.webp" alt="Superhero IRL Meta Quest MR game screenshot" loading="lazy">
</div>

### My other contributions across the two Quest titles

- Built combat systems with GAS to manage ability activation, multi-stage damage, and stacking status effects.
- Synchronized VR poses, ability states, and combat events in a server-authoritative architecture. Used data compression, interpolation, and client prediction to reduce the effects of latency and jitter.
- Implemented automatic alignment between real and virtual spaces, synchronized shared spaces across players, and integrated the Meta Scene API and body tracking.

---

# VR Interaction & Prototypes

## Unity VR Brush

I built a spatial drawing tool for Quest 2 using Unity and Oculus Integration. I implemented brush rendering and stroke data management so users could draw in midair and adjust brush size and color as they worked.

<iframe title="Unity3D VR Brush Demo" src="//player.bilibili.com/player.html?bvid=BV1fX4y1x7bM&page=1&autoplay=0" loading="lazy" allowfullscreen></iframe>

## Unity VR Archery

This VR interaction prototype uses Unity, Quest 2, and SteamVR. The video shows how different objects in the scene, including balloons and wooden blocks, respond to player input.

<iframe title="Unity3D VR Archery Game Demo" src="//player.bilibili.com/player.html?bvid=BV1eu411J7NR&page=1&autoplay=0" loading="lazy" allowfullscreen></iframe>

## UE4 VR Laser Sword

I built this action prototype with UE4, VDS, and Quest 2. The demo shows how the virtual sword follows the player’s hand as they move the controller.

<iframe title="UE4 VR Laser Sword Game Demo" src="//player.bilibili.com/player.html?bvid=BV1Q94y1B7RT&page=1&autoplay=0" loading="lazy" allowfullscreen></iframe>

---

# Game Prototypes

## UE5 2D Game

I used UE5 and PaperZD to prototype 2D character animation and controls. Players can use an Xbox controller or a keyboard.

<iframe title="UE5 2D Game Demo" src="//player.bilibili.com/player.html?isOutside=true&aid=113145527999412&bvid=BV1My49eoEmt&cid=25658923290&p=1&autoplay=0" loading="lazy" allowfullscreen></iframe>

## Unity Mobile FPS

I implemented touch controls for a mobile first-person game in Unity. The demo shows movement and shooting with on-screen controls.

<iframe title="Unity3D Mobile FPS Game Demo" src="//player.bilibili.com/player.html?bvid=BV11X4y1s7p6&page=1&autoplay=0" loading="lazy" allowfullscreen></iframe>

## UE4 FPS

This first-person prototype in UE4 demonstrates basic shooting mechanics and interactions with the environment.

<iframe title="UE4 FPS Game Demo" src="//player.bilibili.com/player.html?bvid=BV1bP411k7mN&page=1&autoplay=0" loading="lazy" allowfullscreen></iframe>

</div>
