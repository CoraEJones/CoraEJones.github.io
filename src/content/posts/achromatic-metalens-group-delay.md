---
title: "为什么消色差超表面透镜很难做大？——从相位折叠到群延迟的物理极限"
published: 2026-12-11
description: "普通超表面透镜（Metalens）可以实现毫米甚至厘米级口径，而许多连续宽带消色差超表面透镜（Achromatic Metalens）的口径却只有几十到几百微米。"
tags: ["光学", "超表面透镜", "群延迟"]
category: "每日小思考"
lang: "zh_CN"
---

普通超表面透镜（Metalens）可以实现毫米甚至厘米级口径，而许多连续宽带消色差超表面透镜（Achromatic Metalens）的口径却只有几十到几百微米。

造成这种差异的根本原因，不仅在于纳米加工工艺和结构设计自由度，更在于超薄纳米结构能够提供的群延迟（Group Delay）范围有限。

这一问题可以通过两个核心公式理解。

**透镜所需要的群延迟调控范围（低 NA 近似）：**

$$
\boxed{
\Delta\tau_{\mathrm{required}}
\approx\frac{D\cdot NA}{4c}
}
$$

**传播相位型纳米结构能够提供的群延迟调控范围：**

$$
\boxed{
\Delta\tau_{\mathrm{available}}
\approx\frac{h\Delta n_g}{c}
}
$$

其中：

- D：超表面透镜直径；
- NA：数值孔径；
- h：纳米结构高度；
- $\Delta n_g$：纳米结构库的有效群折射率调控范围；
- c：真空光速。

第一个公式描述的是透镜聚焦产生的**几何需求**，第二个公式描述的是纳米结构本身的**物理调控能力**。

实现消色差的必要条件是：

$$
\Delta\tau_{\mathrm{available}}
\geq
\Delta\tau_{\mathrm{required}}
$$

由此可以得到低 NA、非共振波导近似下的口径估算：

$$
\boxed{
D_{\max}\approx\frac{4h\Delta n_g}{NA}
}
$$

与此同时，群延迟的调控还受到延迟—带宽积（Delay–Bandwidth Product）的限制：

$$
\boxed{
\Delta\tau\cdot\Delta\omega\leq\kappa
}
$$

因此，在材料、厚度和器件架构确定的情况下，大口径、高 NA、宽带消色差与超薄化之间存在基本的物理制约。

而理解这一限制的关键，在于区分相位与群延迟：

**相位可以折叠，但群延迟不能折叠。**

## 01. 从聚焦原理出发：超表面透镜究竟在补偿什么？

假设平面波垂直入射到一个超表面透镜上，透镜半径为 R，焦距为 f，径向坐标为 r，背景介质为空气。

透镜中心到焦点的距离为：

$$
L_0=f
$$

透镜边缘到焦点的距离为：

$$
L_R=\sqrt{R^2+f^2}
$$

因此，透镜中心与边缘之间存在几何光程差：

$$
\boxed{\Delta L=\sqrt{R^2+f^2}-f}
$$

<figure>
  <img src="/assets/achromatic-metalens/figure-1-focusing-geometry.png" alt="超表面透镜的聚焦几何与光程差" width="1145" height="1017" loading="lazy" decoding="async" class="rounded-lg">
  <figcaption>【图 1：超表面透镜的聚焦几何与光程差】</figcaption>
</figure>

由于透镜不同位置到焦点的传播距离不同，如果不进行补偿，各位置的光到达焦点时将具有不同的相位，无法形成理想的相干叠加。

为了实现聚焦，超表面需要引入如下相位分布：

$$
\phi(r,\omega)=
-\frac{\omega}{c}
\left(\sqrt{r^2+f^2}-f\right)+C(\omega)
$$

其中，ω 为角频率，C(ω) 为与空间位置无关的公共相位。

随着透镜口径增大，中心与边缘之间的光程差不断增加，所需要补偿的相位也随之增大。

然而，单色聚焦与宽带消色差聚焦对这种光程差的补偿要求存在本质区别。

## 02. 为什么普通超表面透镜可以做得又薄又大？

