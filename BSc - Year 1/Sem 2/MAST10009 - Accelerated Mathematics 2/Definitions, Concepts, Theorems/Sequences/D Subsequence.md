>[!definition] Subsequence
>If ${}f:\mathbb{N} \to \mathbb{N}{}$ is strictly increasing, then ${}\{u_{f(n)}\}{}$ is a subsequence of ${}\{u_{n}\}{}$

>[!theorem] Subsequence inheritence of convergence
>If ${}\{u_{n}\}{}$ converges to ${}L{}$, then any subsequence will also converge to ${}L{}$

>[!proof]
>By convergence of ${}\{u_{n}\}{}$, given any ${}\epsilon>0{}$ there exists ${}N>0{}$ such that if ${}n>N{}$, then ${}|u_{n}-L|<\epsilon{}$. Build a strictly increasing sequence of indices ${}n_{1}<n_{2}<\dots n_{k}<\dots{}$. Thus, ${}n_{k}\ge k{}$ for all ${}k{}$. Now suppose that ${}k > N{}$. Then, ${}n_{k}>N{}$. Hence, ${}|u_{n_{k}}-L|<\epsilon{}$.
