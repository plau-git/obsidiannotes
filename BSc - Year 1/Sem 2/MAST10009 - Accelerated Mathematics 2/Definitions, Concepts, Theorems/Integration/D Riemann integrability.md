>[!def] Riemann integrability
>If ${}f{}$ is bounded over ${}[a,b]{}$ and the lower and upper darboux integrals are equal, then we say that ${}f{}$ is **Riemann integrable** over ${}[a,b]{}$ and write
>
>$$
> \int_{a}^b f(x)dx = \underline{\int_{a}^b}f(x)dx = \overline{\int_{a}^b}f(x)dx
>$$

>[!lemma] Bounds for Riemann integrals
>If ${}f{}$ is Riemann integrable on ${}[a,b]{}$ and ${}m \le f(x) \le M{}$ for ${}a \le x \le b{}$ then
>
>$$
>m(b-a) \le \int_{a}^b f(x)dx \le M(a-b)
>$$
>which, in particular, holds when
>
>$$
>m = \inf\{f(x):a\le x\le b\}, \qquad M = \sup\{f(x):a\le x\le b\}
>$$

^an-v49z0c6m


>[!proof]
>We know that
>
>$$
>m(b-a) \le \inf\{f(x):a\le x\le b\}(b-a) \le \underline{\int_{a}^b}f(x)dx
>$$
>and
>
>$$
>M(b-a) \ge \sup\{f(x):a\le x\le b\}(b-a) \ge \overline{\int_{a}^b}f(x)dx
>$$
>by Riemann integrability,
>
>$$
> \int_{a}^b f(x)dx = \underline{\int_{a}^b}f(x)dx = \overline{\int_{a}^b}f(x)dx
>$$
>thus proving the lemma.
