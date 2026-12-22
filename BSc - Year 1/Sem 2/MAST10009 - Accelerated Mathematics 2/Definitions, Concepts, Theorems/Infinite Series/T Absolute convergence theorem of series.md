>[!theorem] Absolute convergence theorem of series
>Absolutely convergent series are convergent

^an-4v44lmy3


>[!proof]
>Let ${}\sum_{n=1}^{\infty}u_{n}{}$ be absolutely convergent. Define 
>$$
>a_{n} = \begin{cases}
>u_{n},\quad  &  u_{n}>0 \\
>0,  & \text{else}
>\end{cases}, \qquad b_{n} = \begin{cases}
>|u_{n}|,\quad  &  u_{n}<0 \\
>0,  & \text{else}
>\end{cases}
>$$
>so that ${}0 \le a_{n} \le |u_{n}|{}$ and ${}0\le b_{n} \le |u_{n}|{}$ and ${}u_{n}=a_{n}-b_{n}{}$. Hence, 
>$$
>\sum_{n=1}^{N} a_{n} \le \sum_{n=1}^{N} |u_{n}| \le \sum_{n=1}^{\infty} |u_{n}|
>$$
>and 
>$$
>\sum_{n=1}^{N} b_{n}\le \sum_{n=1}^{N} |u_{n}| \le \sum_{n=1}^{\infty} |u_{n}|
>$$
>and using [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Infinite Series/T Comparison test for series#^an-cofq6as2]] shows that the series of both ${}a_{n}{}$ and ${}b_{n}{}$ converge. Using [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Infinite Series/T Algebra of Series#^an-oo6o967o]], 
>$$
>\sum_{n=1}^{\infty} a_{n} - \sum_{n=1}^{\infty} b_{n} = \sum_{n=1}^{\infty} (a_{n}-b_{n}) = \sum_{n=1}^{\infty} u_{n}
>$$
>which is convergent
