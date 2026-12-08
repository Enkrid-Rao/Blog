---
title: "§2.5 中国剩余定理"
description: "两两互素的同余方程组的解法，从孙子算经到构造性证明。"
subject: math
course: number-theory
chapter: 02-congruence
order: 5
updated: 2026-12-08
tags: [数论, 同余]
featured: false
---
## 问题

考虑同余方程组

$$
\begin{cases}
x \equiv a_1 \pmod{m_1} \\
x \equiv a_2 \pmod{m_2} \\
\ \ \vdots \\
x \equiv a_k \pmod{m_k}
\end{cases}
$$

当模数两两互素时，这个方程组一定有解，而且解在模 $M = m_1 m_2 \cdots m_k$ 下唯一。这就是中国剩余定理，也叫孙子定理。

## 孙子算经

《孙子算经》（约公元四、五世纪）里有「物不知数」问题：今有物不知其数，三三数之剩二，五五数之剩三，七七数之剩二，问物几何？写成同余方程组是

$$
\begin{cases}
x \equiv 2 \pmod 3 \\
x \equiv 3 \pmod 5 \\
x \equiv 2 \pmod 7
\end{cases}
$$

《算法统宗》（1592 年）把解法编成歌诀：「三人同行七十稀，五树梅花廿一枝，七子团圆正半月，除百零五便得知。」对应的计算是

$$
2 \times 70 + 3 \times 21 + 2 \times 15 = 140 + 63 + 30 = 233,
$$

再减去 $105$ 的倍数：$233 - 105 - 105 = 23$。这里 $70$、$21$、$15$ 分别是「除本数余一、除其余数皆尽」的数，$105 = 3 \cdot 5 \cdot 7$。秦九韶在 1247 年《数书九章》中用「大衍求一术」给出了一般算法。

## 定理与构造

> [!THEOREM] 定理 1（中国剩余定理）
> 设 $m_1, m_2, \dots, m_k$ 是两两互素的正整数，$M = m_1 m_2 \cdots m_k$。则对任意整数 $a_1, \dots, a_k$，同余方程组
>
> $$
> x \equiv a_i \pmod{m_i} \quad (1 \leqslant i \leqslant k)
> $$
>
> 有解，且模 $M$ 下解唯一。一个解是
>
> $$
> x \equiv \sum_{i=1}^k a_i M_i M_i^{-1} \pmod M,
> $$
>
> 其中 $M_i = \dfrac{M}{m_i}$，$M_i^{-1}$ 满足 $M_i M_i^{-1} \equiv 1 \pmod{m_i}$。

注意 $M_i^{-1}$ 是模 $m_i$ 的逆元：因为 $m_i$ 与其余 $m_j$ 都互素，$\gcd(M_i, m_i) = 1$，逆元存在且可用扩展欧几里得求出。

证明分三步。

**第一步，解存在。** 每个 $M_i^{-1}$ 存在，所以式子里的每一项都有意义，构造出的 $x$ 是一个整数。

**第二步，构造出的 $x$ 满足所有方程。** 固定 $j$。对 $i \neq j$，$M_i = \dfrac{M}{m_i}$ 含因子 $m_j$，所以 $M_i \equiv 0 \pmod{m_j}$，求和时除第 $j$ 项外全部消失。剩下

$$
x \equiv a_j M_j M_j^{-1} \equiv a_j \pmod{m_j}.
$$

对每个 $j$ 都成立，故 $x$ 是方程组的解。

**第三步，解唯一。** 设 $x_1, x_2$ 都是解，则对每个 $i$ 有 $x_1 \equiv x_2 \equiv a_i \pmod{m_i}$，即 $m_i \mid (x_1 - x_2)$。差是 $m_1, \dots, m_k$ 的公倍数，而它们两两互素，故

$$
M = \operatorname{lcm}(m_1,\dots,m_k) = m_1 m_2 \cdots m_k \mid (x_1 - x_2),
$$

即 $x_1 \equiv x_2 \pmod M$。$\square$

构造的关键是把「满足第 $i$ 个方程」与「不影响其他方程」分开：乘 $M_i$ 保证在其他模数下归零，乘 $M_i^{-1}$ 保证在 $m_i$ 下归一。各项相加，互不干扰。

## 例子

> [!EXAMPLE] 例 1（物不知数）
> 解 $x \equiv 2 \pmod 3$，$x \equiv 3 \pmod 5$，$x \equiv 2 \pmod 7$。

