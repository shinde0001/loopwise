#include <stdio.h>

void show_digits(int n) {
    if (n < 10) {
        printf("[%d]", n);
        return;
    }
    show_digits(n / 10);
    printf("[%d]", n % 10);
}

int main(void) {
    show_digits(4711);
    printf("\n");
    return 0;
}
