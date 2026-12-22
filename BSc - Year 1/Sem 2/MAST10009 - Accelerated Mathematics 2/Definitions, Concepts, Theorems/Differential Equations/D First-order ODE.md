>[!def] General first-order ODE
>The **general first-order ODE** is an ODE in the form 
>$$
> \frac{dy}{dx}= f(x,y)
>$$

>[!def] Directly integrable first-order ODE
>A directly integrable first-order ODE is an ODE in the form 
>$$
> \frac{dy}{dx} = F(x)
>$$
>which has general solution 
>$$
> y(x)= \int F(x)dx
>$$
>or equivalently for initial value ${}y(x_{0})=y_{0}{}$, 
>$$
> y(x) = \int_{x_{0}}^x F(t)dt + y(x_{0})
>$$

>[!def] Separable first-order ODE
>A **separable first-order ODE** is an ODE of the form 
>$$
> \frac{dy}{dx} = F(x)G(y)
>$$
>which has general solution 
>$$
> \int \frac{dy}{G(x)} = \int F(x)dx
>$$