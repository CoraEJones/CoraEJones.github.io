---
title: "Tomographic phase microscopy"
published: 2026-12-03
description: "精读 Choi 等人 2007 年的层析相位显微论文，用七个交互演示串联声光频移、外差拍频、四步相移和三维折射率重建。"
category: "光学"
tags: ["论文精读", "计算成像", "层析相位显微"]
lang: "zh_CN"
draft: false
---

<link rel="stylesheet" href="/assets/tomographic-phase-microscopy/reader.css">

<tpm-reader class="tpm-reader not-prose">
<p class="tpm-context"><a href="/optics/wonshik-choi/#阅读路径">Wonshik Choi 课题组</a> · 第一篇精读</p>
<p class="tpm-intro">读 Choi 等人 2007 年的 <em>Tomographic phase microscopy</em>：我怎样理解 AOM、外差干涉、四步相移，以及为什么这套系统能够观察活细胞变化。</p>
<nav data-pagefind-ignore aria-label="文章目录"><strong>学习路线</strong><a href="#why">01 为什么测相位</a><a href="#setup">02 拆解原文光路</a><a href="#aom">03 AOM 如何频移</a><a href="#beat">04 外差干涉与拍频</a><a href="#phase">05 四步相移恢复</a><a href="#tomo">06 从相位到三维</a><a href="#speed">07 为什么能动态观测</a><a href="#results">08 读实验结果</a><a href="#review">09 回顾与文献</a></nav>
<section id="why"><p class="lead">我读这篇论文时，最想弄清楚的不是三维细胞图像有多漂亮，而是相机明明只能记录光强，作者为什么能测量相位，最后又怎样把相位变成三维折射率。</p>
<p>这篇三页的短文提出了<strong>层析相位显微术（TPM）</strong>。它的核心是用不同角度照明细胞，通过干涉获得相位投影，再利用数学反演恢复三维折射率。以下是我按照自己理解的顺序整理的笔记；原文报告、理论推导和模拟实验分开标注。</p>
<h2>01 / 为什么一张相位图不够？</h2>
<p>透明细胞对光强的改变可能不明显，却能改变光的传播相位。在薄样品、小折射率对比且近似直线传播的条件下，正入射的光程差和相位延迟为：</p>
<div class="eq">OPD(x,y) = ∫ [n(x,y,z) − n<sub>m</sub>] dz<br>φ(x,y) = (2π/λ<sub>0</sub>) OPD(x,y)</div>
<p>如果样品均匀，OPD = (n − n<sub>m</sub>)h。这个公式让我意识到：相位测量把厚度和折射率混合在一起，不能直接告诉我细胞内部某一深度的折射率。</p>
<div class="lab"><span class="tag">交互 01 · 光程差</span><h3>厚度和折射率能产生相同相位</h3>
<div class="controls"><div class="control"><label for="na">样品 A 折射率 <output id="naV"></output></label><input id="na" type="range" min="1.34" max="1.42" step=".001" value="1.38"></div>
<div class="control"><label for="ha">样品 A 厚度 <output id="haV"></output></label><input id="ha" type="range" min="1" max="15" step=".1" value="5"></div>
<div class="control"><label for="nb">样品 B 折射率 <output id="nbV"></output></label><input id="nb" type="range" min="1.34" max="1.42" step=".001" value="1.36"></div>
<div class="control"><label for="hb">样品 B 厚度 <output id="hbV"></output></label><input id="hb" type="range" min="1" max="15" step=".1" value="10"></div></div><svg class="plot" id="opdPlot" viewBox="0 0 600 170" role="img" aria-label="两个样品的厚度与折射率示意"></svg><div class="metrics"><div class="metric"><span>A 相位</span><b id="pa"></b></div>
<div class="metric"><span>B 相位</span><b id="pb"></b></div>
<div class="metric"><span>光程差之差（绝对值）</span><b id="pd"></b></div></div><button id="opdReset">恢复等光程差示例</button><p class="caption">理论模拟；背景 n = 1.34，λ = 633 nm。初始两个样品的光程差均为 200 nm。</p></div>
<p>因此我需要从多个方向观察细胞，类似 X 射线 CT 的思想，但这里测量的是折射率引起的相位延迟。（原文 p.717–718）</p></section>
<section id="setup"><h2>02 / 我怎样拆解 Fig. 1 的光路</h2>
<aside class="tpm-source" aria-label="论文图 1 的阅读提示">
<p><a href="https://www.nature.com/articles/nmeth1078/figures/1">查看原文图 1</a> · PDF 第 1 页</p>
<p class="caption">论文原图 Fig. 1，p.717。红色为原频率样品光，蓝色为频移参考光；BS2 合束后在相机上形成干涉条纹。</p>
</aside><p>我把这套马赫–曾德尔外差干涉仪分成两条光路：样品光经过振镜、聚光镜、细胞和物镜；参考光避开细胞，经过两个 AOM。两束光来自同一台氦氖激光器，最后在 BS2 重合。</p>
<div class="table-wrap"><table><thead><tr><th>元件</th><th>我理解的功能</th></tr></thead><tbody><tr><td>BS1 / BS2</td><td>分束 / 合束</td></tr><tr><td>GM 振镜、L1、聚光镜</td><td>改变照明方向，获取不同相位投影</td></tr><tr><td>物镜、L2</td><td>将样品光场成像到相机</td></tr><tr><td>AOM 1 / AOM 2</td><td>让参考光与样品光产生 1250 Hz 频差</td></tr><tr><td>CMOS 相机</td><td>以 5000 帧/s 记录时间变化的干涉图</td></tr></tbody></table></div>
<p class="note"><strong>我先记住这个分工：</strong>振镜控制空间角度，AOM 控制时间相位。它们是两个独立的测量维度。（原文 p.717–718）</p></section>
<section id="aom"><h2>03 / AOM 到底怎样改变光频率？</h2>
<h3>从电信号到移动的折射率光栅</h3>
<p>我以前容易把 AOM 理解成一个调亮度的开关。实际上，声光调制器（Acousto-Optic Modulator）里有压电换能器和透明声光介质。射频电信号驱动压电换能器产生超声波，声波使介质发生周期性的应变，通过光弹效应形成折射率调制。</p>
<div class="flow"><div>射频电信号</div><span class="arrow">→</span><div>压电换能器</div><span class="arrow">→</span><div>传播的超声波</div><span class="arrow">→</span><div>移动折射率光栅</div></div>
<div class="eq">n(x,t) = n<sub>0</sub> + δn cos(K<sub>a</sub>x − Ω<sub>a</sub>t)<br>K<sub>a</sub> = 2π/Λ<sub>a</sub>，Ω<sub>a</sub> = 2πf<sub>a</sub></div>
<div class="lab"><span class="tag">交互 02 · 声光效应</span><h3>移动光栅与静态光栅的差别</h3><svg class="plot" id="grating" viewBox="0 0 600 260" role="img" aria-label="静态与移动声光光栅对照"></svg><div class="control"><label for="gt">声波相位（归一化时间） <output id="gtV"></output></label><input id="gt" type="range" min="0" max="360" step="1" value="0"></div>
<div class="buttons"><button id="play">播放移动光栅</button><button id="gReset">重置</button></div>
<p class="caption">示意动画经过大幅减速；蓝色条纹表示折射率周期变化，光线为概念示意，不代表实际 Bragg 角。</p></div>
<h3>为什么衍射光的频率会改变？</h3>
<p>从经典波动角度看，入射光场 E ∝ exp[i(kx − ωt)] 与移动的折射率调制相乘，在一阶散射源项中形成两个频率分量：</p>
<div class="eq">δn E ∝ e<sup>i[(k+Kₐ)x−(ω+Ωₐ)t]</sup> + e<sup>i[(k−Kₐ)x−(ω−Ωₐ)t]</sup><br><b>f<sub>out</sub> = f<sub>0</sub> ± f<sub>a</sub></b></div>
<p>这也可以理解为光子与声子交换能量和动量：光子吸收一个声子时增加 hf<sub>a</sub> 的能量，发射时减少同样的能量。实际 Bragg 工作条件下，通常通过相位匹配选择一个主要的一阶衍射级次；零级光保持原频率。</p>
<div class="eq">ℏk⃗<sub>out</sub> = ℏk⃗<sub>in</sub> ± ℏK⃗<sub>a</sub></div>
<p>所以静态光栅可以改变传播方向，而移动的声光光栅还能改变频率。这些是我用来理解原文 AOM 的补充物理模型，不是原文展开的推导。</p>
<h3>为什么需要两个 AOM？</h3>
<p>633 nm 激光的频率约 474 THz，而单个 AOM 的射频常在 MHz 量级。相机需要的是低得多的 1250 Hz 拍频。我可以让两个 AOM 的大频移相互抵消：第一个取正频移，第二个取负频移，只留下小小的差值。</p>
<div class="flow"><div>f<sub>0</sub></div><span class="arrow">→</span><div>AOM 1<br>+110 MHz</div><span class="arrow">→</span><div>AOM 2<br>−110.001250 MHz</div><span class="arrow">→</span><div>f<sub>0</sub> − 1250 Hz</div></div>
<p class="caption">110 MHz 是用于说明差频方案的示例；TPM 原文仅给出 1250 Hz 净频移，并未列出两台 AOM 的具体设定。相关外差系统见原文参考文献 [10]。</p>
</section>
<section id="beat"><h2>04 / 为什么高频光能够产生低频干涉？</h2>
<p>我把样品光和参考光写成复振幅，采用 e<sup>iωt</sup> 的时间约定，并令参考光频率比样品光低 Δf（Δf ≥ 0）。</p>
<div class="eq">E<sub>s</sub> = A<sub>s</sub> e<sup>i(2πf₀t+φ)</sup><br>E<sub>r</sub> = A<sub>r</sub> e<sup>i2π(f₀−Δf)t</sup></div>
<p>两束光叠加在相机上，平方律探测得到光学周期平均后的强度：</p>
<div class="eq">I(t) = |E<sub>s</sub> + E<sub>r</sub>|²<br>= I<sub>s</sub> + I<sub>r</sub> + 2√(I<sub>s</sub>I<sub>r</sub>) cos(φ + 2πΔft)</div>
<p>共同的光学频率 f<sub>0</sub> 在交叉项中消掉了，只留下低频差值 Δf 和我想测量的样品相位 φ。相机不需要跟踪 474 THz 的电场振荡，只需要解析 1250 Hz 的光强起伏。这就是<strong>外差干涉（heterodyne interferometry）</strong>。</p>
<div class="lab"><span class="tag">交互 03 · 拍频与采样</span><h3>改变 AOM 差频，观察相机如何采样</h3>
<div class="controls"><div class="control"><label for="df">两 AOM 频率差 <output id="dfV"></output></label><input id="df" type="range" min="0" max="5000" step="125" value="1250"></div>
<div class="control"><label for="fps">相机帧率 <output id="fpsV"></output></label><input id="fps" type="range" min="2500" max="10000" step="250" value="5000"></div></div><svg class="plot" id="beatPlot" viewBox="0 0 600 220" role="img" aria-label="拍频曲线与四个相机采样点"></svg><div class="metrics"><div class="metric"><span>拍频周期</span><b id="beatT"></b></div>
<div class="metric"><span>相邻帧相移</span><b id="beatP"></b></div>
<div class="metric"><span>AOM 2 示例驱动</span><b id="aom2"></b></div></div>
<p id="beatStatus" class="note" aria-live="polite"></p><button id="beatReset">恢复论文参数</button><p class="caption">固定 AOM 1 为 110 MHz 的教学模型。曲线显示前四个瞬时采样点，初始相位设为 0。相机曝光积分暂不考虑。</p></div>
<p>原文的 1250 Hz 对应 800 μs 的拍频周期；5000 fps 对应 200 μs 的帧间隔。刚好每隔四分之一周期采一次样：</p>
<div class="eq">Δφ = 2π × 1250 / 5000 = π/2 = 90°</div>
<p>这使我理解了 AOM 的真正作用：在固定频率差下，两束光的相对相位会连续、均匀地变化，不需要每次采集都移动反射镜。</p></section>
<section id="phase"><h2>05 / 四张光强图怎样恢复相位？</h2>
<p>我先只看一个像素。设 A 为平均光强，B 为干涉调制幅度，φ 为未知相位，则 I<sub>k</sub> = A + B cos(φ + kπ/2)。</p>
<div class="table-wrap"><table><thead><tr><th>帧</th><th>采样时刻</th><th>额外相移</th><th>光强</th></tr></thead><tbody><tr><td>I₀</td><td>0 μs</td><td>0°</td><td>A + B cosφ</td></tr><tr><td>I₁</td><td>200 μs</td><td>90°</td><td>A − B sinφ</td></tr><tr><td>I₂</td><td>400 μs</td><td>180°</td><td>A − B cosφ</td></tr><tr><td>I₃</td><td>600 μs</td><td>270°</td><td>A + B sinφ</td></tr></tbody></table></div>
<div class="eq">I₀ − I₂ = 2B cosφ<br>I₃ − I₁ = 2B sinφ<br><b>φ = atan2(I₃ − I₁, I₀ − I₂)</b></div>
<p>这个推导巧妙地消除了未知平均光强 A，并通过正弦与余弦的比值消除了 B（要求 B 非零）。atan2 能确定正确象限，输出包裹相位；如果相位跨越 ±π，还需要解包裹和背景校正。</p>
<div class="lab"><span class="tag">交互 04 · 相位反演</span><h3>把未知相位藏进四次光强测量</h3>
<div class="controls"><div class="control"><label for="phi">真实相位 <output id="phiV"></output></label><input id="phi" type="range" min="-179" max="179" step="1" value="30"></div>
<div class="control"><label for="avg">平均强度 A <output id="avgV"></output></label><input id="avg" type="range" min="80" max="160" step="1" value="100"></div>
<div class="control"><label for="amp">调制幅度 B <output id="ampV"></output></label><input id="amp" type="range" min="10" max="80" step="1" value="60"></div></div><svg class="plot" id="phasePlot" viewBox="0 0 600 220" role="img" aria-label="四步相移的光强曲线和采样点"></svg><div class="metrics" id="phaseVals"></div>
<div class="note" id="recovered" aria-live="polite"></div><button id="phaseReset">恢复 30° 算例</button><p class="caption">理想无噪声模型。改变 A、B 会改变测量值，但不会改变理想反演的相位。</p></div>
<h3>从一个像素到二维相位图</h3>
<p>对相机的所有像素做同样的运算，就能得到二维相位图。倾斜照明下，干涉图还可能包含空间载波。需要通过背景测量消除这一项。</p>
<div class="lab"><span class="tag">交互 05 · 图像级相移</span><h3>四张移动条纹图和恢复的相位</h3>
<div class="buttons" id="frameButtons"><button data-frame="0">I₀ · 0°</button><button data-frame="1">I₁ · 90°</button><button data-frame="2">I₂ · 180°</button><button data-frame="3">I₃ · 270°</button></div>
<div class="split"><div class="canvasbox"><canvas id="fringe" width="220" height="220" aria-label="模拟干涉条纹"></canvas><p id="frameName">原始干涉图 I₀</p></div>
<div class="canvasbox"><canvas id="phaseImage" width="220" height="220" aria-label="四步解调后模拟相位图"></canvas><p>四步反演 + 背景校正后的相位</p>
<div class="phase-scale" aria-hidden="true"></div>
<div class="phase-scale-labels"><span>0 rad</span><span>2.5 rad</span></div></div></div>
<p class="caption">合成细胞模型；左图由四步干涉公式生成，右图由四帧逐像素计算 atan2 并扣除已知空间载波得到。不是论文实拍图。</p></div>
<p>真正的系统还要考虑光路漂移、偏振匹配、相干性、相机曝光以及样品运动。四步相移恢复的前提是四次采样期间样品相位近似不变。</p></section>
<section id="tomo"><h2>06 / 从相位投影到三维折射率</h2>
<p>我把多角度相位图看成不同方向的折射率差线积分。在投影近似成立时，P<sub>θ</sub> = λ<sub>0</sub>φ<sub>θ</sub>/(2π) 就是相应的 Radon 投影。</p>
<div class="eq">P<sub>θ</sub>(s) = ∫<sub>Lθ,s</sub> [n(r⃗) − n<sub>m</sub>] dl</div>
<div class="lab"><span class="tag">交互 06 · Radon 投影</span><h3>同一个截面，不同方向的投影曲线</h3><svg id="radonPlot" class="plot" viewBox="0 0 600 250" role="img" aria-label="高斯折射率模型的投影方向及积分曲线"></svg><div class="control"><label for="theta">投影法线角度 θ <output id="thetaV"></output></label><input id="theta" type="range" min="-90" max="90" step="1" value="35"></div>
<p class="caption">两处二维高斯分布的解析线积分模拟。角度定义为投影法线方向，与论文照明角定义相差固定几何关系。</p></div>
<p>作者采用滤波反投影（FBP）和离散逆 Radon 变换。傅里叶切片定理说明，投影的一维傅里叶变换对应待测截面频谱的一条直线；先做斜坡滤波（频率响应与 |ω| 成正比），再反投影，可以抑制直接反投影的模糊。</p>
<p>原文还指出，由于成像轴与照明轴存在夹角，需要依其坐标约定作 x → x/cosθ 的校正。聚光镜和物镜的 NA 将照明限制在 |θ| &lt; 60°，因此存在有限角度信息缺失，作者利用迭代约束减轻其影响。</p>
<div class="note"><strong>我的理解边界：</strong>该论文使用投影近似，不是完整波动光学反演。典型 ODT 则利用傅里叶衍射定理，将散射场映射到频谱曲面；对于厚样品、强散射或离焦结构，直线积分模型可能失效。正文没有给出迭代算法全部细节，复现需补充材料。（原文 p.718–719；ODT 对比为理论延伸）</div></section>
<section id="speed"><h2>07 / 为什么它能够观察动态过程？</h2>
<p>我现在可以把“实时”拆成两个层次：固定照明方向下的二维相位采集，以及需要扫描角度和重建的三维成像。</p>
<div class="metrics"><div class="metric"><span>单张干涉图帧间隔</span><b>0.2 ms</b></div>
<div class="metric"><span>四帧分组周期（理论）</span><b>0.8 ms</b></div>
<div class="metric"><span>三维层析（原文）</span><b>&lt; 10 s</b></div></div>
<p>固定角度时，5000/4 = 1250 张相位图每秒是理想的非重叠分组采集速率，而非论文实测输出速率。四帧首末采样跨度为 0.6 ms，连续分组的周期为 0.8 ms。AOM 连续引入相位变化，不需要机械镜面逐帧位移，因此可以快速获取相位。</p>
<p>三维成像则要在多个角度重复这一步，并承担振镜切换、数据传输、背景校正和计算重建的时间。</p>
<div class="lab"><span class="tag">交互 07 · 时间预算</span><h3>估算三维数据采集需要多长时间</h3>
<div class="controls"><div class="control"><label for="angles">照明角度数量 <output id="anglesV"></output></label><input id="angles" type="range" min="20" max="400" step="10" value="120"></div>
<div class="control"><label for="sw">每次切换与稳定 <output id="swV"></output></label><input id="sw" type="range" min="0" max="50" step="1" value="5"></div></div>
<div class="metrics"><div class="metric"><span>原始图像</span><b id="nframe"></b></div>
<div class="metric"><span>纯采集时间</span><b id="acq"></b></div>
<div class="metric"><span>切换时间</span><b id="switch"></b></div></div>
<div class="time-budget" aria-hidden="true"><div id="acqBar"></div><div id="swBar"></div></div>
<p class="caption">蓝色：采集；棕色：切换。</p>
<div class="note">估算合计：<strong id="total"></strong>（未含传输与重建）</div><button id="speedReset">恢复示例</button><p class="caption">公式 4N/5000 + (N−1)τ；N、τ 是演示参数，并非论文报告的实际扫描设置。假设顺序执行、无重叠。</p></div>
<p>我给自己留下一个判断标准：<strong>成像时间应显著短于样品变化的特征时间</strong>。如果细胞在四帧或多角度扫描期间发生明显变化，测量便不再对应同一个状态，会产生相位误差或层析伪影。论文的秒级三维成像适合分钟尺度的刺激实验，但不能直接等同于连续高速三维视频。</p></section>
<section id="results"><h2>08 / 回到论文的实验结果</h2>
<h3>先用标准微球验证定量准确性</h3>
<div class="table-wrap"><table><thead><tr><th>指标</th><th>原文报告值</th></tr></thead><tbody><tr><td>聚苯乙烯微球直径</td><td>10 μm</td></tr><tr><td>微球 / 浸没油折射率</td><td>1.588 / 1.559</td></tr><tr><td>标称折射率差</td><td>0.029</td></tr><tr><td>实测折射率差</td><td>0.0285 ± 0.0005</td></tr><tr><td>横向 / 轴向分辨率</td><td>0.5 / 0.75 μm</td></tr></tbody></table></div>
<p>中心值的相对偏差约 1.72%，但我不能把它直接推广为所有细胞样品的测量精度。作者用微球边缘折射率曲线导数的半高全宽估算分辨率；轴向分辨率较差，与有限角度信息缺失相符，但各因素的贡献没有被正文单独量化。（p.718）</p>
<h3>Fig. 2：HeLa 细胞内部折射率</h3>
<aside class="tpm-source" aria-label="论文图 2 的阅读提示">
<p><a href="https://www.nature.com/articles/nmeth1078/figures/2">查看原文图 2</a> · PDF 第 2 页</p>
<p class="caption">原图 Fig. 2，p.718。a、b 为结构渲染（绿色为核仁，红色为部分高折射率细胞质）；c–h 是不同高度的定量切片，色标为折射率，i、j 是对应明场图。比例尺 10 μm。</p>
</aside><div class="table-wrap"><table><thead><tr><th>结构</th><th>折射率范围</th><th>我的读图重点</th></tr></thead><tbody><tr><td>细胞核（不含核仁）</td><td>1.355–1.365</td><td>较低，不能认为核一定更高</td></tr><tr><td>细胞质</td><td>1.360–1.390</td><td>非均匀性显著</td></tr><tr><td>核仁</td><td>1.375–1.385</td><td>高于核内其他部分</td></tr></tbody></table></div>
<p>让我印象最深的是，作者观察到细胞核部分的折射率低于部分细胞质，与当时广泛引用的观点不同。折射率反映局部物质组成及浓度，而不是细胞器的特异性标签；那些高折射率小颗粒可能是脂滴或其他细胞器，原文没有逐一鉴定。</p>
<h3>Fig. 3：醋酸刺激和多细胞生物</h3>
<aside class="tpm-source" aria-label="论文图 3 的阅读提示">
<p><a href="https://www.nature.com/articles/nmeth1078/figures/3">查看原文图 3</a> · PDF 第 3 页</p>
<p class="caption">原图 Fig. 3，p.719。a–c 依次为正常培养液、0.38% 醋酸处理 3 min、恢复正常培养液 3 min；d 为秀丽隐杆线虫的折射率切片拼接。比例尺分别为 10 μm 和 50 μm。</p>
</aside><p>在醋酸刺激后，核仁折射率从 1.36 上升到 1.39，核内其他区域的非均匀性也增加；撤除醋酸后部分恢复。作者据此推测折射率对比和非均匀性的增加可能共同解释醋酸白化时的散射增强。这是机制解释，而不是已被独立证实的分子机制。线虫实验使用叠氮化钠麻痹，并将多个视场拼接，不是自由活动线虫的实时成像。（p.718–719）</p>
<p>对于厚样品，作者观察到离焦微球严重畸变，提出改变物镜焦面并拼接不同深度层析数据的策略。这提醒我在读任何重建方法时都需要关注其前向模型的有效范围。</p></section>
<section id="review"><h2>09 / 我给自己留下的复习问题</h2><details><summary>AOM 是否把激光变成了 1250 Hz 的光？</summary><p>没有。激光仍在数百 THz，1250 Hz 只是两束光的频率差，在相机探测的交叉项中体现为拍频。</p></details><details><summary>为什么四步采样可以消除未知背景？</summary><p>对相隔 π 的两帧相减可去掉共同的平均强度 A，得到正弦和余弦两个分量，再用 atan2 恢复相位。</p></details><details><summary>AOM 和振镜各自解决什么问题？</summary><p>AOM 提供时间相移，振镜提供不同方向的投影。前者负责测相位，后者为三维反演提供数据。</p></details><details><summary>为什么不能把 1250 张/秒当作三维帧率？</summary><p>这是固定角度四帧分组的理论上限，三维需要多角度采集、处理和反演。</p></details><details><summary>为什么轴向分辨率与横向不同？</summary><p>有限照明角导致频谱信息不完整，可能形成各向异性；原文实测为 0.75 μm 与 0.5 μm。</p></details><p class="note">我最终建立的物理直觉是：频率是相位随时间的变化率；声光调制控制参考光的相位变化，外差干涉把相位编码成可测的低频光强，多角度反演再把二维投影变成三维折射率。这条测量链比单独记住任何一个公式都重要。</p>
<h3>文献与学习边界</h3>
<p>[1] Choi, W. et al. Tomographic phase microscopy. <i>Nature Methods</i> 4, 717–719 (2007). <a href="https://doi.org/10.1038/nmeth1078">doi:10.1038/nmeth1078</a>。图号、页码和实验数值对应论文的三页正文。</p>
<p>[2] Fang-Yen, C. et al. Imaging voltage-dependent cell motions with heterodyne Mach–Zehnder phase microscopy. <i>Optics Letters</i> 32, 1572–1574 (2007). 原论文参考文献 [10]，用于后续学习外差系统。</p>
<p>[3] Kak, A. &amp; Slaney, M. <i>Principles of Computerized Tomographic Imaging</i> (1999 年版，按原论文参考文献 [11])。用于学习 FBP 与 Radon 反演。</p>
<p class="caption">补充材料、原始代码未纳入本笔记；AOM 驱动频率示例、图形、模拟参数、算法推导和 ODT 对比均为教学延伸，不能替代作者实际仪器参数或补充方法。论文图 1–3 可从相关段落打开原文查看。</p></section>
</tpm-reader>

<script type="module" src="/assets/tomographic-phase-microscopy/reader.js"></script>
