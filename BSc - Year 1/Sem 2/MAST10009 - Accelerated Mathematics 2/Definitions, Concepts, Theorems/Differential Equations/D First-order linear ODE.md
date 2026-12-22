>[!def] General first-order linear ODE
>A **general first-order linear ODE** is an ODE of the form 
>$$
> \frac{dy}{dx} + P(x)y = Q(x)
>$$
>which has general solution 
>$$
> y(x) = \frac{1}{I(x)} \int I(x)Q(x)dx
>$$
>where ${}I(x){}$ is the integrating factor of the ODE

>[!proof]
> Take 
> $$
> \frac{dy}{dx}+P(x)y=Q(x)
> $$
> and multiply by the integrating factor ${}I(x) = e^{ \int P(x)dx }{}$. Then, using [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Differentiation/T Rules for derivatives of various functions#^an-fuxqlv9f]] we find 
> $$
> \begin{aligned}
>  & I(x)y'(x)+ [P(x)I(x)]y(x)=I(x)Q(x) \\
>  & I(x)y'(x)+I'(x)y(x)=I(x)Q(x) \\
>  &  \frac{d}{dx}[I(x)y(x)] = I(x)Q(x) \\
>  & I(x)y(x)= \int I(x)Q(x)dx \\
>  & y(x)= \frac{1}{I(x)}\int I(x)Q(x)dx
> \end{aligned}
> $$

>[!def] Integrating factor
>For a general first-order linear ODE 
>$$
>\frac{dy}{dx} + P(x)y = Q(x)
>$$
>we call 
>$$
> I(x) = e^{ \int P(x)dx }
>$$
>the **integrating factor** for that ODE

>[!def] First-order ODE of Homogeneous type
>The first-order ODE 
>$$
> \frac{dy}{dx}=H\left(  \frac{y}{x} \right)
>$$
>is of **homogeneous type**
>We solve by introducing ${}u(x){}$ defined by ${}y(x)=xu(x){}$ so that we obtain 
>$$
> x \frac{du}{dx}+u=H(u) \implies \frac{du}{dx} = \frac{H(u)-u}{x}
>$$
>which is now separable

>[!def] Bernoulli Type ODE
>The ODE 
>$$
> \frac{dy}{dx} + P(x)y = Q(x)y^n
>$$
>with ${}n \neq 1{}$ is of **Bernoulli type**. We solve by writing ${}u=y^{1-n}{}$ so that 
>$$
> \frac{du}{dx}+ (1-n)P(x)u = (1-n)Q(x)
>$$
>which becomes a first-order linear ODE