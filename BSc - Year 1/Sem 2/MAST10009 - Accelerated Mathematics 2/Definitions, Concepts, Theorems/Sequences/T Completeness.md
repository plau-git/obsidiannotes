>[!theorem] Completeness Theorem
>If ${}S \subset \mathbb{R}{}$ is non-empty and bounded above, then it has a supremum ${}x \in \mathbb{R}{}$

^an-4ckoqkqr


>[!proof] Note: The proof uses ideas from Dedekind cuts, which weren't covered in MAST10009
>Recall that ${}\alpha \subset \mathbb{Q}{}$ is a **real number (Dedekind cut)** if:
>- ${}\alpha \ne \varnothing{}$ and ${}\alpha \ne \mathbb{Q}{}$ (non-trivial)
>- ${}q \in \alpha{}$ and ${}p \in \mathbb{Q}{}$ with ${}p<q \implies p \in \alpha{}$ (downward-closed)
>- ${}q \in \alpha \implies \exists  \in \alpha{}$ such that ${}q<r{}$ (no greatest element)
>For two cuts ${}\alpha,\beta \in \mathbb{R}{}$ we define ${}\alpha \le \beta{}$ if and only if ${}\alpha \subseteq \beta{}$
>
>
>We will reformulate the theorem statement as:
>"Let ${}S \subset \mathbb{R}{}$ be a non-empty set of Dedekind cuts that are bounded above. Then there exists a cut ${}\gamma \in \mathbb{R}{}$ such that ${}\gamma = \sup(S){}$"
>
>Proceed by defining
>
>$$
>\gamma = \bigcup_{\alpha \in S} \alpha
>$$
>We need to show that ${}\gamma{}$ is indeed a Dedekind cut.
>- Since ${}S{}$ is non-empty, there exists at least one cut ${}\alpha_{0} \in S{}$. Since ${}\alpha_{0} \ne \varnothing{}$ and ${}\alpha_{0} \subseteq \gamma{}$, we have ${}\gamma \ne \varnothing{}$. Furthermore, since ${}S{}$ is bounded above there exists a cut ${}\beta \in  \mathbb{R}{}$ such that ${}\alpha \le \beta{}$ for all ${}\alpha \in S{}$. Therefore, ${}\gamma = \bigcup _{{\alpha \in S}}\alpha \subseteq \beta{}$. Since ${}\beta \neq \mathbb{Q}{}$, there is some ${}q \in \mathbb{Q}{}$ such that ${}q \not\in \beta{}$, which implies that ${}q \not\in \gamma{}$. Hence, ${}\gamma \ne \mathbb{Q}{}$.
>- Suppose that ${}q \in \gamma{}$ and ${}p \in \mathbb{Q}{}$ with ${}p<q{}$. By definition of union,  ${}q \in \alpha{}$ for some ${}\alpha \in S{}$. Because ${}\alpha{}$ is a Dedekind cut, ${}p \in \alpha{}$. Since ${}\alpha \subseteq \gamma{}$, it follows that ${}p \in \gamma{}$.
>- Suppose ${}q \in \gamma{}$. Then ${}q \in \alpha{}$ for some ${}\alpha \in S{}$. Because ${}\alpha{}$ has no greatest element, there exists ${}r \in \alpha{}$ such that ${}q < r{}$. Since ${}\alpha \subseteq \gamma{}$, we have ${}r \in \gamma{}$.
>
>Thus, ${}\gamma{}$ is a valid Dedekind cut which means ${}\gamma \in \mathbb{R}{}$.
>We now must show that ${}\gamma{}$ is a least upper bound of ${}S{}$.
>
>For every ${}\alpha \in S{}$, by definition of union, ${}\alpha \subseteq \gamma{}$. Under ordering of Dedekind cuts, this means that ${}\alpha \le \gamma \quad\forall \alpha \in S{}$. To show that this is a least upper bound, we suppose that ${}\beta \in R{}$ is an arbitrary upper bound of ${}S{}$ so that ${}\alpha \le \beta{}$. Hence,
>$$
>\gamma = \bigcup _{\alpha \in S} \alpha \subseteq \beta
>$$
>Which means ${}\gamma \le \beta{}$.
>Therefore, ${}\gamma = \sup(S){}$

>[!corollary] Completeness Theorem
> If ${}S \subset \mathbb{R}{}$ is non-empty and bounded below, then it has an infimum ${}x \in \mathbb{R}{}$

^an-r6fej2ck


>[!proof]
>Define ${}-S=\{-s: s \in S\}{}$. Since ${}S{}$ is non-empty, ${}\exists s_{0} \in S{}$ which means that ${}-s_{0} \in S$ which suggests that $S \ne \varnothing{}$. Furthermore, since ${}S{}$ is bounded below, $\exists m \in \mathbb{R}: m \le s \quad \forall s \in S \implies -s \le -m$. So ${}-m{}$ is an upper bound for ${}-S{}$. Thus, there exists ${}x = \sup(-S) \in \mathbb{R}{}$ which means ${}-x \le s \quad \forall s \in S{}$  so ${}-x{}$ is a lower bound for ${}S{}$. Furthermore, suppose ${}w{}$ is an arbitrary lower bound of ${}S{}$ so that ${}w \le s \quad \forall s \in S{}$. Then, ${}-s \le -w{}$ which means ${}-w{}$ is an upper bound for ${}S{}$. Since ${}x=\sup(-S){}$, we find that ${}x \le -w \implies w \le -x{}$. So ${}-x{}$ is the greatest lower bound of ${}S{}$, which means ${}-x=\inf(S){}$ exists.
