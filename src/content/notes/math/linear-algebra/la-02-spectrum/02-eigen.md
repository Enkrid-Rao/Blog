---
title: "§2.2 特征值与特征向量"
description: "变换作用下方向不变的那几条线。"
subject: math
course: linear-algebra
chapter: la-02-spectrum
order: 2
updated: 2026-10-27
tags: [线性代数, 特征值]
featured: false
---
## 定义

> [!DEFINITION] 定义 1（特征值与特征向量）
> 设 $A$ 为 $n$ 阶实矩阵。若存在数 $\lambda$ 与非零向量 $\mathbf{v}\in\mathbb{R}^n$，使
> $$
> A\mathbf{v}=\lambda\mathbf{v},
> $$
> 则称 $\lambda$ 是 $A$ 的**特征值**，$\mathbf{v}$ 是 $A$ 属于 $\lambda$ 的**特征向量**。

几何意义：$A$ 作用在特征向量上只改变长度，不改变方向（$\lambda<0$ 时反向）。$\lambda=0$ 说明 $\mathbf{v}\in\ker A$，$A$ 不可逆。零向量不算特征向量，否则任何 $\lambda$ 都成立。固定 $\lambda$ 后，$\ker(A-\lambda I)$ 是子空间，称为 $\lambda$ 的**特征空间**，它的非零向量正是属于 $\lambda$ 的全部特征向量。

特征值可以是 $0$、负数，甚至复数；实矩阵未必有实特征值。特征向量不唯一：若 $\mathbf{v}$ 是特征向量，任何非零倍数 $c\mathbf{v}$ 也是，所以通常只关心它张成的那条直线。求特征值就是找被 $A$ 保持或反转的直线。求特征值与求特征向量是两件事：先由特征多项式定出 $\lambda$，再解线性方程组定出方向。

对角矩阵的特征值就是对角元，标准基向量就是对应的特征向量，这是最直接的例子。特征值计重数共有 $n$ 个，但其中实特征值可能少于 $n$ 个。

特征空间是齐次方程 $(A-\lambda I)\mathbf{x}=\mathbf{0}$ 的解集，因此是子空间；不同特征值的特征空间交集只有零向量。

特征值是变换的内禀量：换一组基，矩阵变了，特征值不变（见下节），所以它描述的是变换本身，而不是某一种矩阵写法。

## 特征多项式

$A\mathbf{v}=\lambda\mathbf{v}$ 且 $\mathbf{v}\ne\mathbf{0}$，等价于 $(\lambda I-A)\mathbf{v}=\mathbf{0}$ 有非零解，等价于 $\lambda I-A$ 不可逆，即

$$
\det(\lambda I-A)=0.
$$

左侧是 $\lambda$ 的 $n$ 次多项式，称为 $A$ 的**特征多项式**，记作 $p_A(\lambda)$；上式称为**特征方程**。展开后

$$
p_A(\lambda)=\lambda^n-(\operatorname{tr}A)\lambda^{n-1}+\cdots+(-1)^n\det A,
$$

所以特征值之和等于迹，之积等于行列式（均计重数）。实矩阵的特征多项式可能有复根，例如旋转 $90^\circ$ 的矩阵 $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ 满足 $p_A(\lambda)=\lambda^2+1$，没有实特征值——它把每个方向都转走了。在 $\mathbb{C}$ 上，$n$ 次多项式有 $n$ 个根（计重数）。

$n=2$ 时可直接写 $p_A(\lambda)=\lambda^2-(\operatorname{tr}A)\lambda+\det A$。三角矩阵的特征多项式是对角元 $\lambda-a_{ii}$ 的乘积，特征值就是对角元。$\lambda=0$ 是特征值当且仅当 $\det A=0$，这给出「不可逆」的另一种说法。

$\lambda_0$ 作为 $p_A$ 的根的重数称为**代数重数**，$\dim\ker(A-\lambda_0I)$ 称为**几何重数**；后者不超过前者，重根时这个差别决定能否对角化。

## 相似与对角化

若存在可逆矩阵 $P$ 使 $B=P^{-1}AP$，称 $A$ 与 $B$ **相似**。相似就是换基：$A$ 与 $B$ 是同一个线性映射在不同基下的矩阵，$P$ 是坐标变换。相似保持特征多项式，因为

