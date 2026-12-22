>[!theorem] Theorem on continuous functions of sequences
>Suppose that ${}a_{n}\to L{}$ as ${}n\to \infty{}$ and that ${}f(x){}$ is defined on an interval containing all the ${}a_{n}{}$ and is continuous at ${}x=a{}$. Then, ${}f(a_{n})\to f(a){}$ as ${}n\to \infty{}$

^an-w7hdi44j


>[!proof]
>From continuity of ${}f(x){}$ at ${}x=a{}$, given any ${}\epsilon>0{}$ there exists ${}\delta>0{}$ such that if ${}|x-a|<\delta{}$ then ${}|f(x)-f(a)|< \epsilon{}$. From convergence of ${}a_{n}\to L{}$, there exists ${}N>0{}$ such that if ${}n>N{}$ then ${}|a_{n}-a|< \delta {}$. Thus, ${}|f(a_{n})-f(a)|< \epsilon{}$ when ${}n>N{}$.

>[!corollary] Limit of a composite function
>Suppose that ${}g(x)\to a{}$ as ${}x\to c{}$ and ${}f(x){}$ is defined on an open interval containing ${}a{}$ and is continuous at ${}a{}$. Then,
>
>$$
>\lim_{x\to c} f(g(x)) = f(a)= f(\lim_{x\to c} g(x))
>$$

^an-fxqj9iif


>[!proof]
>Define ${}h(x){}$ on the domain of ${}g(x){}$ plus the point ${}x=c{}$:
>
>$$
>h(x) = \begin{cases}
>g(x), \quad x\ne c \\
>a, \qquad \space x= c
>\end{cases}
>$$
>By construction, ${}h(x){}$ is continuous at ${}x=c{}$. By [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Functions + Continuity/T Theorem on the continuity of the composition of two continuous functions#^an-mafnb3wo]], ${}f\circ h{}$ must be continuous at ${}x=c{}$ and so ${}f(h(x))\to f(h(c)){}$ as ${}x\to c{}$. Since ${}g(x)\to h(c){}$ as ${}x\to c{}$, we find that
>
>$$
>\lim_{ x \to c } f(g(x)) = \lim_{ x \to c } f(h(c)) = f(a)
>$$
>In other words,
>
>$$
>\lim_{ x \to c } f(g(x)) = f(\lim_{ x \to c } g(x))
>$$

