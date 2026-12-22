>[!def] Second-order linear ODE
>The **second-order linear ODE** is an ODE of the form 
>$$
> ay''+by'+cy=f(x)
>$$
>where ${}a,b,c{}$ are constant and ${}a \neq 0{}$

>[!def] Characteristic equation of a second-order linear ODE
>For a second-order linear ODE 
>$$
> ay''+by'+cy=f(x)
>$$
>the characteristic equation is 
>$$
> a\lambda^2+b\lambda+c=0
>$$

>[!proof]
>
>Write the homogeneous equation 
>$$
> ay''+by'+cy=0
>$$ 
>and let ${}y=e^{ \lambda x }{}$ so that 
>$$
> \begin{aligned}
>  & a\lambda^2 e^{ \lambda x }+b\lambda e^{ \lambda x }+c e^{ \lambda x }=0 \\
>  & e^{ \lambda x }(a\lambda^2+b\lambda+c)=0 \\
> \implies & a\lambda^2+b\lambda+c=0
> \end{aligned}
>$$

>[!remark] Remark: Principle of Superposition
>Suppose we have a complicated forcing function ${}f(x){}$ for 
>$$
> ay''+by'+cy=f(x)
>$$
>then, we represent ${}f{}$ as a sum of simpler functions: 
>$$
> ay''+by'+cy = \sum_{k=1}^n \rho _{k}f_{k}(x)
>$$
>with ${}\rho_{k}{}$ independent of ${}x{}$ and ${}f_{k}(x){}$ as a simple known function of ${}x{}$. Let ${}y_{k}(x){}$ be a particular solution to the problem 
>$$
> a y''+by'+cy=f_{k}
>$$
> Then taking ${}y(x) = \sum_{k=1}^n \rho_{k}y_{k}(x){}$ gives 
> $$
> \begin{aligned}
> & ay''+by'+cy \\
> & = a \sum_{k=1}^n \rho_{k}y_{k}''(x)+b \sum_{k=1}^n \rho_{k}y_{k}'(x)+  c \sum_{k=1}^n \rho_{k}y_{k}(x) \\
> & = \sum_{k=1}^n \rho_{k}[ ay_{k}''+by_{k}'+cy_{k}] \\
> & = \sum_{k=1}^n \rho_{k}f_{k}(x)
> \end{aligned}
> $$
> Thus, so long as we can find particular solutions to all of the subproblems, we just need to linearly combine them to produce the full particular solution
