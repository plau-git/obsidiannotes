>[!def] Limit at a point
>We say that ${}f(x)\to L{}$ as ${}x\to a{}$ if, given any ${}\epsilon>0{}$, there exists ${}\delta>0{}$ such that if ${}0<|x-a|<\delta{}$, then ${}|f(x)-L|<\epsilon{}$.

>[!theorem] Reciprocal law of limits
>If ${}f(t)\ne 0{}$ for ${}a<t<b{}$ and ${}f(t)\to L{}$ as ${}t\to c{}$ where ${}a<c<b{}$ and ${}L \ne 0{}$, then ${}\frac{1}{f(t)}\to \frac{1}{L}{}$.

>[!proof]
>$$
>| \frac{1}{f(t)}-\frac{1}{L}| = \frac{1}{|f(t)||L|}|f(t)-L|
>$$
>Since ${}L \ne 0{}$ we know that ${}\frac{|L|}{2}>0{}$. By convergence of ${}f(t)\to L{}$, there exists ${}\delta_{1}>0{}$ such that when ${}0<|t-c|<\delta_{1}{}$ we have ${}|f(t)-L|< \frac{|L|}{2}{}$. 
>Using [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Misc. and Foundations/D Triangle Inequality#^an-jex1bf7b]],
>
>$$
> |L|-|f(t)| \le |f(t)-L| < \frac{|L|}{2} \implies |f(t)|> \frac{|L|}{2}
>$$
>We can thus bound the denominator away from 0. 
>For ${}\frac{\epsilon |L|^2}{2}>0{}$ there exists ${}\delta_{2}>0{}$ such that ${}|f(t)-L|< \frac{\epsilon |L|^2}{2}{}$ whenever ${}0<|t-c|<\delta_{2}{}$. 
>Hence, choose ${}\delta = \min(\delta_{1},\delta_{2}){}$. Then if ${}0<|t-c|<\delta{}$, we get
>
>$$
>| \frac{1}{f(t)}-\frac{1}{L}| = \frac{1}{|f(t)||L|}|f(t)-L| < \frac{2}{|L||L|}\times \frac{\epsilon |L|^2}{2} = \epsilon
>$$

