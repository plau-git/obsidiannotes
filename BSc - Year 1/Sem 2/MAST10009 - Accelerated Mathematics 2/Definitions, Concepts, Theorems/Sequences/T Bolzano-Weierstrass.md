>[!theorem] Bolzano-Weierstrass Theorem
>Any bounded sequence contains a convergent subsequence.

^an-khwljdml


>[!proof]
>Let ${}\{u_{n}\}{}$ be a bounded sequence. 
>Define a family of closed intervals ${}I_{k}=[L_{k},R_{k}]{}$ as follows:
>
>Take ${}L_{1} = \inf(u_{n}){}$ and ${}R_{1}=\sup(u_n)$ so that ${}u_{n} \in I_{1}{}$ for all ${}n{}$. If ${}L_{1}=R_{1}{}$, then the sequence is constant and trivially converges. Otherwise, assume ${}R_{1}>L_{1}{}$ and split ${}I_{1}{}$ in half. At least one of the closed intervals
>
>$$
>\left[\frac{L_{1},(L_{1}+R_{1})}{2}\right], \qquad \left[\frac{L_{1}+R_{1}}{2},R_{1}\right]
>$$
>contains infinitely many elements of ${}\{u_{n}\}{}$. If both could be chosen, to be definite select the left one. Choose ${}I_{2}=[L_{2},R_{2}]{}$, cut in half and proceed.
>By construction, ${}I_{k+1} \subset I_{k}{}$ and ${}L_{k+1}\le L_{k}{}$ and ${}R_{k+1} \ge R_{k}{}$. Both ${}\{L_{k}\}{}$ and ${}\{R_{k}\}{}$ are bounded and monotonic, so by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Sequences/T Monotonic Sequence#^an-n9eu5aw0]] claim they converge to ${}L{}$ and ${}R{}$ respectively. Notice that
>
>$$
>R_{k}-L_{k}=2^{1-k}(R_{1}-L_{1})
>$$
>which gives
>
>$$
>R-L=\lim_{ k \to \infty } (R_{k}-L_{k}) = 0
>$$
>so that ${}L=R=u{}$  say.
>
>Now exhibit a subsequence ${}\{u_{f(n)}\}{}$ with ${}u_{f(n)}\to u{}$. Define ${}f(1)=1{}$ and for ${}n \ge 2{}$ take
>
>$$
>f(n)=\min\{k: k \in \mathbb{N}, k > f(n-1), L_{n}\le u_{k}\le R_{n}\}
>$$
>Which means ${}f(n){}$ is strictly increasing and integer valued: a valid function for constructing a subsequence. Thus, ${}L_{n}\le u_{f(n)}\le R_{n}{}$ and by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Sequences/T Sandwich#^an-xb0rib32]] we find that ${}u_{f(n)} \to u{}$ converges.
