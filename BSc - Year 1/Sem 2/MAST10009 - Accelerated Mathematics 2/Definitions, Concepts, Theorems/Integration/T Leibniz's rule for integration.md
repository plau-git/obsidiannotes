>[!theorem] Leibniz's rule for integration
>If ${}f{}$ is continuous on open interval ${}I{}$ and let ${}a(x),b(x){}$ be differentiable and taking values in ${}I{}$, then for all ${}x{}$, 
>$$
> \frac{d}{dx} \int_{a(x)}^{b(x)} f(t)dt = f(b(x))b'(x) - f(a(x))a'(x)
>$$

^an-2dvbaqe9


>[!proof]
>WLOG, suppose that ${}a(x) < b(x){}$ and choose ${}c{}$ to be fixed with ${}a(x) < c <b(x){}$. Then using [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Integration/T Properties of Riemann integrals#^an-nfj2mlab]] [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Integration/T Properties of Riemann integrals#^an-51d0zwun]], 
>$$
> \begin{aligned}
> \int_{a(x)}^{b(x)} f(t)dt & = \int_{a(x)}^c f(t)dt + \int_{c}^{b(x)}f(t)dt \\
> & = - \int_{c}^{a(x)}f(t)dt + \int_{c}^{b(x)} f(t)dt
> \end{aligned}
>$$
>Let 
>$$
>F(X) = \int_{c}^X f(t)dt
>$$
>Then, using [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Integration/T Fundamental Theorems of Calculus#^an-gx2cfiw4]] and [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Differentiation/T Rules for derivatives of various functions#^an-ehgm9kxh]],
>$$
> \begin{aligned}
>  \frac{d}{dx} \int_{a(x)}^{b(x)} f(t)dt & =\frac{d}{dx} F(b(x)) - \frac{d}{dx} F(a(x)) \\
>  & = F'(b(x))b'(x) - F'(a(x))a'(x) \\
>  & = f(b(x))b'(x)- f(a(x))a'(x)
> \end{aligned}
>$$
