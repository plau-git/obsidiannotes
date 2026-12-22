>[!theorem] First Fundamental Theorem of Calculus
>If ${}f{}$ is continuous on ${}[a,b]{}$, then
>- ${}f{}$ is Riemann integrable on ${}[a,b]{}$
>- the function defined by
>
>$$
> F(x) = \int_{a}^x f(t)dt
>$$
>${}\quad \space \space {}$is differentiable with ${}F'(x)=f(x){}$ for ${}a<x<b{}$
>- ${}F(x){}$ has right derivative ${}f(a){}$ at ${}x=a{}$ and left derivative ${}f(b){}$ at ${}x=b{}$

^an-gx2cfiw4


>[!proof]
>We'll prove the upper Darboux integral case, as the lower is similar. Let ${}F_{U}(x) = \overline{\int_{a}^x} f(t)dt{}$. By [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Functions + Continuity/T Boundedness Theorem#^an-imp3fisy]], ${}f{}$ is bounded and thus ${}F_{U}(x){}$ exists for ${}[a,b]{}$. 
>Consider ${}a \le x < b{}$ and ${}h>0{}$ such that ${}x+h \in [a,b]{}$. Then by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Integration/T Properties of Darboux integrals#^an-honij9sy]] we have
>$$
> \overline{\int_{a}^{x+h}} f(t)dt = \overline{\int_{a}^x} f(t)dt + \overline{\int_{x}^{x+h}}f(t)dt
>$$
>and so, noting that ${}f(x){}$ is constant,
>$$
> \begin{aligned}
>  & F_{U}(x+h) - F_{U}(x) \\
>  & = \overline{\int_{x}^{x+h}}f(t)dt \\
>  & = \overline{\int_{x}^{x+h}}f(x)dt + \overline{\int_{x}^{x+h}} f(t)-f(x)dt \\
>  & = f(x)h + \eta
> \end{aligned}
>$$
>where ${}\eta = \overline{\int_{x}^{x+h}} f(t)-f(x)dt{}$. We know that
>$$
> h \inf\{f(t)-f(x) : x \le t \le x+h\} \le \eta \le h\sup\{f(t)-f(x) : x \le t \le x+h\}
>$$
>but from continuity of ${}f{}$ at ${}x{}$, we know that as ${}h\to 0{}$ we have 
>$$
>\inf\{f(t)-f(x) : x \le t \le x+h\} \to 0 \quad \text{and} \quad \sup\{f(t)-f(x) : x \le t \le x+h\} \to 0
>$$
>which means that ${} \frac{\eta}{h} \to 0{}$ as ${}h\to 0^+{}$. Hence, ${}F_{U}(x){}$ is differentiable from the right for ${}a \le x < b{}$ with right derivative ${}f(x){}$
>Similarly, consider ${}a < x \le b{}$ and ${}h<0{}$ such that ${}x+h \in [a,b]{}$. We can deduce that 
>$$
>F_{U}(x+h)-F_{U}(x) = hf(x) + \eta
>$$
>where ${}\eta = -\overline{\int_{x+h}^x} f(t)-f(x)dx{}$. It is thus straightforward to prove that by continuity of ${}f{}$ we have ${} \frac{\eta}{h}\to 0{}$ as ${}h\to 0^-{}$ which shows ${}F_{U}(x){}$ is differentiable from the left for ${}a<x \le b{}$ with left derivative ${}f(x){}$. Thus, we have differentiability of ${}F_{U}(x){}$ for ${}a<x<b{}$ such that 
>$$
> F_{U}'(x) = f(x)
>$$
>a similar study of the lower Darboux yields ${}F_{L}'(x) = f(x){}$.
>Hence, for ${}a<x<b{}$ we always have 
>$$
> F_{U}'(x)- F_{L}'(x) = f(x)-f(x) = 0
>$$
>So, 
>$$
> F_{U}(x)-F_{L}(x) = \text{ constant}
>$$
>However, as ${}x\to a^+{}$, ${}F_{U}(x)-F_{L}(x) \to 0{}$ giving 
>$$
> F_{U}(x)-F_{L}(x)=0
>$$
>Hence, the ${}F_{U}(x)=F_{L}(x){}$ for all ${}[a,x]{}$ with ${}x <b{}$, proving Riemann integrability of ${}f{}$ on ${}[a,x]{}$. From [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Integration/T Properties of Riemann integrals#^an-rqbitb83]], Riemann integrability on ${}[a,b]{}$ follows. The formulae for the right and left derivatives of ${}F_{U}(x){}$ and ${}F_{L}(x){}$ give the corresponding formulae for the left and right derivatives of ${}F(x){}$ (i.e. ${}f(a){}$ at ${}x=a{}$ and ${}f(b){}$ at ${}x=b{}$)

>[!corollary] Second Fundamental Theorem of Calculus
>If ${}a \le \alpha \le \beta \le b{}$ and if ${}f{}$ is continuous on ${}[a,b]{}$ with ${}f(x) = F'(x){}$, 
>$$
> \int_{\alpha}^\beta f(x)dx = F(\beta)-F(\alpha)
>$$
>Equivalently, if a function ${}\phi{}$ has a continuous derivative in ${}[a,b]{}$, then 
>$$
> \int_{\alpha}^\beta \phi'(x)dx = \phi(\beta) - \phi(\alpha)
>$$

^an-t7j1fouh


>[!proof]
> By [[#^an-gx2cfiw4]], ${}f{}$ is Riemann integrable on ${}[a,b]{}$ and 
> $$
> G(x) = \int_{a}^x f(t)dt
> $$
> is differentiable on ${}(a,b){}$ with ${}G'(x)=f(x){}$ for ${}a<x<b{}$. Also, ${}G{}$ is continuous on ${}[a,b]{}$ as it has a right derivative at ${}x=a{}$ and left one at ${}x=b{}$. Similarly, ${}F'(x)=f(x){}$ on ${}[a,b]{}$. Since ${}F{}$ is differentiable on this interval, it will be continuous too. Consider ${}H(x)=G(x) - F(x){}$ on ${}[a,b]{}$. Because ${}G{}$ and ${}F{}$ are both continuous on ${}[a,b]{}$ and differentiable on ${}(a,b){}$, ${}H{}$ will be too with 
> $$
> H'(x)=G'(x)-F'(x)=f(x)-f(x)=0
> $$
> for all ${}a<x<b{}$. By [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Differentiation/T Elementary Differential Calculus Results#^an-5om6j1ji]], there is a ${}C{}$ such that ${}G(x)=F(x)+C{}$ for all ${}x \in [a,b]{}$. Thus, 
> $$
>  G(\beta)-G(\alpha) = F(\beta) + C - F(\alpha) - C = F(\beta)-F(\alpha)
> $$
> By [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Integration/T Properties of Riemann integrals#^an-nfj2mlab]], the LHS becomes 
> $$
> G(\beta)-G(\alpha) = \int_{a}^\beta f(x)dx - \int_{a}^\alpha f(x)dx = \int_{\alpha}^\beta f(x)dx
> $$
> Hence, 
> $$
> \int_{\alpha}^\beta f(x)dx = F(\beta) - F(\alpha)
> $$
> For the equivalent statement, set ${}f(x) = \phi'(x){}$ and ${}F(x)= \phi(x){}$, and applying the above result directly yields 
> $$
> \int_{\alpha}^\beta \phi'(x)dx = \phi(\beta)-\phi(\alpha)
> $$

