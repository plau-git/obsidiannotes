>[!def] Linear (in)dependence of solutions to a second-order linear homogeneous ODE
>Two solutions ${}y_{1}(x),y_{2}(x){}$ of the homogeneous linear ODE 
>$$
> ay''+by'+cy=0
>$$
>are **linearly dependent** if there is a non-trivial solution to 
>$$
> \alpha_{1}y_{1}(x)+\alpha_{2}y_{2}(x)=0
>$$
>for all ${}x{}$. We call the solutions **linearly independent** if there does not exist such a non-trivial solution i.e. the only solution is ${}\alpha_{1}=\alpha_{2}=0{}$

>[!theorem] Characteristic equation method
>The most general solution of the homogeneous equation 
>$$
> ay''+by'+cy=0
>$$
>is an arbitrary combination of two linearly independent solutions
>If the characteristic equation has two distinct roots ${}\lambda_{1},\lambda_{2}{}$, then the solution is 
>$$
>A e^{ \lambda_{1}x }+B e^{ \lambda_{2} x}
>$$
>whereas if there is one root the solution is 
>$$
> (A+Bx) e^{ \lambda_{1} x}
>$$

>[!proof]
>
>Let ${}y_{1}(x){}$ be a solution to homogeneous equation ${}ay''+by'+cy=0{}$. Avoid trivia by supposing ${}y_{1}(x) \not\equiv 0{}$ for all ${}x{}$. Write ${}y(x)= \varphi(x)y_{1}(x){}$. we find that the original ODE reduces to 
>$$
> ay_{1}\varphi''+(2ay_{1}'+by_{1})\varphi'+(ay_{1}''+by_{1}'+cy_{1})\varphi=0
>$$
>which can be rewritten as a first-order linear ODE for ${}\varphi':{}$
>$$
> \frac{d}{dx}\varphi' + \left(  \frac{2y_{1}'}{y_{1}}+ \frac{b}{a} \right) \varphi'=0
>$$
>Let ${}\lambda_{1},\lambda_{2}{}$ denote the solutions of the characteristic equation. Then, 
>$$
> \begin{aligned}
> a\lambda^2+b\lambda+c & =a(\lambda-\lambda_{1})(\lambda-\lambda_{2}) \\
> & = a\lambda^2-a(\lambda_{1}+\lambda_{2})\lambda+a\lambda_{1}\lambda_{2} \\
>\implies & b=-a(\lambda_{1}+\lambda_{2})
> \end{aligned}
>$$
>Also, take ${}y_{1}(x)= e^{ \lambda_{1}x }{}$ so that ${} \frac{2y'}{y}= 2\lambda_{1}{}$. We now have 
>$$
> \frac{d}{dx}\varphi'+(\lambda_{1}-\lambda_{2})\varphi'=0
>$$
>Solving using integrating factor: 
>$$
> \frac{d}{dx}(\varphi' e^{ (\lambda_{1}-\lambda_{2})x })=0
>$$
>gives ${}\varphi'(x)=B e^{ (\lambda_{2}-\lambda_{1})x }{}$. So, 
>$$
> \varphi(x)= \begin{cases}
>  \frac{B e^{ \lambda_{2}-\lambda_{1} }x}{\lambda_{2}-\lambda_{1}}+A, \qquad & \lambda_{1} \neq \lambda_{2} \\
>  Bx+A,  & \lambda_{1}=\lambda_{2}
> \end{cases}
>$$
>Recovering the general solution gives 
>$$
> y(x) = \begin{cases}
> A e^{ \lambda_{1}x }+B e^{ \lambda_{2} x}, \qquad & \lambda_{1} \neq \lambda_{2} \\
> (A+Bx) e^{ \lambda_{1}x },  &  \lambda_{1}=\lambda_{2}
> \end{cases}
>$$
>and since we have linear independence, there can be no other solutions.
