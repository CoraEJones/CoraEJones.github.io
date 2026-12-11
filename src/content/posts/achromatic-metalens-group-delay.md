---
title: "为什么消色差超表面透镜很难做大？"
published: 2026-12-11
description: "从一个疑问出发：相位可以对 2π 取模，群延迟也能一起折叠吗？顺着这个问题，算一算口径变大时，透镜究竟要多补多少时间。"
tags: ["光学", "超表面透镜", "群延迟"]
category: "每日小思考"
lang: "zh_CN"
---

<link rel="stylesheet" href="/assets/achromatic-metalens/figures.css">

如果透镜边缘需要补偿的相位超过了 $2\pi$，我可以把整圈减掉。那如果我先把每个频率的相位都对 $2\pi$ 取模，再求导，能不能把群延迟也一起压小？

我最开始卡在这里。相位已经被塞进 $0$ 到 $2\pi$，看起来似乎也不会再随频率变很多。直到把取模前后的两条曲线放在一起，我才看清自己混淆了**曲线能到多高**和**它在某一点爬得多快**。这两个量的区别，正好解释了为什么按单个波长聚焦的超表面透镜容易做大一些，而连续宽带消色差要付出更多代价。

## 透镜越大，单色光需要更多相位吗？

先从最简单的情况开始。一束平面波垂直入射，在空气中聚焦到轴上、距透镜 $f$ 的一点。从透镜上半径为 $r$ 的位置出发，光比从中心出发要多走 $\sqrt{r^2+f^2}-f$。取透镜中心为参考，并采用传播因子 $e^{i\omega L/c}$，透镜要给出的相位就是

$$
\phi(r,\omega)=-\frac{\omega}{c}\bigl(\sqrt{r^2+f^2}-f\bigr).
$$

口径一大，边缘所需的相位补偿就会跨过更多个 $2\pi$。但在一个固定频率上，$e^{i(\phi+2\pi m)}=e^{i\phi}$。只要结构在设计波长能覆盖一整圈相位，就可以反复使用这一圈来拼出理想波前。相位折叠因此解除了单色设计对**未折叠相位范围**的要求。

如果希望换一个波长，焦点还在同一个位置，透镜就要在整个工作频段里都给出正确的相对相位。在中心频率 $\omega_0$ 附近，我把相位写成

$$
\phi(r,\omega)=\phi(r,\omega_0)+\tau(r)\Delta\omega+
\tfrac12\,\mathrm{GDD}(r)(\Delta\omega)^2+\cdots,
\qquad \Delta\omega=\omega-\omega_0 .
$$

