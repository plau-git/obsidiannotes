>[!theorem] Rolle's Theorem
>If ${}f{}$ is continuous on ${}[a,b]{}$, differentiable on ${}(a,b){}$ and ${}f(a)=f(b){}$, then there exists ${}c \in (a,b){}$ such that ${}f'(c)=0{}$

^an-3iz0tztz


>[!proof]
>By [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Functions + Continuity/T Theorem on Maxima and Minima#^an-poktefpa]], ${}f{}$ will attain a maximum ${}M{}$ and minimum ${}m{}$ somewhere on ${}[a,b]{}$. Assume ${}M>m{}$ since ${}M=m \implies f(x) \text{ constant}{}$ which is a trivial case.
>Since ${}f(a)=f(b){}$, at least one of ${}m,M{}$ mustn't equal ${}f(a)=f(a){}$. WLOG, suppose ${}M \ne f(a){}$ so that there is a ${}c \in(a,b){}$ with ${}f(c) = M{}$. Since ${}f{}$ is differentiable at ${}c{}$,
>
>$$
> \lim_{ x \to c^- } \frac{f(x)-f(c)}{x-c} = \lim_{ x \to c^+ } \frac{f(x)-f(c)}{x-c} = \lim_{ x \to c } \frac{f(x)-f(c)}{x-c} 
>$$
>Thus, for small enough ${}h>0{}$ so that ${}c+h \in (a,b){}$ we have ${}f(c+h) \le f(c){}$ which gives ${} \frac{f(c+h)-f(c)}{h} \le 0{}$ which means, taking ${}h\to 0^+{}$, that ${}f'(c) \le 0{}$.
>For small enough ${}h<0{}$ so that ${}c+h \in (a,b){}$ we have ${}f(c+h) \ge f(c){}$ which gives ${}\frac{f(c+h)-f(c)}{h} \ge 0{}$ which means, taking ${}h \to 0^-{}$, that ${}f'(c) \ge 0{}$. Hence, ${}f'(c)=0{}$
