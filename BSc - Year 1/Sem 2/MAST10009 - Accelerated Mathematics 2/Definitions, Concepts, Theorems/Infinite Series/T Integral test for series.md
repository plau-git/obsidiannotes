>[!theorem] Integral test for series
>If ${}f(x)>0{}$ for ${}x \ge 1{}$ and ${}f(x)\to 0{}$ monotonically as ${}x\to \infty{}$, then 
>$$
> \sum_{n=1}^\infty \text{ converges if and only if } \int_{1}^\infty f(x)dx \text{ converges}
>$$
>Irrespective of convergence, the sequence 
>$$
> \gamma _{m} = \sum_{n=1}^m f(n) - \int_{1}^m f(x)dx
>$$
>converges to a limit between 0 and ${}f(1){}$

>[!proof]
>From monotonic decay, 
>$$
> f(n+1) \le \int_{n}^{n+1}f(x)dx \le f(n)
>$$
>Summing from ${}n=1{}$ to ${}n=m-1{}$ gives 
>$$
> \sum_{n=2}^m f(n) \le \int_{1}^m f(x)dx \le \sum_{n=1}^{m-1} f(n)
>$$
>and it is clear that the series and integral should converge or diverge together. Now subtract the integral to gain 
>$$
> \gamma_{m}-f(1) \le 0 \le \gamma_{m}-f(m)
>$$
>which is equivalent to ${}0 \le f(m) \le \gamma_{m} \le f(1){}$ so that ${}\gamma_{m}{}$ is bounded between 0 and ${}f(1){}$. It remains to show monotonicity of ${}\{\gamma_{m}\}{}$. We have 
>$$
> \gamma_{m+1} - \gamma_{m} = f(m+1) - \int_{m}^{m+1}f(x)dx
>$$
>which is non-positive from the earlier inequality. Thus, by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Sequences/T Monotonic Sequence#^an-n9eu5aw0]] we have convergence of ${}\gamma_{m}{}$ to a limit between 0 and ${}f(1){}$

