>[!theorem] Dirichlet's Test for improper Riemann integrals
>If ${}\phi{}$ and ${}g{}$ are defined on ${}[a,\infty){}$ so that
>- ${}\phi{}$ is differentiable with continuous derivative ${}\phi'{}$ on ${}[a,\infty){}$
>- ${}\phi{}$ is monotonic and ${}\phi (x)\to 0{}$ as ${}x\to \infty{}$
>- ${}g{}$ is continuous on ${}[a,\infty){}$ and ${}G(x)= \int_{a}^x g(t)dt{}$ is bounded
>Then, the improper Riemann integral 
>$$
>\int_{a}^\infty \phi(x)g(x)dx
>$$
>exists

>[!proof]
>By [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Integration/T Fundamental Theorems of Calculus#^an-gx2cfiw4]], ${}G(x)= \int_{a}^x g(t)dt{}$ is differentiable with ${}G'(x)=g(x){}$ and ${}G(a)=0{}$. For any ${}L>a{}$, use [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Integration/T Techniques of integration#^an-66akbeyy]] to get 
>$$
> \begin{aligned}
> \int_{a}^l \phi(x)g(x)dx & = \int_{a}^L \phi(x) \frac{d}{dx}G(x)dx \\
> & = \left[ \phi(x)G(x)\right]_{a}^L - \int_{a}^L \phi'(x)G(x)dx \\
> & = \phi(L)G(L)- \int_{a}^L \phi'(x)G(x)dx
> \end{aligned}
>$$
>By boundedness of ${}G{}$, we have ${}|G(L)| \le M{}$ for all ${}L \ge a{}$. Thus, 
>$$
> 0 \le |\phi(L)G(L)| \le M|\phi(L)|
>$$
>Since ${}\phi(L)\to 0{}$ as ${}L\to\infty{}$, it follows by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Functions + Continuity/D Infinite Limits of real-valued functions#^an-x69xiq2e]] that ${}\phi(L)G(L)\to 0{}$. Therefore, we need ${}\int_{a}^\infty \phi'(x)G(x)dx{}$ to exist.
>Assume WLOG that ${}\phi'(x) \le 0{}$ for all ${}x\ge a{}$. Then, ${}|\phi'(x)|= -\phi'(x){}$ and we observe 
>$$
> \begin{aligned}
> \int_{a}^L |\phi'(x)G(x)|dx & \le M \int_{a}^L |\phi'(x)|dx \\
> & = -M \int_{a}^L \phi'(x)dx \\
> & = -M( \phi(L)-\phi(a)) \\
> & = M\phi(a) \quad \text{as } L\to \infty
> \end{aligned}
>$$
>which makes ${}\int_{a}^\infty \phi'(x)G(x)dx{}$ absolutely convergent, therefore making it exist as an improper Riemann integral. Thus, the original integral exists as an improper Riemann integral.