对于单一设计波长 λ₀，理想聚焦相位为：

$$
\phi(r,\lambda_0)=
-\frac{2\pi}{\lambda_0}
\left(\sqrt{r^2+f^2}-f\right)
$$

由于光场的复振幅具有相位周期性：

$$
e^{i\phi}=e^{i(\phi+2m\pi)}
$$

其中 m 为任意整数。

因此，相差整数倍 2π 的相位在同一频率下是完全等价的。

原始相位可以通过取模映射到 0 至 2π 的范围内：

$$
\phi_{\mathrm{wrap}}=\phi\bmod 2\pi
$$

这一过程称为**相位折叠（Phase Wrapping）**。

即使大口径透镜所需的原始相位变化达到几百甚至几千个周期，纳米结构也不需要逐一提供这些完整的相位周期。从理想单色相位匹配的角度，只需要实现完整的 2π 相位覆盖即可。

这正是普通超表面透镜能够实现超薄化的重要原因。

传统折射透镜通过宏观材料厚度变化补偿光程差，而超表面透镜利用相位周期性，将相位调控压缩至亚波长或波长量级的结构中。

但是，这种单色相位等价关系并不自动保证不同频率下的光学响应等价。

## 03. 为什么消色差设计需要群延迟？

普通超表面透镜通常针对某一设计波长进行优化。当入射波长发生变化时，纳米结构实际提供的相位分布与理想聚焦相位分布之间可能产生偏差，导致焦点随波长移动。

这种现象称为**色差（Chromatic Aberration）**。

宽带消色差设计要求不同频率的光在整个工作波段内具有相同的焦距。

因此，理想相位分布不仅需要在中心频率 ω₀ 处成立，还需要在其附近的连续频率范围内成立。

对相位进行泰勒展开：

$$
\begin{aligned}
\phi(r,\omega)=&
\phi(r,\omega_0)\\
&+\left.\frac{\partial\phi}{\partial\omega}\right|_{\omega_0}\Delta\omega\\
&+\frac{1}{2}
\left.\frac{\partial^2\phi}{\partial\omega^2}\right|_{\omega_0}
(\Delta\omega)^2+\cdots
\end{aligned}
$$

其中涉及三个重要参数：

| 参数 | 数学表达 | 物理意义 |
|---|---|---|
| Phase，相位 | φ | 决定设计波长下的波前 |
| GD，群延迟 | ∂φ/∂ω | 描述相位随频率变化的斜率 |
| GDD，群延迟色散 | ∂²φ/∂ω² | 描述群延迟随频率的变化 |

普通单色超表面透镜主要需要满足第一项，而宽带消色差透镜还需要满足群延迟以及高阶色散的要求。

将理想聚焦相位对角频率求导，可以得到相对于透镜中心的群延迟：

$$
\boxed{
GD(r)-GD(0)=
-\frac{\sqrt{r^2+f^2}-f}{c}
}
$$

相应的最大群延迟差为：

$$
\boxed{
\Delta\tau_{\mathrm{required}}=
\frac{\sqrt{R^2+f^2}-f}{c}
}
$$

这一结果表明，消色差超表面不仅需要补偿不同位置的相位差，还需要补偿不同位置的传播时间差。

对于理想的固定焦距透镜，所需相对相位是频率的线性函数，因此理想的相对 GDD 为零。实际设计则需要控制纳米结构自身的高阶色散，避免产生残余色差。

2018 年，Chen 等人在 Nature Nanotechnology 发表的宽带消色差超表面透镜，正是通过联合控制相位、GD 和 GDD，实现了 470–670 nm 波段的消色差聚焦与成像。[1]

## 04. 为什么不能先对相位取模，再求导？

既然相位可以通过取模限制在 0 至 2π 之间，那么是否可以先对相位进行取模，再计算群延迟，从而减小群延迟的调控范围？

数学上完全可以先取模再求导，但取模并不会改变相位的局部斜率。

假设一个理想无色散延迟结构的相位为：

$$
\phi(\omega)=\frac{\omega L}{c}
$$

