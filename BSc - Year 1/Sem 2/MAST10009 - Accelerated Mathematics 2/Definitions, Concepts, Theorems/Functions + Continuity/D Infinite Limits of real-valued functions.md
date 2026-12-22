
>[!remark] Important remark:
>Most of the content here is analogous to what's covered in sequences. Take these results as already given.

>[!def] The limit of a function as x approaches plus or minus infinity
>For ${}f(x){}$ defined on ${}(a,\infty){}$ we say that ${}f(x)\to L{}$ as ${}x\to \infty{}$ if, given any ${}\epsilon>0{}$, there exists ${}\zeta>0{}$ such that if ${}x>\zeta{}$ then ${}|f(x)-L|<\epsilon{}$.
>For ${}f(x){}$ defined on ${}(-\infty,a){}$ we say that ${}f(x) \to L{}$ as ${}x \to -\infty{}$ if, given any ${}\epsilon>0{}$, there exists ${}\zeta>0{}$ such that if ${}x<-\zeta{}$ the ${}|f(x)-L| < \epsilon{}$

>[!def] Divergence of a function
>We say that ${}f(x)\to \infty{}$ as ${}x\to \infty{}$ if, given any ${}K>0{}$, there exists ${}\zeta>0{}$ such that if ${}x>\zeta{}$ then ${}f(x)>K{}$. We say that ${}f(x)\to-\infty{}$ if ${}-f(x)\to \infty{}$

>[!theorem] Algebra of limits and useful results for functions as x approaches infinity
>Suppose ${}f(x)\to L{}$ and ${}g(x)\to M{}$ as ${}x\to \infty{}$. Then,
>
>$$
>f(x)+g(x)\to L+M
>$$
>
>$$
>kf(x)\to kL
>$$
>
>$$
>f(x)g(x)\to LM
>$$
>
>$$
> \frac{f(x)}{g(x)}\to \frac{L}{M} \quad \text{provided that } g(x),M \ne 0
>$$
>
>$$
>|f(x)|\to 0 \iff f(x)\to 0
>$$
>
>$$
>\rho^x \to \begin{cases}
> 0, \qquad 0 \le \rho < 1  \\
> 1, \qquad \rho = 1 \\
> \infty, \quad \space \rho > 1
>\end{cases}
>$$
>
>$$
>\alpha >0 \implies x^{-\alpha} \to 0
>$$

^an-pshtoj32


>[!remark] Remark
>Proofs are essentially identical to [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Sequences/T Algebra of Limits and useful results#^an-8zbpyv6m]], but the last two require a rigorous definition of logarithms

>[!theorem] Sandwich theorem for functions as x approaches infinity
>As ${}x\to \infty{}$, if ${}f(x),h(x)\to L{}$ and ${}f(x)\le g(x)\le h(x){}$ for all ${}x{}$, then ${}g(x)\to L{}$

^an-x69xiq2e


>[!theorem] Reciprocal of divergent functions to infinity
>If ${}f(x){}$ diverges to ${}\infty{}$ as ${}x\to \infty{}$, then ${}\frac{1}{f(x)}\to 0{}$

