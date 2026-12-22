>[!theorem] Order Hierarchy
>For fixed positive ${}\alpha,\beta{}$,
>
>$$
>1 \ll \log n \ll n^\alpha \ll e^{ \beta n }\ll n! \ll n^n
>$$
>where ${}u_{n}\ll v_{n}{}$ means ${}u_{n} = o(v_{n}){}$

>[!proof]
>
>For ${}1 \ll \log n{}$, we can easily show divergence of ${}\log n{}$ by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Sequences/D Divergence to infinity#^an-gzv38vel]]. By [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Sequences/D Divergence to infinity#^an-i4o8srx5]], it's clear that ${}\frac{1}{\log n} \to 0{}$.
>
>For ${}\log n \ll n^\alpha{}$ we need to use [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Differentiation/T L'Hôpital's Rule#^an-tgjh9q8e]] to deduce that
>
>$$
>\lim_{x \to \infty} \frac{\log x}{x^\alpha} = \lim_{x \to \infty} \frac{\frac{1}{x}}{\alpha x^{\alpha-1}}=\lim_{x \to \infty} \frac{1}{\alpha x^\alpha} = 0
>$$
>
>For ${}n^\alpha \ll e^{ \beta n }{}$ we can again use L'Hopital.
>
>For ${}e^{ \beta n } \ll n!{}$ we can use the ratio test. If ${}a_{n} = \frac{e^{ \beta n }}{n!}{}$ then 
>
>$$
\frac{a_{n+1}}{a_{n}} = \frac{e^{ \beta  }}{n+1}
>$$
>Use [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Sequences/T Algebra of Limits and useful results#^an-8zbpyv6m]] to take out constant ${}e^{ \beta }{}$ and deduce that ${}\frac{a_{n+1}}{a_{n}} \to 0{}$
>
>For ${}n! \ll n^n{}$ we can compare terms:
>
>$$
>\begin{aligned}
>0<\frac{n!}{n^n} & =\frac{1}{n}\times \frac{2}{n}\times\dots \times \frac{n}{n} \\
> & \le \frac{1}{n} \times 1\times\dots \times 1 = \frac{1}{n}
>\end{aligned}
>$$
>By [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Sequences/T Sandwich#^an-xb0rib32]] we find that ${}\frac{n!}{n^n}\to 0{}$

