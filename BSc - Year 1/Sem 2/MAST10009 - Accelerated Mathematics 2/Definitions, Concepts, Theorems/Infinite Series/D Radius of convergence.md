>[!def] Radius of convergence
>For each real power series ${}\sum_{n=0}^{\infty}a_{n}(x-x_{0})^n{}$, there is a non-negative number ${}R{}$ called the **radius of convergence** such that:
>if ${}R=0{}$, the sum is only convergent at ${}|x-x_{0}|=0{}$
>if ${}0<R<\infty{}$, then the series is absolutely convergent for ${}|x-x_{0}|<R{}$
>if ${}R = \infty{}$, then the series is absolutely convergent for ${}x \in \mathbb{R}{}$
>while for ${}|x-x_{0}|= R{}$, convergence is inconclusive.
>The value of ${}R{}$ is given by 
>$$
>R = \lim_{ n \to \infty } \left| \frac{a_{n}}{a_{n+1}}\right|
>$$
>if all ${}a_{n}{}$ are zero

>[!proof]
>Using [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Infinite Series/T Ratio test for positive series#^an-4giy5jut]], taking the ratio of terms gives 
>$$
> \rho=\frac{a_{n+1}(x-x_{0})^{n+1}}{a_{n}(x-x_{0})^n}= \frac{a_{n+1}}{a_{n}}(x-x_{0})
>$$
>meaning we have convergence when ${}\lim_{ n \to \infty }|\rho|<1{}$ and divergence where ${}\lim_{ n \to \infty } |\rho|>1{}$. So, 
>$$
> |x-x_{0}|\lim_{ n \to \infty } \left|\frac{a_{n+1}}{a_{n}}\right| < 1 \implies |x-x_{0}|< \lim_{ n \to \infty } \left| \frac{a_{n}}{a_{n+1}}\right| = R
>$$
