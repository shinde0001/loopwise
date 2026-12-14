#include <stdio.h>

void count_down(int n) {
    if (n == 0) {
        return;
    }
    printf("%d\n", n);
    count_down(n - 2);
}

int main(void) {
    count_down(5);
    return 0;
}
