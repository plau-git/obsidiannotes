>[!definition] Bounded sequence
>The sequence ${}\{u_{n}\}{}$ is **bounded** if there exists ${}P,Q{}$ such that 
>$$
>P<u_{n}<Q \quad \forall n
>$$

>[!def] Bounded above
>A set ${}S \subset  \mathbb{R}{}$ is said to be **bounded above** if there exists ${}x \in \mathbb{R}{}$ such that, for every ${}y \in S{}$, ${}x \ge y{}$. We call ${}x{}$ an **upper bound** of ${}S{}$

>[!def] Supremum
>We call ${}x{}$ the **least upper bound/supremum** of ${}S{}$ if it is both an upper bound for ${}S{}$ and that any other upper bound for ${}S{}$ is necessarily greater than ${}x{}$. We write ${}x = \sup (S){}$

>[!def] Bounded below
>A set ${}S \subset  \mathbb{R}{}$ is said to be **bounded below** if there exists ${}x \in \mathbb{R}{}$ such that, for every ${}y \in S{}$, ${}x \le y{}$. We call ${}x{}$ a **lower bound** of ${}S{}$

>[!def] Infimum
>We call ${}x{}$ the **greatest lower bound/infimum** of ${}S{}$ if it is both a lower bound for ${}S{}$ and that any other lower bound for ${}S{}$ is necessarily smaller than ${}x{}$. We write ${}x = \inf (S){}$

>[!theorem] Supremum of an augmented set
>If ${}S,T \subset \mathbb{R}{}$ are non-empty and bounded above, then ${}S \cup T{}$ is bounded above and
>
>$$
>\sup (S \cup T) \ge \sup (S) \qquad \text{and by symmetry,} \qquad \sup (S \cup T) \ge \sup (T)
>$$

^an-2djss0lg


