>[!theorem] Interior extremum theorem
>If ${}f{}$ is differentiable on ${}(a,b){}$ then a point ${}c \in (a,b){}$ cannot be a local maximum nor local minimum if ${}f'(c) \ne 0{}$

^an-5t5d9jq8


>[!proof]
>Suppose that ${}f'(c) \ne 0{}$ and write
>
>$$
>f(x)-f(c)=f'(c)(x-c)+ \eta
>$$
>where ${}\eta = o(x-c){}$ as ${}x\to c{}$. Choose ${}\delta>0{}$ small enough so that when ${}0<|x-c|<\delta{}$ we have
>
>$$
>| \frac{\eta}{x-c}| < \frac{|f(c)|}{2}
>$$
>Hence, the sign of ${}f(x)-f(c){}$ is the same as for ${}f'(c)(x-c){}$ for ${}0<|x-c|<\delta{}$.
>If ${}f'(c) >0{}$, we have ${}f(x)<f(c){}$ for ${}c-\delta<x<c{}$ and ${}f(x)>f(c){}$ for ${}c < x <c+\delta{}$ so ${}f(x){}$ can't have neither a local maximum nor local minimum at ${}x=c{}$
>If ${}f'(c)<0{}$, we have ${}f(x)>f(c){}$ for ${}c-\delta<x<c{}$ and ${}f(x)<f(c){}$ for ${}c<x<c+\delta{}$ so ${}f(x){}$ can't have neither a local maximum nor local minimum at ${}x=c{}$

