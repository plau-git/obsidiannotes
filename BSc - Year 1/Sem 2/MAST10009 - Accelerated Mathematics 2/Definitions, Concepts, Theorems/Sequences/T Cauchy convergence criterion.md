>[!theorem] Cauchy convergence criterion
>A sequence converges if and only if it is Cauchy

^an-09x0fq3q


>[!proof]
>Let ${}\epsilon>0{}$ be given. Suppose ${}u_{n} \to u{}$ so that there exists ${}N{}$ such that if ${}n>N{}$, then ${}|u_{n}-u|< \frac{\epsilon}{2}{}$. Suppose that ${}m,n>N{}$. Then by [[D Triangle Inequality#^an-g7yjhuxf]],
>
>$$
>\begin{aligned}
>|u_{m}-u_{n}|&=|(u_{m}-u)+(u-u_{n})| \\
>& \le |u_{m}-u|+|u_{n}-u| \\
>&< \frac{\epsilon}{2} + \frac{\epsilon}{2} = \epsilon
>\end{aligned}
>$$
>Now, instead, suppose that ${}\{u_{n}\}{}$ is Cauchy. Thus, ${}M{}$ can be chosen so that for ${}k,m>M{}$,
>
>$$
>|u_{k}-u_{m}| < \frac{\epsilon}{2}
>$$
> By [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Sequences/D Cauchy sequence#^an-3plie6bl]], we know that ${}\{u_{n}\}{}$ is bounded, and thus by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Sequences/T Bolzano-Weierstrass#^an-khwljdml]] claim that ${}u_{f(n)} \to u{}$ say. Thus, there exists ${}N{}$ such that when ${}n>N{}$
> 
> $$
> |u_{f(n)}-u| < \frac{\epsilon}{2}
> $$
> Take ${}m>M{}$. Also, choose ${}n{}$ such that ${}n>N{}$ and ${}f(n)>M{}$ and write ${}k=f(n){}$. Thus, by [[D Triangle Inequality#^an-g7yjhuxf]]
> 
> $$
> \begin{aligned}
> |u_{m}-u| &= |(u_{m}-u_{k})+ {(u_{k}-u)}| \\
>  & \le |u_{m}-u_{k}| + |u_{k}-u| \\
>   & < \frac{\epsilon}{2} + \frac{\epsilon}{2} = \epsilon
> \end{aligned}
> $$
> We have now proved both implication directions.

