---
title: "§2.2 线段树"
description: "把区间递归地一分为二，用懒标记处理整段修改。"
subject: cs
course: data-structures
chapter: ds-02-trees
order: 2
updated: 2026-11-13
tags: [编程, 数据结构, 线段树]
featured: true
---
## 区间划分

线段树把区间 $[1,n]$ 递归地分成两半：一个节点表示区间 $[l,r]$，若 $l<r$，取 $m=\lfloor(l+r)/2\rfloor$，左子节点表示 $[l,m]$，右子节点表示 $[m+1,r]$；当 $l=r$ 时节点是叶子。每个节点维护其区间上的一个聚合值，例如和、最大值或最小值。

以 $n=5$ 为例，根是 $[1,5]$，左子节点是 $[1,3]$，右子节点是 $[4,5]$；$[1,3]$ 再分成 $[1,2]$ 与 $[3,3]$，$[1,2]$ 分成 $[1,1]$ 与 $[2,2]$。树高为 $O(\log n)$，节点总数不超过 $4n$。

这样划分后，任意区间 $[ql,qr]$ 都能拆成 $O(\log n)$ 个树节点的并，且这些节点两两不交。单点修改只需更新从根到叶子的 $O(\log n)$ 个节点，区间查询则合并这些规范节点的信息。每个原位置只出现在 $O(\log n)$ 个节点中。

> [!DEFINITION] 线段树
> 一棵二叉树，每个节点对应原序列的一个区间；内部节点的区间由左右子节点的区间拼接而成，根节点对应 $[1,n]$。节点存储该区间的聚合信息，查询时把目标区间拆成若干节点信息的合并。

与树状数组相比，线段树不要求聚合可减：最大值、最小值、最大子段和、区间 gcd 都能维护。代价是常数更大、空间更多、代码更长。

## 建树与单点修改

递归建树：叶子直接取原数组对应位置的值，内部节点先递归建立左右子树，再用两个子节点的值合并。单点修改从根递归到目标叶子，修改叶子后沿路径回溯，重新合并每个祖先。

节点编号从 $1$ 开始，左右子节点分别为 $2p$ 和 $2p+1$，因此节点数组要开到 $4n$ 才能覆盖所有编号。区间中点写成 `l + (r - l) / 2`，避免 `l + r` 在极端下标下溢出。

建树访问每个节点一次，时间 $O(n)$。单点修改只走一条从根到叶的路径，时间 $O(\log n)$。单点修改也可以看作长度为 $1$ 的区间加，但单独实现更直观，且不需要懒标记。

## 区间查询

查询 $[ql,qr]$ 时从根开始：

- 若节点区间被 $[ql,qr]$ 完全覆盖，直接返回该节点存储的值。
- 否则取中点，若 $ql\le m$ 递归左子树，若 $qr>m$ 递归右子树，把两边结果合并。
- 与查询区间完全不相交的分支不进入。

查询返回的是若干规范节点信息的合并。由于每层最多访问常数个节点，树高 $O(\log n)$，单次查询的时间复杂度为 $O(\log n)$。

公共接口应保证 $1\le ql\le qr\le n$。若查询区间超出这个范围，递归可能访问不存在的节点；空区间则应在进入递归前直接返回单位元。

查询本身不修改树，但在有懒标记时，进入子节点前必须先下传标记。否则子节点存储的和只包含它们自己的标记，缺少父节点尚未下传的部分，结果会偏小。

## 懒标记

区间加若逐叶更新，代价与区间长度成正比，$O(\text{长度})$，多次操作会退化。懒标记把「这个区间的每个元素都加 $v$」记录在节点上，暂不传给子节点；只有当之后需要访问子节点时，才把标记下传。

`apply(p, l, r, v)` 做两件事：节点和增加 $v(r-l+1)$，节点标记累加 $v$。`push(p, l, r)` 把父节点的标记分别应用到两个子节点，然后清空父标记；叶子没有子节点，直接返回。

标记的语义要明确：节点的 `sum` 已经包含自己的标记，子节点的 `sum` 还没有包含。因此整段查询可以直接使用节点值，只有继续向下时才需要 `push`。

懒标记的正确性来自「标记等价于对子树每个元素做同样的修改」。给节点打上 $+v$ 的标记，等价于给该节点区间内所有元素加 $v$，所以节点和增加 $v(r-l+1)$；子节点的和暂时不变，等标记下传时再补。任意元素的真实值等于从根到它的路径上所有标记之和再加上初始值，查询沿路径下传标记，就能在需要的节点上得到正确的区间和。

> [!THEOREM] 带懒标记的复杂度
> 建树时间为 $O(n)$，空间为 $O(n)$。区间加与区间查询的单次时间复杂度均为 $O(\log n)$。

证明思路：区间操作从根递归，只有与目标区间相交的节点会被访问；每层至多访问常数个节点，树高为 $O(\log n)$。被完全覆盖的节点直接打标记或返回，不再向下展开；需要继续展开的只有区间边界上的路径。因此总访问量为 $O(\log n)$。$\square$

## 完整实现

下面的类使用 $1$-indexed 的位置，构造函数接收 $0$-indexed 的 `std::vector`，内部把 `a[l - 1]` 放到位置 $l$。`point_add` 处理单点加，`range_add` 与 `range_sum` 处理区间加和区间和。

