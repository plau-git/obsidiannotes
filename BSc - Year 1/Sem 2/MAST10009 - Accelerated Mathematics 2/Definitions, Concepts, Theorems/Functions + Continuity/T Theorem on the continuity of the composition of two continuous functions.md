>[!theorem] Continuity of the composition of two continuous functions
>If ${}g(x){}$ is continuous at ${}x=a{}$ and ${}f(x){}$ is continuous at ${}x=g(a){}$, then the composite function ${}f \circ g(x){}$ is continuous at ${}x=a{}$

^an-mafnb3wo


>[!proof]
>By continuity of ${}f{}$, given any ${}\epsilon>0{}$ there exists ${}\eta>0{}$ such that if ${}|g(x)-g(a)| < \eta{}$, then ${}|f(g(x))-f(g(a))| < \epsilon{}$. By continuity of ${}g{}$, given any ${}\eta>0{}$ there exists ${}\delta>0{}$ such that if ${}|x-a| < \delta{}$ then ${}|g(x)-g(a)| < \eta{}$.
>Thus, if ${}|x-a|<\delta{}$, then ${}|g(x)-g(a)|<\eta{}$ which implies ${}|f(g(x))-f(g(a))| < \epsilon{}$
