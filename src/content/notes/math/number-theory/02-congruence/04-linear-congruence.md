---
title: "§2.4 一次同余方程"
description: "线性同余方程的可解条件、解的个数与通解，以及用扩展欧几里得求解。"
subject: math
course: number-theory
chapter: 02-congruence
order: 4
updated: 2026-12-08
tags: [数论, 同余]
featured: false
---
## 问题

一次同余方程要解的是

$$
ax \equiv b \pmod m \quad (m \in \mathbb{Z}_{\text{>}0}),
$$

即找整数 $x$ 使 $m \mid (ax - b)$。写成等式，就是存在整数 $y$ 使

$$
ax + my = b.
$$

这是二元一次不定方程，§1.2 已经给出它的完整解法。这里把结论翻译成同余的语言。

> [!DEFINITION] 定义 1（线性同余式）
> 设 $a, b \in \mathbb{Z}$，$m \in \mathbb{Z}_{\text{>}0}$，且 $a \not\equiv 0 \pmod m$，称 $ax \equiv b \pmod m$ 为模 $m$ 的**线性同余式**。

## 可解条件与解数

> [!THEOREM] 定理 1
> 同余方程 $ax \equiv b \pmod m$ 有解当且仅当
>
> $$
> \gcd(a,m) \mid b.
> $$
>
> 有解时，在模 $m$ 的意义下恰有 $d = \gcd(a,m)$ 个解。

记 $d = \gcd(a,m)$。由 $ax + my = b$ 有整数解当且仅当 $d \mid b$（裴蜀定理的推论），这就是可解条件。

解数的论证分两步。设 $x_0$ 是一个解。对任意整数 $t$，

$$
x = x_0 + t\frac{m}{d}
$$

也是解，因为 $a\left(x_0 + t\frac{m}{d}\right) - ax_0 = t\frac{a}{d}m$ 被 $m$ 整除。这些解模 $m$ 下只有 $d$ 个不同：取 $t = 0, 1, \dots, d-1$ 得到的 $d$ 个数两两不同余，取 $t = d$ 就回到 $x_0$。

反过来，若 $x$ 与 $x_0$ 都是解，则 $a(x - x_0) \equiv 0 \pmod m$，即 $m \mid a(x-x_0)$。写 $a = da'$、$m = dm'$，$\gcd(a',m') = 1$，得 $m' \mid (x-x_0)$，即 $x = x_0 + tm' = x_0 + t\frac{m}{d}$。所以所有解都在上面列出的 $d$ 个里。

> [!THEOREM] 定理 2（通解）
> 设 $d = \gcd(a,m) \mid b$，$x_0$ 是
>
> $$
> \frac{a}{d}\,x \equiv \frac{b}{d} \pmod{\frac{m}{d}}
> $$
>
> 的一个解，则 $ax \equiv b \pmod m$ 的全部解为
>
> $$
> x \equiv x_0 + t\frac{m}{d} \pmod m, \qquad t = 0, 1, \dots, d-1.
> $$

约去 $d$ 后，系数 $a/d$ 与模数 $m/d$ 互素，方程有唯一解 $x_0$，可用逆元求出；再按定理 1 补上 $d$ 个解。

## 求解步骤

求解 $ax \equiv b \pmod m$ 的流程：

1. 算 $d = \gcd(a,m)$。若 $d \nmid b$，无解。
2. 约去 $d$，化为 $\dfrac{a}{d}x \equiv \dfrac{b}{d} \pmod{\dfrac{m}{d}}$，此时系数与模数互素。
3. 用扩展欧几里得求 $\left(\dfrac{a}{d}\right)^{-1} \bmod \dfrac{m}{d}$，得 $x_0 \equiv \dfrac{b}{d} \cdot \left(\dfrac{a}{d}\right)^{-1} \pmod{\dfrac{m}{d}}$。
4. 写出模 $m$ 下的 $d$ 个解 $x_0 + t\dfrac{m}{d}$（$t = 0,\dots,d-1$）。

> [!EXAMPLE] 例 1
> 解 $6x \equiv 2 \pmod 8$。

$d = \gcd(6,8) = 2 \mid 2$，有两个解。约去 $2$ 得 $3x \equiv 1 \pmod 4$。由 $3 \cdot 3 = 9 \equiv 1 \pmod 4$ 知 $3^{-1} \equiv 3 \pmod 4$，故 $x_0 = 3$。模 $8$ 的全部解为

$$
x \equiv 3 + t\cdot\frac{8}{2} = 3 + 4t \pmod 8, \qquad t = 0, 1,
$$

即 $x \equiv 3$ 或 $7 \pmod 8$。验证：$6\cdot 3 = 18 \equiv 2$，$6\cdot 7 = 42 \equiv 2 \pmod 8$。

> [!EXAMPLE] 例 2
> 解 $32x \equiv 12 \pmod 8$。

$32 \equiv 0 \pmod 8$，左边恒为 $0$，而 $12 \equiv 4 \pmod 8$，无解。用判别条件看：$\gcd(32,8) = 8 \nmid 12$，同样无解。

互素情形最简单：$\gcd(a,m) = 1$ 时对任意 $b$ 都有唯一解

$$
x \equiv a^{-1}b \pmod m.
$$

求逆元有两条路：扩展欧几里得解 $ax + my = 1$；模素数 $p$ 时用费马小定理 $a^{-1} \equiv a^{p-2} \pmod p$，配合快速幂。$\gcd(a,m) \neq 1$ 时没有逆元，必须按上面的流程先约再去。

## 与不定方程的关系

把 $ax \equiv b \pmod m$ 写成 $ax + my = b$，解的结构完全对应：

| 同余方程 | 不定方程 |
| --- | --- |
| $ax \equiv b \pmod m$ | $ax + my = b$ |
| 有解条件 $\gcd(a,m) \mid b$ | 有整数解条件 $\gcd(a,m) \mid b$ |
| 模 $m$ 下 $d$ 个解 | 通解 $x = x_0 + \frac{m}{d}t,\ y = y_0 - \frac{a}{d}t$ |

不定方程的通解含一个自由参数 $t \in \mathbb{Z}$，给出无穷多组整数解；同余方程把相差 $\frac{m}{d}$ 倍数的解视为同一个，于是只剩 $d$ 个。两者是同一件事的两种记法。

一次同余方程组则需要同时满足多个同余条件。当模数两两互素时，中国剩余定理给出统一解法，见 §2.5。
