---
title: "§2.1 同余的概念与性质"
description: "同余的定义与三种判定，等价关系，四则运算，模数变换，消去律，逆元与 Wilson 定理。"
subject: math
course: number-theory
chapter: 02-congruence
order: 1
updated: 2026-12-08
tags: [数论, 同余]
featured: false
---
## 定义与判定

带余除法把整数按除以 $n$ 的余数分成 $n$ 类。同余把「余数相同」写成等式，于是整除问题可以像等式一样演算。

> [!DEFINITION] 定义 1（同余）
> 设 $n \in \mathbb{Z}_{\text{>}0}$，$a, b \in \mathbb{Z}$。若 $n \mid (b-a)$，则称 $a$ 与 $b$ **模 $n$ 同余**，记作
>
> $$
> a \equiv b \pmod n.
> $$
>
> 若 $n \nmid (b-a)$，则称 $a$ 与 $b$ 模 $n$ **不同余**，记作 $a \not\equiv b \pmod n$。

定义本身只涉及整除，但有三个等价的判定方式，实际用哪个取决于已知什么。

> [!THEOREM] 定理 1（同余的三种刻画）
> 设 $a = q_1 n + r_1$，$b = q_2 n + r_2$，其中 $0 \leqslant r_1, r_2 < n$。以下三者等价：
>
> $$
> a \equiv b \pmod n \iff n \mid (b-a) \iff b = a + kn\ (k \in \mathbb{Z}) \iff r_1 = r_2.
> $$

前两个等价直接来自定义：$n \mid (b-a)$ 就是存在整数 $k$ 使 $b - a = kn$。第三个需要证明：由带余除法，

$$
b - a = (q_2 - q_1)n + (r_2 - r_1),
$$

若 $n \mid (b-a)$，则 $n \mid (r_2 - r_1)$。但 $|r_2 - r_1| < n$，所以只能 $r_2 - r_1 = 0$，即 $r_1 = r_2$。反过来若 $r_1 = r_2$，则 $b - a = (q_2 - q_1)n$，自然被 $n$ 整除。

「余数相同」这个刻画用得最多：判断 $29 \equiv 1 \pmod 7$，因为 $29 = 4\cdot 7 + 1$；判断 $23 \equiv -5 \pmod 7$，因为 $23 = 4\cdot 7 - 5$，$-5$ 在这个意义下就是余数 $2$。同余不要求两数相等，也不关心商差多少。

$n = 1$ 时任意两整数同余，$n = 2$ 时同余就是同奇偶。模数取正整数，遇到负数时按 $n \mid (b-a) \iff |n| \mid (b-a)$ 化归。

**日期问题**。2003 年 5 月 9 日是星期五，问第 $2^{2003}$ 天是星期几？星期以 $7$ 为周期，问题就是求 $2^{2003} \bmod 7$。由 $2^3 = 8 \equiv 1 \pmod 7$，且 $2003 = 3 \cdot 667 + 2$，

$$
2^{2003} = \left(2^3\right)^{667} \cdot 2^2 \equiv 1^{667} \cdot 4 \equiv 4 \pmod 7.
$$

星期五往后数四天是星期二。这里用的正是「同余可相乘」，下节给出证明。

## 同余是等价关系

固定模数 $n$，同余满足自反、对称、传递三条，因此是 $\mathbb{Z}$ 上的等价关系。

- **自反**：$n \mid 0$，故 $a \equiv a \pmod n$。
- **对称**：$n \mid (b-a) \Rightarrow n \mid (a-b)$，故 $a \equiv b \Rightarrow b \equiv a$。
- **传递**：$n \mid (b-a)$ 且 $n \mid (c-b)$，则 $n \mid (b-a)+(c-b) = c-a$，故 $a \equiv c$。

等价关系把 $\mathbb{Z}$ 划分成互不相交的等价类，即模 $n$ 的同余类。每一类里的数彼此同余，不同类的数彼此不同余。这是剩余类概念的基础，下一节专门展开。

## 四则运算

> [!THEOREM] 定理 2（同余与加减乘）
> 设 $n \in \mathbb{Z}_{\text{>}0}$，$a \equiv b \pmod n$，$c \equiv d \pmod n$，$k \in \mathbb{Z}$，则
>
> $$
> a \pm c \equiv b \pm d \pmod n, \qquad ac \equiv bd \pmod n.
> $$
>
> 特别地 $a + k \equiv b + k \pmod n$，$ak \equiv bk \pmod n$，$a^l \equiv b^l \pmod n$（$l \in \mathbb{Z}_{\text{>}0}$）。

证明用整除的线性性。加法：

$$
(a+c)-(b+d) = (a-b)+(c-d),
$$

右边两项都被 $n$ 整除，和也被 $n$ 整除。乘法用一个常见的「插项」技巧：

