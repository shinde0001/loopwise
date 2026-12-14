#include <stdio.h>

void count_down(int n) {
    if (n < 1) {
        return;
    }
    printf("%d ", n);
    count_down(n - 1);
}

int main(void) {
    count_down(5);
    printf("\n");
    return 0;
}
