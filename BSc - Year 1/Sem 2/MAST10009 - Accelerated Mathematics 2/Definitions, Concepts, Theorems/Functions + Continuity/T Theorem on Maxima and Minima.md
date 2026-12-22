>[!theorem] Theorem on Maxima and Minima
>If ${}f{}$ is continuous on ${}[a,b]{}$, then ${}f{}$ attains a maximum and minimum value on that interval

^an-poktefpa


>[!proof]
>We only prove that maximum part, since the minimum part follows from considering ${}-f(x){}$.
>From [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Functions + Continuity/T Boundedness Theorem#^an-imp3fisy]], ${}f{}$ is bounded above. Thus, by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Sequences/T Completeness#^an-4ckoqkqr]] there exists ${}M{}$ such that ${}m = \sup\{f(x): a\le x\le b\}{}$. Given any ${}n\in \mathbb{N}{}$, there exists ${}x_{n}\in[a,b]{}$ such that
>
>$$
>M- \frac{1}{n} < f(x_{n}) \le M
>$$
>Since ${}\{x_{n}\}{}$ is bounded, by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Sequences/T Bolzano-Weierstrass#^an-khwljdml]] there exists ${}x_{\varphi(n)}\to c{}$ where ${}c\in[a,b]{}$ and ${}\varphi(n)\ge n{}$ strictly increasing. Observe that, by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Misc. and Foundations/D Triangle Inequality#^an-g7yjhuxf]], we have
>
>$$
>\begin{aligned}
>|f(c)-M| & = |(f(c)-f(x_{\varphi(n)}))+(f(x_{\varphi(n)})-M)| \\
> & \le |f(c)-f(x_{\varphi(n)})|+ |f(x_{\varphi(n)})-M| \\
> & \le |f(c)-f(x_{\varphi(n)})|+ \frac{1}{\varphi(n)} \\
> & \le |f(c)-f(x_{\varphi(n)})| + \frac{1}{n}
>\end{aligned}
>$$
>From continuity of ${}f{}$, there is a ${}\delta>0{}$ so that when ${}x\in[a,b]{}$ and ${}|x-c|<\delta{}$ we have ${}|f(x)-f(c)|< \frac{\epsilon}{2}{}$. Also, from convergence of ${}x_{\varphi(n)}\to c{}$ there is an ${}N{}$ so that when ${}n>N{}$ we have ${}|x_{\varphi(n)}-c| < \delta{}$. Hence, when ${}n = \max\left( N, \frac{2}{\epsilon} \right){}$ we have
>
>$$
>|f(c)-M| \le |f(c)-f(x_{\varphi(n)})| + \frac{1}{n} < \frac{\epsilon}{2} + \frac{1}{\frac{2}{\epsilon}} = \epsilon
>$$
>Which means that ${}f(c)=M{}$

