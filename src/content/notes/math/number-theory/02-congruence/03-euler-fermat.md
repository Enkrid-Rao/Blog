---
title: "§2.3 欧拉定理与费马小定理"
description: "既约剩余系上的幂运算：欧拉定理、费马小定理，以及快速幂与素性检测。"
subject: math
course: number-theory
chapter: 02-congruence
order: 3
updated: 2026-12-08
tags: [数论, 同余]
featured: false
---
## 欧拉定理

既约剩余系上的乘法封闭，且每个元素可逆。把整个缩系的元素乘起来，再拿一个与模数互素的数去乘，会得到同一个缩系——这个简单的观察就是欧拉定理的全部。

> [!THEOREM] 定理 1（欧拉定理）
> 设 $n$ 为正整数，$a$ 为整数且 $\gcd(a,n) = 1$，则
>
> $$
> a^{\varphi(n)} \equiv 1 \pmod n.
> $$

证明：取模 $n$ 的一个既约剩余系 $b_1, b_2, \dots, b_s$，其中 $s = \varphi(n)$。由 §2.2 定理 2，$ab_1, ab_2, \dots, ab_s$ 也是模 $n$ 的既约剩余系。两个缩系的元素只是排列不同，故它们的乘积模 $n$ 相等：

$$
b_1 b_2 \cdots b_s \equiv (ab_1)(ab_2)\cdots(ab_s) \equiv a^s\, b_1 b_2 \cdots b_s \pmod n.
$$

每个 $b_i$ 与 $n$ 互素，它们的乘积也与 $n$ 互素，可以在同余式两边约去，得 $a^s \equiv 1 \pmod n$，即 $a^{\varphi(n)} \equiv 1 \pmod n$。$\square$

例子：$m = 11$，$a = 2$，$\gcd(2,11) = 1$，$\varphi(11) = 10$，故 $2^{10} \equiv 1 \pmod{11}$。对任意与 $23$ 互素的 $a$，$\varphi(23) = 22$，故 $a^{22} \equiv 1 \pmod{23}$。

欧拉定理把指数压到 $\varphi(n)$ 以内：若 $a^{\varphi(n)} \equiv 1$，则

$$
a^k \equiv a^{\,k \bmod \varphi(n)} \pmod n \quad (\gcd(a,n) = 1).
$$

例如求 $3^{1000} \bmod 7$：$\varphi(7) = 6$，$1000 \equiv 4 \pmod 6$，故 $3^{1000} \equiv 3^4 = 81 \equiv 4 \pmod 7$。注意降幂的前提是 $\gcd(a,n) = 1$；若底数与模数不互素，不能直接套用。

## 费马小定理

模数为素数时，欧拉函数有最简单的形式 $\varphi(p) = p-1$，欧拉定理随之化简。

> [!THEOREM] 定理 2（费马小定理）
> 设 $p$ 为素数，则对任意整数 $a$，
>
> $$
> a^p \equiv a \pmod p.
> $$
>
> 若进一步有 $p \nmid a$，则
>
> $$
> a^{p-1} \equiv 1 \pmod p.
> $$

证明分两种情形。若 $p \mid a$，则 $a^p \equiv 0 \equiv a \pmod p$。若 $p \nmid a$，则 $\gcd(a,p) = 1$，由欧拉定理得 $a^{\varphi(p)} = a^{p-1} \equiv 1 \pmod p$，两边乘 $a$ 得 $a^p \equiv a \pmod p$。$\square$

第二种形式常用于求逆元：$p \nmid a$ 时，$a^{p-2}$ 满足 $a \cdot a^{p-2} \equiv 1 \pmod p$，所以

$$
a^{-1} \equiv a^{p-2} \pmod p.
$$

这给出了模素数求逆的幂算法，与扩展欧几里得互为补充：前者只需快速幂，后者对合数模也适用。

费马小定理还能反着用来判断素数。若 $n$ 是素数，则对任意 $a$ 有 $a^{n-1} \equiv 1 \pmod n$（$n \nmid a$）。因此若找到某个 $a$ 使 $a^{n-1} \not\equiv 1 \pmod n$，即可断定 $n$ 不是素数。但反过来不成立：存在合数 $n$ 使上式对所有与 $n$ 互素的 $a$ 都成立，这类数称为 Carmichael 数，最小的是 $561 = 3 \cdot 11 \cdot 17$。所以单靠费马检测不可靠，实用中要用 Miller–Rabin 算法。

