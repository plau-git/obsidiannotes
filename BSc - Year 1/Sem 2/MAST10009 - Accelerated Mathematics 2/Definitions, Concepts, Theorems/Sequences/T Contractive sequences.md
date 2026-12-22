>[!definition] Contractive constant
>${}\kappa{}$ is a **contractive constant** when ${}0 < \kappa < 1{}$

>[!definition] Contraction property
>A sequence ${}\{u_{n}\}{}$ has the **contraction/contractive property** if, for contractive constant ${}\kappa{}$, we have
>
>$$
>|u_{n+2}-u_{n+1}| \le \kappa |u_{n+1}-u_{n}|
>$$
>for all ${}n{}$

>[!theorem] Contractive sequences
>If a sequence ${}\{u_{n}\}{}$ has the contraction property, then the sequence converges

>[!proof]
>By induction, deduce that
>
>$$
>|u_{k+1}-u_{k}| \le \kappa^{k-2}|u_{2}-u_{1}|
>$$
>for all ${}k \ge 2{}$. 
>Notice that for all ${}l,k \ge 0{}$
>
>$$
>\begin{aligned}
>u_{l+k}-u_{l}  & = (u_{l+k}-u_{l+k-1}) + (u_{l+k-1}- u_{l+k-2}) + \dots + (u_{l+1}-u_{l}) \\
> & = \sum_{r=1}^k (u_{l+r}-u_{l+r-1})
>\end{aligned}
>$$
>and so, using [[D Triangle Inequality#^an-g7yjhuxf]]
>
>$$
>\begin{aligned}
>|u_{l+k}-u_{l}|  & = |\sum_{r=1}^k (u_{l+r}-u_{l+r-1})| \\
> & \le \sum_{r=1}^k |u_{l+r}-u_{l+r-1}| \\
> & \le \sum_{r=1}^k \kappa^{l+r-2}|u_{2}-u_{1}|
>\end{aligned}
>$$
>write ${}r = s+1{}$ so we have, using [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Misc. and Foundations/F Geometric Progression#^an-psauggse]]
>
>$$
>\begin{aligned}
>\sum_{r=1}^k \kappa^{l+r-2} & =\sum_{s=0}^{k-1} \kappa^{l+r-1} \\
> & = \kappa^{l-1} \sum_{s=0}^{k-1} \kappa^s  \\
> & = \kappa^{l-1} \times \frac{1-\kappa^k}{1-\kappa} < \frac{\kappa^{l-1}}{1-\kappa}
>\end{aligned}
>$$
>and so,
>
>$$
>|u_{l+k} - u_{l}| < \frac{\kappa^l|u_{2}-u_{1}|}{\kappa(1-\kappa)}
>$$
>Let ${}\epsilon >0 {}$ be given. Then as ${}\kappa^l \to 0{}$ when ${}l \to \infty{}$ there exists ${}L{}$ such that when ${}l>L{}$ we have
>
>$$
>0< \frac{\kappa^l|u_{2}-u_{1}|}{\kappa(1-\kappa)} < \epsilon
>$$
>Let ${}l = \min (m,n){}$ and ${}k = \max(m,n) - \min(m,n){}$. Then for ${}m,n>L{}$ we have
>
>$$
>|u_{m}-u_{n}| < \frac{\kappa^{\min(m,n)}|u_{2}-u_{1}|}{\kappa(1-\kappa)} < \epsilon
>$$
>which makes ${}\{u_{n}\}{}$ [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Sequences/D Cauchy sequence#^an-znqwahi8]]. Thus, by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Sequences/T Cauchy convergence criterion#^an-09x0fq3q]] it must be the case that ${}\{u_{n}\}{}$ converges.

>[!corollary] Error-bound estimate for a contractive sequence
>For contractive sequence ${}\{a_{n}\}{}$ with contractive constant ${}0<\kappa<1{}$ and limit ${}a{}$,
>
>$$
>|a_{n}-a| \le \frac{|a_{2}-a_{1}|}{\kappa(1-\kappa)}\kappa^n
>$$

>[!proof]
>Since ${}\{a_{n}\}{}$ is contractive, deduce by induction that
>
>$$
>|a_{k+1}-a_{k}| \le \kappa^{n-1}|a_{2}-a_{1}|
>$$
>for all ${}k{}$. Let ${}m>n\ge 1{}$. Using [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Misc. and Foundations/D Triangle Inequality#^an-g7yjhuxf]] and [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Misc. and Foundations/F Geometric Progression#^an-psauggse]],
>
>$$
>\begin{aligned}
>|a_{m}-a_{n}|& \le \sum_{k=n}^{m-1} |a_{k+1} - a_{k}| \\
>& \le |a_{2}-a_{1}| \sum_{k=n}^{n-1}\kappa^{k-1} \\
>& = |a_{2}-a_{1}| \frac{\kappa^{n-1}-\kappa^{m-1}}{1-\kappa} \\
>& < \frac{|a_{2}-a_{1}|}{1-\kappa}\kappa^{n-1}
>\end{aligned}
>$$
>Now take ${}m \to \infty{}$. By [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Functions + Continuity/T Theorems on continuity of various functions#^an-dreiautr]] and [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Functions + Continuity/T Theorem on continuous functions of sequences#^an-fxqj9iif]]:
>
>$$
>|a-a_{n}| = \lim_{m\to \infty}|a_{m}-a_{n}| \le \frac{|a_{2}-a_{1}|}{\kappa(1-\kappa)}\kappa^{n}
>$$
>Which means
>
>$$
>|a_{n}-a| \le \frac{|a_{2}-a_{1}|}{\kappa(1-\kappa)}\kappa^n
>$$