其中 L 为频率无关的等效光程。

取模前的群延迟为：

$$
\tau_g=\frac{d\phi}{d\omega}=\frac{L}{c}
$$

对相位进行 2π 取模：

$$
\phi_{\mathrm{wrap}}(\omega)
=\frac{\omega L}{c}-2\pi m(\omega)
$$

其中：

$$
m(\omega)=
\left\lfloor\frac{\phi(\omega)}{2\pi}\right\rfloor
$$

对取模后的相位求导：

$$
\frac{d\phi_{\mathrm{wrap}}}{d\omega}
=
\frac{L}{c}
-2\pi\frac{dm}{d\omega}
$$

由于 m 为整数，在相邻两个相位跳变点之间始终保持不变，因此：

$$
\frac{dm}{d\omega}=0
$$

最终得到：

$$
\boxed{
\frac{d\phi_{\mathrm{wrap}}}{d\omega}
=
\frac{d\phi}{d\omega}
=
\frac{L}{c}
}
$$

<figure>
  <img src="/assets/achromatic-metalens/figure-2-phase-wrapping.png" alt="相位取模前后的频率响应" width="1778" height="1033" loading="lazy" decoding="async" class="rounded-lg">
  <figcaption>【图 2：相位取模前后的频率响应】</figcaption>
</figure>

取模只是将原本连续的相位曲线切割成一段段锯齿状曲线，并将每一段沿纵轴平移整数倍 2π。

每一段曲线的斜率完全没有改变。

在相位跳变点处，取模相位的普通导数虽然不存在，但这种跳变只是相位表示方式造成的不连续，并不代表实际光场发生了突变。

从复数传递函数的角度，可以进一步验证这一结论。对于非零复数传递函数 H(ω)：

$$
H(\omega)=A(\omega)e^{i\phi(\omega)}
$$

采用上述相位符号约定，群延迟可以表示为：

$$
\tau_g=
\operatorname{Im}
\left[
\frac{1}{H(\omega)}
\frac{dH(\omega)}{d\omega}
\right]
$$

由于相位取模不会改变 H(ω)，也就不会改变其真实的群延迟。

**相位取模改变的是函数的值域，而不是函数的局部导数。**

因此，不能通过相位折叠减小消色差超表面透镜所需要的群延迟范围。

## 05. 相位等价不代表真实光程等价

假设设计波长为 500 nm，存在两个理想无色散的光学结构：

- 结构 A：额外光程为 0。
- 结构 B：额外光程为 5 μm，即 10 个设计波长。

在设计波长下：

$$
\phi_A=0
$$

$$
\phi_B=
\frac{2\pi}{500\ \mathrm{nm}}
\times5\ \mathrm{\mu m}
=20\pi
$$

经过相位取模后，两个结构均具有零相位。

但是，当入射波长发生变化时，两者不再普遍等价。

| 入射波长 | 结构 A 相位 | 结构 B 原始相位 | 结构 B 取模相位 |
|---|---:|---:|---:|
| 450 nm | 0 | 22.22π | 0.22π |
| 500 nm | 0 | 20π | 0 |
| 550 nm | 0 | 18.18π | 0.18π |

与此同时，结构 B 对应的额外传播时间仍然存在：

$$
\Delta\tau=
\frac{5\ \mathrm{\mu m}}{c}
\approx16.68\ \mathrm{fs}
$$

从时域的角度，假设一个准单色光脉冲为：

$$
E(t)=A(t)\cos(\omega_0t)
$$

经过理想延迟结构后：

$$
E_{\mathrm{out}}(t)=
A(t-\tau)\cos(\omega_0t-\omega_0\tau)
$$

如果延迟时间刚好等于整数个光学周期：

$$
\omega_0\tau=2m\pi
$$

则：

$$
E_{\mathrm{out}}(t)=
A(t-\tau)\cos(\omega_0t)
$$

此时，载波相位与原来完全一致，但脉冲包络仍然延迟了 τ。

因此，单色光的相位具有周期性，而脉冲包络的传播时间不具有这种周期性。