$$
ac - bd = a(c-d) + d(a-b),
$$

同样被 $n$ 整除。取 $c = d = k$ 得到加减 $k$ 的结论；反复用乘法得到幂的结论。

多项式可以直接代入。若 $x \equiv y \pmod m$ 且 $a_i \equiv b_i \pmod m$（$0 \leqslant i \leqslant k$），则

$$
a_0 + a_1x + \cdots + a_kx^k \equiv b_0 + b_1y + \cdots + b_ky^k \pmod m.
$$

逐项用 $x^i \equiv y^i$ 与 $a_i \equiv b_i$ 相乘，再逐项相加即可。这条推论是后面弃九法、快速幂和多项式同余方程的依据。

同余式也能移项：$a + c \equiv b$ 等价于 $a \equiv b - c$，因为 $c - c \equiv 0$。加减乘三种运算都能逐项进行，这使同余式在形式上很像等式。除法是唯一的例外。

利用幂的同余可以降幂。求 $3^{100} + 2^{50}$ 除以 $7$ 的余数：$3^6 = 729 \equiv 1 \pmod 7$，故 $3^{100} = 3^{6\cdot 16+4} \equiv 3^4 \equiv 4$；$2^3 = 8 \equiv 1 \pmod 7$，故 $2^{50} = 2^{3\cdot 16+2} \equiv 2^2 \equiv 4$。于是原式 $\equiv 4 + 4 = 8 \equiv 1 \pmod 7$。指数很大时，只要找到幂回到 $1$ 的周期，就能把指数压到很小。

## 模数的变换

同余式可以换模数：模数变大或变小，同余关系如何变化？

> [!THEOREM] 定理 3（模数变换）
> 设 $a \equiv b \pmod n$，$m$ 为正整数。
>
> 1. 若 $m \mid n$，则 $a \equiv b \pmod m$。
> 2. 对任意非零整数 $t$，$a \equiv b \pmod n \iff at \equiv bt \pmod{nt}$。
> 3. 对任意正整数 $l$，$a \equiv b \pmod{n^l} \Rightarrow a \equiv b \pmod n$。
> 4. $\gcd(a,n) = \gcd(b,n)$。

前三条都直接从整除关系推出。第一条：$m \mid n$ 且 $n \mid (a-b)$，故 $m \mid (a-b)$。第二条：$n \mid (a-b)$ 当且仅当 $nt \mid t(a-b)$。第三条是第一条取 $m = n$ 的情形。第四条用 $a = b + kn$：

$$
\gcd(a,n) = \gcd(b+kn, n) = \gcd(b,n).
$$

「同时满足多个模数」可以合并。设 $m_1, \dots, m_k$ 都是正整数，则

$$
a \equiv b \pmod{m_i}\ (1 \leqslant i \leqslant k) \iff a \equiv b \pmod{\operatorname{lcm}(m_1,\dots,m_k)}.
$$

「$\Leftarrow$」方向：$\operatorname{lcm}$ 是每个 $m_i$ 的倍数，用定理 3(1) 即可。「$\Rightarrow$」方向：每个 $m_i \mid (a-b)$，所以 $a-b$ 是它们的公倍数，最小公倍数当然整除 $a-b$。这个结论在求解同余方程组时会反复用到。

## 消去律

加法可以消去，乘法不行。

> [!WARNING] 反例
> 取模数 $4$，$a = 1$，$b = 3$，$c = 2$，有
>
> $$
> 2 \cdot 1 \equiv 2 \cdot 3 \pmod 4,
> $$
>
> 但约去 $2$ 得到 $1 \equiv 3 \pmod 4$，不成立。原因是 $2$ 与 $4$ 不互素。

> [!THEOREM] 定理 4（消去律）
> 设 $m \in \mathbb{Z}_{\text{>}0}$，$a, b, k \in \mathbb{Z}$。若 $ak \equiv bk \pmod m$，则
>
> $$
> a \equiv b \pmod{\frac{m}{\gcd(k,m)}}.
> $$
>
> 特别地，若 $\gcd(k,m) = 1$，则 $a \equiv b \pmod m$。

证明：记 $d = \gcd(k,m)$，写 $m = dm'$，$k = dk'$，则 $\gcd(k',m') = 1$。条件 $m \mid k(a-b)$ 化为 $dm' \mid dk'(a-b)$，即 $m' \mid k'(a-b)$。由互素约去 $k'$ 得 $m' \mid (a-b)$，正是 $a \equiv b \pmod{m/d}$。取 $d = 1$ 就得到互素情形。

互素时约分畅通，这是模素数运算比模合数运算好用的根本原因：$m = p$ 为素数时，$1 \leqslant k \leqslant p-1$ 全都与 $p$ 互素；$m$ 为合数时，与 $m$ 有公因子的因子会出问题。

