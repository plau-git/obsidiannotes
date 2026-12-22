>[!theorem] Intermediate Value Theorem
>If ${}f{}$ is continuous on ${}[a,b]{}$, then for any ${}Q \in \mathbb{R}{}$ between ${}f(a){}$ and ${}f(b){}$, there exists ${}c \in [a,b]{}$ so that ${}f(c)=Q{}$.

^an-kdw4iu4w


>[!proof]
>Trivial if ${}f(a)=f(b){}$. We prove the case when ${}f(a)<f(b){}$ since ${}f(b)<f(a){}$ is an entirely symmetric argument.
>For ${}f(a)<Q<f(b){}$ define ${}T = \{x: a \le x \le b, f(x)<Q\}{}$. This set is non-empty and bounded above, so ${}c=\sup(T){}$ exists by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Sequences/T Completeness#^an-4ckoqkqr]], with ${}a<c<b{}$. 
>Suppose that ${}f(c)<Q{}$. Then by [[T Theorems on continuity of various functions#^an-r9rfc713]] there exists interval ${}(c-\delta,c+\delta){}$ whereby ${}f(x)<Q{}$, so ${}c{}$ is not an upper bound for ${}T{}$.
>Instead suppose that ${}f(c)>Q{}$. Then, again, there is an interval ${}(c-\delta,c+\delta){}$ whereby ${}f(x)>Q{}$, so that ${}c{}$ is not the least upper bound of ${}T{}$.
>This must mean that ${}Q=f(c){}$.
