>[!theorem] Monotone Integrability Theorem
>If ${}f{}$ is monotonic and defined on all points in ${}[a,b]{}$, then it is Riemann integrable on ${}[a,b]{}$

>[!proof]
>It suffices to prove the monotonic increasing case. Take ${}f(b)>f(a){}$ as equality is a trivial case. Let ${}P{}$ be a partition of ${}[a,b]{}$, then we can write
>
>$$
>L(f,P) = \sum_{k=1}^n f(x_{k-1}) \delta_{k} \quad \text{and} \quad U(f,P) = \sum_{k=1}^n f(x_{k})\delta_{k}
>$$
>Suppose ${}\Delta = \max\{\delta_{k}: 1 \le k \le n\}{}$ is the greatest subinterval width. Then,
>
>$$
> \begin{aligned}
>  0 & \le U(f,P) - L(f,P) \\
> & = \sum_{k=1}^n [f(x_{k})-f(x_{k-1})] \delta_{k} \\
> & \le \sum_{k=1}^n [f(x_{k})-f(x_{k-1})]\Delta \\
> & = [f(x_{n})-f(x_{0})]\Delta = [f(b)-f(a)]\Delta
> \end{aligned}
>$$
>But also
>
>$$
> U(f,P)\ge \overline{\int_{a}^b} f(x)dx \quad \text{and} \quad L(f,P) \le \underline{\int_{a}^b} f(x)dx
>$$
>so that
>
>$$
> 0 \le \overline{\int_{a}^b} f(x)dx - \underline{\int_{a}^b}f(x)dx \le [f(b)-f(a)]\Delta
>$$
>choose ${}P{}$ so that ${}\Delta < \frac{\epsilon}{f(b)-f(a)}{}$. Thus,
>
>$$
>0 \le\overline{\int_{a}^b} f(x)dx - \underline{\int_{a}^b}f(x)dx  < \epsilon
>$$
