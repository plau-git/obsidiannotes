>[!theorem] Continuity of constant functions
>A constant function ${}f(x)=c{}$ is continuous on ${}\mathbb{R}{}$

>[!proof]
>Given any ${}\epsilon>0{}$, choose any ${}\delta>0{}$. Then if ${}|x-a|<\delta{}$,
>
>$$
>|f(x)-f(a)|=|c-c|=0<\epsilon
>$$

>[!theorem] Continuity of the identity function
>The function ${}f(x)=x{}$ is continuous on ${}\mathbb{R}{}$

^an-1jbzojw3


>[!proof]
>Given any ${}\epsilon>0{}$, choose ${}\delta=\epsilon{}$. Then if ${}|x-a|<\delta{}$,
>
>$$
>|f(x)-f(a)|=|x-a|<\delta=\epsilon
>$$

>[!theorem] Continuity of a sum of functions
>If ${}f(x){}$ and ${}g(x){}$ are continuous at ${}x=a{}$, then ${}f(x)+g(x){}$ is continuous at ${}x=a{}$

^an-9ciz23y2


>[!proof]
>By continuity of ${}f{}$ and ${}g{}$,
>
>$$
>\forall\epsilon>0,\exists\delta_{1}>0:|x-a|<\delta \implies |f(x)-f(a)|< \frac{\epsilon}{2}
>$$
>
>$$
>\forall\epsilon>0,\exists\delta_{2}>0:|x-a|<\delta \implies |g(x)-g(a)|< \frac{\epsilon}{2}
>$$
>Given any ${}\epsilon>0{}$ choose ${}\delta= \min(\delta_{1},\delta_{2}){}$. Then if ${}|x-a|<\delta{}$, by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Misc. and Foundations/D Triangle Inequality#^an-g7yjhuxf]]
>
>$$
>\begin{aligned}
>|(f(x)+g(x))-(f(a)+g(a))| & =|(f(x)-f(a))+(g(x)-g(a))| \\
> & \le |f(x)-f(a)|+|g(x)+g(a)| \\
> & < \frac{\epsilon}{2} + \frac{\epsilon}{2} = \epsilon 
>\end{aligned}
>$$

>[!theorem] Continuity of a constant times a function
>If ${}f(x){}$ is continuous at ${}x=a{}$ and ${}\alpha{}$ is a constant, then ${}\alpha f(x){}$ is continuous at ${}x=a{}$

^an-diubquwl


>[!proof]
>By continuity of ${}f{}$,
>
>$$
>\forall\epsilon>0,\exists \delta>0: |x-a|<\delta\implies |f(x)-f(a)|<\epsilon
>$$
>Given any ${}\epsilon>0{}$, choose ${}\delta= \frac{\epsilon}{|\alpha|}{}$. Then if ${}|x-a|<\delta{}$,
>
>$$
>|\alpha f(x)-\alpha f(a)|= |\alpha||f(x)-f(a)| < |\alpha|\times \frac{\epsilon}{|\alpha|} = \epsilon
>$$

>[!theorem] Continuity of a product of functions
>If ${}f(x){}$ and ${}g(x){}$ are continuous at ${}x=a{}$, then ${}f(x)g(x){}$ is continuous at ${}x=a{}$

^an-7a24lsmx


>[!proof]
>By continuity of ${}f{}$ and ${}g{}$,
>$$
>\forall\epsilon>0,\exists\delta_{1}>0:|x-a|<\delta \implies |f(x)-f(a)|< \frac{\epsilon}{2(|g(a)|+1)}
>$$
>
>$$
>\forall\epsilon>0,\exists\delta_{2}>0:|x-a|<\delta \implies |g(x)-g(a)|< \frac{\epsilon}{2(|f(a)|+1)}
>$$
>Given any ${}\epsilon>0{}$, choose ${}\delta=\min(\delta_{1},\delta_{2}){}$. Then if ${}|x-a|<\delta{}$, by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Misc. and Foundations/D Triangle Inequality#^an-g7yjhuxf]]
>
>$$
>\begin{aligned}
>|f(x)g(x)-f(a)g(a)| & =|f(x)(g(x)-g(a))+g(a)(f(x)-f(a))| \\
> & \le |f(x)||g(x)-g(a)| + |g(a)||f(x)-f(a)| \\
> & < (|f(a)|+1) \frac{\epsilon}{2(|f(a)|+1)} + (|g(a)|+1) \frac{\epsilon}{2(|g(a)|+1)} \\
> & < \frac{\epsilon}{2} + \frac{\epsilon}{2} = \epsilon
>\end{aligned}
>$$

