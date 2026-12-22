>[!theorem] Mean Value Theorem
>If ${}f{}$ is continuous on ${}[a,b]{}$ and differentiable on ${}(a,b){}$, then there exists ${}c{}$ with ${}a<c<b{}$ such that ${}f(b)=f(a)+f'(c)(b-a){}$
>Equivalently, ${}f(x+h)=f(x)+f'(x+\theta h)h{}$ with ${}0<\theta<1{}$

^an-17zaxad1


>[!proof]
>Let
>
>$$
>\phi (x)=f(b)-f(x)- \frac{b-x}{b-a}(f(b)-f(a))
>$$
>be the function defined by the equation of ${}f(x){}$ minus the equation defining the chord. We will have ${}\phi{}$ continuous on ${}[a,b]{}$ and differentiable on ${}(a,b){}$, with ${}\phi(a)=\phi(b)=0{}$. By [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Differentiation/T Rolle's Theorem#^an-3iz0tztz]] we have ${}\phi'(c)=0{}$ for some ${}c \in (a,b){}$.
>
>$$
> \begin{aligned}
> \phi'(x)&=-f'(x) + \frac{f(b)-f(a)}{b-a} \\
> \implies 0&= -f'(c) + \frac{f(b)-f(a)}{b-a} \\
> \implies f(b) & =f(a)+f'(c)(b-a)
> \end{aligned}
>$$

>[!theorem] Second-order Mean Value Theorem
>If ${}f'{}$ is continuous on ${}[a,b]{}$ and differentiable on ${}(a,b){}$, then there exists ${}c{}$ with ${}a<c<b{}$ such that ${}f(b)=f(a)+f'(a)(b-a) + \frac{f''(c)}{2}(b-a)^2{}$

>[!proof]
>In a similar manner to the first-order theorem, we apply [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Differentiation/T Rolle's Theorem#^an-3iz0tztz]] to
>
>$$
>F(x)=f(b)-f(x)-(b-x)f'(x)- \left(  \frac{b-x}{b-a} \right)^2 (f(b)-f(a)-(b-a)f'(a))
>$$

>[!theorem] Cauchy's version of the Mean Value Theorem
>If ${}f{}$ and ${}g{}$ are continuous on ${}[a,b]{}$ and differentiable on ${}(a,b){}$ with ${}g(a) \ne g(b){}$, then there is a ${}c \in (a,b){}$ such that ${} \frac{f(b)-f(a)}{g(b)-g(a)} = \frac{f'(c)}{g'(c)}{}$

^an-p0qopmuo


>[!proof]
>Apply [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Differentiation/T Rolle's Theorem#^an-3iz0tztz]] to the function
>
>$$
>F(x)= [g(b)-g(a)][f(x)-f(a)]-[g(x)-g(a)][f(b)-f(a)]
>$$

>[!theorem] n-th-Order Mean Value Theorem
>If ${}f^{(n)}(x){}$ exists for ${}a < x < b{}$ and ${}f^{(n-1)}(x){}$ is continuous for ${}a \le x \le b{}$, then for some ${}c{}$ with ${}a<c<b{}$ we have
>
>$$
>f(b)= \sum_{{k=0}}^{n-1} \frac{f^{(k)}(a)}{k!}(b-a)^k + \frac{f^{(n)}(c)}{n!}(b-a)^n
>$$
>Equivalently,
>
>$$
>f(a+h) = \sum_{k=0}^{n-1} \frac{f^{(k)}(a)}{k!}h^k + \frac{f^{(n)}(a+\theta h)}{n!}h^n
>$$
>for ${}0<\theta<1{}$

^an-y50oe5dl



>[!proof]
>Let
>
>$$
>F(x)=f(b)-f(x)-(b-x)f'(x)-\frac{(b-x)^2}{2!}f''(x)-\dots-f^{(n-1)}(x) \frac{(b-x)^{n-1}}{(n-1)!}
>$$ 
>We have ${}F{}$ continuous for ${}a \le x \le b{}$, ${}F(b)=0{}$ and also ${}F{}$ differentiable on ${}a<x<b{}$. Observe that
>
>$$
> \frac{d}{dx} \left(  f^{(k)}(x) \frac{(b-x)^k}{k!} \right) = f^{(k+1)}(x) \frac{(b-x)^k}{k!} - f^{(k)}(x) \frac{(b-x)^{k-1}}{(k-1)!}
>$$
>Which means we have a telescoping derivative of ${}F{}$ as
>
>$$
>F'(x) = - f^{(n)}(x) \frac{(b-x)^{n-1}}{(n-1)!}
>$$
>Now let ${}G(x)=F(x)-F(a)\left( \frac{b-x}{b-a} \right)^n{}$. Clearly, ${}G(a)=G(b)=0{}$ and is differentiable for ${}a<x<b{}$. By [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Differentiation/T Rolle's Theorem#^an-3iz0tztz]], there is a ${}c{}$ with ${}a<c<b{}$ such that the n-th-Order MVT follows.
