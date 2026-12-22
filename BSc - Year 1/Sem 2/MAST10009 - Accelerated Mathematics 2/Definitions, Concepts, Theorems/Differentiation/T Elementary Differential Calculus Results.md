>[!theorem] Zero derivative theorem
>If ${}f{}$ is continuous on ${}[a,b]{}$ and differentiable on ${}(a,b){}$ with ${}f'(x)=0{}$ for all ${}x \in (a,b){}$, then ${}f(x){}$ is constant for all ${}x \in [a,b]{}$

^an-5om6j1ji


>[!proof]
>Choose two points ${}a \le x_{1}<x_{2}\le b{}$. From [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Differentiation/T Mean Value Theorem#^an-17zaxad1]],
>
>$$
>f(x_{2})=f(x_{1})+f'(c)(x_{2}-x_{1}) \implies f(x_{1})=f(x_{2})
>$$

>[!theorem] Increasing/Decreasing function test via derivatives
>If ${}f{}$ is continuous on ${}[a,b]{}$ and differentiable on ${}(a,b){}$ with ${}f'(x)>0{}$ or ${}f'(x)<0{}$ for all ${}x \in (a,b){}$, then ${}f{}$ is strictly increasing or strictly decreasing (respectively) for ${}x\in [a,b]{}$

^an-kx6agdfp


>[!proof]
>Choose two points ${}a \le x_{1}<x_{2}\le b{}$. We use [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Differentiation/T Mean Value Theorem#^an-17zaxad1]].
>If ${}f'(x)>0:{}$
>
>$$
> f(x_{2})=f(x_{1})+f'(c)(x_{2}-x_{1}) \implies f(x_{2}) > f(x_{1})
>$$
>If ${}f'(x)<0:{}$
>
>$$
>f(x_{2})=f(x_{1})+f'(c)(x_{2}-x_{1}) \implies f(x_{2})< f(x_{1})
>$$

>[!theorem] Sign change test
>At a stationary point,
>If ${}f'{}$ changes sign from negative to positive, then there is a local minimum
>If ${}f'{}$ changes sign from positive to negative, then there is a local maximum

^an-oyizvc3o


>[!proof]
>It suffices to prove the first case (the second is symmetrical reasoning).
>If ${}f'{}$ exists in an open interval containing ${}a{}$, then close enough to ${}a{}$ we have
>
>$$
>f(x)=f(a)+f'(c)(x-a)
>$$
>By [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Differentiation/T Mean Value Theorem#^an-17zaxad1]], with ${}c{}$ between ${}x{}$ and ${}a{}$. Suppose there is an interval ${}a-\delta<x<a+\delta{}$ and ${}f'(a)=0{}$ and
>
>$$
>\begin{aligned}
> & f'(x) < 0 \text{ if } a-\delta<x<a \\
> & f'(x) > 0 \text{ if } a < x < a+\delta
>\end{aligned}
>$$
>Then, we will have
>
>$$
>f(x)-f(a) = \begin{cases}
>(-) \times (-) > 0 \qquad  & \text{if } a -\delta < x <a \\
>0 \qquad  & \text{if } x= a \\
>(+)\times(+) >0 \qquad & \text{if } a < x < a+ \delta
>\end{cases}
>$$
>Meaning we have a local minimum

>[!theorem] Second derivative test
> Suppose ${}f'(a)=0{}$ and ${}f''(a){}$ exists.
> If ${}f''(a)>0{}$, then ${}f{}$ has a local maximum at ${}a{}$.
> If ${}f''(a)<0{}$, then ${}f{}$ has a local minimum at ${}a{}$.
> If ${}f''(a)=0{}$, then the test is inconclusive

>[!proof]
>From [[#^an-kx6agdfp]]: 
>If ${}f''(a)>0{}$ then ${}f'(x){}$ is strictly increasing at ${}x=a{}$, so ${}f'(x){}$ changes sign from negative to positive at ${}x=a{}$, so local maximum by [[#^an-oyizvc3o]]
>If ${}f''(a)<0{}$ then ${}f'(x){}$ is strictly decreasing at ${}x=a{}$, so ${}f'(x){}$ changes sign from positive to negative at ${}x=a{}$, so local minimum.
