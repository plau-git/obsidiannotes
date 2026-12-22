>[!theorem] Additivity property of Darboux integrals
> If ${}a<b<c{}$ and ${}f{}$ is bounded on ${}[a,c]{}$, then
> 
> $$
> \underline{\int_{a}^c} f(x)dx = \underline{\int_{a}^b} f(x)dx+ \underline{\int_{b}^c} f(x)dx
> $$
> 
> $$
> \overline{\int_{a}^c} f(x)dx = \overline{\int_{a}^b} f(x)dx+ \overline{\int_{b}^c} f(x)dx
> $$

^an-honij9sy


>[!proof]
>We prove the upper Darboux case, since the lower is a symmetric argument
>First we show that ${}LHS \le RHS:{}$
>Suppose ${}P_{1}{}$ is any partition of ${}[a,b]{}$ and ${}P_{2}{}$ is any partition of ${}[b,c]{}$. Then let ${}P = P_{1} \cup P_{2}{}$ be a partition of ${}[a,c]{}$ obtained by combining ${}P_{1}{}$ and ${}P_{2}{}$. Hence, we will have ${}U(f,P) = U(f,P_{1}) + U(f,P_{2}){}$. Taking the infimum of all partitions of ${}[a,c]{}$ we find that
>
>$$
> \overline{\int_{a}^c} f(x)dx \le U(f,P) = U(f,P_{1})+U(f,P_{2})
>$$
>which holds for all partitions ${}P_{1},P_{2}{}$ of ${}[a,b]{}$ and ${}[b,c]{}$ We can thus take the infimum over ${}P_{1}{}$ and ${}P_{2}{}$ independently to obtain
>
>$$
> \overline{\int_{a}^c} f(x)dx \le \overline{\int_{a}^b} f(x)dx + \overline{\int_{b}^c} f(x)dx
>$$
>Now we show that ${}LHS \ge RHS:{}$
>Suppose ${}Q$ is an arbitrary partition of ${}[a,c]{}$ and let ${}Q^* = Q \cup \{b\}{}$ be a refinement of ${}Q{}$ be adding the point ${}b{}$ if ${}b \not\in Q{}$. By [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Integration/T Refinement Theorem#^an-cqcfenmb]] we have ${}U(f,Q^*) \le U(f,Q){}$. Now split ${}Q^*{}$ into two partitions ${}Q_{1} = Q^* \cap[a,b]{}$ and ${}Q_{2}=Q^* \cap [b,c]{}$, so that ${}U(f,Q^*) = U(f,Q_{1})+U(f,Q_{2}).{}$ Then, when we take the infimum of the upper sums ${}U(f,Q_{1}){}$ and ${}U(f,Q_{2}){}$ over ${}Q_{1}{}$ and ${}Q_{2}{}$, we get that
>
>$$
> \overline{\int_{a}^b}f(x)dx + \overline{\int_{b}^c} f(x)dx \le U(f,Q_{1})+U(f,Q_{2}) = U(f,Q^*) \le U(f,Q)
>$$
>which holds for any ${}Q{}$. Take the infimum of ${}U(f,Q){}$ over all ${}Q{}$ to deduce that
>
>$$
> \overline{\int_{a}^b}f(x)dx + \overline{\int_{b}^c} f(x)dx \le \overline{\int_{a}^c}f(x)dx
>$$
>Since both inequalities hold,
>
>$$
> \overline{\int_{a}^c} f(x)dx = \overline{\int_{a}^b} f(x)dx + \overline{\int_{b}^c} f(x)dx
>$$

>[!theorem] Subadditivity of the Upper Darboux and Superadditivity of the Lower Darboux
>If ${}f{}$ and ${}g{}$ are bounded functions over ${}[a,b]{}$, then
>
>$$
> \overline{\int_{a}^b}f(x)+g(x)dx \le \overline{\int_{a}^b} f(x)dx + \overline{\int_{a}^b}g(x)dx
>$$
>and
>
>$$
>\underline{\int_{a}^b}f(x)+g(x)dx \ge \underline{\int_{a}^b} f(x)dx + \underline{\int_{a}^b}g(x)dx
>$$

^an-6mrdgheb


>[!proof]
>We will prove the case for the upper darboux, since the lower is a symmetric argument
>Let ${}P{}$ be any partition ${}[a,b]{}$.
>By [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Sequences/D Boundedness#^an-pb61rx5i]], for any sub-interval ${}[x_{k-1},x_{k}]{}$ of ${}[a,b]{}$ we have
>
>$$
> M_{k}(f+g) \le M_{k}(f) + M_{k}(g)
>$$
>where ${}M_{k}(h) = \sup\{h(x):x_{k-1}\le x\le x_{k}\}{}$. Multiply both sides by ${}x_{k}-x_{k-1}{}$ and sum over all ${}n{}$ subintervals to deduce that
>
>$$
> U(f+g,P) \le U(f,P)+U(g,P)
>$$
>Suppose ${}P_{1},P_{2}{}$ are partitions of ${}[a,b]{}$ and that their refinement gives ${}P_{1} \cup P_{2} = P{}$. By [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Integration/T Refinement Theorem#^an-cqcfenmb]] we find that
>
>$$
>U(f+g,P) \le U(f,P)+U(g,P) \le U(f,P_{1})+U(g,P_{2}) 
>$$
>since this holds for any ${}P,P_{1},P_{2}{}$, taking the infimum over all partitions independently gives
>
>$$
> \overline{\int_{a}^b}f(x)+g(x)dx \le \overline{\int_{a}^b} f(x)dx + \overline{\int_{a}^b}g(x)dx
>$$