## 逆元

消去律的另一种说法是：与模数互素的因子有乘法逆元。

> [!THEOREM] 定理 5（逆元的存在与唯一）
> 设 $m \in \mathbb{Z}_{\text{>}0}$，$\gcd(a,m) = 1$，则在模 $m$ 的意义下存在唯一的整数 $a^{-1}$，使
>
> $$
> aa^{-1} \equiv a^{-1}a \equiv 1 \pmod m.
> $$
>
> 若 $\gcd(a,m) \neq 1$，则 $a$ 没有模 $m$ 的逆元。

存在性由裴蜀定理保证：$\gcd(a,m)=1$ 时存在 $x_0, y_0$ 使 $ax_0 + my_0 = 1$，取 $a^{-1} = x_0$，则 $ax_0 \equiv 1 \pmod m$。唯一性：若 $x_1, x_2$ 都满足 $ax_i \equiv 1$，则

$$
x_1 \equiv x_1(ax_2) \equiv (x_1a)x_2 \equiv x_2 \pmod m.
$$

因此逆元在模 $m$ 意义下唯一。若 $\gcd(a,m) = d > 1$，则 $ax \equiv 1 \pmod m$ 要求 $d \mid 1$，矛盾，所以逆元不存在。

模 $7$ 时 $1,2,3,4,5,6$ 的逆元分别是 $1,4,5,2,3,6$；模 $12$ 时只有 $1,5,7,11$ 可逆，且各自的逆元就是自身——因为这几个数满足 $x^2 \equiv 1 \pmod{12}$。逆元可用扩展欧几里得算法求出；模素数 $p$ 时也可用费马小定理写成 $a^{p-2} \pmod p$。

## Wilson 定理

逆元的一个经典应用是 Wilson 定理。

> [!THEOREM] 定理 6（Wilson 定理）
> 设 $p$ 为素数，则
>
> $$
> (p-1)! \equiv -1 \pmod p.
> $$

$p = 2$ 时 $(2-1)! = 1 \equiv -1 \pmod 2$，成立。设 $p \geqslant 3$。对 $1 \leqslant a \leqslant p-1$，$\gcd(a,p)=1$，故 $a$ 有唯一的逆元 $a^{-1} \in \{1, \dots, p-1\}$。

$a$ 与自身互为逆元当且仅当 $a^2 \equiv 1 \pmod p$，即 $p \mid (a-1)(a+1)$。因为 $p$ 是素数，这等价于 $a \equiv 1 \pmod p$ 或 $a \equiv -1 \pmod p$。

也就是说，只有 $1$ 与 $p-1$ 自逆。其余 $2, 3, \dots, p-2$ 共 $p-3$ 个数两两配对，每对乘积 $\equiv 1 \pmod p$，于是

$$
(p-1)! \equiv 1 \cdot (2\cdots(p-2)) \cdot (p-1) \equiv 1 \cdot 1 \cdot (p-1) \equiv -1 \pmod p.
$$

Wilson 定理给出了一个素性判别条件，但阶乘增长太快，实际判素数不用它，而用后面费马小定理引出的 Miller–Rabin 检测。

## 弃九法

用同余可以解释十进制的整除判定。

> [!EXAMPLE] 例 1
> 计算 $1234 \times 5678$，某人给出 $7005652$，判断对错。

因为 $10 \equiv 1 \pmod 9$，对任意 $i \geqslant 0$ 有 $10^i \equiv 1 \pmod 9$。把整数写成十进制展开 $n = a_k10^k + \cdots + a_1 10 + a_0$，则

$$
n \equiv a_k + \cdots + a_1 + a_0 \pmod 9.
$$

即任何整数与其各位数字之和模 $9$ 同余。于是

$$
1234 \equiv 1+2+3+4 = 10 \equiv 1 \pmod 9, \qquad 5678 \equiv 5+6+7+8 = 26 \equiv 8 \pmod 9.
$$

若乘积正确，它应满足 $x \equiv 1 \cdot 8 \equiv 8 \pmod 9$。而 $7005652$ 的数字和为 $7+0+0+5+6+5+2 = 25 \equiv 7 \pmod 9$，与 $8$ 不符，结果有误。

弃九法只能否定、不能肯定：把正确结果 $7006652$ 写成 $7006625$，数字和都是 $26 \equiv 8$，弃九法查不出来。同理可得以 $9$ 或 $3$ 整除的充要条件是各位数字之和被 $9$ 或 $3$ 整除；由 $100 \equiv 0 \pmod 4$ 得末两位被 $4$ 整除当且仅当原数被 $4$ 整除。原理都是先把 $10$ 化成模 $m$ 下的简单值，再按十进制展开。