>[!corollary] Corollary: Continuity of Polynomials
>Polynomials are continuous on ${}\mathbb{R}{}$

^an-nuj30voe


>[!proof]
>Let ${}f(x){}$ be a polynomial:
>$$
>f(x) = \sum_{k=0}^n a_{k}x^k
>$$
>By [[#^an-1jbzojw3]], [[#^an-7a24lsmx]], [[#^an-diubquwl]] and [[#^an-9ciz23y2]], ${}f{}$ is continuous over ${}\mathbb{R}{}$: each term is ${}x \times x \times x\dots{}$ ${}n{}$ times, each multiplied by a coefficient, so each term is continuous, and a sum of all these terms is a continuous function

>[!theorem] Sign-preserving property of continuous function
>If ${}f(x){}$ is continuous at ${}x=a{}$ and ${}f(a)\ne 0{}$, then there is an interval ${}a-\delta<x<a+\delta{}$ in which ${}f(x)\ne 0{}$ and has the same sign as ${}f(a){}$

^an-r9rfc713


>[!proof]
>By continuity of ${}f{}$,
>
>$$
>\forall \epsilon>0,\exists \delta>0:|x-a|<\delta\implies |f(x)-f(a)|<\epsilon
>$$
>In the case that ${}f(a)>0{}$, choose ${}\epsilon= \frac{f(a)}{2}{}$ so that for ${}|x-a|<\delta{}$
>
>$$
>\begin{aligned}
>|f(x)-f(a)|< \frac{f(a)}{2} &\implies -\frac{f(a)}{2}<f(x)-f(a)< \frac{f(a)}{2} \\
> & \implies \frac{f(a)}{2}<f(x)< \frac{3f(a)}{2} 
>\end{aligned}
>$$
>which means ${}f(x) >0{}$ for ${}a-\delta<x<a+\delta{}$
>In the case that ${}f(a)<0{}$, choose ${}\epsilon = -\frac{f(a)}{2}{}$. The rest of the proof is symmetric.

>[!theorem] Continuity of the reciprocal of a function
>If ${}f(x){}$ is continuous at ${}x=a{}$ and ${}f(a) \ne 0{}$, then ${}\frac{1}{f(x)}{}$ is continuous at ${}x=a{}$

>[!proof]
>By continuity of ${}f{}$,
>
>$$
>\forall \epsilon>0,\exists \delta_{1},\delta_{2}>0:|x-a|<\delta_{1}\implies |f(x)-f(a)|< \frac{|f(a)|}{2}
>$$
>and also
>$$
>|x-a|<\delta_{2} \implies |f(x)-f(a)| < \frac{\epsilon |f(a)|^2}{2}
>$$
>Note that, by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Misc. and Foundations/D Triangle Inequality#^an-jex1bf7b]], for the first inequality we have
>
>$$
>|f(a)|-|f(x)| \le |f(x)-f(a)| < \frac{|f(a)|}{2} \implies f(x)> \frac{|f(a)|}{2}
>$$
>Given any ${}\epsilon>0{}$, choose ${}\delta= \min(\delta_{1},\delta_{2}){}$, then if ${}|x-a|<\delta{}$,
>
>$$
>\begin{aligned}
>| \frac{1}{f(x)}-\frac{1}{f(a)}| & = \frac{1}{|f(x)||f(a)|}|f(x)-f(a)| \\
> & < \frac{2}{|f(a)|} \frac{1}{|f(a)|} \frac{\epsilon |f(a)|^2}{2} = \epsilon
>\end{aligned}
>$$

>[!theorem] Continuity of a ratio of functions
>If ${}f(x){}$ and ${}g(x){}$ are continuous at ${}x=a{}$ and ${}g(a)\ne 0{}$, then ${}\frac{f(x)}{g(x)}{}$ is continuous at ${}x=a{}$

^an-fzeq3eh3


>[!proof]
> Expanding, using [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Misc. and Foundations/D Triangle Inequality#^an-g7yjhuxf]]
> 
> $$
>\begin{aligned}
> | \frac{f(x)}{g(x)}-\frac{f(a)}{g(a)}| & = \left|\frac{f(x)g(a)-f(a)g(x)}{g(x)g(a)}\right| \\
> & = \left| \frac{g(a)(f(x)-f(a)) + f(a)(g(a)-g(x))}{g(x)g(a)} \right| \\
> & \le \frac{|g(a)||f(x)-f(a)| + |f(a)||(g(x)-g(a))|}{|g(x)||g(a)|}
>\end{aligned}
> $$
> We now bound ${}g(x){}$ away from 0. By continuity of ${}g{}$,
> $$
> |x-a| < \delta_{1} \implies |g(x)-g(a)| < \frac{|g(a)|}{2}
> $$
> By [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Misc. and Foundations/D Triangle Inequality#^an-jex1bf7b]], deduce that ${}|g(x)| > \frac{|g(a)|}{2}{}$.
> By continuity of ${}f{}$,
> 
> $$
> |x-a|<\delta_{2} \implies |f(x)-f(a)| < \frac{\epsilon |g(a)|}{4}
> $$
> By continuity of ${}g{}$,
> $$
> |x-a| < \delta_{3} \implies |g(x)-g(a)| < \frac{\epsilon|g(a)|^2}{4(|f(a)|+1)}
> $$
> Hence, given any ${}\epsilon>0{}$ choose ${}\delta = \min(\delta_{1},\delta_{2},\delta_{3}){}$. Then if ${}|x-a|<\delta{}$,
> 
> $$
> \begin{aligned}
> | \frac{f(x)}{g(x)}-\frac{f(a)}{g(a)}| & \le \frac{|g(a)||f(x)-f(a)| + |f(a)||(g(x)-g(a))|}{|g(x)||g(a)|} \\
> & < \frac{2}{|g(a)|^2}\left( |g(a)| \frac{\epsilon |g(a)|}{4} + |f(a)| \frac{\epsilon |g(a)|^2}{4(|f(a)|+1)}  \right) \\
> & < \frac{2}{|g(a)|^2} \left( \frac{\epsilon |g(a)^2|}{2} \right) = \epsilon
> \end{aligned}
> $$

>[!corollary] Corollary: continuity of rational functions
>Rational functions are continuous everywhere where the denominator is non-zero

>[!proof]
>Immediate from [[#^an-nuj30voe]] and [[#^an-fzeq3eh3]]

>[!theorem] Continuity of roots
>${}f_{n}(x)=x^{\frac{1}{n}}{}$ is continuous on ${}[0,\infty){}$ if ${}n{}$ is even and ${}\mathbb{R}{}$ if ${}n{}$ is odd

>[!proof] Proceed by cases.
> Let ${}x \in[0,\infty){}$ and suppose ${}n{}$ is even.
> If ${}c=0{}$, then taking ${}\delta= \epsilon^n{}$ we get
> 
> $$
> 0 \le x < \delta \implies 0 \le f_{n}(x) < \epsilon
> $$
> If ${}c>0{}$, use the identity ${}a^n-b^n=(a-b)(a^{n-1}+a^{n-2}b+\dots+b^{n-1}){}$:
> 
> $$
> |x-c|=|x^{1/n}-c^{1/n}| \sum_{j=0}^{n-1} x^{\frac{n-1-j}{n}}c^{\frac{j}{n}}
> $$
> Every term in the sum is non-negative and the ${}j=n-1{}$ term is ${}c^{\frac{n-1}{n}}>0{}$. Hence,
> 
> $$
> \sum_{j=0}^{n-1} x^{\frac{n-1-j}{n}}c^{\frac{j}{n}} \ge c^{\frac{n-1}{n}}
> $$
> Rearranging,
> 
> $$
> |x^{1/n}-c^{1/n}| = \frac{|x-c|}{\sum_{j=0}^{n-1} x^{\frac{n-1-j}{n}}c^{\frac{j}{n}}} \le \frac{|x-c|}{c^{\frac{n-1}{n}}}
> $$
> Given any ${}\epsilon>0{}$, choose ${}\delta = \epsilon c^{\frac{n-1}{n}}{}$. Then if ${}|x-c|<\delta{}$, we have
> 
> $$
> |x^{1/n}-c^{1/n}| \le \frac{|x-c|}{c^{\frac{n-1}{n}}} < \frac{\epsilon c^{\frac{n-1}{n}}}{c^{\frac{n-1}{n}}} = \epsilon 
> $$
> 
> In the case that ${}n{}$ is odd, we take ${}x \in \mathbb{R}{}$ and define ${}g_{n}(x){}$ by
> 
> $$
> g_{n}(x)= \begin{cases}
> x^{1/n} \qquad \quad \space x \ge 0 \\
> -(-x)^{1/n} \quad x < 0
> \end{cases}
> $$
> For ${}c,x>0{}$ we have ${}g_{n}(x)=x^{1/n}{}$ which is continuous by above analysis. 
> 
> For ${}c,x<0{}$ we will have ${}-x>0{}$ and so ${}(-x)^{1/n}{}$ is continuous by above analysis. Thus, ${}-(-x)^{1/n}{}$ is continuous.
> 
> For ${}c=0{}$, we again use above analysis to conclude continuity.
> Therefore, we have continuity in the odd case for ${}x \in \mathbb{R}{}$.


>[!theorem] Continuity of the exponential
>The function ${}f(x)=\exp(x){}$ is continuous on ${}\mathbb{R}{}$

>[!proof]
>Given any ${}\epsilon>0{}$, choose ${}\delta= \frac{1}{n}{}$. Then if ${}|x-c|<\delta{}$,
>
>$$
>\begin{aligned}
>|\exp (x)-\exp (c)| & = \exp (c) |\exp(x-c)-1| \\
> & =\exp(c)|\exp (h)-1| \quad (h=x-c) \\ 
>\end{aligned}
>$$
>We need to bound ${}|\exp(h)-1|{}$. Notice that, by [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Misc. and Foundations/D Bernoulli's Inequality#^an-369nms7g]], we have
>
>$$
>\left( 1+ \frac{3}{n} \right)^n \ge 4
>$$
>for ${}n\ge 1{}$. Since ${}\exp(1)=e<3<4{}$ we have ${}e<\left( 1+ \frac{3}{n} \right)^n{}$. Hence,
>
>$$
>\exp\left(  \frac{1}{n} \right) -1 < \frac{3}{n}
>$$
>Now fix ${}n \ge 4{}$ and choose ${}|h|< \frac{1}{n}{}$. Since ${}\exp{}$ is strictly increasing,
>
>$$
> \exp\left( -\frac{1}{n} \right) < \exp(h) < \exp\left(  \frac{1}{n} \right)
>$$
>But we also have ${}\exp(h)-1 < \exp\left(  \frac{1}{n} \right)-1< \frac{3}{n}{}$ and for the upper bound, and for the lower bound: ${}1- \exp\left( -\frac{1}{n} \right) = \frac{ \exp\left( \frac{1}{n} \right)-1}{\exp\left( \frac{1}{n} \right)}{}$ and since ${}\exp\left( \frac{1}{n} \right) > 1{}$ we find that
>
>$$
>1- \exp(h) < 1- \exp\left( -\frac{1}{n} \right) = \frac{ \exp\left( \frac{1}{n} \right)-1}{\exp\left( \frac{1}{n} \right)} < e^{1/n} - 1 < \frac{3}{n}
>$$
>and by combining inequalities, for ${}|h|< \frac{1}{n}{}$
>
>$$
>|\exp(h)-1| < \frac{3}{n}
>$$
>Pick ${}n \ge 4{}$ large enough so that ${}\frac{3\exp(c)}{n} < \epsilon{}$. Then if ${}|x-c|<\delta = \frac{1}{n}{}$,
>
>$$
>\begin{aligned}
>|\exp(x)-\exp (c)| & = \exp(c)|\exp (h)-1| \\
> & < \exp (c) \frac{3}{n} \\
> & < \exp (c) \frac{3}{\frac{3\exp(c)}{\epsilon}} = \epsilon
>\end{aligned}
>$$

>[!corollary] Continuity of the logarithm
>The function ${}f(x)=\log (x){}$ is continuous for ${}x>0{}$

>[!proof]
>${}\exp(x){}$ is continuous and strictly increasing on ${}\mathbb{R}{}$ with range ${}\exp(x) > 0{}$. From [[BSc - Year 1/Sem 2/MAST10009 - Accelerated Mathematics 2/Definitions, Concepts, Theorems/Functions + Continuity/T Continuous inverse theorem#^an-173bcggv]], we have ${}\log(x){}$ as the inverse function which is continuous for ${}x>0{}$

>[!theorem] Continuity of modulus
>The function ${}f(x)=|x|{}$ is continuous for ${}x \in \mathbb{R}{}$

^an-dreiautr


>[!proof]
>We have
>
>$$
>f(x) = \begin{cases}
>x, \quad \space \space x \ge 0 \\
>-x, \quad x < 0
>\end{cases}
>$$
>If ${}x\ge 0{}$, then ${}f(x)=x{}$ which is continuous by [[#^an-1jbzojw3]]. If ${}x < 0{}$, then ${}f(x)=-x{}$ which will also be continuous.

