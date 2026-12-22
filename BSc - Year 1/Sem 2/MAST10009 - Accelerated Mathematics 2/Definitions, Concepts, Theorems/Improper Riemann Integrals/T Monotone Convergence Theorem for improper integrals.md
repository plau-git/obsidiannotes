>[!theorem] Monotone Convergence Theorem for improper integrals
>If ${}f{}$ is continuous on ${}[a,\infty){}$ such that ${}f{}$ doesn't change sign for all ${}x \ge a{}$, then the improper integral ${}\int_{a}^\infty f(x)dx{}$ converges if and only if ${}F(b) = \int_{a}^b f(x)dx{}$ is bounded above/below for all ${}b \ge a{}$

>[!proof]
>It suffices to prove the case where ${}f(x) \ge 0{}$.
>Since ${}f(x) \ge 0{}$, ${}F(b){}$ is non-decreasing since it accumulates area.
>If ${}\lim_{ b \to \infty }F(b){}$ exists, then by monotonic convergence ${}F{}$ must necessarily be bounded above. This is true vice-versa.
