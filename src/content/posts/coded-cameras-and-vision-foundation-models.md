---
title: "我们费尽心思设计的编码相机，真的打败普通相机加视觉大模型了吗？"
published: 2026-12-19
description: "我们精心设计的光学系统，究竟提供了哪些视觉模型凭借已有知识仍然无法推断的信息？"
category: "每日小思考"
tags: ["计算成像", "单目深度估计", "视觉基础模型"]
lang: "zh_CN"
---

**从 Fisher Information 到 End-to-End Optimization，再到视觉基础模型时代的光学设计反思**

*From Fisher Information to End-to-End Optimization: Rethinking Optical Design in the Era of Vision Foundation Models*

---

Today, in computational imaging, we spend enormous effort designing optical systems for single-shot monocular depth estimation.

在今天的计算成像领域，我们投入了大量的精力，为单次曝光的单目三维成像设计光学系统。

We engineer sophisticated point spread functions. We optimize phase masks. We maximize Fisher information and minimize the Cramér–Rao lower bound. We try to make our cameras as sensitive to depth variations as possible.

我们设计复杂的点扩散函数（PSF），优化相位掩模，最大化 Fisher 信息量，最小化克拉美–罗下界（CRLB），试图让我们的相机对深度变化尽可能地敏感。

Meanwhile, in computer vision, foundation models can already estimate remarkably detailed depth maps from a single ordinary RGB image.

与此同时，在计算机视觉领域，视觉基础模型已经能够从一张普通的 RGB 图像中，预测出细节令人惊叹的深度图。

No specially designed phase masks. No additional optical encoding. Just a conventional camera and a powerful learned prior.

没有经过特殊设计的相位掩模，没有额外的光学编码。仅仅依靠一台普通的相机，以及一个通过海量数据学习得到的强大视觉先验。

So here is my question.

于是，作为一个从事光学研究的人，我开始思考一个问题。

**After all this effort in optical design, can we actually outperform a vision foundation model using an ordinary RGB image?**

**我们在光学设计上付出了如此多的努力，最终真的能够超越一台普通相机加上一个视觉基础模型吗？**

And perhaps more importantly,

**What information does our carefully engineered optical system provide that the model cannot already infer?**

或许更加重要的是，

**我们精心设计的光学系统，究竟提供了哪些视觉模型凭借已有知识仍然无法推断的信息？**

---

## 01　Challenge

### 光学深度编码还有多少必要性？

做单目三维编码成像的时候，我一直在思考一个问题，究竟什么样的光学编码，才是一个好的深度编码？

过去，我习惯于从光学系统本身寻找答案。

一个随深度变化更加显著的点扩散函数，一个具有更高 Fisher 信息量的相位掩模，或者一个能够在更大工作距离范围内提供更高深度分辨率的光学结构，似乎都意味着一个更加优秀的三维成像系统。

后来，随着端到端计算成像的发展，我们开始将光学系统与后端重建算法作为一个整体进行优化，让最终的深度重建误差参与光学结构的设计。

然而，当我开始关注近年来计算机视觉领域中视觉基础模型的发展，尤其是大规模数据与模型 Scaling 给单目深度估计带来的变化时，我逐渐意识到，我们可能还需要重新审视一个更加基础的问题。

**当计算机已经能够在相当程度上理解这个世界时，我们究竟还需要相机去测量什么？**

### 1.1 单目三维估计的两条发展路径

回顾过去二十年单目深度估计的发展历程，可以发现，围绕如何从单幅二维观测中恢复三维世界这一问题，计算机视觉与计算成像领域长期以来存在着两条并行发展的技术路线。

**一条路线试图让算法更加理解世界。**

从早期基于纹理、透视关系与几何结构的深度估计，到多尺度卷积神经网络，再到近年来以 Depth Anything、Depth Pro 为代表的视觉基础模型，研究者不断通过增加数据规模、提升模型容量以及改进学习策略，使视觉模型能够从一幅普通的 RGB 图像中推断出越来越丰富的三维空间关系。

在这一研究框架下，相机通常被视为一个给定的观测系统。

研究的核心在于，能够从已有的图像中提取多少信息，又能够通过学习真实世界的统计规律，推断出多少无法被直接观测到的空间关系。

甚至可以说，这条技术路线的发展目标之一，就是尽可能降低算法对于特定成像硬件的依赖，使模型能够泛化到不同相机、不同场景以及不同成像条件下所获得的图像。

**另一条路线则试图改变我们观测世界的方式。**

传统相机的光学设计通常追求高分辨率、高保真度以及清晰的二维成像。

然而，对于三维感知任务而言，一幅足够清晰的图像，未必是一幅保留了足够丰富深度信息的图像。

例如，在理想针孔成像模型下，

$$
u=f\frac{X}{Z},\qquad v=f\frac{Y}{Z}
$$

当物体的尺寸与距离按照相同的比例缩放时，其二维投影可以保持完全不变。

这种由投影几何所带来的尺度歧义，使得仅仅依靠单幅图像通常无法唯一确定真实世界的绝对尺度。

因此，计算成像领域的研究者开始尝试通过编码孔径、相位调制、色差以及工程化的点扩散函数，主动改变光线在传感器上的空间分布，使物体的深度能够以某种可辨识的形式参与图像的形成。