$$
\begin{aligned}
\det(\lambda I-B)
&=\det\left(\lambda I-P^{-1}AP\right) \\
&=\det\left(P^{-1}(\lambda I-A)P\right) \\
&=\det P^{-1}\cdot\det(\lambda I-A)\cdot\det P \\
&=\det(\lambda I-A).
\end{aligned}
$$

特征向量会随基改变：若 $A\mathbf{v}=\lambda\mathbf{v}$，则 $B(P^{-1}\mathbf{v})=\lambda(P^{-1}\mathbf{v})$，方向在坐标变换下跟着变。相似还保持秩、迹、行列式：秩是线性映射的像的维数，迹与行列式由特征多项式决定；相似不保持元素本身。

对角矩阵是最简单的相似标准形：可对角化就是说 $A$ 相似于一个由特征值组成的对角阵。

对角化的目标是找到一组基，使矩阵成为对角形。实际计算分三步：求特征值；对每个特征值解 $(A-\lambda I)\mathbf{v}=\mathbf{0}$ 得到特征空间；若凑够 $n$ 个线性无关的特征向量，以它们为列拼成 $P$，则 $P^{-1}AP=\Lambda$。$P$ 的列顺序要与 $\Lambda$ 的对角元顺序一致。

对角化的好处是把幂、指数、微分方程都化为标量运算；代价是要先解特征方程，而且不一定成功。

> [!THEOREM] 定理 1（可对角化的充要条件）
> $n$ 阶矩阵 $A$ 可对角化，即存在可逆 $P$ 与对角矩阵 $\Lambda$ 使 $P^{-1}AP=\Lambda$，当且仅当 $A$ 有 $n$ 个线性无关的特征向量。此时 $P$ 的列是这些特征向量，$\Lambda$ 的对角元是对应的特征值。

> [!PROOF] 证明
> 若 $P^{-1}AP=\Lambda$，即 $AP=P\Lambda$。设 $P=(\mathbf{p}_1\mid\cdots\mid\mathbf{p}_n)$，比较两边第 $j$ 列得 $A\mathbf{p}_j=\lambda_j\mathbf{p}_j$，其中 $\lambda_j$ 是 $\Lambda$ 的对角元。$P$ 可逆，故各列线性无关。
> 反之，若 $\mathbf{p}_1,\dots,\mathbf{p}_n$ 线性无关且 $A\mathbf{p}_j=\lambda_j\mathbf{p}_j$，以它们为列构造 $P$，则 $AP=P\Lambda$，左乘 $P^{-1}$ 得 $P^{-1}AP=\Lambda$。$\square$

> [!NOTE] 重根时要看特征空间
> 有 $n$ 个互不相同的特征值时一定可对角化，因为不同特征值的特征向量线性无关。有重根则不一定：$A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ 的特征多项式是 $(\lambda-1)^2$，但 $\ker(A-I)$ 只有一维，凑不出两个线性无关的特征向量，$A$ 不可对角化。重数只给上界，真正要用的是 $\dim\ker(A-\lambda I)$。

## 实对称矩阵

实对称矩阵（$A^T=A$）没有这些麻烦。先看不同特征值的特征向量：若 $A\mathbf{u}=\lambda\mathbf{u}$、$A\mathbf{v}=\mu\mathbf{v}$，则

$$
\lambda\,\mathbf{u}\cdot\mathbf{v}=(A\mathbf{u})\cdot\mathbf{v}=\mathbf{u}\cdot(A\mathbf{v})=\mu\,\mathbf{u}\cdot\mathbf{v},
$$

用到了 $(A\mathbf{u})\cdot\mathbf{v}=\mathbf{u}\cdot(A\mathbf{v})$，这正是 $A^T=A$。于是 $(\lambda-\mu)\mathbf{u}\cdot\mathbf{v}=0$；$\lambda\ne\mu$ 时两特征向量正交。

**谱定理**：设 $A$ 是 $n$ 阶实对称矩阵，则 $A$ 的特征值全为实数，且存在正交矩阵 $Q$（$Q^TQ=I$）使

$$
Q^TAQ=\Lambda=\operatorname{diag}(\lambda_1,\dots,\lambda_n).
$$

