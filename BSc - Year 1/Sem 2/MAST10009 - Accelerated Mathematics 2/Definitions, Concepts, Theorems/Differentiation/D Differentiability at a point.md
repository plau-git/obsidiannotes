>[!def] Differentiability at a point
>A function ${}f(x){}$ is differentiable at the point ${}x=a{}$ if 
>
>$$
>f(x)=f(a)+f'(a)(x-a) + \eta
>$$
>where ${}\eta = o(x-a){}$ as ${}x\to a{}$

>[!def] Derivative at a point
>The derivative ${}f'(x){}$ at the point ${}x=a{}$ is the value such that
>
>$$
>\lim_{ x \to a } \frac{f(x)-f(a)}{x-a}= f'(a)
>$$

>[!corollary] Differentiability test via continuity
>If ${}f{}$ is not continuous at ${}x=a{}$, then it is not differentiable at ${}x=a{}$.

^an-afs5tdoe


>[!proof]
>By definition of differentiability, we require ${}f(a){}$ to be defined and ${}f(x)\to f(a){}$ as ${}x\to a{}$, which is [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Functions + Continuity/D Continuity at a point#^an-4o3nejd7]]

>[!def] Derivative of a function by first principles
>The derivative ${}f'(x){}$ of the function ${}f(x){}$ at the point ${}x{}$ is defined by
>
>$$
>f'(x) = \lim_{ h \to 0 } \frac{f(x+h)-f(x)}{h}
>$$
