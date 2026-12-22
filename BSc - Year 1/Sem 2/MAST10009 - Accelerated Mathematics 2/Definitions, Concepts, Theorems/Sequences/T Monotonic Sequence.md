>[!theorem] Monotonic Sequence Theorem
>Every bounded monotonic sequence converges

^an-n9eu5aw0


>[!proof]
>We prove for the case where we have monotonically increasing and bounded above, and monotonically decreasing and bounded below.
>Suppose ${}S=\{a_{n}\}{}$ is a sequence such that ${}a_{n}\le a_{n+1}{}$ and there exists ${}M{}$ such that ${}a_{n} \le M{}$ for all ${}n{}$. ${}S{}$ is non-empty and bounded above, so by [[T Completeness#^an-4ckoqkqr]]  there exists ${}\sup(S){}$ which we might call ${}L{}$. Given any ${}\epsilon >0{}$ there exists ${}N{}$ such that if ${}n>N{}$, then
>
>$$
>L-\epsilon < a_{N} \le L
>$$
>By monotonicity of ${}a_{n}{}$,
>
>$$
>\begin{aligned}
>L-\epsilon < a_{N} < a_{n} \le L < L+ \epsilon &\implies L-\epsilon < a_{n} < L+\epsilon  \\
>& \implies |a_{n}-L| < \epsilon
>\end{aligned}
>$$ 
>Now suppose that ${}a_{n}{}$ is monotonically decreasing and bounded below. Then, ${}b_{n}=-a_{n}{}$ is monotonically increasing and bounded above, so ${}b_{n}{}$ is convergent to ${}\sup(b_{n})=\sup(-a_{n})=-\inf(a_{n}){}$
>Hence, ${}a_{n}{}$ is convergent to ${}\inf(a_{n}){}$


