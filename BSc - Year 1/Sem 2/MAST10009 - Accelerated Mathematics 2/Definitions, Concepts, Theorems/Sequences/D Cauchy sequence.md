>[!definition] Cauchy sequence
>A sequence ${}\{u_{m}\}{}$ is a **Cauchy sequence** if, given any ${}\epsilon >0{}$ there exists ${}N{}$ such that if ${}n>N{}$ and ${}m>N{}$,
>
>$$
>|u_{m}-u_{n}| < \epsilon 
>$$

^an-znqwahi8


>[!theorem] Boundedness of Cauchy sequences
>Every Cauchy sequence is bounded

^an-3plie6bl


>[!proof]
>Suppose ${}\{a_{n}\}{}$ is Cauchy. Hence, there exists ${}N{}$ such that if ${}m,n \geq N{}$, then ${}|u_{m}-u_{n}|<1{}$. Fix ${}m=M{}$. Then for any ${}n\ge N{}$ we have ${}|u_{n}-u_{N}|<1{}$. By [[D Triangle Inequality#^an-g7yjhuxf]], for all ${}n\geq N{}$
>
>$$
>|a_{n}|=|(a_{n}-a_{N})+a_{N}|\le |a_{n}-a_{N}|+|a_{N}|< 1 + |a_{N}|
>$$
>Define ${}S=\{|a_{1}|,|a_{2}|,\dots,|a_{N-1}|\}{}$ and set ${}M=\max\{S \cup \{1+|a_{N}|\}\}{}$.
>For any ${}n<N{}$, by choice of ${}M{}$ we have ${}|a_{n}|\le M{}$.
>For any ${}n\ge N{}$, we have ${}|a_{n}|<1+|a_{N}|\le M{}$. Therefore, ${}\{a_{n}\}{}$ is bounded.
