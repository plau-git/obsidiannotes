>[!theorem] Alternating series test
>If ${}b_{n}\ge 0{}$ and ${}b_{n}{}$ decays monotonically to zero as ${}n\to \infty{}$, then the alternating series ${}\sum_{n=0}^{\infty}(-1)^nb_{n}{}$ converges. If all the terms beyond the first ${}N{}$ terms are discarded, the magnitude of the error incurred is less than the magnitude of the first neglected term

>[!proof]
>Let ${}S_{n}{}$ denote the ${}n{}$th partial sum. Notice that 
>$$
>S_{2(n+1)}-S_{2n}=b_{2n+2}-b_{2n+1}\ge 0
>$$
>which is a decreasing sequence and either diverges to ${}-\infty{}$ or converges. Also, we have 
>$$
>S_{2(n+1)+1}-S_{2n+1} = -b_{2n+3}+b_{2n+2}\ge 0
>$$
>which is an increasing sequence and either diverges to ${}\infty{}$ or converges. But, 
>$$
>S_{2n+1}-S_{2n}= -b_{2n+1}\to 0
>$$
>so that if the partial sums of even order diverge to ${}-\infty{}$, then so must the partial sums of odd order, which is a contradiction. Hence, the partial sums of even order converge. The preceding equation then implies that the partial sums of odd order also converge to the same limit.
>It remains to estimate the error incurred on truncation. Since the partial sums of odd and even order lie on opposite sides of the limit ${}S{}$, we have 
>$$
>|S_{n}-S|\le |S_{n}-S_{n+1}|=b_{n+1}
>$$
