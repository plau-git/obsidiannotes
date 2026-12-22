>[!theorem] Algebra of Limits
>If, as ${}n\to \infty{}$, we have ${}u_{n} \to u{}$ and ${}v_{n}\to v{}$, then
>
>$$
>u_{n}+v_{n}\to u+v
>$$
>$$
>ku_{n}\to ku \quad \text{for constant } k
>$$
>
>$$
>u_{n}v_{n}\to uv
>$$
>
>$$
>v_{n}\ne 0 \text{ and } v \ne 0 \implies \frac{u_{n}}{v_{n}} \to \frac{u}{v}
>$$

^an-8zbpyv6m


>[!proof] Statement 1
>
>By convergence of ${}u_{n}{}$ and ${}v_{n}{}$,
>
>$$
>\forall \epsilon>0, \exists N_{1}>0: |u_{n}-u| < \frac{\epsilon}{2} \quad \forall n>N_{1}
>$$
>
>$$
>\forall \epsilon>0, \exists N_{2}>0: |v_{n}-v|< \frac{\epsilon}{2} \quad \forall n>N_{2}
>$$
>Thus, given any ${}\epsilon>0{}$, choose ${}N=\max(N_{1},N_{2}){}$. Then,
>
>$$
>\begin{aligned}
>|(u_{n}+v_{n})-(u+v)| &= |(u_{n}-u)+(v_{n}-v)| \\
>&\le |u_{n}-u|+|v_{n}-v|  \\
>&\le \frac{\epsilon}{2}+\frac{\epsilon}{2}=\epsilon
>\end{aligned}
>$$

>[!proof] Statement 2
>By convergence of ${}u_{n}{}$,
>
>$$
>\forall\epsilon>0,\exists N>0:|u_{n}-u| < \frac{\epsilon}{|k|} \quad \forall n>N
>$$
>Thus, given any ${}\epsilon>0,{}$ if ${}n>N{}$
>
>$$
>\begin{aligned}
>|ku_{n}-ku| &=|k||u_{n}-u| \\
>&<|k| \frac{\epsilon}{|k|} = \epsilon
>\end{aligned}
>$$

>[!proof] Statement 3
>By convergence of ${}u_{n}{}$ and ${}v_{n}{}$,
>
>$$
>\forall \epsilon>0, \exists N_{1}>0: |u_{n}-u| < \frac{\epsilon}{2} \quad \forall n>N_{1}
>$$
>
>$$
>\forall \epsilon>0, \exists N_{2}>0: |v_{n}-v|< \frac{\epsilon}{2} \quad \forall n>N_{2}
>$$
>We now consider ${}|u_{n}v_{n}-uv|:{}$
>
>$$
>\begin{aligned}
>|u_{n}v_{n}-uv| &= |u_{n}(v_{n}-v)+v(u_{n}-u)| \\
>&\le |u_{n}||v_{n}-v|+|v||u_{n}-u|
>\end{aligned}
>$$
We know that there exists ${}M>0{}$ such that ${}|u_{n}|\le M{}$ for all ${}n{}$ since ${}u_{n}{}$ must be a bounded (by convergence). Choose ${}N_{1}{}$ so that if ${}n>N_{1}{}$ then ${}|u_{n}-u|< \frac{\epsilon}{2(|v|+1)} {}$ and choose ${}N_{2}{}$ so that if ${}n>N_{2}{}$ then ${}|v_{n}-v| < \frac{\epsilon}{2M}{}$
Thus, given any ${}\epsilon>0,{}$ if ${}n>N=\max(N_{1},N_{2}){}$
$$
\begin{aligned}
|u_{n}v_{n}-uv| &\le |u_{n}||v_{n}-v|+|v||u_{n}-u|  \\
&< M \times\frac{\epsilon}{2M}+|v| \times \frac{\epsilon}{2(|v|+1)} \\
&< \frac{\epsilon}{2} + \frac{\epsilon}{2} = \epsilon 
\end{aligned}
$$

>[!proof] Statement 4
>It suffices to show that ${}\frac{1}{v_{n}}\to \frac{1}{v}{}$ since we may invoke the product law. 
>By convergence of ${}v_{n}{}$,
>
>$$
>\forall \epsilon>0, \exists N>0: |v_{n}-v|< \frac{|v|^2}{2}\epsilon \quad \forall n>N
>$$
>The difference
>
>$$
|\frac{1}{v_{n}} - \frac{1}{v}|= \frac{|v_{n}-v|}{|v_{n}||v|}
>$$
>Since ${}v_{n}\to v \ne 0{}$, the terms ${}|v_{n}|{}$ are eventually bounded away from zero. For example, ${}v_{n}> \frac{|v|}{2}{}$ for sufficiently large ${}n{}$. Thus, for ${}n>N{}$
>
>$$
>\begin{aligned}
>| \frac{1}{v_{n}} - \frac{1}{v}| &< \frac{|v_{n}- v|}{\frac{|v|}{2}|v|} \\
>&= \frac{2}{|v|^2}|v_{n}-v|< \epsilon
>\end{aligned}
>$$
	
>[!theorem] More useful limit results
>
>$$
>|u_{n}| \to 0 \iff u_{n}\to 0
>$$
>
>$$
>|a|<1 \implies a^n \to 0
>$$
>
>$$
>\alpha >0 \implies n^{-\alpha} \to 0
>$$

>[!proof] Statement 1
>Assume that ${}|u_{n}| \to 0{}$. Then, given any ${}\epsilon>0{}$, there exists ${}N{}$ such that if ${}n>N{}$,
>
>$$
>||u_{n}|-0|< \epsilon \implies |u_{n}| < \epsilon
>$$
>But also,
>
>$$
>|u_{n}-0|=|u_{n}|<\epsilon
>$$
>Which proves the forward direction.
>Now assume that ${}u_{n}\to 0{}$. Then, given any ${}\epsilon>0{}$, there exists ${}N{}$ such that if ${}n>N{}$,
>
>$$
>|u_{n}-0|<\epsilon \implies |u_{n}|<\epsilon
>$$
>But also,
>
>$$
>||u_{n}|-0|=|u_{n}|<\epsilon
>$$
>Which proves the reverse direction.

>[!proof] Statement 2
>The case when ${}a=0{}$ is trivial. Take ${}0<a<1{}$. Then, ${}\frac{1}{|a|}>1{}$. Thus, there exists ${}h>0{}$ such that 
>
>$$
>\frac{1}{|a|}=1+h \implies \frac{1}{1+h}=|a|
>$$
>By [[D Bernoulli's Inequality#^an-369nms7g]] we find that
>
>$$
>|a|^n= \frac{1}{(1+h)^n} \le \frac{1}{1+nh}
>$$
>Since ${}h,n>0,{}$ we get that ${}nh>0{}$ which means that we can tighten the bound so that
>
>$$
>0<|a|^n< \frac{1}{nh}
>$$
>As ${}n \to 0,{}$ we find that ${}\frac{1}{nh} \to 0{}$. Thus, by [[T Sandwich#^an-xb0rib32]] we finally deduce that
>
>$$
>|a|^n\to 0 \implies a^n \to 0
>$$

>[!proof] Statement 3
>Given any ${}\epsilon>0{}$, choose ${}N> \epsilon ^{-\frac{1}{\alpha}}{}$. Then, if ${}n>N{}$,
>
>$$
>n^{\alpha}> \epsilon ^{-1} \implies n^{-\alpha} < \epsilon
>$$
