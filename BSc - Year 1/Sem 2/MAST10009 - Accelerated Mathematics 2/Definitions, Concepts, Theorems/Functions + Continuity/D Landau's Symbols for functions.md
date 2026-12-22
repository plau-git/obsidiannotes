>[!remark] Remark:
>All of [[D Landau's Symbols]] for sequences are easily carried over for functions

>[!remark] Extending Landau's symbols to ${}x\to a{}$
>For the most part, it's analogous to the ${}x\to \infty{}$ versions, although we pay attention to some caveats.

>[!proposition]
>If ${}f(t) \sim g(t){}$, then ${}f(t)-g(t) = o(g(t)){}$

> [!proof]
> Suppose that ${}f(t) \sim g(t){}$. Then,
> 
> $$
> \frac{f(t)-g(t)}{g(t)}= \frac{f(t)}{g(t)} - 1
> $$
> We know that ${}\frac{f(t)}{g(t)}\to 1{}$, so by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Functions + Continuity/D Infinite Limits of real-valued functions#^an-pshtoj32]] 
> We deduce that
> 
> $$
> \frac{f(t)-g(t)}{g(t)} \to 0
> $$
> i.e. ${}f(t)-g(t) = o(g(t)){}$

>[!def] Sum of a function and little/big O of another function
>
>$$
>f(t) = g(t) + O(h(t)) \iff f(t)-g(t)=O(h(t))
>$$
>
>$$
>f(t) = g(t) + o(h(t)) \iff f(t)-g(t)=o(h(t))
>$$

