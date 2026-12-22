>[!theorem] Integrating a power series
>A power series centered on ${}x_{0}{}$ with a non-zero radius of convergence ${}R{}$ can be integrated term-by-term on any finite closed interval ${}I \subset(x_{0}-R,x_{0}+R){}$

>[!proof]
>Let ${}f(x)= \sum_{n=0}^{\infty}a_{n}(x-x_{0})^n{}$ with radius of convergence ${}R{}$. Then from [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Infinite Series/T Uniform convergence and continuity of power series#^an-v4pk2pp1]] we know ${}f(x){}$ is continuous in ${}(x_{0}-R,x_{0}+R){}$. By [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Integration/T Fundamental Theorems of Calculus#^an-gx2cfiw4]] we know ${}f{}$ will be Riemann integrable for ${}x_{0}-R<a<b<x_{0}+R{}$.
>Since the convergence of the power series is uniform, we can write 
>$$
>f(x) = \sum_{k=0}^{n} a_{k}(x-x_{0})^k + R_{n}(x)
>$$
>where there is an ${}N{}$ independent of ${}x{}$ such that ${}|R_{n}(x)| < \frac{\epsilon}{b-a}{}$ whenever ${}n>N{}$. Hence, 
>$$
>\begin{aligned}
> \int_{a}^b f(x)dx & = \int_{a}^b \sum_{k=0}^n a_{k}(x-x_{0})^kdx + \int_{a}^b R_{n}(x)dx \\
>  & = \sum_{k=0}^{n} \int_{a}^b a_{k}(x-x_{0})^kdx + \int_{a}^b R_{n}(x)dx \\
>  & = \sum_{k=0}^{n} \left[ \frac{a_{k}(x-x_{0})^{k+1}}{k+1}\right]_{a}^b + \int_{a}^b R_{n}(x)dx
>\end{aligned}
>$$
>Using [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Integration/T Properties of Riemann integrals#^an-ehn7hs09]], we get 
>$$
> \left|\int_{a}^b R_{n}(x)dx\right| \le \int_{a}^b |R_{n}(x)|dx \le \int_{a}^b \frac{\epsilon}{b-a}dx = \epsilon
>$$
>Hence, 
>$$
>\int_{a}^b f(x)dx = \sum_{k=0}^{\infty} \left[ \frac{a_{k}(x-x_{0})^{k+1}}{k+1}\right]_{a}^b
>$$