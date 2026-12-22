>[!theorem] Comparison test for improper integrals
>For ${}f{}$ and ${}g{}$ Riemann integrable on all finite sub-intervals of ${}[a,\infty){}$ with ${}0 \le f(x) \le g(x){}$ for ${}x \ge b{}$,
>if ${}\int_{a}^\infty g(x)dx{}$ exists, then so does ${}\int_{a}^\infty  f(x)dx{}$ and 
>$$
> 0 \le \int_{\max(a,b)}^\infty f(x)dx \le \int_{\max(a,b)}^\infty g(x)dx
>$$
>Otherwise, if ${}\int_{a}^\infty f(x)dx{}$ does not exist, then neither will ${}\int_{a}^\infty g(x)dx{}$

>[!proof]
>This is immediate from 
>$$
> 0 \le \int_{\max(a,b)}^L f(x)dx \le \int_{\max (a,b)}^L g(x)dx \le \int_{\max(a,b)}^\infty g(x)dx
>$$
