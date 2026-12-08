---
title: "§1.2 矩阵与线性变换"
description: "矩阵是线性变换的坐标写法，乘法就是复合。"
subject: math
course: linear-algebra
chapter: la-01-vectors
order: 2
updated: 2026-10-13
tags: [线性代数, 矩阵]
featured: false
---
## 从线性映射到矩阵

设 $T:\mathbb{R}^n\to\mathbb{R}^m$ 满足

$$
T(\mathbf{u}+\mathbf{v})=T(\mathbf{u})+T(\mathbf{v}), \qquad T(c\mathbf{v})=c\,T(\mathbf{v}).
$$

取标准基 $\mathbf{e}_1,\dots,\mathbf{e}_n$。由线性性，$T$ 完全由它在基向量上的取值决定：

$$
T(\mathbf{x}) = T\left(\sum_{j=1}^{n}x_j\mathbf{e}_j\right) = \sum_{j=1}^{n}x_j\,T(\mathbf{e}_j).
$$

把这 $n$ 个像按列排成 $m\times n$ 矩阵 $A$，就得到 $T(\mathbf{x})=A\mathbf{x}$。矩阵的列是基向量的像，这就是矩阵的几何含义；固定标准基后，线性映射与矩阵一一对应。

> [!DEFINITION] 定义 1（矩阵与矩阵-向量乘法）
> 设 $A=(a_{ij})$ 为 $m\times n$ 实矩阵，$\mathbf{x}\in\mathbb{R}^n$。定义
> $$
> (A\mathbf{x})_i = \sum_{j=1}^{n}a_{ij}x_j, \qquad i=1,\dots,m.
> $$
> 若 $T:\mathbb{R}^n\to\mathbb{R}^m$ 线性且 $A$ 的第 $j$ 列为 $T(\mathbf{e}_j)$，则称 $A$ 是 $T$ 在标准基下的矩阵。

$A\mathbf{x}$ 有两种读法：按行看，它是 $m$ 个线性式的值；按列看，它是 $A$ 的列以 $x_j$ 为系数的线性组合。前者对应方程组 $A\mathbf{x}=\mathbf{b}$，后者说明这个方程组有解当且仅当 $\mathbf{b}$ 落在 $A$ 的列空间里。

矩阵的每一列记录一个基向量的去向，这是读矩阵最有效的方式。看到 $\begin{pmatrix}1&2\\3&4\end{pmatrix}$，应先想到 $\mathbf{e}_1\mapsto(1,3)^T$、$\mathbf{e}_2\mapsto(2,4)^T$，而不是四个孤立的数。

线性映射必须把 $\mathbf{0}$ 送到 $\mathbf{0}$。把原点移走的平移不是线性的，它的坐标写法要加一个常向量，即仿射映射。

## 矩阵乘法就是复合

设 $A$ 为 $m\times p$，$B$ 为 $p\times n$，先作用 $B$ 再作用 $A$，得到 $\mathbb{R}^n\to\mathbb{R}^m$ 的线性映射，其矩阵记作 $AB$，元素为

$$
(AB)_{ij} = \sum_{k=1}^{p}a_{ik}b_{kj}.
$$

这条规则不是约定，而是复合的必然结果：$AB$ 的第 $j$ 列应当等于 $A$ 乘以 $B$ 的第 $j$ 列，即

$$
(AB)_{\cdot j} = A\,(B_{\cdot j}),
$$

按定义算出来正是 $\sum_k a_{ik}b_{kj}$。所以「矩阵乘法 $=$ 映射复合」不是类比，而是等式。

由此立刻得到：结合律 $(AB)C=A(BC)$ 对应复合的结合律；分配律对应线性性；两种括号方式算的是同一串复合。单位矩阵 $I_n$ 是恒等映射的矩阵，故 $IA=AI=A$。转置满足 $(AB)^T=B^TA^T$，因为复合的次序在转置后反过来。

$AB$ 的 $(i,j)$ 元是 $A$ 的第 $i$ 行与 $B$ 的第 $j$ 列的内积。矩阵的幂 $A^k$ 表示同一个变换重复 $k$ 次，$A^0=I$。乘法对维数的要求也来自复合：先 $B:\mathbb{R}^n\to\mathbb{R}^p$，再 $A:\mathbb{R}^p\to\mathbb{R}^m$，中间的 $p$ 必须对上。

