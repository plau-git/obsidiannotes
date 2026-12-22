>[!theorem] Limit comparison test for series
>If ${}u_{n}>0{}$ and ${}v_{n}>0{}$ for ${}n{}$ large enough and ${}u_{n}\sim v_{n}{}$ as ${}n\to \infty{}$, then either both ${}\sum_{n=1}^\infty u_{n}{}$ and ${}\sum_{n=1}^\infty v_{n}{}$ both converge, otherwise they both diverge.

>[!proof]
>There is an ${}N{}$ such that ${} \frac{1}{2} < \frac{u_{n}}{v_{n}} < \frac{3}{2}{}$ for ${}n>N{}$. Hence we have 
>$$
> 0 < \frac{v_{n}}{2} < u_{n} < \frac{3v_{n}}{2} \quad \text{ and } \quad 0 < \frac{2u_{n}}{3} < v_{n} < 2u_{n}
>$$
>when we take ${}M{}$ as an index large enough so that ${}n>M{}$ satisfies the required inequalities.
>If ${}\sum_{n=M}^\infty u_{n}{}$ converges, then by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Infinite Series/T Algebra of Series#^an-oo6o967o]] so will ${}\sum_{n=M}^\infty 2u_{n}{}$, meaning ${}\sum_{n=M}^\infty v_{n}{}$ will converge by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Infinite Series/T Comparison test for series#^an-cofq6as2]]. We can use the other set of inequalities to deduce the reverse implication, and also deduce the divergence case.