$M = 3\cdot 5\cdot 7 = 105$。

$$
M_1 = 35,\quad 35 \equiv 2 \pmod 3,\quad 2^{-1} \equiv 2 \pmod 3,
$$
$$
M_2 = 21,\quad 21 \equiv 1 \pmod 5,\quad 1^{-1} \equiv 1 \pmod 5,
$$
$$
M_3 = 15,\quad 15 \equiv 1 \pmod 7,\quad 1^{-1} \equiv 1 \pmod 7.
$$

于是

$$
x \equiv 2\cdot 35\cdot 2 + 3\cdot 21\cdot 1 + 2\cdot 15\cdot 1 = 140 + 63 + 30 = 233 \equiv 23 \pmod{105}.
$$

这正是歌诀里的 $70 = 35\cdot 2$、$21$、$15$ 与结果 $23$。

> [!EXAMPLE] 例 2
> 解 $59x \equiv 27 \pmod{91}$。

$91 = 7 \cdot 13$，原方程等价于

$$
\begin{cases}
59x \equiv 27 \pmod 7 \\
59x \equiv 27 \pmod{13}
\end{cases}
\iff
\begin{cases}
3x \equiv 6 \pmod 7 \\
7x \equiv 1 \pmod{13}
\end{cases}
\iff
\begin{cases}
x \equiv 2 \pmod 7 \\
x \equiv 2 \pmod{13}
\end{cases}
$$

$M = 91$，$M_1 = 13 \equiv 6 \pmod 7$，$6^{-1} \equiv 6 \pmod 7$；$M_2 = 7 \equiv 7 \pmod{13}$，$7^{-1} \equiv 2 \pmod{13}$。于是

$$
x \equiv 2\cdot 13\cdot 6 + 2\cdot 7\cdot 2 = 156 + 28 = 184 \equiv 2 \pmod{91}.
$$

直接验证：$59 \cdot 2 = 118 \equiv 27 \pmod{91}$。

这个例子说明先拆成素数幂模数、分别化简、再用 CRT 合并，是求解模合数同余方程的常用策略。

## 非互素模数

模数不互素时，方程组未必有解。对两个方程的情形

$$
\begin{cases}
x \equiv a \pmod{m_1} \\
x \equiv b \pmod{m_2}
\end{cases}
$$

有解当且仅当

$$
a \equiv b \pmod{\gcd(m_1,m_2)}.
$$

有解时，解在模 $\operatorname{lcm}(m_1,m_2)$ 下唯一。这是 §2.1「同时满足多个模数可合并为最小公倍数」与消去律的直接应用：两个条件在 $\gcd(m_1,m_2)$ 上必须相容，否则矛盾。

一般情形可以逐个方程合并：先检查两两相容，再把前两个方程合并成模 $\operatorname{lcm}$ 的一个方程，继续与下一个合并。若所有模数两两互素，$\operatorname{lcm}$ 就是乘积，退化为标准形式。

## 应用

CRT 在密码学里有大量应用。RSA 解密时若已知素数 $p, q$，可以用 CRT 把模 $n = pq$ 的幂运算拆成模 $p$ 和模 $q$ 的两次较小运算，再用 CRT 合并结果，速度约提升四倍。

它也用来组合费马小定理的结果。求 $3^{462} \bmod 253$：因 $253 = 11 \cdot 23$，$\varphi(11) = 10$，$\varphi(23) = 22$，由费马小定理

$$
3^{462} = 3^{10\cdot 46+2} \equiv 3^2 \equiv 9 \pmod{11}, \qquad
3^{462} = 3^{22\cdot 21} \equiv 1 \pmod{23}.
$$

解方程组 $x \equiv 9 \pmod{11}$，$x \equiv 1 \pmod{23}$。$M = 253$，$M_1 = 23 \equiv 1 \pmod{11}$，逆为 $1$；$M_2 = 11 \equiv 11 \pmod{23}$，$11^{-1} \equiv 21 \pmod{23}$。于是

$$
x \equiv 9\cdot 23\cdot 1 + 1\cdot 11\cdot 21 = 207 + 231 = 438 \equiv 185 \pmod{253}.
$$

即 $3^{462}$ 除以 $253$ 的余数是 $185$。这一路线把大模数的幂运算拆成两个小模数的问题，正是 CRT 的实用价值。
