---
title: "§3.2 图的遍历"
description: "DFS 走到底，BFS 一层层扩散。"
subject: cs
course: data-structures
chapter: ds-03-graphs
order: 2
updated: 2026-11-14
tags: [编程, 图论, 遍历]
featured: false
---
## 邻接表

图 $G=(V,E)$ 由顶点集和边集组成。存储方式有邻接矩阵和邻接表：邻接矩阵用 $n\times n$ 的数组，判断两点是否相邻只需 $O(1)$，空间 $O(n^2)$；邻接表为每个顶点存一个出边列表，空间 $O(n+m)$，适合稀疏图。大多数遍历问题中 $m$ 远小于 $n^2$，邻接表是默认选择。

无向边 $(u,v)$ 要在 `adj[u]` 和 `adj[v]` 中各加一次，有向边只加一次。带权图把邻居换成结构体，同时存终点和边权。顶点编号统一成 $0\sim n-1$；输入是 $1$-indexed 时先减一，避免遍历时反复换算。

邻接矩阵在稠密图或需要 $O(1)$ 判边时更合适，但 $n=10^5$ 时无法开出 $n^2$ 个格子。邻接表只存实际存在的边，因此遍历邻居的总次数与边数成正比。

遍历前要决定图是否连通。非连通图必须从每个未访问的顶点出发，否则会漏掉其他连通分量。

> [!DEFINITION] 图的遍历
> 从起点出发，沿边访问所有可达顶点，每个顶点恰好处理一次。DFS 优先深入未访问的邻居，BFS 优先访问距离起点边数更少的顶点。两者都用访问标记避免重复访问和死循环。

## DFS

递归 DFS 维护 `visited`；进入顶点时标记，然后递归所有未访问邻居。若需要记录结构，可以加时间戳 `tin[u]`（首次访问）和 `tout[u]`（子树处理完），用于判断祖先关系、求 DFS 序等。

```cpp
#include <cstddef>
#include <utility>
#include <vector>

int n;
std::vector<std::vector<int>> adj;
std::vector<int> tin, tout;
std::vector<char> visited;
int timer = 0;

void add_edge(int u, int v) {
    adj[u].push_back(v);
    adj[v].push_back(u);            // 无向图；有向图删掉这一行
}

void dfs(int u) {
    visited[u] = 1;
    tin[u] = ++timer;
    for (int v : adj[u]) {
        if (!visited[v]) {
            dfs(v);
        }
    }
    tout[u] = timer;
}

// 显式栈模拟递归：栈中保存 (顶点, 下一条待处理边的下标)
void dfs_iterative(int start) {
    std::vector<std::pair<int, std::size_t>> stack;
    visited[start] = 1;
    tin[start] = ++timer;
    stack.emplace_back(start, 0);
    while (!stack.empty()) {
        int u = stack.back().first;
        std::size_t next = stack.back().second;
        if (next == adj[u].size()) {
            tout[u] = timer;
            stack.pop_back();
            continue;
        }
        int v = adj[u][next];
        stack.back().second = next + 1;
        if (!visited[v]) {
            visited[v] = 1;
            tin[v] = ++timer;
            stack.emplace_back(v, 0);
        }
    }
}
```

递归深度等于 DFS 树的高度，最坏为 $O(n)$；链状图可能让调用栈溢出。显式栈把递归状态搬到堆上，空间仍是 $O(n)$，但不会受系统栈限制。注意入栈时就标记 `visited`，否则同一顶点可能被重复压栈。

邻居的枚举顺序会影响 DFS 树的形状和 `tin`、`tout` 的具体值，但不会改变可达性、连通分量数量等结论。多组数据或多次遍历前要把 `timer` 清零。

## BFS 与二分图

BFS 用队列维护待访问顶点，`dist` 初始化为 $-1$，起点的距离为 $0$。每次取出队首 $u$，枚举邻居 $v$：若 $v$ 尚未访问，令 `dist[v] = dist[u] + 1` 并入队。

> [!THEOREM] 无权图的最短路径
> 在边权都为 $1$ 的图中，BFS 第一次访问顶点 $v$ 时得到的 `dist[v]` 等于从起点到 $v$ 的最短边数。若 $v$ 不可达，`dist[v]` 保持 $-1$。

证明思路：BFS 按距离非降序处理顶点。设 $v$ 由 $u$ 首次发现，则 `dist[v] = dist[u] + 1`。若存在更短的路径，路径上 $v$ 的前驱 $w$ 满足 `dist[w] < dist[u]`，它应当先于 $u$ 被处理并发现 $v$，与「$u$ 首次发现 $v$」矛盾。因此 `dist[v]` 是最短距离。$\square$

二分图判定也在 BFS 上完成：用 `color` 记录每个顶点的颜色（$0$ 或 $1$），未染色为 $-1$。从一个未染色顶点开始染 $0$，沿边把邻居染成相反颜色；若遇到一条边两端同色，说明存在奇环，图不是二分图。非连通图要对每个未染色顶点重复一次。

