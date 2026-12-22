>[!def] Riemann Integral when reversing terminals
>If ${}a<b{}$,
>
>$$
> \int_{b}^af(x)dx = - \int_{a}^b f(x)dx
>$$

^an-51d0zwun


>[!def] Riemann Integral on a degenerate interval
>If ${}f{}$ is defined at ${}a{}$,
>
>$$
> \int_{a}^af(x)dx=0
>$$

^an-ruobzhul


>[!lemma] Additivity property of Riemann Integrals
>If ${}f{}$ is Riemann integrable on ${}[\min\{a,b,c\}, \max\{a,b,c\}]{}$, then
>
>$$
> \int_{a}^c f(x)dx = \int _{a}^b f(x)dx+ \int_{b}^c f(x)dx
>$$

^an-nfj2mlab


>[!proof]
>
>
>We first suppose that ${}f {}$ is Riemann integrable on ${}[a,c]{}$. Then there is a partition ${}P{}$ of ${}[a,c]{}$ such that ${}U(f,P^) - L(f,P^) < \epsilon{}$. Suppose we have ${}P^{'} = P\cup \{b\}{}$. By [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Integration/T Refinement Theorem#^an-cqcfenmb]], we have
>$$
>U(f,P^{'}) - L(f,P^{'}) \le U(f,P^) - L(f,P^) < \epsilon
>$$
> If we split ${}P^{'}{}$ at ${}b{}$ into ${}P_{1}= P^{'} \cap [a,b]$ and ${}P_{2}= P^{'} \cap [b,c]$, then we find that
>$$
> [U(f,P_{1}) - L(f,P_{1})] + [U(f,P_{2}) - L(f,P_{2})] = U(f,P^{'}) - L(f,P^{'}) < \epsilon
>$$
>which means that ${}[U(f,P_{1}) - L(f,P_{1})] < \epsilon{}$ and ${}[U(f,P_{2}) - L(f,P_{2})] < \epsilon{}$. Hence, we have Riemann integrability on ${}[a,b]{}$ and ${}[b,c]{}$. Now, for ${}P^{'} = P_{1} \cup P_{2}{}$ we know that
>$$
> L(f, P_{1}) \le \int_{a}^b f(x)dx \le U(f,P_{1}) \quad \text{and} \quad L(f, P_{2}) \le \int_{b}^c f(x)dx \le U(f,P_{2})
>$$
>indicating that
>
>$$
> L(f,P^{'}) \le \int_{a}^b f(x)dx + \int_{b}^c f(x)dx \le U(f,P^{'})
>$$
>we also know that ${}\int_{a}^c f(x)dx \in [L(f,P^{'}), U(f,P^{'})]{}$ which means that
>
>$$
> \left| \int_{a}^c f(x)dx - \left(  \int_{a}^b f(x)dx + \int_{b}^c f(x)dx \right) \right| \le U(f, P^{'}) - L(f,P^{'}) < \epsilon
>$$
>therefore,
>
>$$
> \int_{a}^c f(x)dx = \int_{a}^b f(x)dx + \int_{b}^c f(x)dx
>$$
>
>Now suppose that ${}f{}$ is integrable on ${}[a,b]{}$ and ${}[b,c]{}$. Thus, there exist partitions ${}P_{1}{}$ of ${}[a,b]{}$ and ${}P_{2}{}$ of ${}[b,c]{}$ such that ${}U(f,P_{1}) - L(f,P_{1}) < \frac{\epsilon}{2}{}$ and ${}U(f,P_{2}) - L(f,P_{2}) < \frac{\epsilon}{2}{}$. Define ${}P = P_{1} \cup P_{2}{}$ as a partition of ${}[a,c]{}$. Then,
>
>$$
> U(f,P) - L(f,P) = \left[U(f,P_{1}) - L(f,P_{1}) \right] + \left[U(f,P_{2}) - L(f,P_{2}) \right] = \frac{\epsilon}{2} + \frac{\epsilon}{2} = \epsilon
>$$
>which means ${}f{}$ is Riemann integrable on ${}[a,c]{}$. Similarly to earlier, we can sandwich the integrals to deduce that
>
>$$
> \int_{a}^c f(x)dx = \int_{a}^b f(x)dx + \int_{b}^c f(x)dx
>$$

>[!theorem] Linearity property of Riemann integrals
>If ${}f{}$ and ${}g{}$ are Riemann integrable on ${}[a,b]{}$, then so are ${}f+g{}$ and ${}\alpha f{}$ and we have
>
>$$
> \int_{a}^b f(x) + g(x)dx = \int_{a}^b f(x) dx + \int_a ^b g(x)dx
>$$
>and
>
>$$
> \int_{a}^b \alpha f(x)dx = \alpha \int_{a}^b f(x)dx
>$$

^an-dh868ip7


>[!proof]
>
>First we prove the sum of ${}f+g{}$. By [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Integration/T Properties of Darboux integrals#^an-6mrdgheb]],
>
>$$
> \underline{\int_{a}^b} f(x)+g(x) dx \ge \underline{\int_{a}^b} f(x)dx + \underline{\int_{a}^b} g(x)dx
>$$
>and
>
>$$
>\overline{\int_{a}^b} f(x)+g(x) dx \le \overline{\int_{a}^b} f(x)dx + \overline{\int_{a}^b} g(x)dx
>$$
>since ${}f,g{}$ are Riemann integrable,
>
>$$
> \underline{\int_{a}^b} f(x)+g(x) dx \ge {\int_{a}^b} f(x)dx + {\int_{a}^b} g(x)dx \ge \overline{\int_{a}^b} f(x)+g(x)dx
>$$
>but also on general grounds, ${}\underline{\int_{a}^b} f(x)+g(x)dx \le \overline{\int_{a}^b}f(x)+g(x)dx{}$, which means ${}\underline{\int_{a}^b}f(x)+g(x)dx = \overline{\int_{a}^b}f(x)+g(x)dx{}$, meaning ${}f+g{}$ is Riemann integrable. Thus,
>
>$$
>{\int_{a}^b} f(x)+g(x) dx \ge {\int_{a}^b} f(x)dx + {\int_{a}^b} g(x)dx \ge {\int_{a}^b} f(x)+g(x)dx
>$$
>which means
>
>$$
> \int_{a}^b f(x)+g(x)dx = \int_{a}^b f(x)dx + \int_{a}^b g(x)dx
>$$
>
>Now we prove the scalar multiple ${}\alpha f{}$. Let ${}P{}$ be a partition of ${}[a,b]{}$ and define ${}m_{k}(f) = \inf\{f(x):a\le x\le b\}{}$ and ${}M_{k}(f) = \sup\{f(x):a\le x\le b\}{}$.
>The ${}\alpha=0{}$ case is trivial. So suppose first that ${}\alpha>0{}$. Thus, ${}m_{k}(\alpha f) = \alpha m_{k}(f){}$ and ${}M_{k}(\alpha f) = \alpha M_{k}(f){}$. We can then deduce
>
>$$
> L(\alpha f,P)=\alpha L(f,P) \quad \text{and} \quad U(\alpha f,P) = \alpha U(f,P)
>$$
>in taking the supremum and infimum of all partitions, deduce
>
>$$
> \underline{\int_{a}^b}\alpha f(x)dx = \alpha  \underline{\int_{a}^b}f(x)dx \quad \text{and} \quad \overline{\int_{a}^b}\alpha f(x)dx = \alpha  \overline{\int_{a}^b}f(x)dx
>$$
>since ${}f{}$ is Riemann integrable,
>
>$$
> \underline{\int_{a}^b} \alpha f(x)dx = \alpha \int_{a}^b f(x)dx = \overline{\int_{a}^b} \alpha f(x)dx
>$$
>which gives
>
>$$
> \int_{a}^b \alpha f(x)dx = \alpha \int_{a}^b f(x)dx
>$$
>If, instead, we have ${}\alpha<0$, the argument is symmetric but instead we will have ${}m_{k}(\alpha f) = \alpha M_{k}(f){}$ and ${}M_{k}(\alpha f) = \alpha m_{k}(f){}$

>[!theorem] Monotonicity of the Riemann integral
>If ${}f{}$ and ${}g{}$ are Riemann integrable on ${}[a,b]{}$ and ${}f(x) \ge g(x){}$ for all ${}x \in [a,b]{}$, then
>
>$$
> \int_{a}^b f(x)dx \ge \int _{a}^b g(x)dx
>$$

^an-xpo5g3hs


>[!proof]
>Let ${}h(x) = f(x)-g(x){}$ for ${}x \in [a,b]{}$. By [[#^an-dh868ip7]], ${}h{}$ will be Riemann integrable. Also, we will have ${}h(x)\ge 0{}$ for all ${}x{}$. Because of this, we will find that for any partition ${}P{}$ of ${}[a,b]{}$ we have ${}L(f,P) \ge 0{}$ and ${}U(f,P) \ge 0{}$. Taking the supremum and infimum over all partitions respectively, we find that ${} \underline{\int_{a}^b}h(x)dx \ge 0{}$ and ${} \overline{\int_{a}^b}h(x)dx \ge 0{}$. By Riemann integrability, of ${}h{}$, ${} \int_{a}^b h(x) \ge 0{}$. Substituting the definition of ${}h{}$ and using [[#^an-dh868ip7]],
>
>$$
> \int_{a}^b f(x)dx - \int_{a}^b g(x)dx = \int_{a}^b f(x)-g(x)dx = \int_{a}^b h(x) \ge 0
>$$

>[!theorem] Triangle inequality for Riemann integrals
>If ${}f{}$ is Riemann integrable on ${}[a,b]{}$, then
>
>$$
> \left| \int_{a}^b f(x)dx \right| \le \int _{a}^b |f(x)|dx
>$$

^an-ehn7hs09


>[!proof]
>
>We first prove that ${}|f|{}$ is Riemann integrable.
>Let ${}P{}$ be a partition and define ${}m_{k}(f) = \inf\{f(x):a \le x \le b\}{}$ and ${}M_{k}(f) = \sup\{f(x):a\le x\le b\}{}$. For all subintervals, we have
>
>$$
> | |f(u)| - |f(v)|| \le |f(u) - f(v)| \le M_{k} - m_{k}
>$$
>for ${}u,v \in [x_{k-1},x_{k}]{}$. Taking suprema and infima shows that ${}M_{k}(|f|) - m_{k}(|f|) \le M_{k}(f) - m_{k}(f){}$. Thus,
>
>$$
> U(|f|, P) - L(|f|, P) \le U(f,P) - L(f,P)
>$$
>but since ${}f{}$ is Riemann integrable, we will have ${}U(f,P) - L(f,P) < \epsilon{}$, thus ${}U(|f|, P) - L(|f|, P) < \epsilon{}$ which means we will have Riemann integrability for ${}|f|{}$ over ${}[a,b]{}$.
>Now for all ${}x \in [a,b]{}$, we have
>
>$$
> -|f(x)| \le f(x) \le |f(x)|
>$$
>and by [[#^an-xpo5g3hs]] we will have
>
>$$
> \begin{aligned}
> &  -\int_{a}^b |f(x)|dx \le \int_{a}^b f(x)dx \le \int_{a}^b |f(x)|dx  \\
> \implies & \left| \int_{a}^b f(x)dx \right| \le \int_{a}^b |f(x)|dx 
> \end{aligned}
>$$


>[!theorem] Extension of Riemann integrability to Endpoints
>If ${}f{}$ is bounded and Riemann integrable on ${}[\alpha,\beta]{}$ for every ${}a < \alpha<\beta <b{}$, then ${}f{}$ is Riemann integrable with
>
>$$
> \int_{a}^b f(x)dx = \lim_{ \alpha \to a^+ } \int_{\alpha}^b f(x)dx = \lim_{ \beta \to b^- } \int_{a}^\beta f(x)dx
>$$

^an-rqbitb83


>[!proof]
> By boundedness of ${}f{}$, there is ${}M>0{}$ with ${}|f(x)| \le M{}$ for all ${}x \in [a,b]{}$. Choose ${}\delta>0{}$ so that ${}a+\delta < b-\delta{}$ and ${}\delta < \frac{\epsilon}{8M}{}$. Set ${}\alpha = a+\delta{}$ and ${}\beta = b-\delta{}$ By Riemann integrability of ${}f{}$, there is a partition ${}P'{}$ of ${}[\alpha,\beta]{}$ such that ${}U(f,P') - L(f,P') < \frac{\epsilon}{2}{}$. Now define ${}P = \{a\} \cup P' \cup \{b\}{}$. On outer subintervals ${}[a,\alpha]{}$ and ${}[\beta,b]{}$, ${}f{}$ the difference between the supremum ${}M_{k}{}$ and infimum ${}m_{k}{}$ of ${}f{}$ cannot exceed ${}2M{}$ since ${}-M \le f(x) \le M{}$. Thus, by summing across all subintervals of ${}P{}$,
> 
> $$
>  \begin{aligned}
>  U(f,P) - L(f,P) & = (M_{1}-m_{1})(\alpha-a) + (U(f,P') - L(f,P') ) + (M_{n}-m_{n})(b-\beta) \\
>  & < 2M \delta + \frac{\epsilon}{2} + 2M\delta \\
>  & < 2M \frac{\epsilon}{8M} + \frac{\epsilon}{2} + 2M \frac{\epsilon}{8M} \\
>  & = \frac{\epsilon}{4} + \frac{\epsilon}{2}   + \frac{\epsilon}{4} = \epsilon
>  \end{aligned}
> $$
> which makes ${}f{}$ Riemann integrable on ${}[a,b]{}$
> By [[#^an-nfj2mlab]],
> 
> $$
>  \int_{a}^b f(x)dx = \int_{a}^\alpha f(x)dx + \int_{\alpha}^b f(x)dx
> $$
> By [[#^an-ehn7hs09]] and [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Integration/D Riemann integrability#^an-v49z0c6m]]
> 
> $$
>  \left| \int_{a}^b f(x)dx - \int_{\alpha}^b f(x)dx \right| = \left| \int_{a}^\alpha f(x) dx \right| \le \int_{a}^\alpha |f(x)| dx \le M(\alpha-a)
> $$
> As ${}\alpha \to a^+{}$, ${}M(\alpha-a) \to 0{}$. Thus, by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Functions + Continuity/T Sandwich theorem for limits of functions at a point#^an-923vlpbq]],
> 
> $$
> \lim_{ \alpha \to a^+ } \int_{\alpha}^b f(x)dx = \int_{a}^b f(x)
> $$
> an entirely symmetric argument on ${}[\beta,b]{}$ gives the other limit.

>[!theorem] Invariance of the Riemann integral under Finite Perturbations
>If ${}f{}$ is Riemann integrable on ${}[a,b]{}$, and ${}g{}$ differs from ${}f{}$ at only finitely many points in ${}[a,b]{}$. then ${}g{}$ is also Riemann integrable on ${}[a,b]{}$ and
>
>$$
> \int_{a}^b g(x)dx = \int_{a}^b f(x)dx
>$$

>[!proof]
>It suffices to prove the result when ${}g{}$ differs from ${}f{}$ at a single point ${}c \in [a,b]{}$, since we may use induction to prove the case for ${}n \in \mathbb{N}{}$ points.
>Case: we have ${}c = a{}$ or ${}c = b{}$.
>Then ${}g(x)=f(x){}$ for all ${}x \in (a,b]{}$ and ${}g(a) \ne f(a){}$ Since ${}f{}$ is Riemann integrable on ${}[a,b]{}$, it will be bounded, and because ${}g{}$ only changes one value it too will be bounded on ${}[a,b]{}$. On any ${}[\alpha,\beta] \subset [a,b]{}$ we have ${}f(x)=g(x){}$ so that ${} \int_{\alpha}^\beta g(x)dx = \int_{\alpha}^\beta f(x)dx{}$. By [[#^an-rqbitb83]] ${}g{}$ is Riemann integrable on ${}[a,b]{}$ and we can write
>
>$$
> \int_{a}^b g(x)dx = \lim_{ \alpha \to a^+ }  \int_{\alpha}^b g(x)dx = \lim_{ \alpha \to a^+ } \int_{\alpha}^b f(x)dx = \int_{a}^b f(x)dx
>$$
>the case where ${}c=b{}$ is a similar argument using ${}\beta \to b^-{}$.
>Case: we have ${}a<c<b{}$.
>Split the interval ${}[a,b]{}$ into ${}[a,c]{}$ and ${}[c,b]{}$. For ${}[a,c]{}$, ${}g{}$ only differs to ${}f{}$ at the right endpoint ${}c{}$, so by the first case we get Riemann integrability of ${}g{}$ on ${}[a,c]{}$ with ${}\int_{a}^c g(x)dx = \int_{a}^c f(x)dx{}$ Same idea applies with ${}[c,b]{}$
>Since ${}g{}$ is integrable on both ${}[a,c]{}$ and ${}[c,b]{}$, it is integrable on the union ${}[a,b]{}$ and by [[#^an-nfj2mlab]] we have
>
>$$
> \int_{a}^b g(x)dx = \int_{a}^c g(x)dx + \int_{c}^b g(x)dx = \int_{a}^c f(x)dx + \int_{c}^b f(x)dx = \int_{a}^b f(x)dx
>$$


