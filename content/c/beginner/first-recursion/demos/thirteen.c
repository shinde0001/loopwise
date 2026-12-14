#include <stdio.h>

int factorial(int n) {
    if (n <= 1) {
        return 1;
    }
    return n * factorial(n - 1);
}

int main(void) {
    for (int n = 10; n <= 13; n++) {
        printf("%d: %d\n", n, factorial(n));
    }
    return 0;
}