第一项给出设计频率的相位，$\tau=\partial_\omega\phi|_{\omega_0}$ 是群延迟，$\mathrm{GDD}=\partial_\omega^2\phi|_{\omega_0}$ 是群延迟色散。在这个空气中、焦距固定的理想模型里，相对相位对 $\omega$ 是线性的。因此需要随位置改变的是相位和群延迟，理想的**相对** GDD 为零。设计真实纳米结构时，还得管住结构本身带来的高阶色散。[Chen 等（2018）](#参考文献)就在单层纳米鳍中联合调控了这三个量。

## 先取模再求导，会发生什么？

把焦距和径向坐标先放在一边，只看一段固定的额外光程 $L$。未折叠的相位是 $\omega L/c$，折叠后的相位可以写成

$$
\phi_{\mathrm{wrap}}(\omega)=\frac{\omega L}{c}-2\pi m(\omega),
\qquad m(\omega)\in\mathbb Z.
$$

我漏看的就是这个整数 $m$。在相邻两个跳点之间，它是常数，所以每一段的斜率仍是 $L/c$。跨到下一段时，图上的相位跳了 $2\pi$，复振幅的相位因子 $e^{i\phi}$ 仍然连续。实际算群延迟时，可以对连续展开的相位求导，或者只在一个连续分支内求局部斜率。直接拿跳点两侧的取模值作差，会把那次人为的跳跃也算进去。

<figure class="metalens-figure">
  <svg viewBox="0 0 504 334" role="img" aria-labelledby="phase-plot-title phase-plot-desc">
    <title id="phase-plot-title">相位取模前后的曲线</title>
    <desc id="phase-plot-desc">上图是一条斜直线，下图是取模后的锯齿。两图采用相同的刻度。锯齿的每段实线都与上图平行，竖虚线标出取模跳点。</desc>
    <path class="metalens-grid" d="M58 41H474 M58 89H474 M58 137H474 M58 247H474" />
    <path class="metalens-axis" d="M58 29V185H474 M58 239V295H474" />
    <path class="metalens-guide" d="M178 137V295 M298 89V295 M418 41V295" />
    <path class="metalens-curve" d="M58 185L474 18.6 M58 295L178 247 M178 295L298 247 M298 295L418 247 M418 295L474 272.6" />
    <g text-anchor="end">
      <text x="48" y="46">6π</text>
      <text x="48" y="94">4π</text>
      <text x="48" y="142">2π</text>
      <text x="48" y="190">0</text>
      <text x="48" y="252">2π</text>
      <text x="48" y="300">0</text>
    </g>
    <text class="metalens-plot-label" x="58" y="19">连续相位</text>
    <text class="metalens-plot-label" x="58" y="230">取模相位</text>
    <text x="474" y="324" text-anchor="end">角频率 ω</text>
  </svg>
  <figcaption><strong>图 1 · 取模前后，局部斜率相同。</strong> 本文示意。上下图的刻度相同，先看两条实线的倾角，再看竖虚线标出的跳点。</figcaption>
</figure>

换成一个有单位的例子就更直观了。设 A、B 是两段理想的无色散光路，B 比 A 多走 $5\,\mu\mathrm m$。在 $500\,\mathrm{nm}$ 处，这正好是十个波长，相位差是 $20\pi$，两条光路的载波相位一致。换个波长，一般就对不齐了。如果送进去的是窄带脉冲，B 的包络还会晚 $5\,\mu\mathrm m/c\approx16.68\,\mathrm{fs}$ 到达。那十圈相位可以在某个波长写成零，这段时间差仍然测得出来。

## 从 100 微米做到 1 厘米，要多补多少时间？

回到透镜。边缘出来的光在空气中走得更远，要让它和中心出来的光同时到焦点，透镜就得让**中心比边缘多等一会儿**。前面相位公式的导数为负，是因为我把中心的群延迟设成了零。真正要向结构库索取的是中心与边缘之间的正延迟差。令 $D=2R$，在空气中 $\mathrm{NA}=R/\sqrt{R^2+f^2}$，便有

$$
\begin{aligned}
\Delta\tau_{\mathrm{req}}
&=\frac{\sqrt{R^2+f^2}-f}{c}\\
&=\frac{D}{2c}\frac{\mathrm{NA}}{1+\sqrt{1-\mathrm{NA}^2}}\\
&\approx\frac{D\,\mathrm{NA}}{4c}\quad(\mathrm{NA}\ll1).
\end{aligned}
$$

固定 NA 的意思是直径放大时，焦距也同比放大，边缘光线的角度保持不变。这个条件下，延迟差和直径严格成正比。取 $\mathrm{NA}=0.20$，用上面的精确式算，$100\,\mu\mathrm m$ 需要约 $16.85\,\mathrm{fs}$，$1\,\mathrm{mm}$ 需要 $168.5\,\mathrm{fs}$，到了 $1\,\mathrm{cm}$ 就是 $1.685\,\mathrm{ps}$。跨度正好从十几飞秒走到了一皮秒以上。这个几何关系也可对照 [Presutti 和 Monticone（2020）的式 (4)–(5)](https://arxiv.org/pdf/2001.10899#page=2)。

<figure class="metalens-figure">
  <metalens-delay-plot>
    <div class="metalens-control" data-control hidden>
      <label for="metalens-na">数值孔径 NA</label>
      <input id="metalens-na" type="range" min="0.05" max="0.80" step="0.01" value="0.20">
      <output for="metalens-na" data-na aria-hidden="true">0.20</output>
    </div>
    <svg viewBox="0 0 504 267" role="img" aria-labelledby="delay-plot-title delay-plot-desc">
      <title id="delay-plot-title">口径与中心到边缘所需的群延迟差</title>
      <desc id="delay-plot-desc">双对数坐标。固定数值孔径，口径每增大十倍，所需群延迟差也增大十倍。虚线对应 NA 为 0.20 和 0.80，实线对应当前选择。</desc>
      <path class="metalens-grid" d="M67 26H478 M67 63H478 M67 100H478 M67 137H478 M67 174H478 M204 26V211 M341 26V211 M478 26V211" />
      <path class="metalens-axis" d="M67 26V211H478" />
      <path class="metalens-guide" d="M67 165.62L478 54.62 M67 139.92L478 28.92" />
      <path class="metalens-curve" data-curve d="M67 165.62L478 54.62" />
      <circle class="metalens-point" data-mm-point cx="341" cy="91.62" r="4" />
      <circle class="metalens-point" data-cm-point cx="478" cy="54.62" r="4" />
      <g text-anchor="end">
        <text x="58" y="31">10 ps</text>
        <text x="58" y="68">1 ps</text>
        <text x="58" y="105">100 fs</text>
        <text x="58" y="142">10 fs</text>
        <text x="58" y="179">1 fs</text>
        <text x="58" y="216">0.1 fs</text>
      </g>
      <g text-anchor="middle">
        <text x="67" y="235">10 μm</text>
        <text x="204" y="235">100 μm</text>
        <text x="341" y="235">1 mm</text>
        <text x="478" y="235">1 cm</text>
      </g>
      <text class="metalens-plot-label" x="67" y="16">所需群延迟差</text>
      <text x="478" y="261" text-anchor="end">透镜直径 D</text>
    </svg>
    <dl class="metalens-readings">
      <div><dt>1 mm 口径</dt><dd data-mm>168.5 fs</dd></div>
      <div><dt>1 cm 口径</dt><dd data-cm>1.685 ps</dd></div>
    </dl>
  </metalens-delay-plot>
  <figcaption><strong>图 2 · 口径与群延迟差。</strong> 用本文的精确几何式计算，横纵轴均为对数刻度。灰色虚线是 NA 为 0.20 和 0.80 的参考线，实线默认为 0.20。</figcaption>
</figure>

## 纳米结构能给出多大的延迟差？

我先用一个简单的模型估量级。把高度为 $h$ 的介质纳米柱看成一段非共振波导，它的传播相位近似为 $\omega n_{\mathrm{eff}}(\omega)h/c$。对频率求导就会得到 $hn_g/c$，其中 $n_g=n_{\mathrm{eff}}+\omega\,\partial_\omega n_{\mathrm{eff}}$。这个模型里，如果同一结构库里的有效群折射率跨度为 $\Delta n_g$，能提供的群延迟跨度约为 $h\Delta n_g/c$。

把这个跨度和低 NA 时的需求比较，得到一个口径量级 $D_{\max}\sim 4h\Delta n_g/\mathrm{NA}$。它只比较了延迟范围。结构库还得在每个位置同时给出对的相位，并在整个波段内保持合适的透射率与色散。所以我更愿意拿它来判断数量级，看看某种结构还有没有希望做大。

用共振可以让光在结构里停留得更久。代价是，高 $Q$ 的单模共振往往只在很窄的频带内提供这个延迟。延迟线模型把这种权衡写成 $\Delta\tau\,\Delta\omega\leq\kappa$，其中 $\Delta\omega$ 是角频率带宽，$\kappa$ 随器件模型而定。把几何所需的延迟差代进去，在低 NA 时有 $D\,\mathrm{NA}\,\Delta\omega\lesssim4c\kappa$。同样的器件约束下，口径、NA 和连续消色差带宽就得一起算。[Presutti 和 Monticone（2020），式 (3)、(6)–(7)](https://arxiv.org/pdf/2001.10899#page=2)

<figure class="metalens-figure">
  <dl class="metalens-budget">
    <div><dt>聚焦需要</dt><dd>延迟差 ≈ D · NA / (4c)</dd><dd>口径或 NA 增大，所需延迟差变大。</dd></div>
    <div><dt>非共振纳米柱能提供</dt><dd>延迟跨度 ≈ h · Δn<sub>g</sub> / c</dd><dd>柱高和群折射率跨度决定可用范围。</dd></div>
    <div><dt>连续宽带还要满足</dt><dd>延迟差 × 角频率带宽 ≤ κ</dd><dd>固定器件约束下，延迟越大，可用带宽越紧。</dd></div>
  </dl>
  <figcaption><strong>图 3 · 延迟从哪里来，又受什么约束。</strong> 本文示意。第一行采用低 NA 近似，第二行采用非共振波导近似，第三行采用延迟线模型。</figcaption>
</figure>

再看多层结构、折射与超表面的混合系统，或者只校正几个离散波长的方案，我会先问它改动了哪项条件。多层和混合系统可以重新分配光程补偿，离散波长设计则放宽了整个连续波段都要对齐的要求。

回到开头，我当然可以先给相位取模。只是取走一圈之后，锯齿上的那一小段线还是一样陡。把口径放大时，我最后仍然要回答同一个问题：**中心的光究竟要多等多久？**

## 参考文献

1. Chen, W. T., et al. [A broadband achromatic metalens for focusing and imaging in the visible](https://doi.org/10.1038/s41565-017-0034-6). *Nature Nanotechnology* 13, 220–226 (2018)。单层透射实验覆盖 470–670 nm，展示了相位、群延迟和群延迟色散的联合调控。
2. Presutti, F. & Monticone, F. [Focusing on bandwidth: achromatic metalens limits](https://doi.org/10.1364/OPTICA.389404). *Optica* 7, 624–631 (2020)。[开放预印本](https://arxiv.org/abs/2001.10899)第 2–3 页把中心到边缘的延迟差代入延迟—带宽积，比较了不同结构模型对应的界限。

<script type="module" src="/assets/achromatic-metalens/figures.js"></script>
