---
layout: page
permalink: /graphics/index.html
title: Graphics & Art
---

<div id="page-toc" class="toc"></div>

<div class="lang-zh" markdown="1">

# 实时渲染与着色器

## 基于物理的渲染（PBR）

**Unity · Surface Shader**

我重写了 Unity 的 Surface Shader，并在同一场景中对比两种着色器的渲染结果。左侧是 Unity Standard，右侧是我的 MyPBR。可以对照模型上的金属高光和暗部细节，观察两者的相似之处与差异。

<div>
  <a href="/images/gameDev/gunPBR.webp" target="_blank" rel="noopener"><img src="/images/gameDev/gunPBR.webp" width="1158" height="711" alt="Unity Standard（左）与自写的 MyPBR（右）渲染效果对比" loading="lazy"></a>
</div>

## 风格化角色渲染

**Toon Shader · 非真实感渲染（NPR）**

参考《罪恶装备 Xrd》的美术风格分享，我尝试让三维角色呈现出二维动画的明暗分区。通过调整漫反射、高光和阴影来塑造色块，再用描边和颜色校正强化轮廓。

<div class="shader-details">
  <figure>
    <a href="/images/gameDev/fight1.webp" target="_blank" rel="noopener"><img src="/images/gameDev/fight1.webp" width="1024" height="1024" alt="角色面部与头发的明暗分区" loading="lazy"></a>
    <figcaption>明暗分区</figcaption>
  </figure>
  <figure>
    <a href="/images/gameDev/fight2.webp" target="_blank" rel="noopener"><img src="/images/gameDev/fight2.webp" width="1024" height="1024" alt="腰带金属扣的高光与描边" loading="lazy"></a>
    <figcaption>金属高光</figcaption>
  </figure>
  <figure>
    <a href="/images/gameDev/fight3.webp" target="_blank" rel="noopener"><img src="/images/gameDev/fight3.webp" width="1024" height="1024" alt="红色外套的褶皱阴影与轮廓线" loading="lazy"></a>
    <figcaption>阴影与描边</figcaption>
  </figure>
</div>

<iframe title="风格化角色着色器演示" src="https://player.bilibili.com/player.html?bvid=BV1fh4y1V7gM&amp;page=1&amp;autoplay=0" loading="lazy" allowfullscreen></iframe>

## 风格化水面渲染

**深度混色 · 噪声纹理 · 透明混合**

我用深度信息控制浅水与深水之间的颜色过渡，再叠加噪声纹理，让水面的颜色产生局部变化。透明混合让水下场景透过水面显现。

<iframe title="风格化水面着色器演示" src="https://player.bilibili.com/player.html?bvid=BV1sh4y1c7B4&amp;page=1&amp;autoplay=0" loading="lazy" allowfullscreen></iframe>

---

# 实时特效与场景表现

## Unity URP 角色渲染与平面反射

**Unity · Universal Render Pipeline（URP）**

我在 URP 中搭建了角色展示场景，并实现平面反射。视频中可以同时观察角色本身和反射平面上的倒影。

<iframe title="Unity URP 角色与平面反射演示" src="https://player.bilibili.com/player.html?bvid=BV1fG411d7M8&amp;page=1&amp;autoplay=0" loading="lazy" allowfullscreen></iframe>

## Unity 粒子特效

**Unity · URP · Particle System**

我用 Unity 粒子系统制作了火焰、风和闪电三组特效。练习重点是表现不同的运动节奏，从持续升腾的火焰、流动的风，到短促的闪电。

<iframe title="火焰、风与闪电粒子特效演示" src="https://player.bilibili.com/player.html?bvid=BV1oF411678M&amp;page=1&amp;autoplay=0" loading="lazy" allowfullscreen></iframe>

---

# PBR 学习与练习作品

## PBR 建模与贴图作业

**三维建模 · UV 展开 · 烘焙 · 纹理绘制**

这是我学习 PBR 时完成的作业。我以废土风格的游戏道具为练习对象，从建模、UV 展开、贴图烘焙和绘制，一直做到最终渲染。

<div>
  <a href="/images/gameDev/pbrgun1.webp" target="_blank" rel="noopener"><img src="/images/gameDev/pbrgun1-1440.webp" srcset="/images/gameDev/pbrgun1-768.webp 768w, /images/gameDev/pbrgun1-1440.webp 1440w" sizes="(min-width: 1158px) 820px, (min-width: 1000px) calc(90vw - 222px), (min-width: 912px) 820px, 90vw" width="1440" height="759" alt="废土风格游戏道具的多角度渲染与材质细节" loading="lazy"></a>
