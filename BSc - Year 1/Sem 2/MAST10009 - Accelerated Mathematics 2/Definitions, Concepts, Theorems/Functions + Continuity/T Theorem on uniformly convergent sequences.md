>[!theorem] Theorem on uniformly convergent sequences
>Let ${}\{f_{n}(x)\}{}$ be a sequence of functions that are all continuous on some interval ${}I{}$. Then if ${}\{f_{n}(x)\}{}$ converges uniformly on the interval ${}I{}$ to a limiting function ${}f(x){}$, then ${}f(x){}$ is continuous

^an-6kk1xzdl


>[!proof]
>For any ${}x \in I{}$ we have, by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Misc. and Foundations/D Triangle Inequality#^an-g7yjhuxf]], for some ${}s \in I{}$,
>
>$$
>\begin{aligned}
>|f(x)-f(s)| & = |(f(x)-f_{n}(x))+(f_{n}(x)-f_{n}(s))+(f_{n}(s)-f(s))| \\
> & \le |f(x)-f_{n}(x)| + |f_{n}(x)-f_{n}(s)| + |f_{n}(s)-f(s)|
>\end{aligned}
>$$
>From uniform convergence, we can choose ${}n{}$ large enough so that
>$$
>|f(x)-f_{n}(x)| < \frac{\epsilon}{3} \qquad \text{and} \qquad |f(s)-f_{n}(s)| <
>\frac{\epsilon}{3}
>$$
>for all ${}s,t \in I{}$. 
>Furthermore, by continuity of all the ${}f_{n}{}$, there is a ${}\delta>0{}$ such that when ${}|x-s|<\delta{}$ we have ${}|f_{n}(x)-f_{n}(s)|< \frac{\epsilon}{3}{}$. Combining these inequalities:
>$$
>|f(x)-f(s)| \le |f(x)-f_{n}(x)| + |f_{n}(x)-f_{n}(s)| + |f_{n}(s)-f(s)| <
>\frac{\epsilon}{3} + \frac{\epsilon}{3} + \frac{\epsilon}{3} = \epsilon
>$$

>[!corollary] Corollary: Discontinuity test for non-uniform convergence
>If ${}f(x){}$ is discontinuous at any point ${}c \in I{}$, then ${}\{f_{n}(x)\}{}$ does not converge uniformly in any interval containing ${}c{}$

>[!proof]
>The contrapositive of [[#^an-6kk1xzdl]]

