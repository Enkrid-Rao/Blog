---
title: "§1.2 最大公约数与欧几里得算法"
description: "gcd、裴蜀定理与扩展欧几里得：把除法倒过来用。"
subject: math
course: number-theory
chapter: 01-divisibility
order: 2
updated: 2026-09-23
tags: [数论, 整除]
featured: true
---
## 最大公约数与最小公倍数

一个整数同时整除几个整数，是数论里最常见的约束。最大公约数把这个约束压成单个整数，最小公倍数把「同时是倍数」压成单个倍数，两者互为对偶。

> [!DEFINITION] 定义 1（gcd 与 lcm）
> 设 $a, b$ 是不全为零的整数。$a, b$ 的公约数中最大的一个称为**最大公约数**，记作 $\gcd(a, b)$；公共倍数中最小的正数称为**最小公倍数**，记作 $\operatorname{lcm}(a, b)$。
>
> $$
> \gcd(a,b) = \max\{d \in \mathbb{Z}_{\text{>}0} : d \mid a,\ d \mid b\}.
> $$

最大公约数确实存在：公约数都非零且不超过 $\min(|a|,|b|)$，这个集合非空（含 $1$）又有上界，故最大值取得到。约定 $\gcd(a, 0) = |a|$；$a, b$ 全为零时公约数没有上界，故不定义。由定义直接得到 $\gcd(a,b) = \gcd(|a|,|b|) = \gcd(b,a)$，讨论时可以只考虑非负整数。

gcd 与 lcm 都能推广到多个整数，并且可以逐个合并：

$$
\gcd(a,b,c) = \gcd(\gcd(a,b), c).
$$

lcm 同理。下面的讨论只写两个数，多个数的情形反复合并即可。

若 $\gcd(a,b) = 1$，称 $a$ 与 $b$ **互素**。互素不要求各自是素数：$8$ 与 $15$ 互素，而两者都是合数。互素还有一个好用的推论：若 $\gcd(a,b) = 1$、$a \mid c$ 且 $b \mid c$，则 $ab \mid c$。写 $c = ak$，由 $b \mid ak$ 与 $\gcd(a,b) = 1$ 得 $b \mid k$，于是 $k = bl$，$c = abl$。这个结论说明互素的两个约束可以直接相乘合并。

最大公约数最重要的性质是：若 $d \mid a$ 且 $d \mid b$，则 $d \mid \gcd(a,b)$。它把「同时整除」换成「整除 gcd」，后面反复用到。这条性质也说明 $\gcd(a,b)$ 是 $a, b$ 的公约数在整除意义下的「最大者」，比单纯比较数值更强。

两个数的乘积与 gcd、lcm 之间有一个恒等式。不妨设 $a, b > 0$，令 $d = \gcd(a,b)$，$a = da'$，$b = db'$，则 $\gcd(a',b') = 1$。数 $M = da'b'$ 满足

$$
M = a b' = b a',
$$

故 $M$ 是公共倍数。设 $N$ 是任一正的公共倍数，写 $N = ak = bl$，则 $a'k = b'l$。由 $\gcd(a',b')=1$ 得 $b' \mid k$，写 $k = b't$（$t \geqslant 1$），于是 $N = ab't = Mt \geqslant M$。所以 $M$ 是最小公倍数，即

$$
\gcd(a,b) \cdot \operatorname{lcm}(a,b) = ab.
$$

例如 $\gcd(12, 18) = 6$，$\operatorname{lcm}(12, 18) = 36$，而 $6 \cdot 36 = 216 = 12 \cdot 18$。实际计算时总先求 gcd，再用 $ab / \gcd$ 得到 lcm，因为求 gcd 的算法更快。

上面的证明还顺带得到 $\operatorname{lcm}$ 的「包含」性质：任何正的公共倍数 $N$ 都等于 $Mt$，即都是 $\operatorname{lcm}(a,b)$ 的倍数。这与 gcd 的性质对偶——公约数整除 gcd，lcm 整除公倍数。

## 裴蜀定理

> [!THEOREM] 定理 1（裴蜀定理）
> 设 $a, b$ 不全为零，则存在整数 $u, v$ 使
>
> $$
> au + bv = \gcd(a,b).
> $$

