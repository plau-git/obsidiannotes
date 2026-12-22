>[!theorem] L'Hôpital's Rule for 0/0 as x approaches a
>If ${}f{}$ and ${}g{}$ are differentiable in an open interval ${}I{}$ containing ${}a{}$, ${}f(a)=g(a)=0{}$ and ${}g'(x) \ne 0{}$ in ${}I{}$ except possibly at ${}x=a{}$, then 
>
>$$
> \lim_{ x \to a } \frac{f(x)}{g(x)} = \lim_{ x \to a }  \frac{f'(x)}{g'(x)}
>$$
>provided RHS exists

>[!proof]
>Suppose ${}\lim_{ x \to a } \frac{f'(x)}{g'(x)} =L{}$, and consider ${}x>a{}$ (${}x<a{}$ is a symmetric argument). By [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Differentiation/T Mean Value Theorem#^an-p0qopmuo]] there is a ${}c \in (a,x){}$ such that
>
>$$
> \frac{f(x)}{g(x)} = \frac{f(x)-f(a)}{g(x)-g(a)} = \frac{f'(c)}{g'(c)}
>$$
>As ${}x\to a^+{}$,  then ${}c{}$ is squeezed between ${}a{}$ and ${}x{}$ so that ${}c\to a^+{}$. Thus, using [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Sequences/T Algebra of Limits and useful results#^an-8zbpyv6m]]
>
>$$
>\lim_{ x \to a^+ } \frac{f(x)}{g(x)} = \lim_{ c \to a^+ } \frac{f'(c)}{g'(c)} = L
>$$
>We can also show convergence to ${}L{}$ as ${}x\to a^-{}$, thus we have the limit ${}x\to a{}$ converging to ${}L{}$.

>[!corollary] L'Hôpital's rule for 0/0 as x approaches infinity
>If ${}f,g{}$ are differentiable with ${}g'(x)\ne 0{}$ for large ${}x{}$ and ${}f(x),g(x)\to 0{}$ as ${}x\to \infty{}$, then
>$$
> \lim_{ x \to \infty} \frac{f(x)}{g(x)} = \lim_{ x \to \infty }  \frac{f'(x)}{g'(x)}
>$$
>provided RHS exists

>[!proof]
>Substitute ${}x = \frac{1}{t}{}$. As ${}x\to \infty{}$, we have ${}t\to 0^+{}$. Applying [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Differentiation/T Rules for derivatives of various functions#^an-ehgm9kxh]] on the previous theorem,
>
>$$
>\lim_{ x \to \infty } \frac{f(x)}{g(x)} = \lim_{ t \to 0^+ } \frac{f\left(  \frac{1}{t} \right)}{g\left( \frac{1}{t} \right)} = \lim_{ t \to 0^+ } \frac{\left(  -\frac{1}{t^2} \right)f'\left(  \frac{1}{t} \right)}{\left(  -\frac{1}{t^2} \right)g'\left(  \frac{1}{t} \right)} = \lim_{ t \to 0^+ } \frac{f'\left(  \frac{1}{t} \right)}{g'\left(  \frac{1}{t} \right)} = \lim_{ x \to \infty } \frac{f'(x)}{g'(x)}
>$$
>In reality, we'd need to be a little more rigorous with checking differentiability at ${}t=0{}$, or apply [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Differentiation/T Mean Value Theorem#^an-p0qopmuo]] on ${}\left[  \frac{1}{x}, \delta \right]{}$ to avoid assuming existence of ${} \frac{d}{dt}f\left(  \frac{1}{t} \right){}$ as ${}t\to 0^+{}$.

>[!corollary] L'Hôpital's rule for inf/inf as x approaches inf
>If ${}f,g{}$ have continuous derivatives on ${}(x_{0}, \infty){}$ with ${}g'(x)\ne 0{}$ and ${}f(x),g(x)\to 0{}$ as ${}x\to \infty{}$, then
>$$
> \lim_{ x \to \infty} \frac{f(x)}{g(x)} = \lim_{ x \to \infty }  \frac{f'(x)}{g'(x)}
>$$
>provided RHS exists

^an-tgjh9q8e


>[!proof]
>Suppose ${} \lim_{ x \to \infty } \frac{f'(x)}{g'(x)} = L{}$ and let ${}\epsilon>0{}$ be given. For fixed ${}a>x_{0}{}$ and any ${}x>a{}$ large enough so that ${}g(x)>g(a){}$ and ${}f(x) \ne 0{}$, we write
>
>$$
> \frac{f(x)}{g(x)} = \frac{f(x)-f(a)}{g(x)-g(a)} \times \frac{f(x)}{f(x)-f(a)} \times \frac{g(x)-g(a)}{g(x)}
>$$
>On ${}[a,x]{}$, [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Differentiation/T Mean Value Theorem#^an-p0qopmuo]] gives some ${}c \in (a,x){}$ so that we have
>
>$$
> \frac{f(x)}{g(x)} = \frac{f'(c)}{g'(c)}\left(  \frac{ 1- \frac{g(a)}{g(x)}}{1 - \frac{f(a)}{f(x)}} \right)
>$$
>By convergence of ${}\frac{f'}{g'}{}$, fix ${}a>x_{0}{}$ large enough so that for all ${}c>a{}$ we have
>
>$$
>| \frac{f'(c)}{g'(c)}- L| < \frac{\epsilon}{2}
>$$
>With ${}a{}$ now fixed, we have ${}f(a),g(a){}$ as constants. We also have ${}f(x),g(x)\to \infty{}$. So using [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Functions + Continuity/D Infinite Limits of real-valued functions#^an-pshtoj32]] we deduce that
>
>$$
> \lim_{ x \to \infty } \left(  \frac{ 1- \frac{g(a)}{g(x)}}{1 - \frac{f(a)}{f(x)}} \right) = 1
>$$
>Call ${}R(x) = \left(  \frac{ 1- \frac{g(a)}{g(x)}}{1 - \frac{f(a)}{f(x)}} \right){}$. By its convergence to 1, we can choose ${}\zeta>a{}$ large enough so that for ${}x>\zeta{}$, we have ${}|R(x)-1|{}$ small enough such that
>
>$$
>|R(x)-1|< \frac{\epsilon}{2}
>$$
>Thus, by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Misc. and Foundations/D Triangle Inequality#^an-g7yjhuxf]],
>
>$$
>\begin{aligned}
>| \frac{f(x)}{g(x)}- L| & =| \frac{f'(c)}{g'(c)} R(x)-L| \\
> & = | \frac{f'(c)}{g'(c)}(R(x)-1) + \left(  \frac{f'(c)}{g'(c)}-L \right)| \\
> & \le  | \frac{f'(c)}{g'(c)}| |R(x)-1|  + | \frac{f'(c)}{g'(c)}-L| \\
> &  < |R(x)-1| +| \frac{f'(c)}{g'(c)}-L| \\
> & < \frac{\epsilon}{2} + \frac{\epsilon}{2}  = \epsilon
>\end{aligned}
>$$
