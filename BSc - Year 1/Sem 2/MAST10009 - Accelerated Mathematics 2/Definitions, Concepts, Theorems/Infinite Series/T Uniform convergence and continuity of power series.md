>[!theorem] Uniform convergence and continuity of power series
>A power series centered on ${}x_{0}{}$ with radius of convergence ${}R{}$ converges uniformly on every closed interval ${}I \subset (x_{0}-R,x_{0}+R).{}$ Its sum is a continuous function on ${}(x_{0}-R,x_{0}+R){}$ but need not be continuous on the left at ${}x_{0}+R{}$ or on the right at ${}x_{0}-R{}$

^an-v4pk2pp1


>[!proof]
>Say the power series ${}\sum_{k=0}^{\infty}a_{k}(x-x_{0})^k{}$ converges for ${}x=x_{1}{}$. By contrapositive of [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Infinite Series/T No-Brainer test#^an-irx44vjh]] we must have ${}|a_{k}(x_{1}-x_{0})^k|\le K{}$ for some ${}K{}$. This gives the bound 
>$$
> \begin{aligned}
> \left|\sum_{k=0}^{\infty} a_{k}(x-x_{0})^k\right| & \le \sum_{k=0}^{\infty} |a_{k}(x-x_{0})^k| \\
>  & = \sum_{k=0}^{\infty} |a_{k}(x_{1}-x_{0})^k| \left| \frac{a_{k}(x-x_{0})^k}{a_{k}(x_{1}-x_{0})^k}\right| \\
>   & \le K \sum_{k=0}^{\infty} \left| \frac{x-x_{0}}{x_{1}-x_{0}}\right|^k
> \end{aligned}
>$$
>pick any ${}x_{2}{}$ with ${}|x_{2}-x_{0}|<|x_{1}-x|{}$ so that 
>$$
>\sum_{k=0}^{\infty} |a_{k}(x-x_{0})^k| \le K \sum_{k=0}^{\infty} \left| \frac{x_{2}-x_{0}}{x_{1}-x_{0}}\right|^k = \sum_{k=0}^{\infty} M_{k}
>$$
>and so by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Infinite Series/T Weierstrass M Test#^an-cj3kqhon]] we have uniform convergence in the interval ${}|x-x_{0}|<|x_{2}-x_{0}|{}$. Finally, use [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Infinite Series/T Theorem on uniformly convergent series#^an-0lkxqhq6]] to show that the series is a continuous function.