**相位折叠可以隐藏光程差，却不能消除光程差所对应的传播时间。**

## 06. 群延迟需求：为什么透镜口径越大，消色差越困难？

对于直径为 D、半径为 R、焦距为 f 的超表面透镜，所需最大群延迟差为：

$$
\Delta\tau_{\mathrm{required}}=
\frac{\sqrt{R^2+f^2}-f}{c}
$$

在近轴条件下：

$$
\sqrt{R^2+f^2}-f
\approx\frac{R^2}{2f}
$$

由于 D = 2R，因此：

$$
\boxed{
\Delta\tau_{\mathrm{required}}
\approx\frac{D^2}{8fc}
}
$$

如果保持焦距不变，所需群延迟在近轴条件下随口径的平方增加。

进一步引入空气中的数值孔径（Numerical Aperture，NA）：

$$
NA=\frac{R}{\sqrt{R^2+f^2}}
$$

可以将群延迟需求改写为：

$$
\boxed{
\Delta\tau_{\mathrm{required}}
=
\frac{D}{2c}
\frac{NA}{1+\sqrt{1-NA^2}}
}
$$

当 NA 较小时，可以进一步简化为文章开头的第一个核心公式：

$$
\boxed{
\Delta\tau_{\mathrm{required}}
\approx\frac{D\cdot NA}{4c}
}
$$

由此可以明确口径、焦距与 NA 对群延迟需求的影响。

| 放大方式 | 群延迟变化规律 |
|---|---|
| 固定焦距，增大口径 | 近轴条件下正比于 D² |
| 固定 NA，增大口径 | 正比于 D |
| 固定口径，增大焦距 | 近轴条件下反比于 f |

以固定 NA = 0.2 为例，根据精确公式计算：

| 透镜直径 | 中心与边缘光程差 | 所需群延迟差 |
|---:|---:|---:|
| 10 μm | 0.51 μm | 1.68 fs |
| 100 μm | 5.05 μm | 16.85 fs |
| 1 mm | 50.51 μm | 168.48 fs |
| 5 mm | 252.55 μm | 842.42 fs |
| 1 cm | 505.10 μm | 1684.83 fs |

<figure>
  <img src="/assets/achromatic-metalens/figure-3-aperture-and-delay.png" alt="不同 NA 下的口径与群延迟需求" width="1778" height="1097" loading="lazy" decoding="async" class="rounded-lg">
  <figcaption>【图 3：不同 NA 下的口径与群延迟需求】</figcaption>
</figure>

在 NA 保持不变的情况下，当透镜口径从 100 μm 增大至 1 cm，所需群延迟范围也随之增加 100 倍。

因此，评价消色差超表面透镜的性能时，不能仅关注口径大小，还需要同时考虑 NA 和工作带宽。

## 07. 群延迟供应：纳米结构能够提供多大的群延迟？

对于传播相位型介质超表面，纳米柱可以近似理解为一段微型光波导。

假设纳米柱高度为 h，其有效折射率为 $n_{\mathrm{eff}}$，则传播相位近似为：

$$
\phi(\omega)=
\frac{\omega}{c}n_{\mathrm{eff}}(\omega)h
$$

对角频率求导：

$$
\tau_g=
\frac{h}{c}
\left(
n_{\mathrm{eff}}+
\omega\frac{dn_{\mathrm{eff}}}{d\omega}
\right)
$$

定义有效群折射率：

$$
n_g=n_{\mathrm{eff}}+
\omega\frac{dn_{\mathrm{eff}}}{d\omega}
$$

则纳米柱的群延迟可以表示为：

$$
\tau_g=\frac{hn_g}{c}
$$

通过改变纳米柱的直径、宽度、横截面形状等参数，可以调节有效群折射率。

然而，在材料和结构高度确定的情况下，有效群折射率的调控范围是有限的。

因此，整个纳米结构库能够提供的群延迟范围近似为文章开头的第二个核心公式：

$$
\boxed{
\Delta\tau_{\mathrm{available}}
\approx\frac{h\Delta n_g}{c}
}
$$

