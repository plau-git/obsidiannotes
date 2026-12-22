>[!def] Uniform Continuity
>The function ${}f(x){}$ is **uniformly continuous** on an interval ${}I{}$ if, given any ${}\epsilon0{}$, there is a ${}\delta>0{}$ such that ${}|f(x)-f(y)|<\epsilon{}$ for all ${}x,y \in I{}$ with ${}|x-y| < \delta{}$

>[!lemma] Uniform Continuity Theorem
>If ${}f{}$ is continuous on a finite closed interval, then it is uniformly continuous on that interval

>[!proof]
>Suppose ${}f{}$ is not uniformly continuous on ${}[a,b]{}$, for contradiction. Then there is an ${}\epsilon>0{}$ for which any ${}\delta >0{}$ we can find ${}x,y \in[a,b]{}$ such that ${}|x-y| < \delta{}$ and ${}|f(x)-f(y)| > \epsilon{}$. 
>Take ${} \delta = \frac{1}{n}{}$ so that there are points ${}x_{n},y_{n}{}$ satisfying ${}|x_{n}-y_{n}| < \frac{1}{n}{}$ and ${}|f(x_{n})-f(y_{n})| > \epsilon{}$. 
>Consider sequence ${}\{y_{n}\}{}$. This is bounded so by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Sequences/T Bolzano-Weierstrass#^an-khwljdml]] it has convergent subsequence ${}\{y_{\varphi(n)}\}{}$ to ${}c{}$. Hence, ${}a \le c \le b{}$. Now sequence ${}\{x_{n}-y_{n}\}{}$ converges to 0, so its subsequence does too. But, 
>$$
> x_{\varphi(n)} = x_{\varphi(n)} - y_{\varphi(n)} + y_{\varphi(n)}
>$$
>using [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Sequences/T Algebra of Limits and useful results#^an-8zbpyv6m]], we have ${}x_{\varphi(n)} \to 0 + c = c{}$. Using [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Functions + Continuity/T Theorem on continuous functions of sequences#^an-w7hdi44j]], 
>$$
> \lim_{ n \to \infty } f(x_{\varphi(n)}) - f(y_{\varphi(n)}) = f(c)-f(c)=0
>$$
>which contradicts the requirement that ${}|f(x_{\varphi(n)}) - f(y_{\varphi(n)})|>\epsilon{}$ for all ${}n{}$. Thus, the assumption that ${}f{}$ is not uniformly continuous is wrong.