> [!PROOF] 证明
> 考虑 $a, b$ 的所有正线性组合
>
> $$
> S = \{au + bv : u, v \in \mathbb{Z},\ au + bv > 0\}.
> $$
>
> $|a|$ 或 $|b|$ 属于 $S$，故 $S$ 非空，取最小元 $d = au_0 + bv_0$。
>
> 对 $a$ 作带余除法：$a = qd + r$，$0 \leqslant r < d$。则
>
> $$
> r = a - qd = a(1 - qu_0) + b(-qv_0),
> $$
>
> 仍是 $a, b$ 的整系数线性组合。若 $r > 0$，则 $r \in S$ 且 $r < d$，与 $d$ 的最小性矛盾；故 $r = 0$，$d \mid a$。同理 $d \mid b$。
>
> 于是 $d$ 是公约数，$d \leqslant \gcd(a,b)$。另一方面 $\gcd(a,b)$ 整除 $a$ 与 $b$，故整除 $au_0 + bv_0 = d$，即 $\gcd(a,b) \leqslant d$。两者相等。$\square$

证明的后半段说明了一件更强的事：$a, b$ 的所有整系数线性组合恰好是 $\gcd(a,b)$ 的全部倍数。一边显然，因为 gcd 整除每个组合；另一边由 $au + bv = \gcd$ 两边乘任意整数得到。所以

$$
\{au + bv : u, v \in \mathbb{Z}\} = \gcd(a,b)\,\mathbb{Z}.
$$

取 $a = 6$、$b = 10$，则 $\gcd = 2$，而 $2 = 6 \cdot 2 + 10 \cdot (-1)$。

裴蜀定理也是线性丢番图方程的理论基础。方程

$$
ax + by = c
$$

有整数解的充要条件是 $\gcd(a,b) \mid c$。必要性来自 gcd 整除左边；充分性则由 $au_0 + bv_0 = \gcd(a,b)$ 两边乘 $c / \gcd(a,b)$ 得到。所以「能否表示成线性组合」这件事，完全由 gcd 决定，与 $a, b$ 的具体大小无关。

两个推论常用。其一，$\gcd(a,b) = 1$ 当且仅当存在 $u, v$ 使 $au + bv = 1$。其二，若 $a \mid bc$ 且 $\gcd(a,b) = 1$，则 $a \mid c$：把 $au + bv = 1$ 两边乘 $c$ 得

$$
c = a(cu) + (bc)v,
$$

右边两项都被 $a$ 整除。后一条就是欧几里得引理，证明算术基本定理时要用。

求解 $au + bv = \gcd(a,b)$ 的那组 $u, v$ 不必唯一。若 $(u_0, v_0)$ 是一组解，则对任意整数 $k$，

$$
\left(u_0 + k\frac{b}{d},\ v_0 - k\frac{a}{d}\right), \qquad d = \gcd(a,b)
$$

也是解，代入即可验证。也就是说，解集是一条「等差方向」上的整点。

## 欧几里得算法

> [!THEOREM] 定理 2
> 设 $b > 0$，$a = qb + r$，$0 \leqslant r < b$，则
>
> $$
> \gcd(a,b) = \gcd(b,r).
> $$

设 $d$ 是 $a, b$ 的公约数，则 $d \mid (a - qb) = r$，故 $d$ 也是 $b, r$ 的公约数。反之若 $d \mid b$、$d \mid r$，则 $d \mid (qb + r) = a$。两边的公约数集合完全相同，最大值自然相同。

有了这条定理，求 gcd 不需要分解质因数。分解本身是困难问题，而欧几里得算法只做除法，这就是它在密码学与算法竞赛里频繁出现的原因。

反复使用这条定理，把 $(a,b)$ 换成 $(b, a \bmod b)$，余数严格下降，最终为 $0$：

$$
\gcd(a,b) = \gcd(b, a \bmod b) = \gcd(a \bmod b,\ b \bmod (a \bmod b)) = \cdots
$$

最后一步形如 $\gcd(g, 0)$，答案就是 $g$。以 $12345$ 与 $6789$ 为例：

$$
\begin{aligned}
12345 &= 1 \cdot 6789 + 5556, \\
6789 &= 1 \cdot 5556 + 1233, \\
5556 &= 4 \cdot 1233 + 624, \\
1233 &= 1 \cdot 624 + 609, \\
624 &= 1 \cdot 609 + 15, \\
609 &= 40 \cdot 15 + 9, \\
15 &= 1 \cdot 9 + 6, \\
9 &= 1 \cdot 6 + 3, \\
6 &= 2 \cdot 3 + 0,
\end{aligned}
$$

故 $\gcd(12345, 6789) = 3$。八步之内就把两个五位数压到了个位。

