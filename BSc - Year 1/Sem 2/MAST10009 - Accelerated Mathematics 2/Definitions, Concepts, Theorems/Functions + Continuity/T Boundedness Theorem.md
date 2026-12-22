>[!theorem] Boundedness Theorem
>If ${}f{}$ is continuous on the closed finite interval ${}[a,b]{}$, then ${}f{}$ is bounded on that interval

^an-imp3fisy


>[!proof]
>Proceed by contradiction.
>Suppose that ${}f(x){}$ is not bounded on ${}[a,b]{}$ so that there exists a point ${}x_{n} \in [a,b]{}$ such that ${}|f(x_{n})|>n{}$ for any ${}n\in \mathbb{N}{}$.. Hence, there exists ${}\{x_{n}\}{}$ for which ${}x_{n}\in [a,b]{}$ and ${}|f(x_{n})|>n{}$. Since ${}\{x_{n}\}{}$ is bounded, by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Sequences/T Bolzano-Weierstrass#^an-khwljdml]] there exists ${}x_{\varphi(n)} \to \bar{x}{}$ and ${}\varphi(n) \ge n{}$ is strictly increasing, and also ${}\bar{x}\in[a,b]{}$. Using [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Misc. and Foundations/D Triangle Inequality#^an-g7yjhuxf]],
>
>$$
>|f(x)|=|(f(x)-f(\bar{x}))+f(\bar{x})| \le |f(x)-f(\bar{x})|+|f(\bar{x})|
>$$
>From continuity of ${}f{}$,
>
>$$
>|f(x)| < \epsilon + |f(\bar{x})|
>$$
>when both ${}x \in [a,b]{}$ and ${}|x-\bar{x}|<\delta{}$
>Since we have ${}x_{\varphi(n)}\to \bar{x}{}$, there exists ${}N{}$ such that when ${}n>N{}$ we have
>
>$$
>|x_{\varphi(n)}-\bar{x}|<\delta
>$$
>But this establishes that
>
>$$
>|f(x_{\varphi(n)})|<\epsilon+|f(\bar{x})| \quad \text{and} \quad |f(x_{\varphi(n)})| > n
>$$
>Which is a contradiction. Therefore, our assumption that ${}f{}$ is unbounded must be false i.e. ${}f{}$ is bounded.