| 时间 | 代表性工作 | 核心思想 |
|---|---|---|
| 2005 | Saxena et al., *Learning Depth from Single Monocular Images* | 从自然图像统计规律中学习深度先验 |
| 2006 | Greengard et al., *Depth from Diffracted Rotation* | 通过旋转 PSF 提高轴向 Fisher 信息量 |
| 2007 | Levin et al., *Image and Depth from a Conventional Camera with a Coded Aperture* | 利用编码孔径和自然图像先验恢复深度 |
| 2014 | Eigen et al., *Depth Map Prediction from a Single Image* | 利用多尺度深度网络学习场景结构 |
| 2019 | Wu et al., *PhaseCam3D* | 联合优化相位掩模与深度重建网络 |
| 2019 | Chang & Wetzstein, *Deep Optics* | 将光学参数纳入深度估计任务的联合优化 |
| 2024 | Yang et al., *Depth Anything V2* | 通过大规模数据、教师模型与知识蒸馏提升泛化能力 |
| 2024 | Apple, *Depth Pro* | 从普通单幅图像中预测具有绝对尺度的深度 |

（资料来源：NeurIPS、Optics Letters、SIGGRAPH、ICCP、ICCV、Apple Machine Learning Research 等原始论文。）[papers.nips.cc](https://papers.nips.cc/paper_files/paper/2005/hash/17d8da815fa21c57af9829fb0a869602-Abstract.html?utm_source=chatgpt.com)

如果说计算机视觉关注的是，

> **How can we better understand the 3D world from an image?**
>
> 如何从一幅图像中更好地理解三维世界？

那么计算成像进一步提出的问题则是，

> **What image should we capture to better understand the 3D world?**
>
> 为了更好地理解三维世界，我们究竟应该获得一幅什么样的图像？

这两条技术路线一直在并行发展。

而近年来视觉基础模型所展现出的强大能力，也让我开始重新思考计算成像中一个非常基本的问题。

### 1.2 我们究竟应该与谁比较？

过去，在开展单目三维编码成像研究时，我们通常会设计这样一组对照实验。

- 普通圆形孔径与设计得到的编码孔径。
- 传统 PSF 与经过优化的 PSF。
- 基于物理模型设计的相位掩模与端到端学习得到的相位掩模。
- 使用相同的重建网络，比较不同光学编码下的深度预测误差。

这样的实验当然具有非常重要的意义，它能够帮助我们分析光学设计本身所带来的性能提升。

但今天，如果我们的最终目标是构建一个具有实际应用价值的单目三维感知系统，那么我认为还需要面对一个更强的 Baseline。

**Conventional Camera + Vision Foundation Model.**

一台普通相机，加上一个经过大规模数据预训练的视觉基础模型。

在相同的物理资源约束与合理的算法适配条件下，我们所设计的编码相机，究竟能够带来多大的性能提升？

这种提升体现在哪里？

是更加准确的绝对尺度，更好的跨场景泛化能力，更可靠的深度边界，还是对于视觉模型难以判断的特殊场景具有更高的测量精度？

当然，一幅视觉上非常精细的深度图，并不意味着其具有同等水平的绝对测距精度。相对深度、度量深度以及物理测量的不确定性，仍然需要分别评价。

但恰恰因为如此，我认为我们更有必要弄清楚，在今天的视觉模型能力之下，光学编码所提供的独特价值究竟是什么。

为了回答这个问题，我重新审视了单目三维编码成像领域中两套具有代表性的研究范式。

---

## 02　Reflection

### Fisher 信息量究竟衡量了什么，又遗漏了什么？

在过去相当长的一段时间里，如何评价一个光学编码的优劣，通常需要借助具有明确物理意义的数学指标。

其中一个非常具有代表性的指标，就是 **Fisher Information（FI，费舍尔信息量）**。

### 2.1 从 Fisher Information 说起

假设一个孤立点源位于深度 $z$，光学系统的设计参数为 $\phi$，传感器获得的观测为

$$
Y_\phi=Ah_{\phi,z}+N
$$

其中，$A$ 为点源的总信号量，$h_{\phi,z}$ 为归一化的深度相关点扩散函数，$N$ 为噪声。

Fisher 信息量的定义为

$$
\mathcal I_\phi(z)=
\mathbb E_{Y|z}
\left[
\left(
\frac{\partial\log p(Y|z,\phi)}
{\partial z}
\right)^2
\right]
$$

在加性独立白高斯噪声的假设下，可以进一步写成

$$
\boxed{
\mathcal I_\phi(z)
=
\frac{A^2}{\sigma^2}
\left\|
\frac{\partial h_{\phi,z}}{\partial z}
\right\|_2^2
}
$$

根据 **Cramér–Rao Lower Bound（CRLB）**，在满足相应正则性条件时，无偏估计器的方差具有理论下界。

$$
\operatorname{Var}(\hat z)
\geq
\frac{1}{\mathcal I_\phi(z)}
$$

这个数学表达式赋予了光学设计一个非常清晰的物理目标。

**当物体沿轴向移动一个微小距离时，由此引起的传感器观测变化，相对于系统自身的噪声，究竟有多显著？**

因此，我们可以通过优化光学参数，使 PSF 对深度变化更加敏感，进而降低潜在的深度估计方差下界。

这套设计思想非常优雅。

在尚未确定后端重建算法之前，我们就能够从光学响应和噪声统计出发，对一个成像系统潜在的深度测量能力进行定量评价。

这也是 Fisher 信息量在三维点源定位、超分辨显微成像以及工程化 PSF 设计中取得广泛应用的原因。

（Greengard et al., *Optics Letters*, 2006；Shechtman et al., *Physical Review Letters*, 2014）[webee.technion.ac.il](https://webee.technion.ac.il/~yoav/publications/Depthrotate.pdf?utm_source=chatgpt.com#page=1)

然而，当我们尝试将这套理论从孤立点源扩展到复杂的自然场景时，一些问题开始逐渐显现。

### 2.2 局部灵敏度与全局可辨识性

首先，Fisher 信息量具有一个非常重要的限定词。

**Local，局部。**

考虑一个非常简单的深度编码模型。

$$
\boldsymbol\mu(z)=
\begin{bmatrix}
\cos(kz)\\
\sin(kz)
\end{bmatrix}
$$

在独立等方差高斯噪声下，其 Fisher 信息量为

$$
\mathcal I(z)
=
\frac{k^2}{\sigma^2}
$$

随着编码频率 $k$ 的增加，Fisher 信息量可以不断提高。

但与此同时，

$$
\boldsymbol\mu(z)
=
\boldsymbol\mu\left(z+\frac{2\pi}{k}\right)
$$

系统的无歧义深度范围却在不断缩小。

这里出现了一个非常有意思的现象。

**一个具有极高 Fisher 信息量的光学编码系统，完全可能无法唯一确定物体的深度。**

从几何上理解，随着深度变化，PSF 在高维观测空间中描绘出一条轨迹。

Fisher 信息量关注这条轨迹在当前位置的运动速度，而全局可辨识性还需要考虑这条轨迹是否存在自交、重叠或者彼此过于接近的区段。

一条轨迹可以运动得非常快，同时反复经过相同的位置。

### 2.3 PSF 所携带的信息，与真实场景所携带的信息

接下来是我认为更加值得关注的一个问题。

在进行光学编码优化时，我们经常直接计算

$$
\mathcal I_{\mathrm{PSF}}(z)
\propto
\left\|
\frac{\partial h_z}{\partial z}
\right\|_2^2
$$

但真实世界很少由孤立点源构成。

当我们将场景外观 $X$ 引入成像模型，在一个局部等深、空间平移不变的区域内，成像过程可以表示为

$$
Y_\phi=h_{\phi,z}*X+N
$$

即使暂时假设场景外观完全已知，其深度 Fisher 信息量也已经变成了

$$
\boxed{
\mathcal I_\phi(z|X)
=
\frac{1}{\sigma^2}
\left\|
\frac{\partial h_{\phi,z}}{\partial z}*X
\right\|_2^2
}
$$

利用 Parseval 定理，在频域中可以进一步写成

$$
\mathcal I_\phi(z|X)
\propto
\int
\underbrace{|X(\mathbf f)|^2}_{\text{场景频谱}}
\underbrace{
\left|
\frac{\partial H_{\phi,z}(\mathbf f)}
{\partial z}
\right|^2
}_{\text{光学编码灵敏度}}
\,d\mathbf f
$$

这个表达式非常值得关注。

**实际能够被观测到的深度信息，取决于光学编码的频率响应与场景频谱之间的匹配关系。**

哪怕我们设计出了一个在高频区域具有极强深度灵敏度的光学系统，如果实际场景中恰好缺乏这些频率成分，那么这种灵敏度能够产生的价值也非常有限。

举一个极端的例子。

假设我们面对的是一面无限延伸、亮度均匀的白墙。

$$
X(u,v)=C
$$

对于任意满足能量归一化的 PSF，

$$
\iint h_z(u,v)\,du\,dv=1
$$

都有

$$
h_z*X=C
$$

因此，

$$
\frac{\partial(h_z*X)}{\partial z}=0
$$

进而得到

$$
\boxed{\mathcal I(z|X)=0}
$$

无论我们设计的 PSF 随深度发生多么剧烈的旋转、分裂或者形变，在这个理想场景内部，依然无法通过局部模糊变化获得深度信息。

一个更加直观的例子来自 **PS²F** 这篇工作。

![双螺旋PSF在线状结构成像中的深度歧义](https://cdn.ncbi.nlm.nih.gov/pmc/blobs/32ec/12301077/797e353e307c/nihms-2095075-f0008.jpg)

*图 1｜双螺旋 PSF 在线状结构成像中产生的深度歧义。原图来自 Ghanekar et al., PS²F: Polarized Spiral Point Spread Function for Single-Shot 3D Sensing，Fig. 2，作者版第 3 页。[原论文](https://imagesci.ece.cmu.edu/files/paper/2022/PS2F_TPAMI22.pdf#page=3)。* [imagesci.ece.cmu.edu](https://imagesci.ece.cmu.edu/files/paper/2022/PS2F_TPAMI22.pdf?utm_source=chatgpt.com#page=1)

注意图中右侧的两个 PSF。

它们具有不同的旋转角度，分别对应两个不同的深度。如果观察孤立点源，我们可以非常容易地区分它们。

然而，当它们分别与相同的均匀竖直线进行卷积时，却可以产生完全相同的观测结果。

光学系统没有发生变化，噪声水平也没有发生变化。

仅仅是被观测对象发生了变化，原本能够被区分的两个深度就产生了歧义。

更进一步，在真实成像过程中，场景外观 $X$ 本身也是未知的。由深度变化引起的观测差异，还可能与纹理、反射率、颜色以及照明变化发生混淆。

当然，我们可以构建更加完整的 Fisher 信息矩阵，引入干扰参数、自然图像统计模型以及贝叶斯先验。

但随着场景复杂度的增加，完整描述这些统计关系的难度也会迅速提升。

这就自然地引出了另一套研究范式。

---

### 2.4 End-to-End Optimization 开始将世界的先验引入光学设计

既然真实场景本身就参与了深度信息的编码与传递，那么为什么不让真实场景也参与光学系统的设计？

随着可微光学模型和深度学习的发展，这一想法逐渐成为现实。

在端到端计算成像框架下，光学系统被表示为一个可微的物理编码器，神经网络则承担后端解码器的角色。

$$
Y_\phi=\mathcal H_\phi(X,Z)+N
$$

$$
\hat Z=f_\theta(Y_\phi)
$$

此时，我们可以直接利用最终的深度预测误差，同时优化光学参数 $\phi$ 与神经网络参数 $\theta$。

$$
\boxed{
\min_{\phi,\theta}
\mathbb E_{\substack{(X,Z)\sim p_{\mathrm{world}}\\N}}
\left[
\mathcal L
\big(
f_\theta(Y_\phi),Z
\big)
\right]
}
$$

我认为，端到端优化对于计算成像而言，最重要的进步之一，就是**将真实世界的统计先验与后端算法的实际能力共同引入了光学设计过程。**

我们不再需要预先完整地描述自然图像的频谱分布、纹理特征以及物体之间复杂的空间关系。这些统计规律可以通过训练样本，以隐式的方式参与光学参数的优化。

2019 年的 **PhaseCam3D** 就提供了一个非常有意思的实验。

作者在相同的 U-Net 重建网络下，比较了基于 Fisher 信息量设计的相位掩模与端到端学习得到的相位掩模。

| 光学初始化方式 | 是否联合优化光学 | 损失函数 | RMS 误差 ↓ |
|---|---|---|---:|
| 普通开放孔径 | 否 | RMS | 2.69 |
| 随机初始化 | 是 | RMS | 1.07 |
| Fisher Mask | 否 | RMS | 0.97 |
| 随机初始化 | 是 | RMS + CRLB | 0.88 |
| Fisher Mask | 是 | RMS | **0.74** |
| Fisher Mask | 是 | RMS + CRLB | 0.85 |
| Fisher Mask | 是 | RMS + Gradient | **0.56** |

*数据来源：Wu et al., PhaseCam3D, ICCP 2019，Table I，论文第 6 页。误差为仿真实验中的归一化离焦参数域 RMS。* [imagesci.ece.cmu.edu](https://imagesci.ece.cmu.edu/files/paper/2019/PhaseCam_ICCP19.pdf?utm_source=chatgpt.com#page=1)

这里有几个非常值得思考的现象。

首先，随机初始化的端到端优化，甚至没有达到固定 Fisher Mask 的性能。

其次，当我们以 Fisher Mask 作为初始条件，再进行端到端联合优化时，误差由 0.97 降低至 0.74。

而当我们在这个过程中持续施加额外的 CRLB 损失约束时，误差反而上升到了 0.85。

这组实验说明，在作者所采用的实验条件下，基于物理模型的设计能够为高度非凸的联合优化提供非常有价值的起点，而当场景统计特征与最终重建任务参与优化之后，原本基于点源定位精度设计的光学结构仍然存在进一步改善的空间。

从这个角度来看，端到端优化确实向前迈出了非常重要的一步。

但当我重新审视它的数学表达式时，我越来越关注其中一个过去很容易被忽略的部分。

$$
\boxed{p_{\mathrm{world}}(X,Z)}
$$

**我们究竟是基于一个什么样的世界，在设计我们的光学系统？**

---

### 2.5 理想的端到端优化，与现实中的端到端优化

如果我们能够获得真实世界中场景外观与三维结构的完整联合概率分布，拥有足够强大的神经网络、准确的物理模型以及理想的优化过程，那么端到端优化本身已经提供了一个相当完整的数学框架。

以均方误差为例。

对于任意一个给定的光学系统 $\phi$，根据贝叶斯估计理论，最优估计器为条件期望。

$$
f_\phi^*(Y_\phi)
=
\mathbb E[Z|Y_\phi]
$$

因此，在理想条件下，光学设计目标可以进一步写为

$$
\boxed{
\phi^*
=
\arg\min_\phi
\mathbb E_{Y_\phi}
\left[
\operatorname{tr}
\big(
\operatorname{Cov}(Z|Y_\phi)
\big)
\right]
}
$$

这个表达式具有非常直观的统计学意义。

**我们希望找到一种光学观测，使得获得这幅图像之后，对于真实三维世界所剩余的平均不确定性尽可能小。**

这也是为什么我认为，端到端优化本身已经在一定程度上将物理测量、场景先验与最终估计误差统一到了一个决策理论框架之中。（理论依据：MIT, *Signals, Systems and Inference*, Chapter 8）[ocw.mit.edu](https://ocw.mit.edu/courses/6-011-introduction-to-communication-control-and-signal-processing-spring-2010/MIT6_011S10_chap08.pdf?utm_source=chatgpt.com#page=12)

然而，在实际研究中，我们无法直接获得完整的 $p_{\mathrm{world}}(X,Z)$。

我们所能够获得的，通常只是一个有限的训练数据集。

$$
\mathcal D=\{(X_i,Z_i)\}_{i=1}^{n}
$$

因此，实际求解的优化问题变成了

$$
\min_{\phi,\theta}
\frac{1}{n}
\sum_{i=1}^{n}
\mathbb E_N
\left[
\mathcal L
\big(
f_\theta(\mathcal H_\phi(X_i,Z_i)+N),Z_i
\big)
\right]
$$

这两个公式在形式上非常接近，但它们所代表的世界可能存在巨大的差异。

$$
p_{\mathrm{train}}(X,Z)
\neq
p_{\mathrm{world}}(X,Z)
$$

与此同时，后端解码器也被限制在某一种特定的网络架构及其能够表达的函数空间之中。

于是，最终优化得到的光学系统实际上依赖于多个因素。

$$
\boxed{
\phi^*
=
\phi^*
\big(
p_{\mathrm{train}},
\mathcal F,
\mathcal L,
\mathcal H
\big)
}
$$

- $p_{\mathrm{train}}$ 决定了光学系统在训练中所接触到的世界。
- $\mathcal F$ 决定了后端算法能够理解和利用哪些观测信息。
- $\mathcal L$ 决定了哪些重建误差受到更多关注。
- $\mathcal H$ 决定了优化过程中所遵循的成像物理规律。

过去，在研究可微光学的时候，我可能会将更多的精力放在最后一项。

但是现在，我越来越关注前面两项。

**训练数据所代表的世界，以及视觉模型所拥有的理解这个世界的能力。**

而这两个因素，恰好也是近年来计算机视觉领域发生最剧烈变化的地方。

---

### 2.6 当计算机视觉开始 Scaling，计算成像在做什么？

近年来，计算机视觉领域对于单目深度估计的理解发生了非常显著的变化。

从早期依赖特定数据集训练的模型，到 MiDaS 尝试混合多个不同来源的数据集进行跨域学习，再到 Depth Anything 系列通过大规模视觉预训练、无标签数据以及知识蒸馏提升泛化能力，研究者开始系统性地探索数据规模与模型容量对于三维感知能力的影响。

与此同时，我重新查阅了近年来一些具有代表性的端到端光学设计工作，发现两个领域在训练数据规模与后端模型的使用上，已经表现出相当明显的差异。

| 代表性工作 | 训练数据规模 | 使用的视觉模型 |
|---|---|---|
| **PhaseCam3D，2019** | 5,077 个合成图像块 | U-Net |
| **Deep Optics，2019** | KITTI 实验中使用 5,500 张训练图像 | U-Net |
| **Depth from Defocus with Learned Optics，2021** | 18,000 对合成 RGB-D 训练图像 | CNN 重建网络 |
| **TiDy-PSFs，2023** | 5,077 个合成图像块 | 预训练 MiDaS Small |
| **CADS，2024** | 约 16,000 个合成训练场景 | 双像素编码重建网络 |
| **Mel et al.，2024** | 50,000 个 NYU Depth V2 训练样本 | 卷积深度网络 |
| **Depth Anything，2024** | 150 万张有标签图像＋6,200 万张无标签图像 | DINOv2 预训练模型 |
| **Depth Anything V2，2024** | 59.5 万张合成图像＋6,200 万张真实图像 | DINOv2-G 教师模型与多尺度学生模型 |

*数据来源：各论文的训练数据与 Implementation Details。光学研究主要统计直接参与光学联合优化的样本，视觉基础模型统计深度训练阶段的数据。部分工作使用了额外的预训练知识。* [imagesci.ece.cmu.edu](https://imagesci.ece.cmu.edu/files/paper/2019/PhaseCam_ICCP19.pdf?utm_source=chatgpt.com#page=1)

图像块、视频帧、独立场景与完整图像并不完全等价，两个领域所面临的数据获取成本与物理仿真成本也存在很大差异。

但即便考虑到这些因素，在上述代表性研究中，直接参与光学设计的训练样本数量与视觉基础模型所使用的图像数量之间，仍然存在约 **3 至 4 个数量级**的差距。

这其中真正值得关注的，是数据规模背后所代表的场景多样性。

一个只接触过有限室内场景或者特定合成数据的视觉模型，对于真实世界中物体尺度、形状、空间布局以及语义关系的理解，与一个经过海量自然图像预训练的视觉模型，很可能存在显著差异。

这种差异可能进一步影响我们对于哪些信息值得被光学系统保留、哪些信息值得被主动编码的判断。

当然，对于特定工作距离、特定应用场景的专用光学系统，针对目标分布进行优化完全合理。

但当我们希望设计一套能够泛化到复杂自然场景的三维成像系统时，我认为这个问题就值得被更加认真地对待。

**我们是否正在利用一个相对有限的世界分布，为一个希望能够观测整个真实世界的光学系统进行设计？**

### 2.7 当训练数据的 Bias 被加工成了一片镜片

在传统计算机视觉研究中，模型对于训练数据的过拟合通常发生在神经网络参数空间之中。

当我们发现模型无法适应新的场景时，还可以通过增加数据、重新训练或者微调参数来改善它的表现。

然而，在端到端计算成像中，梯度同时流向了两个不同的参数空间。

$$
\nabla_\theta\mathcal L
\qquad
\nabla_\phi\mathcal L
$$

一个更新数字世界中的网络权重，另一个更新物理世界中的光学结构。

当训练数据中存在某些特定的统计偏好时，这些偏好就有可能沿着反向传播的过程，同时进入神经网络与光学系统。

例如，训练数据中的深度分布、空间频率分布、物体类别、纹理丰富程度以及场景尺度，都可能影响最终优化得到的光学结构。

对于神经网络而言，我们仍然可以通过软件升级改变它的行为。

然而，对于一个已经加工完成的固定相位板、衍射光学元件或者超表面而言，训练过程中所形成的某些设计偏好，已经成为了物理结构的一部分。

后端算法可以尝试适应这种结构，却无法仅凭同一次观测重新获得那些在成像过程中已经被不可逆地丢失的信息。

这也是端到端计算成像让我感到格外值得谨慎的地方。

> **我们可能在尚未充分理解真实世界统计分布的时候，就已经将这种有限的理解加工成了一片镜片。**

---

### 2.8 我们是否正在为一个能力有限的解码器设计光学系统？

除了训练数据的规模之外，我认为另一个同样重要，却容易被忽略的问题，是参与光学优化的视觉模型本身。

在很多端到端计算成像的研究中，U-Net 几乎成为了一种默认的重建网络。

它具有成熟的编码器与解码器结构，能够有效地融合不同尺度的特征，同时也便于与计算成本较高的可微光学模型进行联合优化。

过去，我更多地将神经网络理解为一个具有足够表达能力的非线性函数拟合器。

只要我们能够构建一个可微的光学模型，就可以通过反向传播，让网络逐渐学习如何从编码图像中恢复深度。

但现在回过头来看，当我们选择某一种特定的神经网络作为解码器时，实际上就已经对这个世界应该如何被理解，作出了一系列先验假设。

而这些假设，最终也会参与光学系统的设计。

#### 从 U-Net 的归纳偏置说起

以最常见的卷积神经网络（CNN）为例。

卷积操作本身就引入了非常强的关于图像空间结构的**归纳偏置（Inductive Bias）**。

对于一个普通的 $3\times3$ 卷积层，其计算过程可以简化表示为

$$
y_i=\sum_{j\in\mathcal N(i)}W_{j-i}x_j
$$

这个看似简单的数学操作，实际上已经包含了我们对于自然图像的几种理解。

**① 局部性（Locality）**

空间上相邻的像素通常具有更强的统计相关性，因此值得优先建立局部特征之间的联系。

一个 $3\times3$ 的卷积核在当前层直接处理周围九个空间位置的信息，距离较远的像素需要通过后续网络层逐渐建立联系。

**② 平移等变性（Translation Equivariance）**

同一种空间结构，无论出现在图像中的哪个位置，都可以使用相同的特征提取器进行识别。

在忽略边界效应、采用单位步长等条件下，卷积算子满足

$$
\mathcal C(T_\Delta X)
=
T_\Delta\mathcal C(X)
$$

当输入图像发生平移时，相应的特征响应也随之平移。

**③ 层次化特征（Hierarchical Features）**

通过堆叠卷积层以及下采样操作，网络逐渐扩大感受野，从局部边缘、纹理发展到更加复杂的几何结构与高层语义特征。

U-Net 又通过编码器与解码器之间的跳跃连接，将高分辨率的局部细节与低分辨率的上下文信息进行融合。（Ronneberger et al., MICCAI 2015）[lmbweb.informatik.uni-freiburg.de](https://lmbweb.informatik.uni-freiburg.de/Publications/2015/RFB15a/?utm_source=chatgpt.com)

这也解释了为什么 U-Net 在计算成像领域如此有效。

对于许多基于 PSF 的光学编码而言，深度信息恰好表现为图像局部空间结构的变化。

例如：

- 物体边缘的模糊程度。
- 局部纹理的频率衰减。
- 不同颜色通道之间的空间偏移。
- 深度发生跳变的位置。
- 编码光斑随深度产生的旋转、拉伸与形变。
- 邻域像素之间的连续性。

这些信息与卷积网络所擅长提取的局部空间特征之间，具有非常自然的对应关系。

### 2.9 从 CNN 到 Vision Transformer

后来，当我开始进一步理解 Vision Transformer 的工作原理时，我发现，CNN 与 Transformer 之间的区别，也可以从它们如何定义空间位置之间的关系来理解。

对于卷积操作，

$$
y_i=\sum_{j\in\mathcal N(i)}W_{j-i}x_j
$$

信息能够从哪些位置直接传递到当前位置，在网络结构确定的时候就已经受到了约束。

而对于标准的全局自注意力机制，

$$
\operatorname{Attention}(Q,K,V)
=
\operatorname{Softmax}
\left(
\frac{QK^\top}{\sqrt{d_k}}
\right)V
$$

对于其中一个图像 Token，

$$
y_i=\sum_{j=1}^{N}\alpha_{ij}v_j
$$

其中，

$$
\alpha_{ij}
=
\frac{
\exp(q_i^\top k_j/\sqrt{d_k})
}{
\sum_{m=1}^{N}
\exp(q_i^\top k_m/\sqrt{d_k})
}
$$

这里最有意思的地方在于，两个空间位置之间的关联程度，可以根据当前输入图像的内容动态决定。

即使两个区域在图像空间中相距很远，也可以在同一层中直接交换信息。

| 特征 | 传统 CNN / U-Net | 标准全局注意力 ViT |
|---|---|---|
| 单层直接交互范围 | 局部邻域 | 全部图像 Token |
| 空间连接关系 | 由卷积核结构预先确定 | 允许全局交互 |
| 特征聚合权重 | 训练后共享的卷积核权重 | 随输入内容动态变化 |
| 远距离信息交互 | 多层传播与多尺度融合 | 单层即可建立直接关联 |
| 图像空间归纳偏置 | 较强 | 相对较弱 |
| 局部结构建模 | 网络结构直接赋予 | 可以通过数据学习获得 |

（来源：Dosovitskiy et al., ICLR 2021；Raghu et al., NeurIPS 2021）[openreview.net](https://openreview.net/pdf/a4aa24aed16fcb6f23d1067f1a5ecf47d7115f63.pdf?utm_source=chatgpt.com#page=4)

从一个非常直观的角度来看，我们甚至可以将卷积理解为一种提前对空间交互范围施加强约束的信息聚合方式。

假设将图像中所有位置之间潜在的关联写成一个矩阵，

$$
\mathbf Y=\mathbf A\mathbf X
$$

那么，对于一个局部卷积层而言，可以将其空间连接关系抽象为

$$
A_{ij}=
\begin{cases}
w_{j-i},&j\in\mathcal N(i)\\
0,&j\notin\mathcal N(i)
\end{cases}
$$

而对于全局自注意力机制而言，

$$
A_{ij}(X)=
\operatorname{Softmax}_j
\left(
\frac{q_i^\top k_j}{\sqrt{d_k}}
\right)
$$

从信息传递的角度理解，卷积有点像我们提前将大量远距离位置之间的直接连接固定为零，同时对不同空间位置施加了权重共享的约束。

严格来说，U-Net 并不等价于冻结了部分参数的 ViT。这只是一个关于空间交互方式的数学类比。

卷积网络同样能够通过多层堆叠以及下采样获得全局感受野。不过，即使理论感受野已经覆盖整幅图像，不同位置对于最终输出的实际贡献也可能存在显著差异。

早在 2016 年，Luo 等人就提出了**有效感受野（Effective Receptive Field）**的概念，指出在其所研究的深层卷积网络中，有效感受野往往只占理论感受野的一部分，且贡献集中于中心区域。[papers.nips.cc](https://papers.nips.cc/paper_files/paper/2016/hash/c8067ad1937f728f51288b3eb986afaa-Abstract.html?utm_source=chatgpt.com)

这也让我联想到早期点云学习中的一些问题。

当研究对象从规则排列的二维图像变成无序的三维点集时，传统二维卷积所依赖的规则邻域结构就不再天然存在。PointNet 通过对称聚合函数处理点云的排列不变性，后续点云网络又进一步探索了局部邻域以及不同空间变换下的几何性质。

同样，标准 ViT 减弱了传统卷积网络中的局部性与平移等变性约束，后续的 Swin Transformer 又通过局部窗口与移动窗口机制，重新引入了局部结构与层次化表示。[openaccess.thecvf.com](https://openaccess.thecvf.com/content_cvpr_2017/papers/Qi_PointNet_Deep_Learning_CVPR_2017_paper.pdf?utm_source=chatgpt.com#page=4)

这些研究让我意识到，神经网络架构的发展，在某种程度上也是一个不断重新思考哪些知识应该由人提前赋予、哪些知识应该交给数据学习的过程。

**归纳偏置本身，也是我们对于世界的一种认识。**

而当一个具有特定归纳偏置的神经网络开始参与光学设计时，这种对于世界的认识，就有可能进一步影响我们选择如何观测世界。

---

### 2.10 光学系统究竟在接受谁的指导？

重新回到端到端计算成像的数学表达式。

$$
Y_\phi=\mathcal H_\phi(X,Z)+N
$$

$$
\hat Z=f_\theta(Y_\phi)
$$

根据链式法则，光学结构的更新来自最终任务损失对于光学参数的梯度。

$$
\boxed{
\frac{\partial\mathcal L}{\partial\phi}
=
\underbrace{
\frac{\partial\mathcal L}{\partial\hat Z}
}_{\text{任务误差}}
\underbrace{
\frac{\partial\hat Z}{\partial Y_\phi}
}_{\text{视觉模型的响应}}
\underbrace{
\frac{\partial Y_\phi}{\partial\phi}
}_{\text{光学系统的响应}}
}
$$

过去，在研究可微光学的时候，我可能会更加关注最后一项。

如何准确地描述光的传播，如何对衍射光学元件求导，如何让梯度能够稳定地穿过整个物理成像过程。

但现在，我越来越关注中间这一项。

$$
\boxed{
\frac{\partial\hat Z}{\partial Y_\phi}
}
$$

它描述了对于一个给定的视觉模型，传感器观测中的变化究竟能够在多大程度上影响最终的深度预测。

这个雅可比矩阵直接受到网络架构、模型参数、预训练知识以及当前输入场景的影响。

如果某一种光学编码能够产生非常丰富的物理深度信息，但当前解码器尚不具备提取这些信息的能力，那么这些信息就可能难以通过任务梯度获得有效的优化信号。

反过来，如果某一种光学响应恰好能够被当前网络轻易识别，那么它就可能在联合优化过程中获得更大的收益。

这意味着，我们通过端到端优化得到的光学结构，除了反映真实世界的场景统计规律，也有可能反映后端解码器自身的能力边界。

甚至有一种可能性值得我们警惕。

> **我们花费了大量的光学设计自由度，去补偿一个本身缺乏足够视觉先验的解码器所存在的能力不足。**

---

### 2.11 大模型、小模型，以及已经被学习的世界知识

当然，这里还有一个需要进一步区分的问题。

一个视觉模型所拥有的知识储备，与它最终部署时的参数规模并不完全等价。

以 Depth Anything V2 为例，其教师模型使用了具有约 **13 亿参数的 DINOv2-G**，通过高质量合成数据训练深度预测能力，再利用这一教师模型为 **6,200 万张真实图像**生成伪标签，最终将深度知识传递给不同规模的学生模型。

| 模型 | 参数量 | DA-2K 相对深度准确率 |
|---|---:|---:|
| ViT-Small | 2,500 万 | 95.3% |
| ViT-Base | 约 9,700 万 | 97.0% |
| ViT-Large | 3.35 亿 | 97.1% |
| ViT-Giant 教师模型 | 13 亿 | 97.4% |

*来源：Depth Anything V2，NeurIPS 2024，Table 5。DA-2K 衡量标注点对的相对深度判断能力。* [papers.nips.cc](https://papers.nips.cc/paper_files/paper/2024/file/26cfdcd8fe6fd75cc53e92963a656c58-Paper-Conference.pdf?utm_source=chatgpt.com#page=6)

然而，这篇工作中，真正让我感兴趣的恰恰是那个最小的模型。

在相同的 ViT-Small 架构下，作者观察到了以下结果。

| 训练方式 | DA-2K 准确率 |
|---|---:|
| 仅使用合成数据 | 89.8% |
| 合成数据与真实伪标签数据联合训练 | 94.1% |
| 使用大模型生成的真实图像伪标签训练 | **95.3%** |

*来源：Depth Anything V2，Table 5。* [papers.nips.cc](https://papers.nips.cc/paper_files/paper/2024/file/26cfdcd8fe6fd75cc53e92963a656c58-Paper-Conference.pdf?utm_source=chatgpt.com#page=6)

这意味着，一个模型最终拥有多少视觉知识，除了取决于它自身的参数容量，还与它经历过怎样的预训练、接触过怎样的世界，以及继承了怎样的教师模型知识密切相关。

**一个经过大规模预训练与知识蒸馏的小模型，和一个在有限 RGB-D 数据集上从头训练的小模型，即使拥有相近的参数规模，也可能具有截然不同的三维感知能力。**

这对于计算成像而言具有非常重要的启发。

我们未必需要在每一次光学联合优化中，都训练一个拥有数十亿参数的视觉基础模型。

但是，我们需要认真考虑，已经由大规模视觉学习获得的世界知识，能否以某种方式参与光学设计。

当计算机视觉领域已经花费了如此巨大的数据与计算资源去学习这个世界时，我们在设计光学系统的时候，为什么仍然习惯于让一个相对小规模的神经网络，从一个有限的 RGB-D 数据集中重新学习世界？

---

## 作为一个光学研究者的反思

重新回顾整个研究过程，我发现自己对于光学设计的理解也在不断发生变化。

最初，通过 Fisher 信息量，我开始理解一个光学系统能够以怎样的精度感知物理世界中的微小变化。

后来，通过端到端优化，我逐渐意识到，光学编码的价值还取决于它所观测的场景，以及最终负责解释这些观测的算法。

而近年来视觉基础模型的发展，又让我开始重新思考，参与光学设计的世界分布与视觉模型本身，究竟在多大程度上限制了我们对于最优光学系统的想象。

过去几年，我们花费了大量精力去构建越来越精确的光学模型。

我们从几何光学走向波动光学，从理想薄透镜走向真实的多片式镜头，从简单的相位调制走向复杂的衍射光学元件与超表面。

我们希望尽可能精确地模拟每一次衍射、每一种像差，甚至每一个光子的统计行为。

然而，在描述这些光子究竟来自一个怎样的三维世界时，我们所依赖的却可能只是几千个经过裁剪的训练样本。

而在描述这些光子最终如何被理解时，我们又常常选择一个具有强烈局部归纳偏置、在有限数据集上训练的卷积神经网络。

然后，我们让这三者共同决定一片镜片应该具有怎样的物理结构。

$$
\underbrace{(X,Z)\sim p_{\mathrm{train}}}_{\text{我们所认识的世界}}
\xrightarrow{\quad\mathcal H_\phi\quad}
\underbrace{Y_\phi}_{\text{物理观测}}
\xrightarrow{\quad f_\theta\quad}
\underbrace{\hat Z}_{\text{我们理解世界的方式}}
$$

这件事情本身就非常值得反思。

**我们对于光的传播过程描述得越来越精确，却可能仍然在使用一个相对有限的世界模型，以及一个相对有限的视觉模型，去定义何为最优的光学设计。**

当计算机视觉领域已经通过大规模数据与模型训练，不断拓展机器对于真实世界的理解时，光学研究者或许也应该开始重新审视光学系统在整个感知过程中所承担的角色。

过去，我们习惯于思考如何让相机捕获尽可能丰富的深度信息。

而现在，我越来越希望弄清楚，视觉模型究竟已经知道了什么，还有哪些东西是它无论拥有多少训练数据，都难以仅凭当前的二维投影可靠确定的。

这两者之间的差异，或许正是物理测量最值得发挥价值的地方。

**视觉模型通过观察大量的世界，学习这个世界通常是什么样的。**

**光学系统则有机会通过一次真实的物理观测，告诉模型眼前的世界究竟是什么样的。**

回到我最初设定的研究条件。

- Single-shot，单次曝光。
- Single sensor，单个传感器。
- Fixed PSF design，固定的光学编码结构。
- Fixed photon budget，固定的光子预算。
- 不额外提供清晰的 RGB 图像，也不额外提供场景语义信息。

在这些有限的物理资源下，我希望重新思考一个问题。

如何让这一次曝光，既保留视觉模型理解世界所需要的线索，又提供视觉模型仅凭已有知识无法可靠推断的物理证据？

这也是我最近对于 Fisher 信息量、深度编码以及计算成像的一点理解。

> **The value of an optical measurement depends on what remains uncertain after exploiting the available prior knowledge.**
>
> **一次光学测量的价值，取决于在充分利用已有先验知识之后，我们仍然缺少什么信息。**