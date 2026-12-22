>[!theorem] Abel's Theorem on Power series
>If the power series ${}\sum_{n=0}^{\infty}a_{n}(x-x_{0})^n{}$ converges for ${}x=x_{1}{}$, it also converges for any ${}x{}$ satisfying ${}|x-x_{0}|< |x_{1}-x_{0}|{}$

^an-13dnfo50


>[!proof]
>Since the series ${}\sum_{n=0}^{\infty}a_{n}(x_{1}-x_{0})^n{}$ converges, we know that ${}a_{n}(x_{1}-x_{0})^n\to 0{}$ as ${}n\to \infty{}$ by contrapositive of [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Infinite Series/T No-Brainer test#^an-irx44vjh]]. Hence, there is a ${}K{}$ such that 
>$$
>|a_{n}(x_{1}-x_{0})^n| \le K
>$$
>for all ${}n{}$. Hence, we have 
>$$
>\begin{aligned}
>\sum_{n=0}^{\infty} |a_{n}(x-x_{0})^n| & = \sum_{n=0}^{\infty} |a_{n}(x_{1}-x_{0})|^n \left| \frac{x-x_{0}}{x_{1}-x_{0}}\right|^n \\
> & \le K \sum_{n=0}^{\infty} \left| \frac{x-x_{0}}{x_{1}-x_{0}}\right|^n
>\end{aligned}
>$$
>which, by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Infinite Series/T Geometric Series#^an-xmwemlu7]] will converge for ${}\left| \frac{x-x_{0}}{x_{1}-x_{0}}\right|^n<1{}$. By [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Infinite Series/T Comparison test for series#^an-cofq6as2]] we will have absolute convergence for ${}|x-x_{0}|<|x_{1}-x_{0}|{}$. By [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Infinite Series/T Absolute convergence theorem of series#^an-4v44lmy3]] the original series will also converge for the same condition

