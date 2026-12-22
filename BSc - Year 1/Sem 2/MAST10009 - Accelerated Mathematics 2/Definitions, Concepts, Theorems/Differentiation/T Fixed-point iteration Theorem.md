>[!theorem] Fixed-point iteration Theorem
>If ${}f{}$ is continuous on ${}[a-\delta,a+\delta]{}$ and differentiable on ${}(a-\delta,a+\delta){}$ with ${}a = f(a){}$ and ${}|f'(x)| \le K < 1{}$ for ${}x \in (a-\delta,a+\delta){}$, then the sequence defined by ${}x_{n} = f(x_{n-1}){}$ has the properties that ${}x_{n} \in (a-\delta,a+\delta){}$ and ${}x_{n} \to a{}$ as ${}n\to \infty{}$

^an-olgo1zun


>[!proof]
>From [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Differentiation/T Mean Value Theorem#^an-17zaxad1]] on ${}(a,x_{0}){}$ with ${}x_{0} \in [a-\delta,a+\delta]{}$,
>
>$$
>f(x_{0}) - f(a) = f'(c)(x_{0}-a) \implies x_{1}-a = f'(c)(x_{0}-a)
>$$
>for some ${}c \in (a,x_{0}) \subseteq (a-\delta, a+\delta){}$. Hence,
>
>$$
>|x_{1}-a| < |f'(c)||x_{0}-a| \le K |x_{0}-a| < |x_{0}-a|
>$$
>Repeating for ${}x_{n}{}$ and ${}a{}$ we can deduce that
>
>$$
>|x_{n}-a| \le K^n |x_{0}-a|
>$$
>Thus, ${}x_{n}\to a{}$ as ${}n\to \infty{}$

>[!corollary] Local Convergence Theorem for Fixed-Point iteration
>If ${}f'{}$ is continuous in an interval surrounding ${}a{}$, ${}|f'(a)| < 1{}$ and ${}a=f(a){}$, then ${}x=a{}$ is a stable fixed point of ${}x_{n} = f(x_{n-1}){}$

>[!proof]
>Choose ${}K = \frac{|f'(a)| + 1}{2}{}$ such that ${}|f'(a)| < K < 1{}$. Choose ${}\epsilon = K - |f'(a)| > 0{}$, then by continuity we have ${}||f'(x)|-|f'(a)||< \epsilon{}$ whenever ${}x \in [a-\delta,a+\delta]{}$. Hence,
>
>$$
>||f'(x)|-|f'(a)|| < K - |f'(a)| \implies |f'(x)| < K < 1
>$$
>for all ${}x \in [a-\delta,a+\delta]{}$. By [[#^an-olgo1zun]] we'll have sequence defined by ${}x_{n}=f(x_{n-1}){}$ convergent to ${}a{}$ i.e. stable fixed point.


