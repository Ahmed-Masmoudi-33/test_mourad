"""Fibonacci implementations (SCRUM-9) — 0-indexed: F(0)=0, F(1)=1."""


def _validate_n(n: int) -> None:
    if n < 0:
        raise ValueError(f"n must be non-negative, got {n}")


def fib_recursive(n: int) -> int:
    """Classic recursive Fibonacci with base cases for n <= 1."""
    _validate_n(n)
    if n <= 1:
        return n
    return fib_recursive(n - 1) + fib_recursive(n - 2)


def fib_dp(n: int) -> int:
    """Bottom-up dynamic programming using rolling variables."""
    _validate_n(n)
    if n <= 1:
        return n
    prev, curr = 0, 1
    for _ in range(2, n + 1):
        prev, curr = curr, prev + curr
    return curr


def fib_iterative(n: int) -> int:
    """Iterative Fibonacci accumulating the previous two values."""
    _validate_n(n)
    if n <= 1:
        return n
    a, b = 0, 1
    for _ in range(2, n + 1):
        a, b = b, a + b
    return b


if __name__ == "__main__":
    sample_values = [0, 1, 5, 10]
    methods = [
        ("fib_recursive", fib_recursive),
        ("fib_dp", fib_dp),
        ("fib_iterative", fib_iterative),
    ]

    print("Fibonacci (0-indexed: F(0)=0, F(1)=1)")
    print("-" * 40)

    for n in sample_values:
        results = {name: fn(n) for name, fn in methods}
        all_match = len(set(results.values())) == 1
        print(f"n={n}:")
        for name, value in results.items():
            print(f"  {name}(n) = {value}")
        status = "OK — all methods agree" if all_match else "MISMATCH"
        print(f"  => {status}")
        print()
