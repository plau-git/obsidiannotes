>[!theorem] Sequential limit theorem as x approaches infinity
>If ${}a_{n}=f(n){}$ for ${}n\in \mathbb{N}{}$ and ${}f(x){}$ is defined on ${}[1,\infty){}$ and also ${}f(x)\to L{}$ as ${}x\to \infty{}$, then ${}a_{n}\to L{}$ as ${}n\to \infty{}$

>[!proof]
>By convergence of ${}f(x)\to L{}$, given any ${}\epsilon>0{}$ there exists real number ${}M>0{}$ such that when ${}x>M{}$ we have ${}|f(x)-L|<\epsilon{}$. Choose natural number ${}N\ge \max(1,M){}$. Then if ${}n>N{}$, we have
>
>$$
>|f(n)-L|<\epsilon \implies |a_{n}-L|<\epsilon
>$$

>[!corollary] Corollary: sequential limit theorem as x approaches c
>Suppose ${}f(x){}$ is defined on an open interval containing ${}c{}$ except possibly at ${}c{}$ itself, and that ${}f(x)\to L{}$ as ${}x\to C{}$. If ${}\{x_{n}\}{}$ is any sequence in the domain of ${}f{}$ such that ${}x_{n}\to c{}$ as ${}n\to \infty{}$ with ${}x_{n}\ne c{}$ for all ${}n{}$, then the sequence ${}a_{n}=f(x_{n}){}$ converges to ${}L{}$ as ${}n\to \infty{}$.

>[!proof]
>By convergence of ${}f(x)\to L{}$, there is a ${}\delta>0{}$ such that when ${}0<|x-c|<\delta{}$ we have ${}|f(x)-L|<\epsilon{}$. Since ${}x_{n}\to c{}$ as ${}n\to \infty{}$, there is an ${}N>0$ such that when ${}n>N{}$ we have ${}|x_{n}-L|<\delta{}$. This gives ${}0<|x_{n}-c|<\delta{}$ since ${}x_{n}\ne c{}$. Hence, we have ${}|f(x_{n}-L)|<\epsilon{}$ which implies that, when ${}a_{n}=f(x_{n}){}$, we have ${}|a_{n}-L|<\epsilon{}$
