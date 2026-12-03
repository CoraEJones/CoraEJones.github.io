## 课题组与负责人

Wonshik Choi（최원식）是高丽大学物理系教授，领导该校的深层光学成像中心（Center for Deep Optical Imaging）。据实验室履历，他于 2004 年获首尔大学物理学博士学位，2006 至 2009 年在 MIT 从事博士后研究，参与发展了用于三维折射率成像的层析相位显微。回到韩国后，他把研究重心转向强散射介质中的光传播与成像，曾于 2016 至 2024 年任韩国基础科学研究院（IBS）分子光谱与动力学中心副主任。 [课题组主页](https://www.bioimaging.korea.ac.kr) · [实验室人物页](https://www.bioimaging.korea.ac.kr/copy-of-research) · [高丽大学教师页](https://faculty.korea.ac.kr/kufaculty/bioimaging/index.do)

这条研究线从一个很具体的问题出发。组织里不同位置的折射率不均匀，光会被散射多次，探测器上不同路径的光叠在一起。即使还能收集到来自目标的一次散射，波前也可能已经畸变。要把图像找回来，先要知道测到了哪些光，再决定哪些光可以相干叠加、哪些像差需要校正。反射矩阵显微把不同入射模式及其对应的返回光场逐一记录下来，让这些判断有了可计算的数据。 [深层光学成像综述](https://doi.org/10.1038/s42254-019-0143-2)

## 研究方向

### 深层成像与反射矩阵显微

反射矩阵的一列对应一个入射模式，各行记录不同返回模式的复振幅。**CASS（单次散射相干累积）** 先用时间门选出相近飞行时间的光，再利用不同照明下的单次散射携带相同目标空间频率这一条件，把它们对齐后相干相加。经过相同时间门的多次散射也可能到达探测器，但它们在对齐后的相位相关性较弱，累积时增长较慢。论文在实验样品中报告了约 11.5 个散射平均自由程的成像深度和约 1.5 μm 的分辨率。 [Kang、Jeong 等，2015](https://doi.org/10.1038/nphoton.2015.24)

**CLASS（闭环单次散射累积）** 解决的是叠加前的相位问题。即使光只在目标处发生一次散射，照明和返回两程也会分别积累像差。CLASS 在反射矩阵和相位共轭数据上交替优化两组相位校正，以增强单次散射的相干累积，无需额外放置参考信标。原论文在其测试条件下报告了约 7 个散射平均自由程处的 600 nm 分辨率，以及校正后超过 500 倍的斯特列尔比提升。 [Kang 等，2017](https://doi.org/10.1038/s41467-017-02117-8)

<figure>
  <a class="no-styling block rounded-lg focus-visible:outline-offset-4" href="/assets/img/wonshik-choi/class-fig4.jpg" aria-label="查看 CLASS 图 4 原图">
    <img class="w-full rounded-lg" src="/assets/img/wonshik-choi/class-fig4.jpg" alt="CLASS 论文图 4。上排是脑组织切片下的分辨率靶及波前校正前后的成像结果。下排是输入、输出相位校正图和振幅传递函数。" width="1481" height="800" loading="lazy" decoding="async">
  </a>
  <figcaption>先对比 b、c 中条纹能否分开，再看 d、e 中两张不同的相位图。这里的样品是 500 μm 厚的大鼠脑组织切片下的分辨率靶。b、c 的色标上限不同，读亮度时要对照各自的色标。图源为 Sungsam Kang 等发表于 <i>Nature Communications</i> 的论文（2017），<a href="https://www.nature.com/articles/s41467-017-02117-8.pdf#page=7">原文图 4，PDF 第 7 页</a>，按 <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> 使用。</figcaption>
</figure>

压缩时间反演矩阵着眼于减少三维成像所需的数据采集量。多重散射轨迹追踪则重新使用一部分原本会被压低的信号，在实验模型中辨认光与目标发生相互作用前后的散射路径，从校正后的贡献里恢复图像。 [Lee 等，2022](https://doi.org/10.1038/s41377-021-00705-4) · [Kang 等，2023](https://doi.org/10.1038/s41467-023-42525-7)

### 波前整形与无序介质光学

只要介质在测量期间足够稳定，输入和输出光场之间就有可重复的映射。测出传输矩阵后，可以寻找让更多入射能量到达对侧的传输本征通道。若希望把光送到介质内部的目标，还可以对选定飞行时间的反射矩阵求本征通道，再整形入射波前，增强与目标发生过相互作用的多次散射。前者关注整体透射，后者关注特定位置的能量递送。 [Kim 等，2012](https://doi.org/10.1038/nphoton.2012.159) · [Jeong、Lee 等，2018](https://doi.org/10.1038/s41566-018-0120-9)

### 计算自适应光学与无标记生物成像

颅骨引起的像差随视场位置变化。一张波前校正图能覆盖的范围有限，因此激光扫描反射矩阵显微（LS-RMM）把视场分成局部区域，分别估计像差，在活体小鼠完整颅骨下成像皮层髓鞘。后续 DReAM 工作利用同一目标的单次散射在测量中的相关性，对时间门控反射矩阵降维，再做像差校正。在中心波长 675 nm 的活体小鼠实验中，作者报告约 412 nm 的横向分辨率。 [Yoon、Lee 等，2020](https://doi.org/10.1038/s41467-020-19550-x) · [Jo 等，2022](https://doi.org/10.1126/sciadv.abo4366)

### 超细光纤内窥与数字全息

光在多模光纤中传播时，各模式会积累不同的相位并发生混合，所以光纤近端记录到的往往是散斑。2012 年的单根多模光纤方案用测得的传输矩阵撤销返回路径的畸变，结合散斑照明实现远端无扫描宽场成像。2022 年的柔性全息内窥则采用光纤束，测量返回的复光场并重建无染色组织的显微图像。两项实验对照着读，可以看出传输矩阵和数字全息在不同探头架构里各自承担的工作。 [Youngwoon Choi 等，2012](https://doi.org/10.1103/PhysRevLett.109.203901) · [Wonjun Choi、Kang 等，2022](https://doi.org/10.1038/s41467-022-32114-5)

### 声光门控、非线性散射与量子光学

声光门控利用超声对与焦区相互作用的光施加频率标记，从返回场中挑出与目标体积相关的成分。在含二次谐波纳米颗粒的无序介质里，输出场取决于输入模式的成对组合，课题组据此用散射张量描述并测量非线性响应。与 Han Seb Moon 团队的合作又把光场控制延伸到量子态制备，利用长相干单光子和数字光学相位共轭，在 20 m 多模光纤中合成高维空间模式量子态。 [Ko 等，2023](https://doi.org/10.1021/acsphotonics.3c00769) · [Jungho Moon 等，2023](https://doi.org/10.1038/s41567-023-02163-8) · [Baek 等，2026](https://doi.org/10.1038/s41534-026-01398-6)

## 代表论文

### 成像机制与算法

- [Imaging deep within a scattering medium using collective accumulation of single-scattered waves](https://doi.org/10.1038/nphoton.2015.24) · Sungsam Kang、Seungwon Jeong 等 · *Nature Photonics*，2015。CASS 的原始工作。
- [High-resolution adaptive optical imaging within thick scattering media using closed-loop accumulation of single scattering](https://doi.org/10.1038/s41467-017-02117-8) · Sungsam Kang、Pilsung Kang、Seungwon Jeong 等 · *Nature Communications*，2017。提出 CLASS，分别校正入射与返回波前。
- [High-throughput volumetric adaptive optical imaging using compressed time-reversal matrix](https://doi.org/10.1038/s41377-021-00705-4) · Hojun Lee、Seokchan Yoon、Pascal Loohuis 等 · *Light: Science & Applications*，2022。用欠采样的反射数据构造时间反演矩阵，减少三维成像的采集开销。
- [Tracing multiple scattering trajectories for deep optical imaging in scattering media](https://doi.org/10.1038/s41467-023-42525-7) · Sungsam Kang、Yongwoo Kwon、Hojun Lee 等 · *Nature Communications*，2023。追踪多次散射路径并恢复目标空间频率。
- [Implementation of reflection matrix microscopy: an algorithm perspective](https://doi.org/10.1088/2515-7647/adb7af) · Sungsam Kang、Seokchan Yoon、Wonshik Choi · *Journal of Physics: Photonics*，2025。梳理 CLASS 的算法实现与计算加速。

### 散射光的调控

- [Overcoming the diffraction limit using multiple light scattering in a highly disordered medium](https://doi.org/10.1103/PhysRevLett.107.023902) · Youngwoon Choi、Taeseok Daniel Yang、Christopher Fang-Yen 等 · *Physical Review Letters*，2011。将无序介质作为散射透镜，拓展系统可利用的角谱。
- [Maximal energy transport through disordered media with the implementation of transmission eigenchannels](https://doi.org/10.1038/nphoton.2012.159) · Moonseok Kim、Youngwoon Choi、Changhyeong Yoon 等 · *Nature Photonics*，2012。实验激发高透射本征通道。
- [Focusing of light energy inside a scattering medium by controlling the time-gated multiple light scattering](https://doi.org/10.1038/s41566-018-0120-9) · Seungwon Jeong、Ye-Ryoung Lee、Wonjun Choi 等 · *Nature Photonics*，2018。用时间门控反射本征通道增强介质内部的能量递送。

### 活体成像与内窥

- [Scanner-free and wide-field endoscopic imaging by using a single multimode optical fiber](https://doi.org/10.1103/PhysRevLett.109.203901) · Youngwoon Choi、Changhyeong Yoon、Moonseok Kim 等 · *Physical Review Letters*，2012。展示单根多模光纤的无扫描宽场内窥。
- [Label-free neuroimaging in vivo using synchronous angular scanning microscopy with single-scattering accumulation algorithm](https://doi.org/10.1038/s41467-019-11040-z) · Moonseok Kim、Yonghyeon Jo、Jin Hee Hong 等 · *Nature Communications*，2019。用同步角度扫描加快时间门控反射矩阵的采集。
- [Laser scanning reflection-matrix microscopy for aberration-free imaging through intact mouse skull](https://doi.org/10.1038/s41467-020-19550-x) · Seokchan Yoon、Hojun Lee、Jin Hee Hong 等 · *Nature Communications*，2020。说明空间变化的高阶像差怎样在经颅成像中逐区校正。
- [Through-skull brain imaging in vivo at visible wavelengths via dimensionality reduction adaptive-optical microscopy](https://doi.org/10.1126/sciadv.abo4366) · Yonghyeon Jo、Ye-Ryoung Lee、Jin Hee Hong 等 · *Science Advances*，2022。以反射矩阵降维实现可见光下的经颅活体成像。
- [Flexible-type ultrathin holographic endoscope for microscopic imaging of unstained biological tissues](https://doi.org/10.1038/s41467-022-32114-5) · Wonjun Choi、Munkyu Kang、Jin Hee Hong 等 · *Nature Communications*，2022。用柔性光纤束获取无染色组织的显微图像。

### 延伸方向

- [Acousto-optic volumetric gating for reflection-mode deep optical imaging within a scattering medium](https://doi.org/10.1021/acsphotonics.3c00769) · Hakseok Ko、Junghoon Kim、Jin Hee Hong 等 · *ACS Photonics*，2023。通过声光相互作用增加对目标体积的选择性。
- [Measuring the scattering tensor of a disordered nonlinear medium](https://doi.org/10.1038/s41567-023-02163-8) · Jungho Moon、Ye-Chan Cho、Sungsam Kang、Mooseok Jang、Wonshik Choi · *Nature Physics*，2023。测量二次谐波散射张量并演示其逆运算。
- [Programmable high-dimensional state synthesis through a 20-m multimode fiber via long-coherence atomic photons](https://doi.org/10.1038/s41534-026-01398-6) · Changhoon Baek、Danbi Kim、Juntaek Oh 等 · *npj Quantum Information*，2026。借助长相干原子单光子，在多模光纤中实现可编程的高维空间模式态合成。

### 早期工作与综述

- [Tomographic phase microscopy](https://doi.org/10.1038/nmeth1078) · Wonshik Choi、Christopher Fang-Yen、Kamran Badizadegan 等 · *Nature Methods*，2007。由多角度相位测量重建细胞的三维折射率分布。 [交互式精读](/posts/interactive/tomographic-phase-microscopy/)
- [Deep optical imaging within complex scattering media](https://doi.org/10.1038/s42254-019-0143-2) · Seokchan Yoon、Moonseok Kim、Mooseok Jang 等 · *Nature Reviews Physics*，2020。按物理机制梳理时间门控、波前控制及散射介质成像。

## 沿作者查找

- **Sungsam Kang** · 以第一作者身份发表 CASS、CLASS 与多重散射轨迹追踪。连着读这三篇，可以追踪单次散射信号怎样被分离、校正，以及多次散射何时也能用于重建。 [CASS](https://doi.org/10.1038/nphoton.2015.24) · [CLASS](https://doi.org/10.1038/s41467-017-02117-8) · [多重散射轨迹追踪](https://doi.org/10.1038/s41467-023-42525-7)
- **Seokchan Yoon、Hojun Lee** · 共同领衔激光扫描反射矩阵显微工作；后续由 Hojun Lee 领衔的压缩时间反演矩阵研究把重点推进到三维采集效率。 [激光扫描反射矩阵显微](https://doi.org/10.1038/s41467-020-19550-x) · [压缩时间反演矩阵](https://doi.org/10.1038/s41377-021-00705-4)
- **Youngwoon Choi、Wonjun Choi** · Youngwoon Choi 领衔早期单根多模光纤内窥工作；Wonjun Choi 与 Munkyu Kang 共同领衔后续的柔性光纤束全息内窥。 [单根多模光纤内窥](https://doi.org/10.1103/PhysRevLett.109.203901) · [柔性全息内窥](https://doi.org/10.1038/s41467-022-32114-5)

## 阅读路径

1. **从 TPM 开始，弄清相机怎样测出相位。** 顺着外差拍频、四步相移和多角度投影，把四张光强图与三维折射率重建连起来。 [第一篇 · Tomographic phase microscopy](/posts/interactive/tomographic-phase-microscopy/)
2. **读 CASS，弄清什么信号能累积。** 画出同一目标受两束不同角度平面波照明的情形，问自己怎样对齐两次测量，让它们对应目标的同一空间频率。 [CASS 原文](https://doi.org/10.1038/nphoton.2015.24)
3. **读 CLASS，弄清为什么要估计两套相位。** 同一个反射矩阵元素包含入射和返回两程的畸变。用这个角度去看算法如何分别对两程做相位校正，以及校正前后单次散射的累积幅度怎样变化。 [CLASS 原文](https://doi.org/10.1038/s41467-017-02117-8)
4. **对照一个应用和一个物理扩展。** 经颅成像考验像差随视场位置变化时的校正能力。多重散射轨迹追踪考验的是，当直达目标的成分很弱时，哪些绕行路径仍然携带可恢复的结构信息。 [经颅成像](https://doi.org/10.1126/sciadv.abo4366) · [多重散射轨迹追踪](https://doi.org/10.1038/s41467-023-42525-7)