>[!proof]
>By [[T Completeness#^an-4ckoqkqr]],  ${}\sup(S){}$ and ${}\sup (T){}$ exist. Let ${}M=\max(\sup(S),\sup(T)){}$. Then for any ${}x \in S \cup T{}$,
>- If ${}x \in S{}$, then  ${}x \le \sup(S)\le M{}$
>- If ${}x \in T{}$, then ${}x \le \sup(T) \le M{}$
>
>Thus, ${}M{}$ is an upper bound for ${}S \cup T{}$. We similarly claim that ${}\sup(S \cup T){}$ exists. Hence, ${}x \le \sup(S \cup T){}$ for all ${}x \in S \cup T{}$. But since ${}S \subseteq S \cup T{}$, we also get that ${}s \le \sup(S \cup T){}$ for all ${}s \in S{}$. This means ${}\sup(S \cup T){}$ is an upper bound for ${}S{}$. Therefore, ${}\sup(S\cup T) \ge \sup(S){}$. The symmetry argument is identical.

>[!theorem] Infimum of an augmented set
>If ${}S,T \subset \mathbb{R}{}$ are non-empty and bounded below, then ${}S \cup T{}$ is bounded below and
>$$
>\inf (S \cup T) \le \inf (S) \qquad \text{and by symmetry,} \qquad \inf (S \cup T) \le \inf (T)
>$$

^an-rxwkxx5m


>[!proof]
>By [[T Completeness#^an-r6fej2ck]], ${}\inf(S){}$ and ${}\inf(T){}$ exist. Let ${}m = \min(\inf(S),\inf(T)){}$. Then for any ${}x \in S \cup T{}$,
>- If ${}x \in S{}$, then  ${}x \ge \inf(S)\ge m{}$
>- If ${}x \in T{}$, then ${}x \ge \inf(T) \ge m{}$
>
>Thus, ${}m{}$ is a lower bound for ${}S \cup T{}$. We similarly claim that ${}\inf(S \cup T){}$ exists. Hence, ${}x \ge \inf(S \cup T){}$ for all ${}x \in S \cup T{}$. But since ${}S \subseteq S \cup T{}$, we also get that ${}s \ge \inf(S \cup T){}$ for all ${}s \in S{}$. This means that ${}\inf(S \cup T){}$ is a lower bound for ${}S{}$. Therefore, ${}\inf (S \cup T) \le \inf(S){}$. The symmetry argument is identical.

>[!theorem] Subadditivity of the supremum
>If ${}f,g{}$ are functions that are bounded above, then for any interval ${}[a,b]{}$ we have
>
>$$
> \sup\{f(x)+g(x):a\le x\le b\} \le \sup\{f(x):a\le x\le b\} + \sup\{g(x):a\le x\le b\}
>$$

^an-pb61rx5i


>[!proof]
>By [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Sequences/T Completeness#^an-4ckoqkqr]] there exists suprema for ${}f{}$ and ${}g{}$ so that ${}M_{f}=\sup\{f(x):a\le x\le b\}{}$ and ${}M_{g} = \sup\{g(x):a\le x\le b\}{}$. By definition, ${}f(x) \le M_{f}{}$ and ${}g(x) \le M_{g}{}$ for all ${}x \in [a,b]{}$. Thus,
>
>$$
> f(x)+g(x) \le M_{f}+M_{g} \implies \sup\{f(x)+g(x):a\le x\le b\} \le M_{f}+M_{g}
>$$

>[!theorem] Superadditivity of the infimum
>If ${}f,g{}$ are functions that are bounded below, then for any interval ${}[a,b]{}$ we have
>
>$$
> \inf\{f(x)+g(x):a\le x\le b\} \ge \inf\{f(x):a\le x\le b\} + \inf\{g(x):a\le x\le b\}
>$$

>[!proof]
>Symmetric to subadditivity of the supremum

>[!definition] Superior limit
>For a sequence ${}\{u_{n}\}{}$, the **superior limit/upper limit/lim sup** is defined by
>
>$$
>\underset{n \to \infty}{\lim \sup}(u_{n}) = \lim_{ n \to \infty } (\sup\{u_{m}: m \ge n\})
>$$

>[!definition] Inferior limit
>For a sequence ${}\{u_{n}\}{}$, the **inferior limit/lower limit/lim inf** is defined by
>
>$$
>\underset{n \to \infty}{\lim \inf}(u_{n}) = \lim_{ n \to \infty } (\inf\{u_{m}: m \ge n\})
>$$

>[!theorem] Existence of lim sup and lim inf
>If ${}\{u_{n}\}{}$ is bounded, then the superior and inferior limits exist

^an-15kfio70


>[!proof]
> From [[#^an-2djss0lg]] and [[#^an-rxwkxx5m]],
> 
> $$
> \sup\{u_{m+1},u_{m+2}, \dots\} \le \sup\{u_{m},u_{m+1},u_{m+2}, \dots\} \\
> \inf\{u_{m+1},u_{m+2}, \dots\} \ge \inf\{u_{m},u_{m+1},u_{m+2}, \dots\}
> $$
> Which we write, more briefly, as
> 
> $$
> \sup\{u_{m}:m \ge n+1\} \le \sup\{u_{m}:m \ge n\} \\
> \inf\{u_{m}:m \ge n+1\} \ge \inf\{u_{m}:m \ge n\}
> $$
> Define sequences ${}a_{n} = \sup\{u_{m}:m \ge n\}{}$ and ${}b_{n}=\inf\{u_{m}:m \ge n\}{}$
>
>${}a_{n}{}$ is monotonically decreasing. Inductively,
> 
> $$
> \sup\{u_{m}:m \ge n\} \ge \inf\{u_{m}:m \ge n\} \ge \inf\{u_{m}:m \ge n - 1\} \ge \dots \ge \inf\{u_{m}:m \ge 1\}
> $$
> so ${}a_{n}{}$ is also bounded below. Thus, by [[T Monotonic Sequence#^an-n9eu5aw0]] ${}a_{n}{}$ converges which means the superior limit exists.
> 
> ${}b_{n}{}$ is monotonically increasing. Inductively,
> $$
> \inf\{u_{m}:m \ge n\} \le \sup\{u_{m}:m \ge n\} \le \sup\{u_{m}:m \ge n - 1\} \le \dots \le \sup\{u_{m}:m \ge 1\}
> $$
> so ${}b_{n}{}$ is also bounded above. Thus, by [[T Monotonic Sequence#^an-n9eu5aw0]] ${}b_{n}{}$ converges which means the inferior limit exists.


>[!theorem] Foundational characterisation of the behaviour of lim sup and lim inf for bounded sequences.
>For a bounded sequence ${}u_{n}{}$, the superior and inferior limits both exist and either we have
>
>$$
>\underset{n \to \infty}{\lim \inf} (u_{n}) = \underset{n \to \infty}{\lim \sup}(u_{n}) = \lim_{ n \to \infty } (u_{n})
>$$
>In the convergent case. Or,
>
>$$
>\underset{n \to \infty}{\lim \inf} (u_{n}) < \underset{n \to \infty}{\lim \sup}(u_{n})
>$$
>In the divergent case (by bounded oscillation).

>[!proof]
>We know from [[#^an-15kfio70]] that the superior and inferior limits exist. We focus on the two cases:
>
>Case: ${}\lim \inf _{n \to \infty} (u_{n}) = \lim \sup _{n \to \infty} (u_{n}){}$
>
>Define ${}i_{n}, s_{n}{}$ be the tail infima and suprema, and let ${}L{}$ be the value such that ${}\lim_{ n \to \infty }(i_{n}) = L{}$ and ${}\lim_{ n \to \infty }(s_{n}) = L{}$. By construction of the tails, ${}i_{n}\le u_{n}\le s_{n}{}$ for all ${}n{}$. By [[T Sandwich#^an-xb0rib32]], ${}\lim_{ n \to \infty } (u_{n}) = L{}$.
>
>Case: ${}\lim \inf _{n \to \infty} (u_{n}) < \lim \sup _{n \to \infty} (u_{n}){}$
>
>Define ${}\alpha, \beta{}$ to be the limit inferior and limit superior respectively, with ${}\alpha < \beta{}$. Choose ${}\epsilon = \frac{\beta - \alpha}{3} > 0{}$.
> Since ${}\lim_{ n \to \infty }s_{n} = \beta{}$ there exists ${}N_{1}{}$ such that ${}s_{n} > \beta - \epsilon{}$ for all ${}n > N_{1}{}$. Since ${}s_{n} = \sup\{u_{k}:k\ge n\}{}$, then for every ${}n > N_{1}{}$ there exists at least one ${}k{}$ such that ${}u_{k} > \beta - \epsilon{}$. Therefore, there are infinitely many terms satisfying ${}u_{k}>\beta-\epsilon{}$.
>Similarly, since ${}\lim_{ n \to \infty }i_{n} = \alpha{}$ there exists ${}N_{2}{}$ such that ${}i_{n} < \alpha + \epsilon{}$ for all ${}n > N_{2}{}$. Since ${}i_{n} = \inf\{u_{k}:k\ge n\}{}$, then for every ${}n>N_{2}{}$ there exists at least one ${}k{}$ such that ${}u_{k}< \alpha +\epsilon{}$. Therefore, there are infinitely many terms satisfying ${}u_{k}< \alpha +\epsilon{}$.
>
>By our choice of ${}\epsilon{}$, we have ${}\alpha+\epsilon < u_{n} < \beta - \epsilon{}$. To be convergent, ${}u_{n}{}$ can't have infinitely terms beyond these bounds which means it must be divergent, and since it's bounded it does so by bounded oscillation between ${}\alpha{}$ and ${}\beta{}$.


