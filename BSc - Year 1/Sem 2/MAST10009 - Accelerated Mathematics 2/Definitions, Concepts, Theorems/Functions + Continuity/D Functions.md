>[!definition] Cartesian product
>The **cartesian product** of sets ${}A{}$ and ${}B{}$ is the set such that
>
>$$
>A \times B = \{(a,b):a \in A, b \in B\}
>$$

>[!definition] Function
>A **function/mapping** from a set ${}A{}$ to a set ${}B{}$ is a subset ${}S\subseteq A \times B{}$  such that
>(i) if ${}a \in A{}$, then there exists ${}b\in B{}$ such that ${}(a,b)\in S{}$
>(ii) if ${}(a,b_{1}) \in S{}$ and ${}(a,b_{2})\in S{}$, then ${}b_{1}=b_{2}{}$

>[!definition] Image of a function
>The **image** of an element ${}a{}$ of ${}A{}$ under the function ${}f:A \to B{}$ is the element ${}b{}$ of ${}B{}$ obtained under the mapping. We write ${}f(a)=b{}$

>[!definition] Constant multiple of a function
>For a constant ${}\alpha{}$, by ${}\alpha f{}$ we mean that the function takes the values ${}\alpha f(x){}$ so that ${}(\alpha f)(x)=\alpha f(x){}$.

>[!definition] Sum and difference of two functions
>The **sum** ${}f+g{}$ and **difference** ${}f-g{}$ of two functions ${}f{}$ and ${}g{}$ are the functions defined by ${}f(x)+g(x){}$ and ${}f(x)-g(x){}$.

>[!definition] Product and ratios of two functions
>The **product** ${}fg{}$ and **ratio** ${}\frac{f}{g}{}$ of two functions ${}f{}$ and ${}g{}$ are the functions defined by ${}f(x)g(x){}$ and ${}\frac{f(x)}{g(x)}{}$.

>[!def] Domain and Codomain of a function
>If ${}f:A\to B{}$, then ${}A{}$ is the **domain** of ${}f{}$ whereas ${}B{}$ is the **codomain** of ${}f{}$.

>[!def] Range of a function
>If ${}f:A\to B{}$, then the subset ${}S \subseteq B{}$ consisting of elements that are images of elements of ${}A{}$ is called the **range** of ${}f{}$. For brevity, we can write ${}f(A)=S{}$

>[!def] Composition of two functions
>For ${}f:A\to B{}$ and ${}g:B\to C{}$, we define the **composition** of ${}f{}$ and ${}g{}$ as the function ${}f \circ g{}$ defined by ${}f \circ g(x)=f(g(x)){}$ for all ${}x \in B{}$. This only makes sense when the range of ${}g{}$ is a subset of ${}A{}$.

>[!def] Surjective function
>If ${}f:A\to B{}$ and ${}f(A)=B{}$, the ${}f{}$ is a **surjection/surjective function**.

>[!def] Injective function
>Let ${}f:A\to B{}$. If ${}f{}$ is an **injection/injective function**, then for any ${}a_{1},a_{2} \in A{}$, if ${}f(a_{1})=f(a_{2}){}$, then ${}a_{1}=a_{2}{}$.

>[!def] Bijective function
>If ${}f{}$ is surjective and injective, then it is a **bijection/bijective function**.

>[!def] Inverse function
>If ${}f:A\to B{}$ is bijective, then there exists a function ${}f^{-1}:B\to A{}$ called the **inverse** of ${}f{}$ such that, for all ${}a \in A{}$ and ${}b \in B{}$,
>
>$$
>f^{-1}(f(a)) = a \qquad \text{and} \qquad f(f^{-1}(b))=b
>$$

>[!def] Monotonic increasing function
>A function ${}f{}$ is **monotonic increasing** on an interval when, if ${}x_{1}<x_{2}{}$, then ${}f(x_{1}) \le f(x_{2}){}$

>[!def] Strictly increasing function
>A function ${}f{}$ is **strictly increasing** on an interval when, if ${}x_{1}<x_{2}{}$, then ${}f(x_{1}) < f(x_{2}){}$

>[!def] Monotonic decreasing function
>A function ${}f{}$ is **monotonic decreasing** on an interval when, if ${}x_{1}<x_{2}{}$, then ${}f(x_{1}) \ge f(x_{2}){}$

>[!def] Strictly decreasing function
>A function ${}f{}$ is **strictly decreasing** on an interval when, if ${}x_{1}<x_{2}{}$, then ${}f(x_{1}) > f(x_{2}){}$

>[!theorem] Inverse of a strictly monotone function
>If a function is strictly monotonic, then it has an inverse

^an-t3hckcaz


>[!proof]
>Assume ${}f:A\to f(A){}$ is strictly increasing. 
>Suppose that, for ${}x_{1},x_{2}\in A{}$ we have ${}f(x_{1})=f(x_{2}){}$. Then if ${}x_{1}<x_{2}{}$ we have a contradiction since ${}f(x_{1})<f(x_{2}){}$ by being strictly increasing, and similarly for ${}x_{1}>x_{2}{}$ we have ${}f(x_{1})>f(x_{2}){}$. Thus, it must be the case that ${}x_{1}=x_{2}{}$ meaning that ${}f{}$ is an injection. By construction, ${}f{}$ is surjective meaning ${}f{}$ is a bijection and thus has an inverse.
>Now assume ${}f\to f(A){}$ is strictly decreasing.
>Suppose that, for ${}x_{1},x_{2}\in A{}$ we have ${}f(x_{1})=f(x_{2}){}$. By a symmetric argument to before we deduce that ${}x_{1}=x_{2}{}$ meaning ${}f{}$ is surjective. Thus, ${}f{}$ is a bijection and thus has an inverse.
