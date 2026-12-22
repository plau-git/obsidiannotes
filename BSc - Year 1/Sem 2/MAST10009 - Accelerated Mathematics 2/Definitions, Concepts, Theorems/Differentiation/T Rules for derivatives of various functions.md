>[!theorem] Derivative of a sum
>If ${}f{}$ and ${}g{}$ are differentiable, then ${}(f+g)'=f'+g'{}$

^an-jx3g3d62


>[!proof]
>Suppose ${}f{}$ and ${}g{}$ are differentiable at ${}x=a{}$. Then,
>
>$$
>f(x)=f(a)+f'(a)(x-a) + \eta_{1}, \qquad g(x)=g(a)+g'(a)(x-a) + \eta_{2}
>$$
>where ${}\eta_{1},\eta_{2} = o(x-a){}$ as ${}x\to a{}$. Adding these together gives
>
>$$
>\begin{aligned}
>(f+g)(x) & = (f+g)(a) + (f+g)'(a)(x-a) + (\eta_{1}+\eta_{2}) \\
> & \implies (f+g)'(a) + \frac{\eta_{1}+\eta_{2}}{x-a} = \frac{(f+g)(x)-(f+g)(a)}{x-a}
>\end{aligned}
>$$
>Take ${}x\to a{}$, so that, by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Functions + Continuity/T Algebra of limits and useful results for limits of functions at a point#^an-oc1i9uxc]] we have
>
>$$
>(f+g)'(a)= \lim_{ x \to a } \frac{f(x)-f(a)}{x-a} + \lim_{ x \to a } \frac{g(x)-g(a)}{x-a} = f'(a)+g'(a)
>$$

>[!theorem] Derivative of a constant times a function
>If ${}f{}$ is differentiable and ${}\alpha{}$ is a constant, then ${}(\alpha f)'=\alpha f'{}$

^an-hvu5p8oj


>[!proof]
>Suppose ${}f{}$ is differentiable at ${}x=a{}$ so that
>
>$$
>f(x)=f(a)+f'(a)(x-a)+\eta
>$$
>where ${}\eta=o(x-a){}$ as ${}x\to a{}$. Then,
>
>$$
>\begin{aligned}
>(\alpha f)(x) & = (\alpha f)(a) + (\alpha f)'(a)(x-a) + \alpha  \eta \\
> & \implies (\alpha f)'(a) + \alpha\frac{\eta}{x-a} = \frac{(\alpha f)(x)-(\alpha f)(a)}{x-a}
>\end{aligned}
>$$
>Take ${}x\to a{}$ so that, by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Functions + Continuity/T Algebra of limits and useful results for limits of functions at a point#^an-oc1i9uxc]] we have
>
>$$
>(\alpha f)'(a) = \alpha \lim_{ x \to a } \frac{f(x)-f(a)}{x-a} = \alpha f'(a)
>$$

>[!theorem] Product rule
>If ${}f{}$ and ${}g{}$ are differentiable, then ${}(fg)'=f'g+g'f{}$

^an-fuxqlv9f


>[!proof]
>Suppose ${}f{}$ and ${}g{}$ are differentiable so that
>
>$$
>f(x)=f(a)+f'(a)(x-a) + \eta_{1}, \qquad g(x)=g(a)+g'(a)(x-a) + \eta_{2}
>$$
>where ${}\eta_{1},\eta_{2} = o(x-a){}$ as ${}x\to a{}$. Multiplying these together gives
>
>$$
>(fg)(x)= (fg)(a) + ((f'g)(a)+(g'f)(a))(x-a) + \eta_{3}
>$$
>where
>
>$$
>\eta_{3} = f'(a)g'(a)(x-a)^2+f(a)\eta_{2}+g(a)\eta_{1}+f'(a)(x-a)\eta_{2}+g'(a)(x-a)\eta_{1}+\eta_{1}\eta_{2}
>$$
>Dividing by ${}x-a{}$ and taking ${}x\to a{}$ will give ${}\eta_{3} = o(x-a){}$. Thus, rearranging we find
>
>$$
>(f'g)(a)+(g'f)(a) + \frac{\eta_{3}}{x-a} = \frac{(fg)(x)-(fg)(a)}{x-a}
>$$
>Taking ${}x\to a{}$, by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Functions + Continuity/T Algebra of limits and useful results for limits of functions at a point#^an-oc1i9uxc]] we deduce that
>
>$$
>(f'g)(a)+(g'f)(a) = \lim_{ x \to a } \frac{(fg)(x)-(fg)(a)}{x-a} = (fg)'(a)
>$$

