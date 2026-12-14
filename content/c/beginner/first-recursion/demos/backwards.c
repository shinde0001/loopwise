#include <stdio.h>

int main(void) {
    int n = 4711;

    while (n > 0) {
        printf("[%d]", n % 10);
        n = n / 10;
    }
    printf("\n");
    return 0;
}