等价地，$\mathbb{R}^n$ 有一组由 $A$ 的特征向量构成的标准正交基。谱定理的证明要用内积空间的正交投影，这里只用结论：实对称矩阵一定可以正交对角化。

几何说法是：实对称矩阵的作用可分解为沿 $n$ 个互相垂直方向的独立伸缩。二次型 $\mathbf{x}^TA\mathbf{x}$ 经正交变换化为 $\sum\lambda_iy_i^2$，正负特征值的个数就是正负惯性指数。不同特征值的特征空间自动正交，同一特征值内部再用 Gram-Schmidt 正交化，就得到标准正交基；所以对称矩阵的特征空间维数一定等于代数重数。谱定理因此排除了若尔当块：即使特征值重复，特征空间也足够大。

## 一个例子

> [!EXAMPLE] 例 1（$2\times2$ 实对称矩阵）
> $$
> A=\begin{pmatrix}2&1\\1&2\end{pmatrix}.
> $$
> 特征多项式
> $$
> p_A(\lambda)=\begin{vmatrix}\lambda-2&-1\\-1&\lambda-2\end{vmatrix}=(\lambda-2)^2-1=(\lambda-1)(\lambda-3),
> $$
> 特征值为 $\lambda_1=1$、$\lambda_2=3$。
> 对 $\lambda_1=1$，解 $(A-I)\mathbf{v}=\mathbf{0}$，即 $\begin{pmatrix}1&1\\1&1\end{pmatrix}\mathbf{v}=\mathbf{0}$，得 $\mathbf{v}_1=(1,-1)^T$。
> 对 $\lambda_2=3$，解 $(A-3I)\mathbf{v}=\mathbf{0}$，即 $\begin{pmatrix}-1&1\\1&-1\end{pmatrix}\mathbf{v}=\mathbf{0}$，得 $\mathbf{v}_2=(1,1)^T$。
> 两者正交，归一化后
> $$
> Q=\frac{1}{\sqrt{2}}\begin{pmatrix}1&1\\-1&1\end{pmatrix}, \qquad Q^TAQ=\begin{pmatrix}1&0\\0&3\end{pmatrix}.
> $$

验证：$A\mathbf{v}_1=(1,-1)^T=\mathbf{v}_1$，$A\mathbf{v}_2=(3,3)^T=3\mathbf{v}_2$。$Q^TAQ$ 的非对角元为零，正是两特征向量正交的体现；非对称矩阵没有这个保证。这个矩阵的迹为 $4$、行列式为 $3$，与 $1+3$、$1\cdot3$ 一致。

## 应用：矩阵的幂

对角化把矩阵乘法降为标量乘法：

$$
A^k=(Q\Lambda Q^T)^k=Q\Lambda^kQ^T.
$$

对上面的 $A$，

$$
A^k=\frac{1}{2}\begin{pmatrix}1+3^k&3^k-1\\3^k-1&1+3^k\end{pmatrix},
$$

$k=1$ 时确实回到原矩阵。若只能写成 $A=P\Lambda P^{-1}$，结论相同。当 $k$ 增大时，$|\lambda|$ 最大的项占主导，特征值的模决定长期增长速度。

同一个机制给出线性微分方程组的解。以 $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ 为例，$\dot{\mathbf{x}}=A\mathbf{x}$ 的通解为

$$
\mathbf{x}(t)=c_1e^{t}\begin{pmatrix}1\\-1\end{pmatrix}+c_2e^{3t}\begin{pmatrix}1\\1\end{pmatrix},
$$

系数由初值决定。令 $\mathbf{x}=P\mathbf{y}$ 后方程解耦成 $\dot{y}_i=\lambda_iy_i$，初值在特征基下的坐标就是各模态的权重。马尔可夫链同理：转移矩阵 $P=\begin{pmatrix}0.9&0.5\\0.1&0.5\end{pmatrix}$ 的特征值为 $1$ 与 $0.4$，长期分布收敛到特征值 $1$ 的特征向量 $(5/6,1/6)^T$。若所有 $|\lambda_i|<1$，则 $A^k\to0$，迭代 $\mathbf{x}_{k+1}=A\mathbf{x}_k$ 收敛到零；只要有一个特征值的模大于 $1$，$A^k$ 就无界。这些应用都依赖同一个前提：矩阵有一组足够好的特征向量。
