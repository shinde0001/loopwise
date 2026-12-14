#include <stdio.h>

int factorial(int n) {
    int smaller = 0;
    if (n <= 1) {
        return 1;
    }
    smaller = factorial(n - 1);
    return n * smaller;
}

int main(void) {
    int result = 0;

    result = factorial(4);
    printf("%d\n", result);
    return 0;
}
