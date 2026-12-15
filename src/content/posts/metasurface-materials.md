---
title: "超表面如何选材？从紫外到中红外的设计依据"
published: 2026-12-15
description: "从紫外到中红外，怎样根据工作波长筛选材料，再用吸收、相位覆盖、加工约束和聚焦效率判断哪种方案能用？"
category: "每日小思考"
tags: ["光学", "超表面透镜", "材料选型"]
lang: "zh_CN"
---

在 **532 nm** 绿光下，晶体硅会吸收一部分光。Liang 等人却用它做出了数值孔径为 **0.98** 的超透镜，在空气中测得 **67%** 的聚焦效率。到了 **1.55 μm** 通信波段，硅又成了常见的低损耗材料。同一种材料，为什么会有这样不同的表现？\[[1](#material-ref-1), [5](#material-ref-5)\]

对以传播相位调控光波的超表面，这个问题可以从两个长度入手。**吸收长度**描述光在材料中传播多远会显著衰减，**结构高度**则决定光能积累多少相位。选材的关键在于，结构能否在可制造的高度内提供所需的相位，同时将吸收控制在允许范围内。

本文讨论紫外至中红外波段的**透射型介质超表面**，以超透镜为例。反射镜、吸收器和热辐射器的设计目标不同，选材标准也会改变。

<figure>
  <img src="/assets/metasurface-materials/01-spectrum.png" alt="四个波段的超透镜材料与设计波长示意" width="2160" height="1032" loading="lazy" decoding="async" class="rounded-lg">
  <figcaption>图 1　四个波段的独立器件。参照 Chen 等综述图 1 的波段划分绘制。紫外原论文中，325 nm 对应透镜聚焦实验，266 nm 下约 60% 的效率对应全息成像。[1–4]</figcaption>
</figure>

## 一、不同波长下，哪些材料值得优先考察？

**工作波长决定候选材料，具体器件决定取舍。** 下表列出有实验或光学数据支持的设计点。各波段之间的材料选择存在重叠。\[[1](#material-ref-1)–[10](#material-ref-10), [13](#material-ref-13)\]

| 设计波长举例 | 优先考察的材料 | 影响选择的关键条件 |
|:---|:---|:---|
| 紫外 · 325、364 nm | 氧化铪 HfO₂ | 短波端是否仍透明，最窄的柱和间隙能否加工 |
| 可见光 · 405、532、660 nm | 二氧化钛 TiO₂、氮化镓 GaN、氮化硅 Si₃N₄ | 蓝紫端吸收、折射率对比、允许的沉积温度和刻蚀深度 |
| 短波近红外 · 850 nm | 按实测损耗筛选的非晶硅或晶体硅，也可考察低损耗氧化物、氮化物 | 晶体硅仍有带间吸收，实际损耗对结构高度敏感 |
| 通信近红外 · 1.31、1.55 μm | 晶体硅 c-Si、低损耗非晶硅 a-Si | 硅的形态、薄膜缺陷、衬底与包层的折射率 |
| 中红外 · 4、5.2 μm | 4 μm 可考察氢化非晶硅 a-Si:H，5.2 μm 有碲化铅 PbTe 实例 | 纳米结构、衬底和埋氧层的透射窗口是否重叠 |

### 紫外光下，透明性和加工精度同时收紧

Devlin 等人测量的一种非晶 TiO₂ 薄膜在可见光下吸收极低，波长短于约 **360 nm** 时，消光系数开始明显偏离零。若将 405 nm 的设计按比例缩小到 325 nm，几何尺寸虽能缩小，材料的吸收边却不会随之移动。\[[6](#material-ref-6)\]

Zhang 等人选择了在该波段仍具有低损耗的 **HfO₂**。在 325 nm 设计中，纳米柱高 **500 nm**，阵列周期 **190 nm**，柱径范围为 **50～150 nm**。最细柱的高宽比已达 **10∶1**。研究者测得的聚焦效率为 **（56.28 ± 1.37）%**。这组尺寸也说明，透明材料能否支持细而高的结构，会直接影响它在短波端的实用性。\[[2](#material-ref-2)\]

### 可见光下，三种常用材料各有适用条件

**TiO₂** 的优势是可见光范围内较高的折射率和很低的吸收。Devlin 等人的非晶薄膜折射率约为 **2.34～2.63**。当工艺对柱高有限制时，较大的折射率对比有助于在有限厚度内积累相位。\[[6](#material-ref-6)\]

**GaN** 的带隙约为 **3.4 eV**，在 530 nm 附近折射率约为 **2.4**。可见光光子的能量通常低于这一带隙，本征带间吸收因而较弱。已有高质量 GaN 薄膜和刻蚀工艺的平台，可以充分利用这一材料特性。\[[7](#material-ref-7)\]

**Si₃N₄** 的折射率相对较低，低温集成却可能让它更有优势。一项直接面向图像传感器集成的研究在 **200 °C** 下沉积薄膜，在 460～650 nm 范围内测得折射率超过 **2.02**，消光系数接近零。研究团队采用了 **1.3 μm** 高的结构，利用可实现的刻蚀深度获得消色差设计所需的群延迟范围。\[[8](#material-ref-8)\]

这三组数据来自不同样品。薄膜的晶相、化学计量比和沉积工艺都会影响光学常数。材料手册适合初选，最终仿真宜采用与实际制程一致的薄膜数据。\[[6](#material-ref-6), [8](#material-ref-8)\]

## 二、为什么硅到了红外波段更有优势？

### 吸收边是一段过渡区

室温下，晶体硅的间接带隙约为 **1.12 eV**。由光子能量与真空波长的关系，可估算对应的波长。\[[9](#material-ref-9)\]

$$
E_\gamma=\frac{hc}{\lambda_0},\qquad
\lambda_g\approx\frac{1.24\ \mathrm{eV}\cdot\mu\mathrm{m}}{1.12\ \mathrm{eV}}\approx1.11\ \mu\mathrm{m}
$$

在 532 nm 下，光子能量约为 **2.33 eV**，可以引起带间跃迁。到了 1.55 μm，光子能量降至约 **0.80 eV**，本征单光子带间吸收受到抑制，而硅仍保持约 **3.4～3.5** 的高折射率。这个组合使硅特别适合通信波段的紧凑型纳米结构。\[[9](#material-ref-9), [10](#material-ref-10)\]

<figure>
  <img src="/assets/metasurface-materials/02-silicon.png" alt="300 K 本征晶体硅的吸收系数随真空波长变化的对数曲线" width="2160" height="1188" loading="lazy" decoding="async" class="rounded-lg">
  <figcaption>图 2　纵轴每下降一格，吸收系数减小十倍。圆点取自 Green 与 Keevers 汇编的 300 K 本征晶体硅光学数据，连线仅辅助阅读。竖虚线标出带隙对应的大致波长。[13]</figcaption>
</figure>

从图中可见，晶体硅在 **850 nm** 下仍有可测的吸收，但吸收系数已比 **530 nm** 处低约 **15 倍**。仅凭“近红外”这个波段名称，无法判断某个结构的吸收损耗是否可接受。

### 厚度决定了吸收的实际代价

在时间因子为 $e^{-i\omega t}$ 的约定下，材料的复折射率可写为 $\tilde n=n+i\kappa$。实部 $n$ 影响光的传播相位，虚部 $\kappa$ 称为**消光系数**。在均匀介质内，光强按下式衰减。\[[13](#material-ref-13)\]

$$
\alpha=\frac{4\pi\kappa}{\lambda_0},\qquad
\frac{I(H)}{I(0)}=e^{-\alpha H},\qquad
L_{\mathrm{abs}}=\frac{1}{\alpha}
$$

其中，$L_{\mathrm{abs}}$ 是光强衰减到初始值约 **37%** 时的传播距离。以文献数据表中最接近 532 nm 的 **530 nm** 数据为例，晶体硅的吸收系数为 **7,850 cm⁻¹**，对应吸收长度约 **1.27 μm**。只计材料吸收，光在硅中传播 100 nm 后约剩 **92.45%**，传播 600 nm 后约剩 **62.44%**。\[[13](#material-ref-13)\]

反过来，若设计要求 **600 nm** 厚均匀材料在 **532 nm** 下的单程吸收不超过 **5%**，则消光系数需满足 $\kappa\leq-\lambda_0\ln(0.95)/(4\pi H)\approx0.0036$。这个由损耗预算反推的数值，给出了筛选薄膜光学数据的参考尺度。\[[13](#material-ref-13)\]

<silicon-absorption class="not-prose my-8 block rounded-xl border border-[var(--line-divider)] p-4 md:p-6" aria-labelledby="silicon-absorption-title">
  <h3 id="silicon-absorption-title" class="mb-4 text-lg font-bold">同样厚的硅，不同波长能留下多少光？</h3>
  <div class="flex items-baseline justify-between gap-4 text-sm">
    <label for="silicon-distance">硅内传播距离</label>
    <output for="silicon-distance" aria-live="off" class="whitespace-nowrap font-semibold tabular-nums" data-distance>600 nm</output>
  </div>
  <input id="silicon-distance" type="range" min="10" max="2500" value="600" step="10" class="h-11 w-full accent-[var(--btn-content)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2" hidden>
  <div class="mt-3 flex justify-between border-t border-[var(--line-divider)] pt-3 text-sm font-medium" aria-hidden="true">
    <span>波长</span><span>剩余光强占比</span>
  </div>
  <dl class="mt-3 grid gap-3 text-sm">
    <div class="grid grid-cols-[4.5rem_minmax(0,1fr)_4.25rem] items-center gap-2" data-absorption="25500">
      <dt class="m-0">450 nm</dt>
      <dd class="col-span-2 m-0 flex items-center gap-2">
        <span class="h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-[var(--btn-regular-bg)]" aria-hidden="true">
          <span class="block h-full rounded-full bg-[var(--btn-content)]" data-bar style="width:21.653567%"></span>
        </span>
        <span class="w-[4.25rem] shrink-0 text-right font-semibold tabular-nums" data-percent>21.65%</span>
      </dd>
    </div>
    <div class="grid grid-cols-[4.5rem_minmax(0,1fr)_4.25rem] items-center gap-2" data-absorption="7850">
      <dt class="m-0">530 nm</dt>
      <dd class="col-span-2 m-0 flex items-center gap-2">
        <span class="h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-[var(--btn-regular-bg)]" aria-hidden="true">
          <span class="block h-full rounded-full bg-[var(--btn-content)]" data-bar style="width:62.437758%"></span>
        </span>
        <span class="w-[4.25rem] shrink-0 text-right font-semibold tabular-nums" data-percent>62.44%</span>
      </dd>
    </div>
    <div class="grid grid-cols-[4.5rem_minmax(0,1fr)_4.25rem] items-center gap-2" data-absorption="535">
      <dt class="m-0">850 nm</dt>
      <dd class="col-span-2 m-0 flex items-center gap-2">
        <span class="h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-[var(--btn-regular-bg)]" aria-hidden="true">
          <span class="block h-full rounded-full bg-[var(--btn-content)]" data-bar style="width:96.840974%"></span>
        </span>
        <span class="w-[4.25rem] shrink-0 text-right font-semibold tabular-nums" data-percent>96.84%</span>
      </dd>
    </div>
    <div class="grid grid-cols-[4.5rem_minmax(0,1fr)_4.25rem] items-center gap-2" data-absorption="3.5">
      <dt class="m-0">1100 nm</dt>
      <dd class="col-span-2 m-0 flex items-center gap-2">
        <span class="h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-[var(--btn-regular-bg)]" aria-hidden="true">
          <span class="block h-full rounded-full bg-[var(--btn-content)]" data-bar style="width:99.979002%"></span>
        </span>
        <span class="w-[4.25rem] shrink-0 text-right font-semibold tabular-nums" data-percent>99.98%</span>
      </dd>
    </div>
  </dl>
  <p class="mt-4 text-sm leading-relaxed text-75">根据 300 K 本征晶体硅数据计算，按相同初始光强归一化。未计入界面反射、干涉或散射。<a class="underline underline-offset-4" href="#material-ref-13">[13]</a></p>
</silicon-absorption>

这个估算解释了开篇的现象。可见光在厚硅片中会被强烈吸收，在很短的传播距离内仍可能保留相当一部分能量。纳米柱中的光场还有一部分分布在周围介质中，局部共振也可能增强吸收。因此，均匀介质的单程计算只适合初选，无法直接预测那片超透镜的聚焦效率。\[[5](#material-ref-5), [11](#material-ref-11)\]

### 中红外还需要检查光穿过的每一层

晶体硅、非晶硅和氢化非晶硅的吸收谱存在差别。图 2 的数据仅适用于本征晶体硅，不能直接用于其他硅薄膜。进入中红外后，埋氧层或衬底也可能比硅本身更早出现显著吸收。例如，常规绝缘体上硅平台中的二氧化硅埋层会限制其在更长波段的使用。\[[1](#material-ref-1), [10](#material-ref-10)\]

Zuo 等人在约 **4 μm** 的超透镜中采用 **a-Si:H 纳米柱与氟化镁（MgF₂）衬底**，报告了 **78%** 的聚焦效率。对于这种透射式器件，选材的对象包括从入射面到出射面的整套材料组合。\[[4](#material-ref-4)\]

## 三、材料透明之后，还要看相位如何产生

超透镜通过补偿不同位置到焦点的光程差，使出射光在焦点处相长干涉。对于高效率器件，各位置既要获得合适的相位，也要保留足够的透射振幅。相位产生的方式，决定了材料的折射率如何发挥作用。\[[1](#material-ref-1)\]

<figure>
  <img src="/assets/metasurface-materials/03-phase.png" alt="等高变宽的传播相位纳米柱与等尺寸旋转的几何相位纳米鳍" width="2160" height="1000" loading="lazy" decoding="async" class="rounded-lg">
  <figcaption>图 3　左图比较一组纳米柱，右图比较一根纳米鳍的两个主轴。两种设计中出现的有效折射率差具有不同含义。依据文献 [<a href="#material-ref-3">3</a>, <a href="#material-ref-11">11</a>, <a href="#material-ref-12">12</a>] 绘制。</figcaption>
</figure>

### 传播相位看不同柱宽能提供多大的相位跨度

在弱耦合、以单一导模传播为主的近似下，高度相同、宽度不同的纳米柱可产生不同的相位延迟。相位跨度和实现一整圈相位覆盖所需的高度可近似写为下式。\[[11](#material-ref-11)\]

$$
\Delta\phi\approx\frac{2\pi H}{\lambda_0}\Delta n_{\mathrm{eff}},
\qquad H_{2\pi}\approx\frac{\lambda_0}{\Delta n_{\mathrm{eff}}}.
$$

这里的 $\Delta n_{\mathrm{eff}}$ 指一组**可加工且具有足够透射率的结构**所能实现的模式有效折射率跨度。它取决于柱宽、周期、周围介质和光场分布，不能直接用材料本身的折射率代替。

以 **532 nm** 为例，若有效折射率跨度为 **0.5**，覆盖一整圈相位所需的高度约为 **1,064 nm**。若跨度增加到 **1.0**，高度可降至约 **532 nm**。这组假设值说明了高折射率对比的潜在好处。实际选材还需检查中间相位是否连续可用，尤其要避开透射率骤降的结构。\[[11](#material-ref-11)\]

### 几何相位看一根纳米鳍能否充当半波片

对圆偏振入射的经典几何相位超表面，旋转纳米鳍可以让反旋向分量获得 $\phi_{\mathrm{PB}}=2\sigma\theta$ 的几何相位。其中 $\theta$ 为面内转角，$\sigma=\pm1$ 代表两种入射旋向。材料与尺寸则决定有多少光能进入这个通道。\[[3](#material-ref-3), [12](#material-ref-12)\]

当长、短轴具有相同的功率透射率 $T$ 时，反旋向光占入射功率的比例取决于两轴相位差。\[[12](#material-ref-12)\]

$$
\eta_{\mathrm{cross}}=T\sin^2\!\left(\frac{\delta}{2}\right),
\qquad \delta\approx\frac{2\pi H}{\lambda_0}(n_{\mathrm{eff},u}-n_{\mathrm{eff},v}).
$$

两轴相位差 $\delta$ 接近 $\pi$ 的奇数倍时，纳米鳍接近半波片。即使总透射率同为 **90%**，相位差从 $\pi/2$ 增加到 $\pi$，反旋向效率也会从 **45%** 提升到 **90%**。这是理想波片模型的结果。实际器件还需验证不同转角下的耦合与波前误差。\[[12](#material-ref-12)\]

## 四、怎样判断一种材料最终能否胜任？

假设一片 **532 nm** 超透镜的工艺允许柱高最多为 **600 nm**。对传播相位方案，上式给出的初筛条件是有效折射率跨度约需达到 **0.89**。若改用圆偏振几何相位，取同样的 600 nm 柱高，按最低阶半波片条件计算，同一根纳米鳍两轴的有效折射率差约需达到 **0.44**。这两个数对应不同的物理量，不能据此判定哪一种方案更容易实现。

在这一约束下，候选材料可按以下顺序验证。

1. **确认光谱和偏振。** 单波长设计关注工作点附近的损耗。若要求不同波长汇聚到同一焦点，还要检查相位随频率的变化以及可实现的群延迟范围。\[[14](#material-ref-14)\]
2. **限定实际加工范围。** 在同一衬底、最小线宽、最小间隙和柱高限制下，扫描每种材料的结构参数。将侧壁倾斜和尺寸误差纳入计算，比较偏离标称尺寸后的性能。\[[2](#material-ref-2), [8](#material-ref-8)\]
3. **比较同一目标下的效率。** 保持口径、数值孔径、偏振和焦斑积分区域一致，再比较整片器件。单元的峰值透射率不能代表透镜把光集中到目标位置的能力。\[[1](#material-ref-1)\]

如果以入射功率为分母，聚焦效率可以分解为总透射率和焦斑内功率占透射功率的比例之积。\[[1](#material-ref-1)\]

$$
\eta_{\mathrm{focus}}=\frac{P_{\mathrm{focus}}}{P_{\mathrm{inc}}}
=\frac{P_{\mathrm{trans}}}{P_{\mathrm{inc}}}\,
\frac{P_{\mathrm{focus}}}{P_{\mathrm{trans}}}.
$$

第一项描述有多少光穿过器件，第二项描述透射光中有多少落入规定的焦斑。若第一项偏低，需优先排查吸收、反射和衬底损耗。若透射率很高而焦斑偏暗，则应检查相位误差、偏振泄漏和非目标衍射。

这也解释了同一波长下不同研究为何会选用不同材料。受柱高限制的器件可能更看重折射率对比，直接集成在图像传感器上的器件可能更看重沉积温度，进入中红外后，衬底又可能决定整个方案能否工作。**选材的最终依据，是在给定波长、偏振和制造条件下，哪种材料组合能稳定地把更多入射光送到目标位置。**

延伸阅读：[为什么消色差超表面透镜很难做大？](/posts/achromatic-metalens-group-delay/)。

## 参考文献与原图

1. <span id="material-ref-1"></span>Chen, Zhu & Capasso. [Flat optics with dispersion-engineered metasurfaces](https://doi.org/10.1038/s41578-020-0203-3). *Nature Reviews Materials* 5, 604–620 (2020). [综述原图 1，期刊第 606 页，PDF 第 3 页](https://projects.iq.harvard.edu/files/capasso/files/natrev_dispersion.pdf#page=3)。
2. <span id="material-ref-2"></span>Zhang 等. [Low-loss metasurface optics down to the deep ultraviolet region](https://pmc.ncbi.nlm.nih.gov/articles/PMC7142140/). *Light: Science & Applications* (2020). 图 1、2 为材料与透镜，图 4 为全息实验。
3. <span id="material-ref-3"></span>Khorasaninejad 等. [Metalenses at visible wavelengths](https://capasso.seas.harvard.edu/sites/g/files/omnuum6306/files/capasso/files/2016_khorasaninejad_et_al_3.pdf#page=2). *Science* (2016). 图 1，第 1191 页。
4. <span id="material-ref-4"></span>Zuo 等. [High-Efficiency All-Dielectric Metalenses for Mid-Infrared Imaging](https://doi.org/10.1002/adom.201700585). *Advanced Optical Materials* (2017).
5. <span id="material-ref-5"></span>Liang 等. [Ultrahigh Numerical Aperture Metalens at Visible Wavelengths](https://doi.org/10.1021/acs.nanolett.8b01570). *Nano Letters* (2018).
6. <span id="material-ref-6"></span>Devlin 等. [Broadband high-efficiency dielectric metasurfaces for the visible spectrum](https://pmc.ncbi.nlm.nih.gov/articles/PMC5035844/). *PNAS* (2016). 图 1A 为实测光学常数。
7. <span id="material-ref-7"></span>[High-Efficiency Visible Transmitting Polarizations Devices Based on the GaN Metasurface](https://pmc.ncbi.nlm.nih.gov/articles/PMC5977347/). *Nanomaterials* (2018).
8. <span id="material-ref-8"></span>[On-chip integration of achromatic metalens arrays](https://www.nature.com/articles/s41467-025-62539-7). *Nature Communications* (2025). 图 2 与补充图 S5。
9. <span id="material-ref-9"></span>[Infrared silicon](https://www.nature.com/articles/nnano.2014.20). *Nature Nanotechnology* (2014).
10. <span id="material-ref-10"></span>[Ultra-wideband integrated photonic devices on silicon platform: from visible to mid-IR](https://pmc.ncbi.nlm.nih.gov/articles/PMC11501867/). *Nanophotonics*. 硅及绝缘体上硅的透射窗口。
11. <span id="material-ref-11"></span>[Metalenses Based on Symmetric Slab Waveguide and c-TiO₂](https://pmc.ncbi.nlm.nih.gov/articles/PMC6165503/). *Nanomaterials* (2018). 式（5）。
12. <span id="material-ref-12"></span>Yuan 等. [A Fully Phase-Modulated Metasurface as An Energy-Controllable Circular Polarization Router](https://pmc.ncbi.nlm.nih.gov/articles/PMC7509705/). *Advanced Science* (2020). 式（2）。
13. <span id="material-ref-13"></span>Green & Keevers. [Optical properties of intrinsic silicon at 300 K](https://doi.org/10.1002/pip.4670030303). *Progress in Photovoltaics* (1995). [表 I，第 190–191 页](https://bdt.semi.ac.cn/download/0.619706028395215.PDF#page=2)。
14. <span id="material-ref-14"></span>Chen 等. [A broadband achromatic metalens for focusing and imaging in the visible](https://www.nature.com/articles/s41565-017-0034-6). *Nature Nanotechnology* (2018).

<script type="module" src="/assets/metasurface-materials/silicon-absorption.js"></script>