矩阵乘法没有消去律：$AB=AC$ 且 $A\ne\mathbf{0}$，推不出 $B=C$，除非 $A$ 可逆。这与数的乘法不同，原因还是在于非零矩阵可能把某些方向压成零。另外，$AB$ 与 $BA$ 可能一个有意义、一个无意义，这取决于两个矩阵的形状。

## 单位矩阵与逆矩阵

若 $T_A$ 是双射，其逆映射的矩阵记作 $A^{-1}$，满足

$$
A^{-1}A = AA^{-1} = I.
$$

只有方阵才可能可逆；非方阵给出的映射在维数上无法双向可逆。可逆有一串等价说法。

> [!THEOREM] 定理 1（可逆的等价条件）
> 设 $A$ 为 $n$ 阶实矩阵，则下列条件等价：
> (1) $A$ 可逆；
> (2) $A\mathbf{x}=\mathbf{0}$ 只有零解；
> (3) $A$ 的 $n$ 个列向量线性无关；
> (4) $\operatorname{rank}A=n$；
> (5) $A$ 的行最简形为 $I_n$；
> (6) $\det A\ne 0$（在 §2.1 证明）。

> [!PROOF] 证明
> (1)$\Rightarrow$(2)：若 $A\mathbf{x}=\mathbf{0}$，左乘 $A^{-1}$ 得 $\mathbf{x}=\mathbf{0}$。
> (2)$\Leftrightarrow$(3)：以 $x_j$ 为系数的列组合为零，就是 $A\mathbf{x}=\mathbf{0}$，故「只有零解」与「列无关」是同一句话。
> (2)$\Rightarrow$(1)：$\ker T_A=\{\mathbf{0}\}$，由秩－零化度定理 $\dim\operatorname{im}T_A=n$，所以 $T_A$ 满射，从而是双射，$A$ 有逆。
> (3)$\Leftrightarrow$(4)：列空间由各列张成，其维数为 $n$ 当且仅当 $n$ 列无关，而列空间的维数就是秩。
> (1)$\Leftrightarrow$(5)：消元不出现零主元时行最简形为 $I_n$，此时 $A$ 是一串初等矩阵的乘积，可逆；反之可逆矩阵消元不会卡在零主元上。
> (6) 的行列式判据在 §2.1 给出。$\square$

逆矩阵若存在则唯一：若 $B,C$ 都是 $A$ 的逆，则 $B=B(AC)=(BA)C=C$。$2\times2$ 情形有显式公式

$$
\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix},
$$

可逆性直接化为 $ad-bc\ne 0$。可逆矩阵的列构成 $\mathbb{R}^n$ 的一组基，因为它把标准基送到一组基；反过来，列构成基的方阵可逆。

## 初等变换与秩

三种初等行变换：交换两行；某行乘以非零数；把一行的倍数加到另一行。每一种都等于左乘一个可逆的初等矩阵。左乘可逆矩阵不改变 $\ker A$，也不改变行空间，因此不改变秩——它是「在像空间换一组基」的代数版本。

以 $3$ 阶为例，交换前两行的初等矩阵是

$$
\begin{pmatrix}0&1&0\\1&0&0\\0&0&1\end{pmatrix},
$$

它左乘 $A$ 就是交换 $A$ 的前两行。初等矩阵都可逆，其逆仍是同类型的初等矩阵，这保证了消元可以反向进行。

秩的定义是列空间的维数：

$$
\operatorname{rank}A = \dim\operatorname{Col}A.
$$

行空间的维数与列空间的维数相等，所以秩也等于消元后阶梯形中非零行的个数，即主元个数。求秩的标准做法是高斯消元：化成阶梯形，数主元。$m\times n$ 矩阵的秩不超过 $\min(m,n)$。

例如 $A=\begin{pmatrix}1&2&3\\2&4&6\end{pmatrix}$ 的第二行是第一行的 $2$ 倍，消元后只剩一个非零行，秩为 $1$；零空间是方程 $x_1+2x_2+3x_3=0$ 的解平面，维数为 $2$。

