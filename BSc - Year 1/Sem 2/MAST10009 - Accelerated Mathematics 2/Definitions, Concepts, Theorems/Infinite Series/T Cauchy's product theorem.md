>[!theorem] Cauchy's product theorem
>If ${}A = \sum_{m=1}^{\infty}a_{m}{}$ and ${}B=\sum_{n=1}^{\infty}b_{n}{}$ are both absolutely convergent, then their Cauchy product is given by 
>$$
>AB = \sum_{m=1}^{\infty} \left( \sum_{j=1}^{m-1} a_{j}b_{m-j} \right) = \sum_{m=1}^{\infty} \left( \sum_{j=1}^{m-1} a_{m-j}b_{j}  \right)
>$$

>[!proof]
>Let $c_m = \sum_{j=1}^{m-1} a_j b_{m-j}$ for $m \ge 2$, and set $c_1 = 0$. Substituting $k = m-j$ immediately yields the symmetry $\sum_{j=1}^{m-1} a_j b_{m-j} = \sum_{k=1}^{m-1} a_{m-k} b_k$.
>For $N \ge 1$, define the partial sums:
>$$
>A_N = \sum_{m=1}^{N} a_m, \qquad B_N = \sum_{n=1}^{N} b_n, \qquad C_N =
>\sum_{m=1}^{N} c_m = \sum_{m=2}^{N} \sum_{j=1}^{m-1} a_j b_{m-j},
>$$
>and the partial sums of the absolute values:
>$$
>\tilde{A}_N = \sum_{m=1}^{N} |a_m|, \qquad \tilde{B}_N = \sum_{n=1}^{N} |b_n|, \qquad >\tilde{C}_N = \sum_{m=1}^{N} |c_m|.
>$$
Since $\sum_{m=1}^{\infty} a_m$ and $\sum_{n=1}^{\infty} b_n$ converge absolutely, let $\tilde{A} = \sum_{m=1}^{\infty} |a_m|$ and $\tilde{B} = \sum_{n=1}^{\infty} |b_n|$.
>First, we show that $\sum_{m=1}^{\infty} c_m$ is absolutely convergent. By [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Misc. and Foundations/D Triangle Inequality#^an-g7yjhuxf]], for any $m \ge 2$,
>$$
>|c_m| = \left| \sum_{j=1}^{m-1} a_j b_{m-j} \right| \le \sum_{j=1}^{m-1} |a_j| |b_{m
>j}|.
>$$
>Summing from $m=1$ to $N$ gives
>$$
>\tilde{C}_N \le \sum_{m=2}^{N} \sum_{j=1}^{m-1} |a_j| |b_{m-j}|.
>$$
>The index set on the right-hand side consists of all pairs of positive integers $(j, k)$
>where $k = m-j$ and $j + k \le N$. Every such pair satisfies $1 \le j \le N$ and $1 \le k \le N$. Since all terms $|a_j||b_k|$ are non-negative, we can bound this triangular sum by the full square sum:
>$$
>\tilde{C}_N \le \left( \sum_{j=1}^{N} |a_j| \right) \left( \sum_{k=1}^{N} |b_k| \right) = \tilde{A}_N \tilde{B}_N \le \tilde{A}\tilde{B}.
>$$
>Because the sequence $(\tilde{C}_N)$ is monotonically increasing and bounded above by $\tilde{A}\tilde{B}$, it converges by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Sequences/T Monotonic Sequence#^an-n9eu5aw0]]. Thus, $\sum_{m=1}^{\infty} c_m$ is absolutely convergent.
>Next, we show that $\sum_{m=1}^{\infty} c_m = AB$. Expanding $A_N B_N$ gives the sum over the square $1 \le j, k \le N$, whereas $C_N$ is the sum over the lower-left triangle $j + k \le N$ (with $j, k \ge 1$). Subtracting the two leaves the terms in the upper-right triangle where $j + k > N$:
>$$
>A_N B_N - C_N = \sum_{\substack{1 \le j, k \le N \\ j + k > N}} a_j b_k.
>$$
>Let $M = \lfloor N/2 \rfloor$. If $j + k > N$, then at least one of $j$ or $k$ must be strictly greater than $M$. Taking absolute values and applying the triangle inequality gives
>$$
>|A_N B_N - C_N| \le \sum_{\substack{1 \le j, k \le N \\ j + k > N}} |a_j| |b_k| \le \sum_{j=M+1}^{N} \sum_{k=1}^{N} |a_j| |b_k| + \sum_{j=1}^{N} \sum_{k=M+1}^{N} |a_j| |b_k|.
>$$
>Factoring these sums and bounding the full sums by $\tilde{A}$ and $\tilde{B}$, we obtain
>$$
>|A_N B_N - C_N| \le \left( \sum_{j=M+1}^{N} |a_j| \right) \tilde{B}_N + \tilde{A}_N \left( \sum_{k=M+1}^{N} |b_k| \right) \le \tilde{B} \sum_{j=M+1}^{\infty} |a_j| + \tilde{A} \sum_{k=M+1}^{\infty} |b_k|.
>$$
>As $N \to \infty$, we have $M = \lfloor N/2 \rfloor \to \infty$. Because $\sum |a_j|$ and $\sum |b_k|$ converge, their tails vanish:
>$$
>\lim_{M \to \infty} \sum_{j=M+1}^{\infty} |a_j| = 0 \qquad \text{and} \qquad \lim_{M \to \infty} \sum_{k=M+1}^{\infty} |b_k| = 0.
>$$
>Therefore, $\lim_{N \to \infty} |A_N B_N - C_N| = 0$. Since $\lim_{N \to \infty} A_N B_N = AB$, it follows that
>$$
>\sum_{m=1}^{\infty} c_m = \lim_{N \to \infty} C_N = AB.
>$$


