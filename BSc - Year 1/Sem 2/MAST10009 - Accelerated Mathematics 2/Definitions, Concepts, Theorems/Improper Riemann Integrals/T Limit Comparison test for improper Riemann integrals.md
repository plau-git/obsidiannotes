>[!theorem] Limit Comparison test for improper Riemann integrals
> For ${}f{}$ and ${}g{}$ Riemann integrable on all finite subintervals of ${}[a,\infty){}$ and ${}[b,\infty){}$ respectively with ${}g(x) >0{}$ for ${}x \ge b{}$, if ${} f(x) \sim g(x){}$ as ${}x\to \infty{}$, then ${}\int_{a}^\infty f(x)dx{}$ exists if and only if ${}\int_{b}^\infty g(x)dx{}$ exists.

>[!proof]
>Since ${}f(x) \sim g(x){}$, there is an ${}L{}$ such that for ${}x>L{}$ we have ${} | \frac{f(x)}{g(x)}-1| < \epsilon{}$ for ${}0 < \epsilon < 1{}$. It suffices to consider ${}c = \max(L,a,b){}$ so that both integrals are positive, and we want ${}\int_{c}^\infty{}$ to exists if and only if ${}\int_{c}^M{}$ is bounded when ${}M\to \infty{}$. For all ${}M>c{}$ we have 
>$$
>0 < (1-\epsilon) \int_{c}^M g(x)dx \le \int_{c}^M f(x)dx \le (1+\epsilon)\int_{c}^M g(x)dx
>$$
>If ${}\int_{c}^\infty g(x)dx{}$ exists, then ${}\int_{c}^m g(x)dx \le \int_{c}^\infty g(x){}$ so that 
>$$
>0 \le \int_{c}^M f(x)dx \le (1+\epsilon) \int_{c}^\infty g(x)dx
>$$
>meaning that ${}\int_{c}^\infty f(x)dx{}$ exists.
>If ${}\int_{c}^\infty g(x)dx{}$ does not exist, then since 
>$$
> \int_{c}^M f(x)dx \ge (1-\epsilon) \int_{c}^M g(x)dx
>$$
>and so ${}\int_{c}^\infty f(x)dx{}$ wont exist
