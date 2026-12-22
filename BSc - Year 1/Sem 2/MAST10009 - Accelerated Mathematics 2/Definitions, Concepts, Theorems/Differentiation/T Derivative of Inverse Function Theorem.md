>[!theorem] Derivative of Inverse Function Theorem
>If ${}f{}$ is differentiable on ${}(a,b){}$ with either ${}f'(x)>0{}$ or ${}f'(x)<0{}$ for all ${}x \in (a,b){}$, then ${}f{}$ has a differentiable inverse function ${}f ^{-1}{}$. If we write ${}y=f(x){}$ so that ${}x= f ^{-1}(y){}$, then
>
>$$
> \frac{dx}{dy} = \frac{1}{ \frac{dy}{dx} }
>$$

^an-w9k5bncw


>[!proof]
>Since ${}f'{}$ is of a constant sign and non-zero, by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Differentiation/T Elementary Differential Calculus Results#^an-kx6agdfp]] ${}f{}$ will be strictly monotone. By differentiability, we also know that ${}f{}$ is continuous. By [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Functions + Continuity/T Continuous inverse theorem#^an-173bcggv]], the inverse function ${}f ^{-1}{}$ exists and is continuous.
>Take ${}d=f(c){}$ and ${}y=f(x){}$ with ${}y,c \in (a,b){}$ so that ${}c = f^{-1}(d){}$ and ${}x = f^{-1}(y){}$,
>
>$$
> \frac{f^{-1}(y)- f^{-1}(d)}{y-d} = \frac{1}{ \frac{y-d}{f^{-1}(y)-f^{-1}(d)}} = \frac{1}{\frac{f(x)-f(c)}{x-c}}
>$$
>From continuity of ${}f{}$ and ${}f^{-1}{}$, and the monotonicity, ${}x\to c{}$ if and only if ${}y\to d{}$. So take ${}x\to c{}$ to deduce that
>
>$$
> \frac{d}{dy} f^{-1}(y) = \frac{1}{f'(c)}
>$$
>when we evaluate ${}\frac{d}{dy}{}$ at ${}y=d{}$
