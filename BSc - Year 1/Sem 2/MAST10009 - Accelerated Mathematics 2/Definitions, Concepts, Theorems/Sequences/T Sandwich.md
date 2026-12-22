>[!theorem] Sandwich Theorem
>If, for sufficiently large ${}n{}$, we have
>
>$$
>u_{n} \le v_{n} \le w_{n}
>$$
>and ${}u_{n} \to L{}$ and ${}w_{n} \to L{}$ as ${}n \to \infty{}$, then
>
>$$
>v_{n} \to L \quad \text{as } n \to \infty
>$$

^an-xb0rib32

>[!proof]
>We have
>
>$$
>u_{n}-L \le v_{n}-L \le w_{n} - L
>$$
>meaning that
>
>$$
>|v_{n}-L| \le \max(|u_{n}-L|,|w_{n}-L|)
>$$
>and by convergence of ${}u_{n}{}$ and ${}w_{n}{}$ to ${}L{}$, given any ${}\epsilon>0{}$ there exists ${}N_{1},N_{2}>0{}$ such that
>
>$$
>|u_{n}-L| < \epsilon \quad \text{whenever } n>N_{1}
>$$
>and
>$$
>|w_{n}-L| < \epsilon \quad \text{whenever } n>N_{2}
>$$
>Thus, choose ${}N>\max(N_{1},N_{2}){}$. Then if ${}n>N{}$,
>
>$$
>|v_{n}-L| \le \max(|u_{n}-L|,|w_{n}-L|) < \epsilon
>$$