复杂度：设 $a > b > 0$，两步之后新出现的余数 $r'$ 满足 $r' < b/2$。事实上 $b = q'r + r'$；若 $r \leqslant b/2$，则 $r' < r \leqslant b/2$；若 $r > b/2$，则 $q' = 1$，$r' = b - r < b/2$。因此每两次除法，较大的数至少减半，迭代次数为 $O(\log \min(a,b))$。最坏情形是相邻的两个斐波那契数，此时每步的商都是 $1$，下降最慢。

这个界相当宽松。$64$ 位整数的情形下，步数不超过九十左右，一次 gcd 的时间可以当作常数。扩展欧几里得只多出一步回代，开销同阶。

把除法倒过来用，就得到扩展欧几里得：递归求 $\gcd(b, a \bmod b)$ 的解，再回代出原问题的解。

递归的终点是 $b = 0$ 的情形。此时 $\gcd(a,0) = a$，而 $a \cdot 1 + 0 \cdot 0 = a$，所以取 $x = 1$、$y = 0$ 就是一组解。这个边界不需要算逆元，也不需要额外的特判。

```cpp
// 返回 gcd(a, b)，并给出一组满足 ax + by = gcd(a, b) 的解
long long extgcd(long long a, long long b, long long &x, long long &y) {
    if (b == 0) { x = 1; y = 0; return a; }
    long long x1, y1;
    long long g = extgcd(b, a % b, x1, y1);
    x = y1;
    y = x1 - (a / b) * y1;
    return g;
}
```

递归解出 $b x_1 + (a \bmod b) y_1 = g$ 之后回代。设 $a = qb + r$，则

$$
g = bx_1 + ry_1 = bx_1 + (a - qb)y_1 = ay_1 + b(x_1 - qy_1),
$$

故 $x = y_1$，$y = x_1 - qy_1$，正是代码里的两行。函数要求 $a, b \geqslant 0$；负数先取绝对值，最后把符号还给 $x, y$。若输入接近 `long long` 上限，$q \cdot y_1$ 可能溢出，需要换成 `__int128` 或限制取值范围。

## 求逆元

> [!EXAMPLE] 例 1
> 解同余方程 $17x \equiv 1 \pmod{31}$。

先算 $\gcd(17, 31)$：

$$
\begin{aligned}
31 &= 1 \cdot 17 + 14, \\
17 &= 1 \cdot 14 + 3, \\
14 &= 4 \cdot 3 + 2, \\
3 &= 1 \cdot 2 + 1, \\
2 &= 2 \cdot 1 + 0.
\end{aligned}
$$

最大公约数为 $1$，故 $17$ 在模 $31$ 下可逆。回代：

$$
\begin{aligned}
1 &= 3 - 2 \\
&= 3 - (14 - 4 \cdot 3) = 5 \cdot 3 - 14 \\
&= 5(17 - 14) - 14 = 5 \cdot 17 - 6 \cdot 14 \\
&= 5 \cdot 17 - 6(31 - 17) = 11 \cdot 17 - 6 \cdot 31.
\end{aligned}
$$

即 $11 \cdot 17 \equiv 1 \pmod{31}$，所以 $x \equiv 11 \pmod{31}$。验证：$11 \cdot 17 = 187 = 6 \cdot 31 + 1$。通解为

$$
x = 11 + 31t, \qquad t \in \mathbb{Z}.
$$

一般地，$ax \equiv b \pmod m$ 有解当且仅当 $\gcd(a,m) \mid b$：若 $g = \gcd(a,m)$ 整除 $b$，先把方程除以 $g$，化为模 $m/g$ 下的情形，此时系数与模数互素，两边乘逆元即可；若不整除，左边的值恒为 $g$ 的倍数，右边不是，无解。有解时模 $m$ 下恰有 $g$ 个解，形式为 $x_0 + k(m/g)$，$k = 0, 1, \dots, g-1$。

$m$ 为素数且 $a \not\equiv 0 \pmod m$ 时 $\gcd(a,m) = 1$，解唯一，就是 $b$ 乘以 $a$ 的逆元。此时逆元也可用费马小定理写成 $a^{m-2} \bmod m$，但扩展欧几里得对合数模同样有效，适用范围更广。

把模 $m$ 下与 $m$ 互素的数放在一起，乘法有单位元 $1$，每个元素有逆元，构成模 $m$ 的乘法群。求逆元就是在这个群里计算 $-1$ 次幂，它的存在性完全由裴蜀定理保证。这也是后面讨论原根、离散对数的前提。

扩展欧几里得同时返回 gcd 和系数，所以求逆元时不必先单独判断可逆性：返回值为 $1$ 就可逆，否则不可逆，顺便得到约分所需的 gcd。