为了实现消色差，必须满足：

$$
\Delta\tau_{\mathrm{available}}
\geq\Delta\tau_{\mathrm{required}}
$$

即：

$$
h\Delta n_g
\geq\sqrt{R^2+f^2}-f
$$

在低 NA 条件下，可得到非共振波导近似下的口径估算：

$$
\boxed{
D_{\max}\approx
\frac{4h\Delta n_g}{NA}
}
$$

这一公式直观地揭示了传播相位型消色差超表面透镜的口径限制。

假设有效群折射率调控范围 $\Delta n_g$ = 2，固定 NA = 0.2，并假设纳米柱宽度为 200 nm，则根据精确几何公式可以得到：

| 目标口径 | 所需结构高度 | 对应深宽比 |
|---:|---:|---:|
| 10 μm | 0.25 μm | 1.3:1 |
| 100 μm | 2.53 μm | 12.6:1 |
| 1 mm | 25.26 μm | 126:1 |
| 1 cm | 252.55 μm | 1263:1 |

以上参数为简化模型下的理论估算，并非实际器件的实验数据。

随着口径增大，纳米柱所需要的高度可能从微米级增加至数百微米级，而横向特征尺寸仍然需要保持在亚波长量级。

这将带来严重的高深宽比（High Aspect Ratio）加工问题，包括刻蚀困难、结构倒塌、侧壁偏差以及透射效率下降等。

更重要的是，当结构厚度不断增加时，超表面原本的超薄化优势也会逐渐减弱。

需要注意的是，群延迟范围满足要求只是消色差设计的必要条件，还需要同时满足相位、高阶色散和透射效率等条件。

## 08. 共振能否突破群延迟限制？

除了增加纳米结构高度，还可以利用 Mie 共振、导模共振或 Fabry–Pérot 共振等机制，延长光场在结构中的驻留时间，从而增强群延迟。

但是，共振增强并不能无限制地解决宽带消色差问题。

高 Q 值的共振通常可以提供较大的群延迟，却只能在较窄的频率范围内实现。

低 Q 值的共振具有较宽的工作带宽，但能够提供的峰值群延迟相对较小。

<figure>
  <img src="/assets/achromatic-metalens/figure-4-resonant-delay.png" alt="共振群延迟与工作带宽之间的关系" width="1779" height="1033" loading="lazy" decoding="async" class="rounded-lg">
  <figcaption>【图 4：共振群延迟与工作带宽之间的关系】</figcaption>
</figure>

这一现象可以通过**延迟—带宽积（Time-Delay–Bandwidth Product，TBP）**描述：

$$
\boxed{
\Delta\tau\cdot\Delta\omega\leq\kappa
}
$$

其中：

- Δτ 为所需实现的群延迟；
- Δω 为工作角频率带宽；
- κ 为与具体器件机制、材料和结构厚度有关的上界。

Presutti 和 Monticone 在 2020 年发表的理论研究中，将延迟—带宽积约束应用于消色差超表面透镜，建立了其带宽和几何参数之间的物理极限。[2]

代入透镜所需的群延迟，可以得到：

$$
\boxed{
\Delta\omega\leq
\frac{\kappa c}{\sqrt{R^2+f^2}-f}
}
$$

在低 NA 条件下，进一步得到：

$$
\boxed{
D\cdot NA\cdot\Delta\omega
\lesssim4c\kappa
}
$$

这意味着，在器件能够提供的延迟—带宽积确定的情况下，大口径、高 NA 和宽带消色差三个目标无法同时无限增大。

增加器件厚度、材料折射率对比度或结构设计自由度，可以扩大可实现的参数空间，但并不能消除延迟—带宽积约束本身。

## 09. 从实际论文验证口径与 NA 的权衡

2024 年，Nature Communications 发表了一项利用色散匹配材料层扩大群延迟范围的研究，实现了 400–700 nm 全可见光波段的消色差超表面透镜。[3]

论文报道了以下几组实验器件：