BFS 队列中最多同时存在 $O(n)$ 个顶点。多源最短路可以把所有源点的 `dist` 初始化为 $0$ 后一起入队，仍然按层向外扩展。

```cpp
#include <queue>
#include <vector>

// 返回从 start 到各点的最短边数；不可达为 -1
std::vector<int> bfs_distances(int start, const std::vector<std::vector<int>>& adj) {
    std::vector<int> dist(adj.size(), -1);
    std::queue<int> q;
    dist[start] = 0;
    q.push(start);
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        for (int v : adj[u]) {
            if (dist[v] == -1) {
                dist[v] = dist[u] + 1;
                q.push(v);
            }
        }
    }
    return dist;
}

// 判断无向图是否为二分图，可处理非连通图
bool is_bipartite(const std::vector<std::vector<int>>& adj) {
    std::vector<int> color(adj.size(), -1);
    std::queue<int> q;
    for (int s = 0; s < static_cast<int>(adj.size()); ++s) {
        if (color[s] != -1) {
            continue;
        }
        color[s] = 0;
        q.push(s);
        while (!q.empty()) {
            int u = q.front();
            q.pop();
            for (int v : adj[u]) {
                if (color[v] == -1) {
                    color[v] = color[u] ^ 1;
                    q.push(v);
                } else if (color[v] == color[u]) {
                    return false;
                }
            }
        }
    }
    return true;
}
```

二分图的定义是顶点能分成两个集合，使每条边的两个端点分属不同集合。这个条件等价于图中不存在长度为奇数的环；BFS 染色遇到同色端点，恰好说明出现了一个奇环。

## 连通分量

无向图的连通分量计数：遍历所有顶点，遇到未访问的就从它开始做一次 DFS 或 BFS，计数加一。外层循环结束后，计数就是连通分量个数。每个顶点和每条边只被处理常数次，总时间 $O(n+m)$。

自环和重边不影响连通分量计数；重边只会让同一条边在枚举时被多次检查，不改变顶点之间的可达关系。孤立顶点也是一个连通分量。

有向图要小心：按出边遍历得到的是从起点可达的顶点集合，不能直接当作强连通分量。强连通分量要求任意两点互相可达，需要 Tarjan 或 Kosaraju 等算法。若只关心弱连通性，把有向边当成无向边处理即可。

## 应用：迷宫最短路

网格迷宫是隐式图：每个可通行格子是一个顶点，上下左右相邻的格子之间有一条边，墙不参与。求左上角到右下角的最少步数，就是从起点做 BFS，第一次到达终点时的 `dist` 就是答案。

BFS 按步数分层，天然处理「每步代价相同」的最短路。若移动有不同代价（例如不同地形耗时不同），普通 BFS 不再正确，需要 Dijkstra 或 0-1 BFS。

> [!EXAMPLE] $3\times 3$ 无障碍网格的分层
> 起点是左上角 $(0,0)$，终点是右下角 $(2,2)$。BFS 各层的距离为：
> - 距离 $0$：$(0,0)$。
> - 距离 $1$：$(0,1)$、$(1,0)$。
> - 距离 $2$：$(0,2)$、$(1,1)$、$(2,0)$。
> - 距离 $3$：$(1,2)$、$(2,1)$。
> - 距离 $4$：$(2,2)$。
>
> 最短步数为 $4$。同一层的格子顺序不影响结果，只影响队列中谁先被处理。

## 复杂度与细节

DFS 和 BFS 的时间复杂度都是 $O(n+m)$：每个顶点入栈或入队一次，每条边在枚举邻居时被检查一次（无向图两次）。空间复杂度为 $O(n+m)$，其中邻接表占 $O(n+m)$，`visited`、`dist`、栈或队列占 $O(n)$。递归 DFS 的常数通常比显式栈小，但受系统栈大小限制；BFS 的入队、出队都是 $O(1)$。

> [!WARNING] 遍历中的常见错误
> - 只在出队时标记访问：同一顶点可能被多次入队，队列膨胀；应在入队或入栈时标记。
> - 显式栈 DFS 只把邻居全部压栈、不记录「下一条未处理边」的位置，得到的顺序与递归 DFS 不同，也无法正确计算 `tout`。
> - 非连通图只从一个起点遍历，会漏掉其他分量。
> - 递归深度等于 DFS 树高，链状图可到 $O(n)$，大图应改用显式栈。
> - 有向图与无向图的边要分别处理，邻接表加错方向会让可达性完全改变。

实现时还要注意顶点编号与数组大小。用 `vector<vector<int>>` 时，先 `assign(n, {})` 再建边；用静态数组时，边数上限要按 $2m$ 开。输入规模很大时，`cin` 可能成为瓶颈，可以关闭同步或换用更快的读入方式。`visited` 用 `vector<char>` 而不是 `vector<bool>`，避免位压缩带来的代理对象。
