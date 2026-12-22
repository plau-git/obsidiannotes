>[!theorem] Density of ${}\mathbb{Q}{}$ and ${}\mathbb{R}\backslash\{\mathbb{Q}\}{}$ in ${}\mathbb{R}{}$
>Between any two distinct real numbers, there exists at least one rational and irrational number.

>[!proof]
>Let ${}a,b \in \mathbb{R}{}$ with ${}a<b{}$.
>
>Choose ${}N \in \mathbb{N}{}$ large enough so that ${}\frac{1}{N}<b-a{}$ and choose ${}z{}$ to be the least integer for which ${}bN \le z{}$. Then, ${}z-1 < bN{}$ and so ${}\frac{z-1}{N} < b{}$. But also,
>${}a=(b-a)<1-\frac{b}{N}\le \frac{z}{N} - \frac{1}{N} = \frac{z-1}{N} <b{}$
>Thus, ${} x \overset{def}{=} \frac{z-1}{N}{}$ is a rational number between ${}a{}$ and ${}b{}$.
>
>Now exhibit ${}y \notin \mathbb{Q}{}$ with ${}a<x<y<b{}$. Choose ${}M \in \mathbb{N}{}$ large enough that ${}\sqrt{2} < M(b-x){}$. Now let ${}y=x+\frac{\sqrt{ 2}}{M}{}$. 
>To show that ${}y \not\in \mathbb{Q}{}$ we assume, for contradiction, that it is rational. Rearranging we get  ${}\sqrt{ 2 }=M(y-x){}$ and see that ${}LHS \not\in \mathbb{Q}{}$ but ${}RHS \in \mathbb{Q}{}$. Contradiction, so ${}y \not\in \mathbb{Q}{}$. Now, observe that
>
>$$
>x < x + \frac{\sqrt{ 2 }}{M} = y < x + (b-x) = b
>$$
>Hence, ${}x<y<b{}$.