| 透镜直径（实验参数） | NA（实验参数） | 所需群延迟差（理论计算） |
|---:|---:|---:|
| 16 μm | 0.27 | 3.67 fs |
| 66 μm | 0.11 | 6.07 fs |
| 200 μm | 0.04 | 6.67 fs |
| 400 μm | 0.02 | 6.67 fs |

<figure>
  <img src="/assets/achromatic-metalens/figure-5-reported-apertures.png" alt="论文实验器件的口径、NA 与群延迟关系" width="1779" height="1087" loading="lazy" decoding="async" class="rounded-lg">
  <figcaption>【图 5：论文实验器件的口径、NA 与群延迟关系】</figcaption>
</figure>

当透镜口径从 200 μm 增加至 400 μm 时，NA 从 0.04 降低至 0.02，而所需的群延迟差几乎保持不变。

其变化规律与前面推导的低 NA 近似一致：

$$
\Delta\tau\approx\frac{D\cdot NA}{4c}
$$

当纳米结构可提供的群延迟范围基本确定，并且设计接近这一限制时：

$$
D\cdot NA\approx\mathrm{Constant}
$$

因此，降低 NA 可以缓解大口径带来的群延迟压力，但同时也会降低透镜的聚焦能力和衍射极限空间分辨率。

这组实验参数体现了消色差超表面透镜口径与数值孔径之间的权衡关系。

## 10. 大口径消色差超表面透镜的发展方向

大口径消色差超表面透镜并非无法实现，而是需要改变传统单层、超薄、局域调控型超表面的设计约束。

主要技术路线包括：

| 技术路线 | 核心原理 | 主要代价 |
|---|---|---|
| 高深宽比纳米结构 | 增大传播群延迟 | 加工难度和厚度增加 |
| 多层超表面 | 扩展延迟范围及设计自由度 | 层间对准与耦合问题 |
| 色散匹配材料层 | 提供较大尺度的群延迟补偿 | 增加材料与结构复杂度 |
| 离散波长消色差 | 仅要求有限个波长共焦 | 连续波段仍可能存在色差 |
| 折射—超表面混合系统 | 由折射元件承担主要聚焦任务 | 不再是独立的超薄透镜 |
| 计算成像与逆向设计 | 优化光学响应与图像重建 | 依赖算法及信噪比 |

这些技术路线的共同点，是增加系统的延迟调控能力，或者适当放宽连续宽带消色差的设计要求。

## 11. 总结：相位折叠的优势与局限

普通超表面透镜与宽带消色差超表面透镜之间的根本区别，在于相位调控与群延迟调控。

普通超表面透镜利用相位的周期性，将宏观光程差对应的相位压缩至 0 到 2π 的范围内。

宽带消色差超表面透镜则必须进一步补偿相位随频率变化的斜率，使不同波长在相同位置聚焦。

透镜口径越大，所需补偿的真实传播时间差越大；而超薄纳米结构所能够提供的群延迟和带宽是有限的。

超表面透镜的优势与局限实际上来源于同一种物理机制：利用相位周期性实现超薄化。

对于单色光，相位折叠能够有效地压缩相位调控所需的结构厚度。但对于连续宽带消色差设计，被相位折叠隐藏起来的光程差，又会以群延迟需求的形式重新出现。

**Phase wrapping hides the optical path difference in phase, but not in time.**

**相位折叠可以在相位上隐藏光程差，却无法在时间上消除光程差。**

这正是连续宽带消色差超表面透镜难以同时实现超薄、大口径、高 NA 和宽带工作的根本物理原因。

## References

[1] Chen, W. T., et al. A broadband achromatic metalens for focusing and imaging in the visible. *Nature Nanotechnology*, 13, 220–226 (2018).

<https://doi.org/10.1038/s41565-017-0034-6>

[2] Presutti, F., & Monticone, F. Focusing on bandwidth: achromatic metalens limits. *Optica*, 7, 624–631 (2020).

<https://doi.org/10.1364/OPTICA.389404>

[3] Achromatic metalenses for full visible spectrum with extended group delay control via dispersion-matched layers. *Nature Communications*, 15 (2024).

<https://doi.org/10.1038/s41467-024-53701-8>