列变换保持列空间，行变换保持行空间；两类变换都可逆，所以秩在两类变换下都不变。这条性质让「消元求秩」合法：矩阵换了一副样子，维数没变。

阶梯形不唯一，但行最简形唯一。解方程组时把增广矩阵化到行最简形，主元列对应基本变量，其余列给出自由变量。主元所在的列（原矩阵中的那些列）构成列空间的一组基，非主元列是它们的线性组合。

## 列空间与零空间

$$
\operatorname{Col}A=\left\{A\mathbf{x}\mid\mathbf{x}\in\mathbb{R}^n\right\}\subseteq\mathbb{R}^m, \qquad
\ker A=\left\{\mathbf{x}\in\mathbb{R}^n\mid A\mathbf{x}=\mathbf{0}\right\}\subseteq\mathbb{R}^n.
$$

$\operatorname{Col}A$ 是映射的像，$\ker A$ 是被压成零的方向，两者维数由秩－零化度定理联系：

$$
\dim\ker A+\operatorname{rank}A=n.
$$

于是 $A\mathbf{x}=\mathbf{b}$ 有解当且仅当 $\mathbf{b}\in\operatorname{Col}A$；有解时全部解是「一个特解加上 $\ker A$ 中任意向量」。零空间越大，像越小，解的自由度越大。方阵可逆时 $\ker A=\{\mathbf{0}\}$，所以解唯一。

求 $\ker A$ 就是解 $A\mathbf{x}=\mathbf{0}$：化到行最简形后，令自由变量依次取 $1$、其余取 $0$，得到一组基础解系。

秩－零化度定理的直观是：定义域被分成两部分，一部分被映射成零，剩下的维数就是像的维数。

对 $A=\begin{pmatrix}1&1\\1&1\end{pmatrix}$，$\operatorname{Col}A$ 是直线 $y=x$，$\ker A$ 是直线 $y=-x$，秩为 $1$，零空间维数为 $1$，两者相加正好是 $2$。

## 例子：旋转与剪切

> [!EXAMPLE] 例 1（两个平面变换）
> 逆时针旋转 $\theta$ 的矩阵
> $$
> R_\theta=\begin{pmatrix}\cos\theta&-\sin\theta\\ \sin\theta&\cos\theta\end{pmatrix}
> $$
> 的两列分别是 $\mathbf{e}_1,\mathbf{e}_2$ 的像。取 $\theta=90^\circ$ 得 $R=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$。
> 水平剪切
> $$
> S=\begin{pmatrix}1&1\\0&1\end{pmatrix}, \qquad S\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}x+y\\y\end{pmatrix}
> $$
> 保持纵坐标，把每点沿水平方向推移 $y$。
> 两种复合的结果不同：
> $$
> RS=\begin{pmatrix}0&-1\\1&1\end{pmatrix}, \qquad SR=\begin{pmatrix}1&-1\\0&1\end{pmatrix}.
> $$
> 几何上也看得出来：先剪切再旋转，与先旋转再剪切，得到的像不同。

旋转矩阵的行列式是 $\cos^2\theta+\sin^2\theta=1$，剪切矩阵的行列式是 $1$，两者都可逆，零空间只有零向量。$RS$ 与 $SR$ 的行列式也都是 $1$，但它们不是旋转——保持面积不等于保持形状。旋转把整个平面绕原点转一圈，剪切只把一个方向推歪；两列的夹角变了，定向却不变。

> [!NOTE] 乘法不交换
> $AB\ne BA$ 是常态，因为复合有次序；写 $AB\mathbf{x}$ 时先作用 $B$，再作用 $A$。乘法仍满足结合律与分配律，且 $(AB)^T=B^TA^T$。另外 $AB=\mathbf{0}$ 推不出 $A=\mathbf{0}$ 或 $B=\mathbf{0}$，例如
> $$
> \begin{pmatrix}1&0\\0&0\end{pmatrix}\begin{pmatrix}0&0\\1&0\end{pmatrix}=\begin{pmatrix}0&0\\0&0\end{pmatrix}.
> $$
> 非零矩阵也可能把非零方向压成零，这正是零空间的意义。
