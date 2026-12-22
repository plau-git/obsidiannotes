>[!theorem] Ratio test for positive series
>If ${}u_{n}>0{}$ for all ${}n{}$, then for ${}\rho= \frac{u_{n+1}}{u_{n}}{}$:
>
>$$
> \lim_{ n \to \infty } \rho < 1 \implies \sum_{n=1}^{\infty} u_{n} \text{ converges}
>$$
>
>$$
>\lim_{ n \to \infty } \rho>1 \implies \sum_{n=1}^{\infty} \text{ diverges}
>$$
>
>$$
>\lim_{ n \to \infty } \rho=1 \implies \text{ inconclusive}
>$$

^an-4giy5jut


>[!proof]
>We state the first version of the ratio test:
>
>$$
> \rho \le \alpha < 1 \text{ for large enough } n \implies \text{ convergence}
>$$
>
>$$
>\rho \ge 1 \text{ for large enough } n \implies \text{divergence}
>$$
>For the first case, ${}0 < u_{N+k}\le u_{N}\alpha^k \implies 0 < u_{n}\le \frac{u_{N}}{\alpha^N}\alpha^n{}$ for large enough ${}n{}$. Using [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Infinite Series/T Comparison test for series#^an-cofq6as2]] gives convergence. The second case is clear from [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Infinite Series/T No-Brainer test#^an-irx44vjh]].
>Now for the ratio test as stated in the theorem:
>In the first case, let ${}\lim_{ n \to \infty } \rho = L < 1{}$. Choose ${}\epsilon = \frac{1-L}{2}{}$ so that for large enough ${}n{}$ we have 
>$$
>\rho < L + \frac{1-L}{2} = \frac{L+1}{2} < \frac{1+1}{2}=1
>$$
>and we can use the previous version of the ratio test to deduce convergence of ${}\sum_{n=1}^{\infty}u_{n}{}$.
>In the second case, let ${}\lim_{ n \to \infty }\rho = L > 1{}$. Choose ${}\epsilon = \frac{L-1}{2}{}$ so that for large enough ${}n{}$ we have 
>$$
>\rho > L - \frac{L-1}{2} = \frac{L+1}{2}> \frac{1+1}{2}= 1
>$$
>and we can use the previous version of the ratio test to deduce divergence.
