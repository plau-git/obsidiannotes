>[!theorem] Telescoping Series Theorem
>If ${}a_{n}\to\alpha{}$ as ${}n\to \infty{}$, then 
>$$
> \sum_{n=1}^\infty \{a_{n}-a_{n+1}\}=a_{1}-\alpha
>$$

>[!proof]
>Write ${}s_{N}= \sum_{n=1}^N\{a_{n}-a_{n+1}\}{}$. Then, 
>$$
> s_{N}= (a_{1}-a_{2})+(a_{2}-a_{3})+\dots + (a_{N}-a_{N+1}) = a_{1}-a_{N+1}
>$$
>Using [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Sequences/T Algebra of Limits and useful results#^an-8zbpyv6m]], 
>$$
> \begin{aligned}
> \sum_{n=1}^\infty \{a_{n}-a_{n+1}\} & = \lim_{ n \to \infty } s_{N} \\
>  & = a_{1}-\lim_{ n \to \infty } a_{N+1} \\
>  & =a_{1}-\alpha
> \end{aligned}
>$$