</div>

[**下载 FBX 模型和 Unity 所需贴图 →**](https://github.com/swang81/MyModels/)

<iframe title="PBR 建模与贴图作业展示" src="https://player.bilibili.com/player.html?bvid=BV1g14y167gR&amp;page=1&amp;autoplay=0" loading="lazy" allowfullscreen></iframe>

下图是另一件道具的贴图练习，展示了外壳、线缆和标签的材质细节。

<div>
  <a href="/images/gameDev/plug.webp" target="_blank" rel="noopener"><img src="/images/gameDev/plug.webp" width="2048" height="1080" alt="绿色外壳、线缆和标签的贴图练习" loading="lazy"></a>
</div>

## Substance 3D Designer 程序化材质

**节点式材质设计 · 风格化纹理**

我用 Substance 3D Designer 练习了两组建筑材质。第一组对比裸露砖墙、局部剥落和完整抹灰三种表面状态。

<div>
  <a href="/images/gameDev/sd1.webp" target="_blank" rel="noopener"><img src="/images/gameDev/sd1-1440.webp" srcset="/images/gameDev/sd1-768.webp 768w, /images/gameDev/sd1-1440.webp 1440w" sizes="(min-width: 1158px) 820px, (min-width: 1000px) calc(90vw - 222px), (min-width: 912px) 820px, 90vw" width="1440" height="810" alt="裸露红砖、局部剥落的墙面与完整抹灰表面" loading="lazy"></a>
</div>

第二组对比屋瓦的轮廓、排列方式和表面变化。

<div>
  <a href="/images/gameDev/sd2.webp" target="_blank" rel="noopener"><img src="/images/gameDev/sd2-1440.webp" srcset="/images/gameDev/sd2-768.webp 768w, /images/gameDev/sd2-1440.webp 1440w" sizes="(min-width: 1158px) 820px, (min-width: 1000px) calc(90vw - 222px), (min-width: 912px) 820px, 90vw" width="1440" height="810" alt="三种红色屋瓦材质，展示瓦片形状、排列和苔藓细节" loading="lazy"></a>
</div>

</div>

<div class="lang-en" markdown="1">

# Real-Time Rendering & Shaders

## Physically Based Rendering (PBR)

**Unity · Surface Shader**

I rewrote a Unity Surface Shader and compared the results in the same scene. Unity Standard is on the left and my shader, MyPBR, is on the right. The metallic highlights and shadow detail show where the two renders match and where they differ.

<div>
  <a href="/images/gameDev/gunPBR.webp" target="_blank" rel="noopener"><img src="/images/gameDev/gunPBR.webp" width="1158" height="711" alt="Unity Standard on the left and my MyPBR shader on the right" loading="lazy"></a>
</div>

## Stylized Character Rendering

**Toon Shader · Non-Photorealistic Rendering (NPR)**

Inspired by a presentation on the art direction of *Guilty Gear Xrd*, I explored how to give a 3D character the distinct bands of light and shadow found in 2D animation. I adjusted diffuse shading, highlights, and shadows to define the color regions, then refined the outlines and final colors.

<div class="shader-details">
  <figure>
    <a href="/images/gameDev/fight1.webp" target="_blank" rel="noopener"><img src="/images/gameDev/fight1.webp" width="1024" height="1024" alt="Bands of light and shadow across the face and hair" loading="lazy"></a>
    <figcaption>Cel Shading</figcaption>
  </figure>
  <figure>
    <a href="/images/gameDev/fight2.webp" target="_blank" rel="noopener"><img src="/images/gameDev/fight2.webp" width="1024" height="1024" alt="Highlights and outlines on the metal belt buckle" loading="lazy"></a>
    <figcaption>Metal Highlights</figcaption>
  </figure>
  <figure>
    <a href="/images/gameDev/fight3.webp" target="_blank" rel="noopener"><img src="/images/gameDev/fight3.webp" width="1024" height="1024" alt="Shading and contour lines on the red jacket" loading="lazy"></a>
    <figcaption>Shadows & Outlines</figcaption>
  </figure>
</div>

<iframe title="Stylized character shader demo" src="https://player.bilibili.com/player.html?bvid=BV1fh4y1V7gM&amp;page=1&amp;autoplay=0" loading="lazy" allowfullscreen></iframe>

## Stylized Water Rendering

**Depth-Based Color Blending · Noise Textures · Alpha Blending**

I used depth to blend shallow and deep water colors, then layered in noise textures to vary the surface color. Alpha blending lets the scene beneath the water show through.

<iframe title="Stylized water shader demo" src="https://player.bilibili.com/player.html?bvid=BV1sh4y1c7B4&amp;page=1&amp;autoplay=0" loading="lazy" allowfullscreen></iframe>

---

# Real-Time Effects & Scenes

## Character Rendering & Planar Reflections in Unity URP

**Unity · Universal Render Pipeline (URP)**

I built a character showcase in URP and implemented planar reflections. The video shows the character and its reflection together in the scene.

<iframe title="Unity URP character rendering and planar reflections" src="https://player.bilibili.com/player.html?bvid=BV1fG411d7M8&amp;page=1&amp;autoplay=0" loading="lazy" allowfullscreen></iframe>

## Unity Particle Effects

**Unity · URP · Particle System**

I used Unity’s particle system to explore three different rhythms of motion in URP, from the steady rise of flames and the flow of wind to short bursts of lightning.

<iframe title="Fire, wind, and lightning particle effects" src="https://player.bilibili.com/player.html?bvid=BV1oF411678M&amp;page=1&amp;autoplay=0" loading="lazy" allowfullscreen></iframe>

---

# PBR Studies & Exercises

## PBR Modeling & Texturing Assignment

**3D Modeling · UV Unwrapping · Baking · Texturing**

For this assignment, I took a post-apocalyptic game prop from the initial model through UV unwrapping, texture baking, painting, and final rendering.

<div>
  <a href="/images/gameDev/pbrgun1.webp" target="_blank" rel="noopener"><img src="/images/gameDev/pbrgun1-1440.webp" srcset="/images/gameDev/pbrgun1-768.webp 768w, /images/gameDev/pbrgun1-1440.webp 1440w" sizes="(min-width: 1158px) 820px, (min-width: 1000px) calc(90vw - 222px), (min-width: 912px) 820px, 90vw" width="1440" height="759" alt="Multiple views and material details of the finished game prop" loading="lazy"></a>
</div>

[**Download the FBX model and textures for Unity →**](https://github.com/swang81/MyModels/)

<iframe title="PBR modeling and texturing assignment" src="https://player.bilibili.com/player.html?bvid=BV1g14y167gR&amp;page=1&amp;autoplay=0" loading="lazy" allowfullscreen></iframe>

A separate texturing exercise focused on the casing, cable, and printed labels of another prop.

<div>
  <a href="/images/gameDev/plug.webp" target="_blank" rel="noopener"><img src="/images/gameDev/plug.webp" width="2048" height="1080" alt="Texture study of a green casing, cable, and printed labels" loading="lazy"></a>
</div>

## Procedural Materials in Substance 3D Designer

**Node-Based Materials · Stylized Textures**

I created two sets of architectural materials in Substance 3D Designer. The first compares exposed brick, partially crumbled plaster, and an intact plaster finish.

<div>
  <a href="/images/gameDev/sd1.webp" target="_blank" rel="noopener"><img src="/images/gameDev/sd1-1440.webp" srcset="/images/gameDev/sd1-768.webp 768w, /images/gameDev/sd1-1440.webp 1440w" sizes="(min-width: 1158px) 820px, (min-width: 1000px) calc(90vw - 222px), (min-width: 912px) 820px, 90vw" width="1440" height="810" alt="Exposed red brick, damaged plaster, and intact plaster" loading="lazy"></a>
</div>

The second explores how tile shapes, overlapping patterns, and surface details change the appearance of a roof.

<div>
  <a href="/images/gameDev/sd2.webp" target="_blank" rel="noopener"><img src="/images/gameDev/sd2-1440.webp" srcset="/images/gameDev/sd2-768.webp 768w, /images/gameDev/sd2-1440.webp 1440w" sizes="(min-width: 1158px) 820px, (min-width: 1000px) calc(90vw - 222px), (min-width: 912px) 820px, 90vw" width="1440" height="810" alt="Three red roof tile materials with different shapes, patterns, and moss coverage" loading="lazy"></a>
</div>

</div>