>[!theorem] Quotient rule
>If ${}f{}$ and ${}g{}$ are differentiable and ${}g \ne 0{}$, then ${}\left( \frac{f}{g} \right)'=\frac{f'g-g'f}{g^2}{}$

^an-g7z40xpv


>[!proof]
>Suppose ${}f{}$ and ${}g{}$ are differentiable so that
>
>$$
>f(x)=f(a)+f'(a)(x-a) + \eta_{1}, \qquad g(x)=g(a)+g'(a)(x-a) + \eta_{2}
>$$
>where ${}\eta_{1},\eta_{2} = o(x-a){}$ as ${}x\to a{}$. Dividing these together gives
>
>$$
> \begin{aligned}
> \left( \frac{f}{g} \right)(x) & =\frac{f(a)+f'(a)(x-a) + \eta_{1}}{g(a)+g'(a)(x-a) + \eta_{2}} \\
> & = \frac{f(a)}{g(a)} + \frac{f(a)+f'(a)(x-a) + \eta_{1}}{g(a)+g'(a)(x-a) + \eta_{2}} - \frac{f(a)}{g(a)} \\
> & = \frac{f(a)}{g(a)} + \frac{\big[f'(a)g(a) - f(a)g'(a)\big](x - a) + g(a)\eta_1 - f(a)\eta_2}{g(a)\big[g(a) + g'(a)(x - a) + \eta_2\big]} \\
> & = \frac{f(a)}{g(a)} + \frac{f'(a)g(a) - f(a)g'(a)}{[g(a)]^2}(x - a) + \eta_3  
> \end{aligned}
>$$
>where
>
>$$
>\eta_{3} = \frac{\big[f'(a)g(a) - f(a)g'(a)\big](x - a) + g(a)\eta_1 - f(a)\eta_2}{g(a)g(x)} - \frac{f'(a)g(a) - f(a)g'(a)}{[g(a)]^2}(x - a)
>$$
>so dividing by ${}x-a{}$ we find
>
>$$
> \frac{\eta_{3}}{x-a} = \frac{\big[f'(a)g(a) - f(a)g'(a)\big]\big[g(a) - g(x)\big] + g(a)\left(g(a)\frac{\eta_1}{x - a} - f(a)\frac{\eta_2}{x - a}\right)}{[g(a)]^2 g(x)}
>$$
Taking ${}x\to a{}$ we deduce that, by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Functions + Continuity/T Algebra of limits and useful results for limits of functions at a point#^an-oc1i9uxc]], that ${}\eta_{3}=o(x-a){}$ as ${}x\to a{}$. Rearranging the previous equation we have
$$
\frac{f'(a)g(a) - g'(a)f(a)}{[g(a)]^2} + \frac{\eta_{3}}{x-a} = \frac{\left( \frac{f}{g}\right)(x)- \left( \frac{f}{g} \right)(a)}{x-a}
$$
Taking ${}x\to a{}$, by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Functions + Continuity/T Algebra of limits and useful results for limits of functions at a point#^an-oc1i9uxc]] we find that
$$
\frac{f'(a)g(a) - g'(a)f(a)}{[g(a)]^2} = \lim_{ x \to a } \frac{\left( \frac{f}{g}\right)(x)- \left( \frac{f}{g} \right)(a)}{x-a} = \left( \frac{f}{g} \right)'(a)
$$

>[!theorem] Chain rule
>If ${}f(x)= g\circ h(x){}$ and ${}g,h{}$ are differentiable at the appropriate points, then ${}(f\circ g)'=(f'\circ g)g'{}$

^an-ehgm9kxh


>[!proof]
>Suppose ${}f{}$ and ${}g{}$ are differentiable so that
>$$
>g(x)=g(a)+g'(a)(x-a) + \eta_{1}, \qquad f(x)=f(a)+f'(a)(x-a) + \eta_{2}
>$$
>where ${}\eta_{1},\eta_{2} = o(x-a){}$ as ${}x\to a{}$. Composing the two yields
>
>$$
>\begin{aligned}
> (f\circ g)(x) & =(f\circ g)(a)+ (f'\circ g)(a)(g(x)-g(a))+\eta_{2}(g(x)) \\
> & = (f\circ g)(a)+(f'\circ g)(a)(g'(a)(x-a)+\eta_{1}) + \eta_{2}(g(x))  \\
> & = (f\circ g)(a)+(f'\circ g)(a)g'(a)(x-a)+ \eta_{3}
>\end{aligned}
>$$
>where
>
>$$
>\eta_{3}= (f'\circ g)(a)\eta_{1}+\eta_{2}(g(x))
>$$
>To be safe (since we might have ${}g(x)=g(a){}$ infinitely) define a helper function
>
>$$
>\epsilon(y)=
>\begin{cases}
> \frac{\eta_{2}(y)}{y-g(a)}, \qquad  & y \ne g(a) \\
> 0,  & y = g(a)
>\end{cases}
>$$
>Since ${}\eta_{2}(y)=o(y-g(a)){}$ as ${}y\to g(a){}$, then we have ${}\epsilon(y)\to 0=\epsilon(g(a)){}$ making this function continuous there. Therefore,
>
>$$
> \begin{aligned}
>  \eta_{2}(y) & = \epsilon(y)(y-g(a)) \\
> \implies \eta_{3} & = (f'\circ g)(a)\eta_{1}+ \epsilon(g(x))(g'(a)(x-a)+\eta_{1}) \\
> \implies \frac{\eta_{3}}{x-a} & = (f'\circ g)(a) \frac{\eta_{1}}{x-a} + \epsilon(g(x))\left( g'(a)+ \frac{\eta_{1}}{x-a} \right)
> \end{aligned}
>$$
>We can now take ${}x\to a{}$:
>- Differentiability of ${}g{}$ means, by[[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Differentiation/D Differentiability at a point#^an-afs5tdoe]], that it is continuous and thus ${}g(x)\to g(a){}$ as ${}x\to a{}$.
>- Continuity of ${}\epsilon{}$ at ${}g(a){}$ means that ${}\epsilon(g(x))\to\epsilon(g(a))=0{}$ as ${}g(x)\to g(x){}$
>Thus, using [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Functions + Continuity/T Algebra of limits and useful results for limits of functions at a point#^an-oc1i9uxc]]
>
>$$
> \lim_{ x \to a } \frac{\eta_{3}}{x-a} = (f'\circ g)(a) \times 0 + 0 \times\left( g'(a)+ 0 \right) = 0
>$$
>Thus, ${}\eta_{3} =o(x-a){}$ as ${}x\to a{}$. Therefore, ${}(f\circ g){}$ is differentiable at ${}a{}$ with ${}(f\circ g)'=(f'\circ g)g'{}$


>[!theorem] Derivative of a constant
>If ${}f(x)=c{}$, then ${}f'(x)=0{}$ for all ${}x{}$

^an-2oh1qj9a


>[!proof] 
>
>$$
>\begin{aligned}
>f(x) & =f(a)+f'(a)(x-a) + \eta \\
> & =c + f'(a)(x-a)+\eta \\
> \implies 0 & =f'(a)(x-a)+\eta \\
> &=f'(a) + \frac{\eta}{x-a}   
>\end{aligned}
>$$
>Taking ${}x\to a{}$ we have ${}f'(a)=0{}$

>[!theorem] Derivative of the identity function
>If ${}f(x)=x{}$, the ${}f'(x)=1{}$ for all ${}x{}$

^an-ljkgsy2s


>[!proof]
>
>$$
>\begin{aligned}
>f(x) & =f(a)+f'(a)(x-a)+\eta \\
> & =a+f'(a)(x-a)+\eta \\
>\implies x-a & =f'(a)(x-a)+\eta \\
>1 & =f'(a) + \frac{\eta}{x-a}
>\end{aligned}
>$$
>Taking ${}x\to a{}$ we have ${}f'(a)=1{}$

>[!theorem] Power rule
>If ${}f(x)=x^r{}$ where ${}r \in \mathbb{R}{}$, then ${}f'(x)=rx^{r-1}{}$ on an appropriate domain

^an-s1e2rewt


>[!proof] 
>We prove the case where ${}r \in \mathbb{Z}{}$, the proofs for ${}\mathbb{Q}{}$ and ${}\mathbb{R}{}$ are a little more complicated and annoying (requiring implicit differentiation and ${}\exp{}$ + ${}\log{}$ respectively)
>First, we pay attention to when ${}r \in \mathbb{N}{}$. 
>Base case: we know that ${}(x)'=1=1 \times x^0{}$ by [[#^an-ljkgsy2s]]
>Now assume that we have ${}(x^k)'=kx^{k-1}{}$ for some ${}k \in \mathbb{N}{}$. In other words,
>
>$$
>x^k=a^k+ka^{k-1}(x-a)+\eta_{k}
>$$
>where ${}\eta_{k}=o(x-a){}$ as ${}x\to a{}$. Using [[#^an-fuxqlv9f]], we find ${}(x^{k+1})'{}$
>
>$$
> \begin{aligned}
> x^{k+1} & =(a^k+ka^{k-1}(x-a)+\eta_{k})(a+1 \times(x-a)) \\
> & =a^{k+1}+(k+1)a^k(x-a)+\eta_{k+1} 
> \end{aligned}
>$$
>where ${}\eta_{{k+1}} = ka^{k-1}(x-a)^2+a\eta_{k}+(x-a)\eta_{k}{}$. Dividing by ${}x-a{}$ we get
>
>$$
> \frac{\eta_{k+1}}{x-a} = ka^{k-1}(x-a) + a \frac{\eta_{k}}{x-a} + \eta_{k}
>$$
>by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Functions + Continuity/T Algebra of limits and useful results for limits of functions at a point#^an-oc1i9uxc]] and the definition of ${}\eta_{k}{}$, we find that ${}\eta_{k+1} = o(x-a){}$ as ${}x\to a{}$. Thus, ${}(x^{k+1})'=(k+1)x^k{}$. By Induction, we have proved the power rule for ${}r \in \mathbb{N}{}$.
>For the case when ${}r=0{}$ from [[#^an-2oh1qj9a]] we have ${}(x^0)'=0x ^{-1}{}$.
>For the case when ${}r \in \mathbb{Z} ^{-}{}$ , write ${}r=-m{}$ for ${}m \in \mathbb{N}{}$. When ${}x \ne 0{}$ we have ${}x^{-m}= \frac{1}{x^m}{}$. From previous analysis and using [[#^an-g7z40xpv]] we have
>
>$$
>\begin{aligned}
> \frac{1}{x^m} & =\frac{1}{a^m} + \frac{0 \times a^m - 1 \times (ma^{m-1})}{(a^m)^2}(x-a)+\eta \\
> & = a^{-m} - ma^{-m-1}(x-a) + \eta \\
>\implies x^r & =a^r +ra^{r-1}(x-a)+\eta
>\end{aligned}
>$$
>Thus, we have the power rule for ${}r \in \mathbb{Z}{}$.

>[!corollary] Differentiability of polynomials
>Polynomials are differentiable on ${}\mathbb{R}{}$

^an-85jyldxg


>[!proof]
>Clear from [[#^an-2oh1qj9a]], [[#^an-hvu5p8oj]], [[#^an-s1e2rewt]] and [[#^an-jx3g3d62]]

>[!corollary] Differentiability of rational functions
>Rational functions are differentiable wherever the denominator doesn't vanish.

>[!proof]
>Clear from [[#^an-85jyldxg]] and [[#^an-g7z40xpv]]

>[!theorem] Derivative of exp
>If ${}f(x)=\exp(x){}$, then ${}f'(x)=\exp(x){}$ for all ${}x{}$

^an-2tvqn8ao


>[!proof]
>Write ${}\exp(x)=e^{ x }{}$. We have
>
>$$
>\eta=e^{ x }-e^{ a }-e^{a}(x-a)
>$$
>Let ${}h=x-a{}$ and divide by ${}x-a{}$ to get
>
>$$
> \frac{\eta}{x-a}= e^{ a }\left(  \frac{e^h-1}{h}-1 \right)
>$$
>As ${}x\to a{}$, ${}h = x-a\to 0{}$. So we take ${}h\to 0{}$. For ${}h<1{}$ we know that
>
>$$
>1+h \le e^h\le \frac{1}{1-h} \implies 1 \le \frac{e^h-1}{h} \le \frac{1}{1-h}
>$$
>By [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Sequences/T Sandwich#^an-xb0rib32]], we have ${}\frac{e^h-1}{h} \to 0{}$ as ${}h\to 1{}$. Using [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Functions + Continuity/T Algebra of limits and useful results for limits of functions at a point#^an-oc1i9uxc]] we deduce that ${}\eta = o(x-a){}$ as ${}x\to a{}$ meaning that ${}(e^x)'=e^x{}$

>[!corollary] Derivative of log
>If ${}f(x)= \log x{}$, then ${}f'(x) = \frac{1}{x}{}$

>[!proof]
>We know from [[#^an-2tvqn8ao]] that ${}\exp{}$ is differentiable over ${}\mathbb{R}{}$. We also find that it ${}(\exp x)'=\exp x>0{}$ for all ${}x \in \mathbb{R}{}$, so by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Differentiation/T Derivative of Inverse Function Theorem#^an-w9k5bncw]] we find that if ${}x= \exp(y){}$, then
>
>$$
> \frac{d}{dx}\log x =\frac{dy}{dx} = \frac{1}{\frac{dx}{dy}} = \frac{1}{\exp y} = \frac{1}{x}
>$$

>[!theorem] Derivatives of hyperbolic functions
>
>$$
> \frac{d}{dx}\sinh x = \cosh x
>$$
>
>$$
> \frac{d}{dx} \cosh x = \sinh x
>$$
>
>$$
> \frac{d}{dx} \tanh x = 1-\tanh^2x= \operatorname{sech}^2x
>$$
> 
> $$
> \frac{d}{dx} \operatorname{cosech}x = -\operatorname{cosech}x \coth x
> $$
> 
> $$
>  \frac{d}{dx} \operatorname{sech}x = - \operatorname{sech}x \tanh x
> $$
> 
> $$
>  \frac{d}{dx} \coth x = - \operatorname{cosech}^2x= 1-\coth^2x
> $$

^an-xj8yhc2f


>[!proof]
>Evident from [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Differentiation/D Hyperbolic Trig#^an-hgrfduge]], [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Differentiation/D Hyperbolic Trig#^an-tvq057jr]] and [[#^an-g7z40xpv]]

>[!theorem] Derivatives of inverse hyperbolic functions
> 
> $$
> \frac{d}{dx} \sinh ^{-1}x = \frac{1}{\sqrt{ x^2+1 }}
> $$
> 
> $$
>  \frac{d}{dx} \cosh ^{-1}x = \frac{1}{\sqrt{ x^{2}-1} }
> $$
> 
> $$
>  \frac{d}{dx} \tanh ^{-1}x = \frac{1}{1-x^2}
> $$
> 
> $$
> \frac{d}{dx} \operatorname{cosech}^{-1}x = -\frac{1}{|x|\sqrt{ 1+x^2 }}
> $$
> 
> $$
> \frac{d}{dx} \operatorname{sech}^{-1}x = -\frac{1}{x \sqrt{ 1-x^2 }}
> $$
> 
> $$
> \frac{d}{dx} \coth ^{-1}x = \frac{1}{1-x^2}
> $$

>[!proof]
>Evident from [[#^an-xj8yhc2f]] and [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Differentiation/T Derivative of Inverse Function Theorem#^an-w9k5bncw]]
