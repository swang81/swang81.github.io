---
layout: page
permalink: /physicsEngine/index.html
title: Technical Projects
---

<div id="page-toc" class="toc"></div>

<div class="lang-zh" markdown="1">

# AI 与游戏系统

## FPSAlly — DeepSeek 驱动的 UE5 语音战术伙伴
{: #fpsally-zh}

**UE5 Lyra · C++ · Game Feature · DeepSeek API · Whisper · MeloTTS**

在 Lyra 对局里，对 NPC 队友说「去一号点守五秒，然后回来」，它就会前往据点、驻守五秒，再回到你身边。你也可以叫它跟随、送弹药，或让它向准星指向的位置投掷。

- **从语音到计划**：本地 Whisper 将普通话指令转成文本。对于复合指令，DeepSeek 根据指令、玩家和据点等游戏信息，以及 NPC 可用的动作，通过 `submit_plan` 提交有序的动作和参数。常用短指令由 C++ 规则直接生成计划。
- **从计划到游戏动作**：UE5 检查每一步的动作类型和目标 ID，按请求 ID 拦截重复提交，再通过动作队列驱动 NPC 依次执行。MeloTTS 通过 sherpa-onnx 在本机合成简短的普通话回复，由 UE5 播放。
- **实机流程验证**：使用编辑器内运行（PIE）的自动化测试，验证重复计划拦截、弹药补满，以及玩家在语音转写期间转头时，NPC 仍使用下令时保存的准星位置。

<iframe title="FPSAlly 语音战术伙伴实机演示" src="https://player.bilibili.com/player.html?isOutside=true&amp;aid=117892305787442&amp;bvid=BV1RHmgzRErV&amp;cid=45008159404&amp;p=1&amp;autoplay=0" loading="lazy" allowfullscreen></iframe>

<figure>
  <a href="/images/prEngine/fpsally-architecture.webp">
    <img src="/images/prEngine/fpsally-architecture.webp" width="1560" height="920" alt="FPSAlly 系统架构图：本地 Whisper 转写语音，常用指令由本地规则处理，其余指令交给 DeepSeek 规划。UE5 校验并执行计划，MeloTTS 合成语音反馈。" loading="lazy" decoding="async">
  </a>
  <figcaption>FPSAlly 模块部署图 · <a href="/images/prEngine/fpsally-architecture.drawio" download>下载可编辑的 draw.io 源文件</a></figcaption>
</figure>

## LLMBehaviorLab — DeepSeek + UE5 AI Agent 控制
{: #llmbehaviorlab-zh}

**Unreal Engine 5.8 · C++ · DeepSeek API · AIController / NavMesh**

这是一个用自然语言控制 NPC 的 UE5 原型。玩家可以让机器人挪动某个砖块到指定槽位、循环交换两个槽位里的砖，也可以切换到手柄操控。

- **两阶段规划**：DeepSeek 先从指令中提取目标和约束。UE 根据关卡状态检查目标是否可行、筛选可用的中转槽，再请求 DeepSeek 生成移动、拾取和放置动作。
- **引擎执行**：UE 在场景快照上预演计划，验证最终状态是否满足目标，再通过 AIController 和 NavMesh 调度移动，并在抓放前检查实时状态。持续换位的后续轮次由 UE 本地生成。
- **控制模式切换**：机器人空闲时可切换键盘操控与 Agent 自动执行。两种模式共用抓放接口和场景状态。

[**在哔哩哔哩观看演示 →**](https://www.bilibili.com/video/BV1ym2SzjEJr/)

<iframe title="LLMBehaviorLab 搬砖机器人实机演示" src="https://player.bilibili.com/player.html?bvid=BV1ym2SzjEJr&amp;page=1&amp;autoplay=0" loading="lazy" allowfullscreen></iframe>

## TankMind — 坦克战术 AI
{: #tankmind-zh}

**Python · Pygame · Utility AI · A***

基于红白机《坦克大战》添加实时决策 AI 系统。AI 根据战场状态在追击、拦截、拾取和回防之间切换，再通过寻路、预测射击和短时避弹执行动作。

- 战术决策：用 Utility AI 选择追击、拦截和拾取任务，由防守状态机根据基地威胁和回防耗时接管紧急任务。
- 动作规划：实现 A* 寻路与破墙路线规划，结合敌方运动预测、多弹道模拟和短时避弹，将战术目标转成逐帧移动与射击指令。提供可选的时序影响力地图，用于路径风险评估和防守站位。
- 评测与优化：搭建测试平台，原本 35 关，每关测试10次，350 局中通关 301 局（86.1%）。

<video style="display:block; width:100%; max-width:720px; height:auto; margin:1.25em auto" width="1144" height="668" controls muted playsinline preload="none" poster="/images/prEngine/tankmind-poster.webp" src="/images/prEngine/tankmind.mp4" aria-label="TankMind 坦克 AI 实机演示">
  <a href="/images/prEngine/tankmind.mp4">观看 TankMind 演示（MP4）</a>
</video>


---




## UE DevAgent

**Python · Deep Agents Code · DeepSeek API · Unreal MCP · Agent Skills**

我正在开发一款面向 Unreal Engine 的 AI 研发助手。它要解决的一个具体问题是，当一项玩法同时涉及 C++ 和蓝图时，如何追踪它的实现逻辑？

- 基于 Deep Agents Code 搭建原型，接入 DeepSeek API。
- 通过 Unreal MCP 和 Agent Skills 获取工程与蓝图信息，辅助分析 C++ 代码和蓝图逻辑。

**原型验证中**。目前重点测试助手能否根据开发者的问题选用合适的工具，找到相关代码和蓝图，并据此解释玩法或排查问题。

<a href="/images/prEngine/ue-devagent.svg" target="_blank" rel="noopener">
  <img src="/images/prEngine/ue-devagent.svg" width="960" height="540" alt="UE DevAgent 技术栈与应用场景，包括 C++ 和蓝图分析、玩法逻辑理解及问题诊断。点击查看大图。">
</a>

---

## UE5 NPC 群体调度与动态资源管理

**Unreal Engine 5.7 · C++ · Behavior Tree · Detour Crowd**

我用 UE5 搭建了 **200 个 NPC** 的群体仿真场景，实现了游走、集结、排队、疏散等 7 种行为，并用 Detour Crowd 处理局部避障。

- **资源管理**　静止时换用轻量模型，释放外观资源引用，降低 AI 更新频率并暂停移动。疏散时异步加载资源，分帧恢复移动和外观。
- **实测性能**　从全员使用完整模型游走到全员使用轻量模型静止，游戏线程耗时由 **37.17 ms 降至 4.98 ms**，降幅约 **86.6%**。
- **自动化测试**　10 轮完整流程和 30 轮快速状态切换均无超时或状态滞留。

<video width="720" height="405" style="display:block; width:100%; max-width:720px; height:auto; aspect-ratio:16/9; margin:1.25em auto" controls muted playsinline preload="none" poster="/images/prEngine/npc-crowd.jpg" src="/images/prEngine/npc-crowd.mp4" aria-label="UE5 群体调度演示：NPC 集结并在入口前排成蛇形队列">
  <a href="/images/prEngine/npc-crowd.mp4">观看 NPC 群体调度演示（MP4）</a>
</video>

---

# 物理引擎与数值仿真

## Impulse 2D 刚体物理引擎

**C++ · 碰撞检测 · 刚体动力学 · 约束求解**

受 Box2D 启发，我独立开发了 Impulse 2D。项目的重点是让多个相互接触、彼此约束的刚体在长时间仿真中保持稳定。

- 实现宽相和窄相碰撞检测，筛选可能碰撞的物体对，计算接触点并生成接触流形。
- 模拟刚体的平移和旋转，结合摩擦与恢复系数计算碰撞响应。
- 用顺序冲量法迭代求解刚体约束，针对复杂约束图调优数值稳定性。

[**在线运行 Impulse 2D →**](https://swang81.github.io/Impuse2DWebDemo/) · [**阅读开发笔记 →**](https://swang81.github.io/DevNotes/)

<div>
  <img src="/images/prEngine/Impulse2D.webp" alt="Impulse 2D 刚体碰撞与约束仿真" loading="lazy">
</div>

## XPBD 布料仿真

**CUDA · OpenGL · 扩展位置动力学（XPBD）**

我使用 CUDA 并行求解布料约束，通过 OpenGL 实时查看仿真结果，调试布料拉伸、弯曲和碰撞时的表现。

- 实现拉伸、弯曲、固定和长距离约束，控制布料的形变。
- 使用空间哈希加速粒子自碰撞检测，通过有符号距离场（SDF）处理布料与外部物体的碰撞。
- 调整时间步进策略以保持求解稳定，并优化 GPU 原子操作和内存访问。

<video class="cloth-demo" width="960" height="960" controls muted loop playsinline preload="none" poster="/images/prEngine/clothcuda.jpg" src="/images/prEngine/clothcuda.mp4" aria-label="XPBD 布料仿真：布料与球体碰撞，多层布料落在方体上">
  <a href="/images/prEngine/clothcuda.mp4">查看布料仿真视频（MP4）</a>
</video>

## 水滴动力学与曲面仿真

**C++ · 计算几何 · 流体仿真 · 实时渲染**

在博士后研究期间，我参与开发了可变形曲面模型，模拟水滴在不同固体表面上的流动、碰撞与融合。

- 使用隐式曲率流模拟表面张力，通过接触角控制水滴在固体表面的铺展形态。
- 在水滴变形时调整网格拓扑，保持网格质量，并使用 GPU 实时渲染仿真结果。

研究成果发表于 *IEEE Transactions on Visualization and Computer Graphics*。

[**阅读论文（PDF）**](/mypaper/papers/tvcg.pdf) · [**查看演示视频（MP4，约 57 MB）**](/mypaper/papers/02_WaterDropAnimation.mp4)

<div>
  <img src="/images/prEngine/droplet.webp" alt="不同表面上的水滴形态与运动" loading="lazy">
</div>

<iframe title="Water Drop Animation Surface Model Demo" src="https://player.bilibili.com/player.html?bvid=BV1rV4y1b7WJ&page=1&autoplay=0" loading="lazy" allowfullscreen></iframe>

## 第一性原理量子输运模拟

**电子结构计算 · 数值模拟 · 量子输运**

博士期间，我研究电流如何对磁化方向不同的磁性层施加自旋转移力矩。通过匹配散射区域的电子波函数和电极中的布洛赫态，我们求解了开放系统中的电子输运问题，并计算各磁性层受到的力矩。

相关成果发表于 *Physical Review Letters* 和 *Physical Review B* 等期刊。

[**阅读博士论文（PDF）**](/mypaper/thesis/wangshuaiphd.pdf)

---

# 医学图像与三维可视化

## 医学三维可视化引擎

**C++ · OpenGL · 体绘制 · VR / AR**

我带领团队开发医学影像三维可视化引擎，支持用户从不同角度查看组织结构，并对感兴趣的区域进行分割、隐藏和分组。

- 开发并优化基于光线投射的实时体绘制算法，实现多平面重建（MPR）和表面重建。
- 使用基于位置的动力学（PBD）和有限元法（FEM）模拟软组织形变，用于手术规划研究。

<div>
  <img src="/images/prEngine/volumerendering.webp" alt="医学影像工作站中的三维体绘制" loading="lazy">
</div>

### 手术规划与空间协作

我还参与开发了 HoloLens 多用户协作系统，让多位用户在同一空间中查看对齐的三维模型。团队将医学影像数据用于 VR、AR 和 3D 打印原型，并在中国国际医疗器械博览会（CMEF）展出。

<div>
  <img src="/images/prEngine/vrar3dprinting.webp" alt="医学影像在 VR、AR 和 3D 打印中的应用" loading="lazy">
</div>

## 医学图像处理与分析

**C++ · 图像分割 · 计算机辅助检测 · Intel IPP**

我开发的医学影像后处理算法已集成到商业医学影像工作站中，相关工作涉及十余项专利。

- 开发结肠分割、中心线提取及结肠息肉计算机辅助检测（CAD）算法。
- 使用 OpenGL 实现神经纤维和脑部磁共振图像的可视化，并使用 Intel IPP 加速图像处理。

<div>
  <img src="/images/prEngine/algorithm.webp" alt="医学图像分割与后处理结果" loading="lazy">
</div>

</div>

<div class="lang-en" markdown="1">

# AI & Gameplay Systems

## FPSAlly — A Voice-Controlled UE5 Teammate Powered by DeepSeek
{: #fpsally-en}

**UE5 Lyra · C++ · Game Feature · DeepSeek API · Whisper · MeloTTS**

In a Lyra match, tell your NPC teammate in Mandarin to “go to point one, hold it for five seconds, then come back.” The teammate moves to the point, holds it, and returns to you. You can also ask it to follow you, resupply your ammo, or throw at the spot under your crosshair.

- **From speech to an action plan.** Whisper transcribes Mandarin locally. For multi-step commands, DeepSeek uses the transcript, in-game context such as players and control points, and the NPC’s available actions to submit an ordered plan with parameters through `submit_plan`. C++ rules handle common short commands.
- **From plan to gameplay.** UE5 validates each action type and target ID, rejects duplicates by request ID, and queues the actions for the NPC to execute in order. MeloTTS runs locally through sherpa-onnx to synthesize a short Mandarin reply, which UE5 plays back.
- **Automated gameplay checks.** Play In Editor (PIE) tests cover duplicate-plan rejection, ammo refills, and correct targeting when the player looks away while speech transcription is in progress. The NPC uses the aim point captured when the command was issued.

<iframe title="FPSAlly voice-controlled teammate gameplay demo" src="https://player.bilibili.com/player.html?isOutside=true&amp;aid=117892305787442&amp;bvid=BV1RHmgzRErV&amp;cid=45008159404&amp;p=1&amp;autoplay=0" loading="lazy" allowfullscreen></iframe>

<figure>
  <a href="/images/prEngine/fpsally-architecture-en.webp">
    <img src="/images/prEngine/fpsally-architecture-en.webp" width="1560" height="920" alt="FPSAlly architecture. Local Whisper transcribes speech. Local rules handle common commands and DeepSeek plans the others. UE5 validates and executes the plan, and MeloTTS synthesizes spoken feedback." loading="lazy" decoding="async">
  </a>
  <figcaption>FPSAlly deployment diagram · <a href="/images/prEngine/fpsally-architecture-en.drawio" download>Download the editable draw.io file</a></figcaption>
</figure>

## LLMBehaviorLab — AI Agent Control with DeepSeek and UE5
{: #llmbehaviorlab-en}

**Unreal Engine 5.8 · C++ · DeepSeek API · AIController / NavMesh**

This UE5 prototype lets players control a brick-sorting NPC with natural-language commands. Players can ask the robot to move a specific brick to a designated slot or keep swapping the bricks in two slots. They can also switch to manual gamepad control.

- **Two-stage planning**: DeepSeek first extracts the player's goal and constraints. Unreal checks whether the goal is feasible in the current scene and identifies available buffer slots. If the checks pass, Unreal asks DeepSeek to generate the move, pickup, and placement actions.
- **Plan validation and execution**: Unreal simulates the full sequence against a scene snapshot to verify that the final state matches the goal. It uses AIController and NavMesh for movement and checks the live scene before each pickup or placement. For continuous swaps, Unreal generates subsequent rounds locally.
- **Manual and agent control**: While the robot is idle, players can switch between agent control and manual control with a keyboard or gamepad. Both modes share the same pickup and placement interface and scene state.

[**Watch the demo on Bilibili →**](https://www.bilibili.com/video/BV1ym2SzjEJr/)

<iframe title="LLMBehaviorLab brick-sorting robot gameplay demo" src="https://player.bilibili.com/player.html?bvid=BV1ym2SzjEJr&amp;page=1&amp;autoplay=0" loading="lazy" allowfullscreen></iframe>

## TankMind — Tactical Tank AI 
{: #tankmind-en}

**Python · Pygame · Utility AI · A\***

TankMind adds real-time AI decision-making to the Famicom game *Battle City*. The AI switches between pursuit, interception, item pickup, and base defense as the battlefield changes. It executes those decisions through pathfinding, predictive aiming, and short-horizon projectile avoidance.

- **Tactical decisions.** Utility AI selects pursuit, interception, and item pickup tasks. A defensive state machine takes over during emergencies based on the threat to the base and the estimated time to return.
- **Action planning.** A* pathfinding and route planning through breakable walls work with enemy movement prediction, simulation of multiple projectile trajectories, and short-horizon avoidance to turn tactical goals into frame-by-frame movement and firing commands. An optional time-varying influence map helps assess route risk and choose defensive positions.
- **Evaluation and optimization.** I built a testing platform and ran each of the **35 original levels** 10 times. The AI cleared **301 of 350 runs (86.1%)**.

<video style="display:block; width:100%; max-width:720px; height:auto; margin:1.25em auto" width="1144" height="668" controls muted playsinline preload="none" poster="/images/prEngine/tankmind-poster.webp" src="/images/prEngine/tankmind.mp4" aria-label="TankMind gameplay AI demo">
  <a href="/images/prEngine/tankmind.mp4">Watch the TankMind demo (MP4)</a>
</video>

---

## UE DevAgent

**Python · Deep Agents Code · DeepSeek API · Unreal MCP · Agent Skills**

I'm building an AI assistant for Unreal Engine developers. One question guides the project. How can a developer trace a gameplay feature when its implementation spans both C++ and Blueprints?

- Built the prototype on Deep Agents Code and integrated the DeepSeek API.
- Connected Unreal MCP and Agent Skills to retrieve project and Blueprint information for analysis alongside C++ code.

**Prototype in testing.** I'm evaluating whether the assistant can select the right tools for a question, locate the relevant code and Blueprints, and use that evidence to explain gameplay or diagnose a problem.

<a href="/images/prEngine/ue-devagent.svg" target="_blank" rel="noopener">
  <img src="/images/prEngine/ue-devagent.svg" width="960" height="540" alt="UE DevAgent tools and use cases, including C++ and Blueprint analysis, gameplay logic, and issue diagnosis. Open the full-size diagram.">
</a>

---

## UE5 NPC Crowd Scheduling & Dynamic Resource Management

**Unreal Engine 5.7 · C++ · Behavior Tree · Detour Crowd**

I built a **200-NPC** simulation in UE5 with seven behavior states, including wandering, gathering, queuing, and dispersing. Detour Crowd handles local avoidance.

- **Resource management** — Stationary NPCs switch to lightweight proxies, release appearance asset references, pause movement, and update AI less often. When the crowd disperses, assets load asynchronously and NPCs regain movement and appearance over several frames.
- **Performance** — Game thread time fell from **37.17 ms to 4.98 ms** (about **86.6%**) as all NPCs switched from wandering with full models to standing still with lightweight proxies.
- **Automated tests** — Across 10 full cycles and 30 rounds of rapid state changes, no NPC timed out or got stuck in a transition.

<video width="720" height="405" style="display:block; width:100%; max-width:720px; height:auto; aspect-ratio:16/9; margin:1.25em auto" controls muted playsinline preload="none" poster="/images/prEngine/npc-crowd.jpg" src="/images/prEngine/npc-crowd.mp4" aria-label="UE5 crowd demo showing NPCs gathering and forming a winding queue at an entrance">
  <a href="/images/prEngine/npc-crowd.mp4">Watch the NPC crowd demo (MP4)</a>
</video>

---

# Physics Engines & Numerical Simulation

## Impulse 2D Rigid Body Engine

**C++ · Collision Detection · Rigid Body Dynamics · Constraint Solving**

Inspired by Box2D, I built Impulse 2D independently to explore how to keep multiple rigid bodies in contact and subject to constraints stable over long simulations.

- Implemented broad-phase and narrow-phase collision detection to identify candidate pairs, compute contact points, and build contact manifolds.
- Modeled translation and rotation, accounting for friction and restitution in collision response.
- Implemented a sequential impulse solver and tuned its numerical stability for complex constraint graphs.

[**Run Impulse 2D in your browser →**](https://swang81.github.io/Impuse2DWebDemo/) · [**Read the development notes →**](https://swang81.github.io/DevNotes/)

<div>
  <img src="/images/prEngine/Impulse2D.webp" alt="Rigid body collisions and constraints in Impulse 2D" loading="lazy">
</div>

## XPBD Cloth Simulation

**CUDA · OpenGL · Extended Position-Based Dynamics (XPBD)**

I used CUDA to solve cloth constraints in parallel and OpenGL to inspect the simulation in real time as the fabric stretched, bent, and collided with objects.

- Implemented stretch, bending, pinning, and long-range constraints to control deformation.
- Used spatial hashing to accelerate particle self-collision detection and signed distance fields (SDFs) for collisions with external objects.
- Tuned the time-stepping scheme for stability and optimized GPU atomic operations and memory access.

<video class="cloth-demo" width="960" height="960" controls muted loop playsinline preload="none" poster="/images/prEngine/clothcuda.jpg" src="/images/prEngine/clothcuda.mp4" aria-label="XPBD cloth simulation showing contact with a sphere and layers of cloth falling onto a box">
  <a href="/images/prEngine/clothcuda.mp4">Watch the cloth simulation (MP4)</a>
</video>

## Water Droplet Dynamics & Surface Simulation

**C++ · Computational Geometry · Fluid Simulation · Real-Time Rendering**

During my postdoctoral research, I helped develop a deformable surface model to simulate how droplets move, collide, and merge on different solid surfaces.

- Modeled surface tension using implicit curvature flow and controlled how droplets spread by adjusting the contact angle.
- Updated mesh topology as droplets deformed to preserve mesh quality and rendered the simulation in real time on the GPU.

We published our findings in *IEEE Transactions on Visualization and Computer Graphics*.

[**Read the paper (PDF)**](/mypaper/papers/tvcg.pdf) · [**Watch the demo (MP4, approx. 57 MB)**](/mypaper/papers/02_WaterDropAnimation.mp4)

<div>
  <img src="/images/prEngine/droplet.webp" alt="Droplet shapes and motion on different surfaces" loading="lazy">
</div>

<iframe title="Water Drop Animation Surface Model Demo" src="https://player.bilibili.com/player.html?bvid=BV1rV4y1b7WJ&page=1&autoplay=0" loading="lazy" allowfullscreen></iframe>

## First-Principles Quantum Transport Simulation

**Electronic Structure · Numerical Simulation · Quantum Transport**

My doctoral research explored how electric currents exert spin-transfer torque on magnetic layers with different magnetization directions. We matched electron wave functions in the scattering region to Bloch states in the leads to solve the open-system transport problem and calculate the torque on each layer.

Our publications include articles in *Physical Review Letters* and *Physical Review B*.

[**Read the doctoral thesis (PDF)**](/mypaper/thesis/wangshuaiphd.pdf)

---

# Medical Imaging & 3D Visualization

## 3D Medical Visualization Engine

**C++ · OpenGL · Volume Rendering · VR / AR**

I led a team developing a 3D medical imaging engine that lets users inspect anatomy from different angles and segment, hide, or group regions of interest.

- Developed and optimized real-time volume rendering using ray casting and implemented multiplanar reconstruction (MPR) and surface reconstruction.
- Simulated soft tissue deformation for surgical planning research using position-based dynamics (PBD) and the finite element method (FEM).

<div>
  <img src="/images/prEngine/volumerendering.webp" alt="Volume rendering in a medical imaging workstation" loading="lazy">
</div>

### Surgical Planning & Spatial Collaboration

I also helped build a multi-user HoloLens system that let several users view aligned 3D models in the same space. Our team exhibited VR, AR, and 3D printing prototypes based on medical imaging data at the China International Medical Equipment Fair (CMEF).

<div>
  <img src="/images/prEngine/vrar3dprinting.webp" alt="Medical imaging applications in VR, AR, and 3D printing" loading="lazy">
</div>

## Medical Image Processing & Analysis

**C++ · Image Segmentation · Computer-Aided Detection · Intel IPP**

The image processing algorithms I developed shipped in a commercial medical imaging workstation. The work involved more than ten patents.

- Developed algorithms for colon segmentation, centerline extraction, and computer-aided detection (CAD) of colorectal polyps.
- Visualized nerve fibers and brain MRI data with OpenGL and accelerated image processing with Intel IPP.

<div>
  <img src="/images/prEngine/algorithm.webp" alt="Medical image segmentation and post-processing results" loading="lazy">
</div>

</div>

<script src="/assets/js/cloth-demo.js" defer></script>
