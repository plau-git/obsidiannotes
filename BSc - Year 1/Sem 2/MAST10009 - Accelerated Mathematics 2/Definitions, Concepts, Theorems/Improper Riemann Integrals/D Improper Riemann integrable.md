>[!def] Improper Riemann integrable
>In all cases, if ${}f{}$ is Riemann integrable on all closed, bounded subintervals, then if the following limits exist we say that ${}f{}$ is **improper Riemann integrable** on these domains: 
>$$
> \int_{a}^\infty f(x)dx = \lim_{ t \to \infty } \int_{a}^t f(x)dx
>$$
>
>$$
> \int_{-\infty}^a f(x)dx = \lim_{ t \to -\infty }  \int_{t}^a f(x)dx
>$$
>For asymptotes at ${}a:{}$
>$$
> \int_{a}^b f(x)dx = \lim_{ t \to a^+ } \int_{t}^b f(x)dx
>$$
>
>$$
> \int_{b}^a f(x)dx = \lim_{ t \to a^- } \int_{b}^t f(x)dx
>$$
>And for asymptotes at ${}a{}$ and ${}b:{}$
>
>$$
> \int_{a}^b f(x)dx = \lim_{ t_{1} \to a^+ }\int_{t_{1}}^{x_{0}}f(x)dx + \lim_{ t_{2} \to b^- } \int_{x_{0}}^{t_{2}} f(x)dx  
>$$
>where ${}x_{0}{}$ lies between ${}a{}$ and ${}b{}$