```cpp
#include <vector>

class SegmentTree {
public:
    explicit SegmentTree(const std::vector<long long>& a)
        : n_(static_cast<int>(a.size())),
          sum_(4 * n_ + 4, 0),
          tag_(4 * n_ + 4, 0) {
        if (n_ > 0) {
            build(1, 1, n_, a);
        }
    }

    // a[pos] += delta，pos 从 1 开始
    void point_add(int pos, long long delta) {
        if (n_ == 0) {
            return;
        }
        point_add(1, 1, n_, pos, delta);
    }

    // a[l..r] 的每个元素 += delta
    void range_add(int l, int r, long long delta) {
        if (n_ == 0 || l > r) {
            return;
        }
        range_add(1, 1, n_, l, r, delta);
    }

    // 返回 a[l..r] 的和
    long long range_sum(int l, int r) {
        if (n_ == 0 || l > r) {
            return 0;
        }
        return range_sum(1, 1, n_, l, r);
    }

private:
    int n_;
    std::vector<long long> sum_;
    std::vector<long long> tag_;

    void build(int p, int l, int r, const std::vector<long long>& a) {
        if (l == r) {
            sum_[p] = a[l - 1];
            return;
        }
        int m = l + (r - l) / 2;
        build(p * 2, l, m, a);
        build(p * 2 + 1, m + 1, r, a);
        pull(p);
    }

    void pull(int p) {
        sum_[p] = sum_[p * 2] + sum_[p * 2 + 1];
    }

    void apply(int p, int l, int r, long long delta) {
        sum_[p] += delta * (r - l + 1);
        tag_[p] += delta;
    }

    void push(int p, int l, int r) {
        if (l == r || tag_[p] == 0) {
            return;
        }
        int m = l + (r - l) / 2;
        apply(p * 2, l, m, tag_[p]);
        apply(p * 2 + 1, m + 1, r, tag_[p]);
        tag_[p] = 0;
    }

    void point_add(int p, int l, int r, int pos, long long delta) {
        if (l == r) {
            sum_[p] += delta;
            return;
        }
        push(p, l, r);
        int m = l + (r - l) / 2;
        if (pos <= m) {
            point_add(p * 2, l, m, pos, delta);
        } else {
            point_add(p * 2 + 1, m + 1, r, pos, delta);
        }
        pull(p);
    }

    void range_add(int p, int l, int r, int ql, int qr, long long delta) {
        if (ql <= l && r <= qr) {
            apply(p, l, r, delta);
            return;
        }
        push(p, l, r);
        int m = l + (r - l) / 2;
        if (ql <= m) {
            range_add(p * 2, l, m, ql, qr, delta);
        }
        if (qr > m) {
            range_add(p * 2 + 1, m + 1, r, ql, qr, delta);
        }
        pull(p);
    }

    long long range_sum(int p, int l, int r, int ql, int qr) {
        if (ql <= l && r <= qr) {
            return sum_[p];
        }
        push(p, l, r);
        int m = l + (r - l) / 2;
        long long result = 0;
        if (ql <= m) {
            result += range_sum(p * 2, l, m, ql, qr);
        }
        if (qr > m) {
            result += range_sum(p * 2 + 1, m + 1, r, ql, qr);
        }
        return result;
    }
};
```

> [!EXAMPLE] 区间加与区间和
> 数组 $[1,3,5,7]$，执行 `range_add(1, 3, 2)` 后变为 $[3,5,7,7]$；再执行 `range_sum(2, 4)`，结果为 $5+7+7=19$。
>
> 区间加只完全覆盖左子节点 $[1,2]$ 和右子树的 $[3,3]$，这两处暂存标记；查询 $[2,4]$ 需要进入子树时，再把标记下传。叶子的值本身不立即改变，但所有查询结果都与逐元素修改一致。

## 空间与边界

线段树的节点数组按 $4n$ 开，不能只开 $2n$。递归编号在最坏情况下会超过 $2n$，开小会越界写坏内存。若 $n=0$，构造函数不建树，公开操作要提前返回。

> [!WARNING] 常见的越界与错误
> - 节点数组开 $4n$，不是 $2n$；用 `4 * n + 4` 预留余量更稳。
> - 查询或修改前确认 $1\le l\le r\le n$；空区间直接返回，不要递归。
> - 有懒标记时，递归进入子节点前必须 `push`；只在完全覆盖时返回、忘记下传，会读到旧值。
> - 区间和的答案用 `long long`，`int` 在 $n$ 和元素较大时溢出。
> - `n=0` 时构造函数不建树，公开操作要提前返回。

递归深度为 $O(\log n)$，不会因为链状结构退化，这是线段树相对于朴素递归的稳定性来源。每个节点存一个 `sum` 和一个 `tag`，空间为 $O(n)$，但常数约为 $4n$ 的两倍。$n=10^5$ 时，两个 `long long` 数组约占 $6.4$ MB；若值可能为负，加法仍然可逆，懒标记的做法不变。若聚合换成最大值，区间加就不能简单用标记处理，需要换成区间赋值或别的约定。
