>[!theorem] Local convergence of Newton's Method
>If ${}F{}$ is twice-differentiable on an open interval ${}I{}$ containing ${}a{}$, ${}F''{}$ is bounded on ${}I{}$ and ${}F(a)=0{}$ and ${}F'(a)\ne 0{}$, then there is a ${}\delta>0{}$ so that for any ${}x_{0} \in [a-\delta,a+\delta]{}$ the sequence ${}\{x_{n}\}{}$ defined by ${}x_{n+1} = x_{n} - \frac{F(x_{n})}{F'(x_{n})}{}$ is well-defined, stays in ${}[a-\delta,a+\delta]{}$ and converges to ${}a{}$ as ${}n\to \infty{}$

>[!proof]
>Write ${}f(x) = x - \frac{F(x)}{F'(x)}{}$ so that ${}x_{n+1} = f(x_{n}){}$ is a fixed-point iteration sequence.
>Since ${}F''{}$ exists on ${}I{}$ containing ${}a{}$, then ${}F'{}$ is differentiable and thus continuous on ${}I{}$. Since ${}F'(a) \ne 0{}$, by continuity there is a smaller open subinterval ${}J \subseteq I{}$ containing ${}a{}$ with ${}F' \ne 0{}$. Thus, ${}f{}$ is well-defined and differentiable on ${}J{}$.
>Clearly, ${}f(a) = a - \frac{F(a)}{F'(a)} = a{}$ so ${}a{}$ is a fixed point of ${}f{}$.
>Using [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Differentiation/T Rules for derivatives of various functions#^an-g7z40xpv]], differentiate ${}f{}$ on ${}J:{}$
>
>$$
>f'(x) = 1- \frac{[F'(x)]^2-F'(x)F''(x)}{[F'(x)]^2} = \frac{F(x)F''(x)}{[F'(x)]^2}
>$$
>Thus, we find that ${}f'(a)=0{}$, meaning ${}|f'(a)| \le K < 1{}$.
>By boundedness of ${}F''{}$ on ${}I{}$, there is an ${}M{}$ so that ${}|F''(x)| < M{}$ for all ${}x \in I{}$. 
>From continuity of ${}F'{}$ at ${}a{}$ and ${}|F'(a)|>0{}$, ${}J{}$ can be small enough so that ${}|F'(x)| \geq \frac{1}{2}|F'(a)| > 0{}$ for all ${}x \in J{}$.
>From continuity of ${}F{}$ at ${}a{}$ and ${}F(a)=0{}$, we have ${}F(x) \to 0{}$ as ${}x\to a{}$ so choose ${}\delta>0{}$ small enough so that ${}[a-\delta,a+\delta] \subseteq J{}$ and for ${}|x - a| \le \delta{}$ we have ${}|F(x)| < \frac{|F'(a)|^2}{8M}{}$. Combining these bounds:
>
>$$
>|f'(x)|= \frac{|F(x)||F''(x)|}{|F'(x)|^2} < \frac{\frac{|F'(a)|^2}{8M} M}{\left( \frac{1}{2}|F'(a)| \right)^2} = \frac{1}{2}
>$$
>Thus, ${}|f'(x)| < \frac{1}{2}<1{}$. By [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Differentiation/T Fixed-point iteration Theorem#^an-olgo1zun]], for any ${}x_{0} \in [a-\delta,a+\delta]{}$ the Newton sequence will converge to ${}a{}$
