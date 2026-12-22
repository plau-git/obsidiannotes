>[!theorem] Darboux's Theorem
>If ${}f{}$ is differentiable on ${}[a,b]{}$ and ${}k{}$ is a number between ${}f'(a){}$ and ${}f'(b){}$, then there exists ${}c \in (a,b){}$ such that ${}f'(c)=k{}$

>[!proof]
>Case: ${}f'(a)<k<f'(b){}$
>For all ${}x \in[a,b]{}$ define ${}g(x)=f(x)-kx{}$. Since ${}f{}$ is differentiable and ${}kx{}$ is differentiable by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Differentiation/T Rules for derivatives of various functions#^an-85jyldxg]], ${}g(x){}$ is differentiable by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Differentiation/T Rules for derivatives of various functions#^an-jx3g3d62]]. Thus, ${}g{}$ is continuous and thus by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Functions + Continuity/T Theorem on Maxima and Minima#^an-poktefpa]] it attains its global minimum ${}[a,b]{}$ for some ${}c \in [a,b]{}$ meaning ${}g(c) \le g(x){}$ for all ${}x{}$. We now need to rule out the endpoints.
>We have ${}g'(a)=f'(a)-k < 0{}$, so by definition of derivative,
>
>$$
> \lim_{ x \to a^+ } \frac{g(x)-g(a)}{x-a} < 0
>$$
>meaning there exists ${}\delta_{1}>0{}$ with ${}a+\delta_{1} < b{}$ such that, for any ${}x{}$ with ${}a<x<a+\delta_{1}{}$, we have
>
>$$
> \frac{g(x)-g(a)}{x-a} < 0 \implies g(x) < g(a)
>$$
>Which makes ${}g(a){}$ not the global minimum, so ${}c \ne a{}$
>Similarly, we have ${}g'(b)=f'(b)-k > 0{}$ and so we can take a ${}\delta_{2}>0{}$ with ${}b-\delta_{2}>a{}$ such that, for any ${}x{}$ with ${}b-\delta_{2}<x<b{}$, we have
>
>$$
> \frac{g(x)-g(b)}{x-b} > 0 \implies g(x)<g(b)
>$$
>So ${}c \ne b{}$
>Thus, ${}c \in (a,b){}$ and so, by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Differentiation/T Interior extremum theorem#^an-5t5d9jq8]] we have ${}g'(c)=0{}$. Hence
>
>$$
>f'(c)-k=0 \implies f'(c)=k
>$$
>Case: ${}f'(b)<k<f'(a){}$
>Completely symmetric argument with local max instead