## 快速幂

欧拉定理与费马小定理都要算高次幂，$a^k \bmod m$ 直接乘 $k$ 次太慢。快速幂把指数写成二进制，把 $k$ 次乘法降到 $O(\log k)$ 次。

设

$$
k = n_t 2^t + n_{t-1} 2^{t-1} + \cdots + n_1 2 + n_0, \qquad n_i \in \{0,1\},
$$

则

$$
a^k = a^{n_t 2^t} \cdot a^{n_{t-1} 2^{t-1}} \cdots a^{n_1 2} \cdot a^{n_0}.
$$

逐项平方 $a, a^2, a^4, \dots$ 得到 $a^{2^i}$，只在 $n_i = 1$ 时把当前项乘进结果，每一步都对 $m$ 取模。

```cpp
// 计算 a^k mod m，复杂度 O(log k)
long long mod_pow(long long a, long long k, long long m) {
    long long res = 1 % m;
    a %= m;
    while (k > 0) {
        if (k & 1) res = (__int128)res * a % m;
        a = (__int128)a * a % m;
        k >>= 1;
    }
    return res;
}
```

乘两个接近 $m$ 的数可能溢出，用 `__int128` 中转；若 $m$ 较小（如 $m < 2^{31}$），普通的 `long long` 也够。

> [!EXAMPLE] 例 1
> 求 $3^{100} \bmod 7$。$100$ 的二进制是 $1100100 = 64 + 32 + 4$。依次平方：
>
> $$
> 3^1 \equiv 3,\quad 3^2 \equiv 2,\quad 3^4 \equiv 4,\quad 3^8 \equiv 2,\quad 3^{16} \equiv 4,\quad 3^{32} \equiv 2,\quad 3^{64} \equiv 4 \pmod 7.
> $$
>
> 取 $n_2 = n_5 = n_6 = 1$ 对应的项：$3^{100} \equiv 3^4 \cdot 3^{32} \cdot 3^{64} \equiv 4 \cdot 2 \cdot 4 = 32 \equiv 4 \pmod 7$，与 §2.1 用 $3^6 \equiv 1$ 降幂的结果一致。

快速幂还用来实现 Miller–Rabin 检测。设待检数 $n$ 为奇数，写 $n-1 = 2^s d$，$d$ 为奇数。对基数 $a$，计算序列

$$
a^d,\ a^{2d},\ a^{4d},\ \dots,\ a^{2^{s-1}d} \pmod n.
$$

若 $n$ 是素数，这个序列要么第一项为 $1$，要么某一项为 $-1$（模 $n$）——这是费马小定理与「模素数下 $x^2 \equiv 1$ 只有 $x \equiv \pm 1$」的结合。若某次检测不满足，就能断定 $n$ 是合数；多取几个不同的基数 $a$，误判概率可以压到任意小。

## RSA 中的欧拉定理

RSA 的密钥生成直接用到欧拉定理。取两个大素数 $p, q$，令 $n = pq$，则 $\varphi(n) = (p-1)(q-1)$。选 $e$ 满足 $1 < e < \varphi(n)$ 且 $\gcd(e, \varphi(n)) = 1$，再求 $d$ 使

$$
ed \equiv 1 \pmod{\varphi(n)}.
$$

这样的 $d$ 存在且唯一（模 $\varphi(n)$ 意义下），因为 $e$ 与 $\varphi(n)$ 互素。对任意明文 $m$（$\gcd(m,n) = 1$），加密是 $c \equiv m^e \pmod n$，解密是

$$
c^d \equiv m^{ed} \equiv m^{1 + k\varphi(n)} \equiv m \cdot \left(m^{\varphi(n)}\right)^k \equiv m \pmod n.
$$

最后一步正是欧拉定理。公开的是 $(e, n)$，保密的是 $(p, q, \varphi(n), d)$；从 $n$ 求 $\varphi(n)$ 需要分解 $n$，而大整数分解在计算上困难，这就是 RSA 的安全基石。
