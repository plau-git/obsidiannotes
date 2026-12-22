>[!theorem] Continuous inverse theorem
>If ${}f{}$ is strictly monotonic and continuous, then it has an inverse function ${}f^{-1}{}$ exists and is continuous

^an-173bcggv


>[!proof]
>By [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Functions + Continuity/D Functions#^an-t3hckcaz]], ${}f^{-1}{}$ exists. It remains to show continuity.
>We prove the case where ${}f{}$ is strictly increasing as the case for decreasing is similar.
>Let ${}b=f(a){}$, ${}y_{1}=f(a-\epsilon){}$ and ${}y_{2}=f(a+\epsilon){}$. By [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Functions + Continuity/T Intermediate Value Theorem#^an-kdw4iu4w]] and continuity of ${}f{}$ on the interval ${}a-\epsilon\le x\le +\epsilon{}$ ${}f(x){}$ will attain all values between its maximum and minimum values. Since ${}f{}$ is strictly increasing, we also know that for all of these ${}x{}$ we have ${}y_{1}\le f(x) \le y_{2}{}$. Therefore, the inverse function ${}f ^{-1} (y){}$ exists for ${}y_{1} < y < y_{2}{}$ and takes values ${}a-\epsilon < x < a+\epsilon{}$
>Since ${}a=f ^{-1}(b){}$ and ${}x = f^{-1}(y){}$ we have
>
>$$
>f ^{-1}(b) - \epsilon < f^{-1}(y) < f^{-1}(b) + \epsilon
>$$
>when ${}y_{1} < y < y_{2}{}$
>Hence, choose ${}\delta = \min(b-y_{1},y_{2}-b){}$.
>Thus, when ${}|y-b| < \delta{}$ we will have ${}|f^{-1}(y)-f^{-1}(b)| < \epsilon{}$
