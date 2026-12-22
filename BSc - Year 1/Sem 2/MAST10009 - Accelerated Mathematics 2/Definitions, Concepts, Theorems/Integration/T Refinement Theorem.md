>[!theorem] Refinement Theorem
>If ${}P'{}$ is a partition of ${}[a,b]{}$ that is obtained by refining partition ${}P{}$, then ${}L(f,P') \ge L(f,P){}$ and ${}U(f,P') \le U(f,P){}$

^an-cqcfenmb


>[!proof]
>It suffices to prove the case where only one point is added in, because by induction it will work for any amount of points added in.
>Suppose that ${}P'{}$ is a refinement of partition ${}P{}$ so that ${}x^*{}$ is inserted into ${}[x_{k-1},x_{k}]{}$ such that ${}x_{k-1}<x^*<x_{k}{}$. By [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Sequences/D Boundedness#^an-2djss0lg]], we will have
>
>$$
>\sup\{f(x): x_{k-1}\le x\le x^*\} \ge \sup\{f(x):x_{k-1}\le x\le x_{k}\}
>$$
>and same for the other sub-interval. Define
>
>$$
>M'_{k} = \sup\{f(x): x_{k-1}\le x\le x^*\}
>$$
>
>$$
>M''_{k}=\sup\{f(x): x^* \le x\le x_{k}\}
>$$
>
>$$
>M_{k}=\sup\{f(x): x_{k-1}\le x\le x_{k}\}
>$$
>So that ${}M'_{k} \le M_{k}{}$ and ${}M''_{k} \le M_{k}{}$
>Hence,
>
>$$
> M_{k}(x_{k}-x_{k-1}) = M_{k}(x^*-x_{k-1})+M_{k}(x_{k}-x^*) \ge M'_{k}(x^*-x_{k-1}) + M''_{k}(x_{k}-x^*)
>$$
>If we sum over all other intervals, we find that ${}U(f,P) \ge U(f,P'){}$


