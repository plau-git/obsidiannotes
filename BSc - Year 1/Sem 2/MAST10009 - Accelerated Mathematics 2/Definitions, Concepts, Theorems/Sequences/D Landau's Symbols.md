>[!def] Asymptotic equivalence
>If ${}\frac{u_{n}}{v_{n}} \to 1{}$ as ${}n\to \infty{}$, then we say that ${}u_{n}{}$ and ${}v_{n}{}$ are **asymptotically equivalent** and write ${}u_{n} \sim v_{n}{}$

>[!corollary] Asymptotic equivalence defines an equivalence relation
>$$
>u_{n} \sim u_{n}, \quad u_{n} \sim v_{n} \implies v_{n} \sim u_{n}, \quad u_{n} \sim v_{n} \text{ and } v_{n} \sim w_{n} \implies u_{n} \sim w_{n}
>$$

^an-3rmbauyv


>[!proof] Statement 1
>
>Trivially,
>
>$$
>\lim_{ n \to \infty } \frac{u_{n}}{u_{n}} = \lim_{ n \to \infty } 1 = 1
>$$

>[!proof] Statement 2
>
>Assume ${}u_{n} \sim v_{n}{}$. Then, ${}\lim_{ n \to \infty } \frac{u_{n}}{v_{n}} = 1{}$.
>
>$$
>\lim_{ n \to \infty } \frac{v_{n}}{u_{n}} = \lim_{ n \to \infty } \frac{1}{\frac{u_{n}}{v_{n}}}
>$$
>By [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Sequences/T Algebra of Limits and useful results#^an-8zbpyv6m]],
>
>$$
>	\lim_{ n \to \infty } \frac{1}{\frac{u_{n}}{v_{n}}} = \frac{1}{\lim_{ n \to \infty } \frac{u_{n}}{v_{n}}} = \frac{1}{1} = 1
>$$

>[!proof] Statement 3
>
>Assume ${}u_{n} \sim v_{n}{}$ and ${}v_{n} \sim w_{n}{}$. Then, ${}\lim_{ n \to \infty } \frac{u_{n}}{v_{n}} = 1{}$ and ${}\lim_{ n \to \infty } \frac{v_{n}}{w_{n}} = 1{}$
>
>$$
>	\lim_{ n \to \infty } \frac{u_{n}}{w_{n}} = \lim_{ n \to \infty } \frac{\frac{u_{n}}{v_{n}}}{\frac{w_{n}}{v_{n}}}
>$$
>By [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Sequences/T Algebra of Limits and useful results#^an-8zbpyv6m]],
>
>$$
>\lim_{ n \to \infty } \frac{\frac{u_{n}}{v_{n}}}{\frac{w_{n}}{v_{n}}} = \lim_{ n \to \infty } \frac{u_{n}}{v_{n}} \lim_{ n \to \infty } \frac{v_{n}}{w_{n}} = 1 \times 1 = 1
>$$

>[!corollary] Multiplying, dividing and adding asymptotic equivalence
>If ${}a_{n} \sim A_{n}{}$ and ${}b_{n} \sim B_{n}{}$,
>
>$$
>a_{n}b_{n} \sim A_{n}B_{n} \qquad \text{and} \qquad \frac{a_{n}}{b_{n}} \sim \frac{A_{n}}{B_{n}}
>$$
>For constants ${}\alpha,\beta{}$, if ${}a_{n} \sim \alpha c_{n}{}$ and ${}b_{n} \sim \beta c_{n}{}$,
>
>$$
>a_{n}+b_{n} \sim (\alpha + \beta) c_{n} \quad \text{provided that } \alpha + \beta \ne 0
>$$

>[!proof] Statement 1
>
>Assume ${}a_{n} \sim A_{n}{}$ and ${}b_{n} \sim B_{n}{}$ so that ${}\frac{a_{n}}{A_{n}}, \frac{b_{n}}{B_{n}}\to 1{}$.
>
>Using [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Sequences/T Algebra of Limits and useful results#^an-8zbpyv6m]]
>$$
>\begin{aligned}
>&\lim_{ n \to \infty } \frac{a_{n}b_{n}}{A_{n}B_{n}} \\
>&= \lim_{ n \to \infty }  \frac{a_{n}}{A_{n}} \lim_{ n \to \infty } \frac{b_{n}}{B_{n}} \\
>&= 1 \times 1 = 1
>\end{aligned}
>$$
>and also,
>
>$$
>\begin{aligned}
>&\lim_{ n \to \infty } \frac{\frac{a_{n}}{b_{n}}}{\frac{A_n}{B_{n}}} \\
>&= \lim_{ n \to \infty } \frac{a_{n}}{A_{n}} \frac{B_{n}}{b_{n}}
>\end{aligned}
>$$
>By [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Sequences/T Algebra of Limits and useful results#^an-8zbpyv6m]] and [[#^an-3rmbauyv]],
>
>$$
>\lim_{ n \to \infty } \frac{a_{n}}{A_{n}} \frac{B_{n}}{b_{n}} = \lim_{ n \to \infty } \frac{a_{n}}{A_{n}} \lim_{ n \to \infty } \frac{B_{n}}{b_{n}} = 1 \times 1 = 1
>$$

>[!proof] Statement 2
>
>Assume ${}a_{n} \sim \alpha c_{n}{}$ and ${}b_{n} \sim \beta c_{n}{}$ so that ${}\lim_{ n \to \infty } \frac{a_{n}}{\alpha c_{n}} = 1{}$ and ${}\lim_{ n \to \infty } \frac{b_{n}}{\beta c_{n}} = 1{}$
>Then, by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Sequences/T Algebra of Limits and useful results#^an-8zbpyv6m]], we get ${}\lim_{ n \to \infty }\frac{a_{n}}{c_{n}}=\alpha{}$ and ${}\lim_{ n \to \infty }\frac{b_{n}}{c_{n}}=\beta{}$. Thus,
>
>$$
>\begin{aligned}
>&\lim_{ n \to \infty } \frac{a_{n}+b_{n}}{(\alpha+\beta)c_{n}} \\
>&= \frac{1}{\alpha+\beta}\left(\lim_{ n \to \infty } \frac{a_{n}}{c_{n}}+\lim_{ n \to \infty } \frac{b_{n}}{c_{n}}\right) \\
>&= \frac{\alpha+\beta}{\alpha+\beta} = 1
>\end{aligned}
>$$
>Provided that ${}\alpha+\beta \ne 0{}$

>[!def] Order at most
>We call ${}u_{n}{}$ of **order at most** ${}v_{n}{}$ and write ${}u_{n} = O(v_{n}){}$ if, for some constant ${}K{}$,
>
>
>$$
|\frac{u_{n}}{v_{n}}| < K \quad \text{for all sufficiently large } n
>$$

>[!def] Order at least
>We call ${}u_{n}{}$ of **smaller order than** ${}v_{n}{}$ and write ${}u_{n} = o(v_{n}){}$ if
>
>$$
\frac{u_{n}}{v_{n}} \to 0 \text{ as } n \to \infty
>$$

>[!def] Comparable order
>We say that ${}u_{n}{}$ and ${}v_{n}{}$ are of **comparable order** if ${}u_{n} = O(v_{n}){}$ and ${}v_{n} = O(u_{n}){}$. We write ${}u_{n} \asymp v_{n}{}$
