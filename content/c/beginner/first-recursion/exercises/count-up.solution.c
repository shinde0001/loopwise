#include <stdio.h>

void count_up(int n) {
    if (n < 1) {
        return;
    }
    count_up(n - 1);
    printf("%d\n", n);
}

int main(void) {
    int n = 0;
    scanf("%d", &n);
    count_up(n);
    return 0;
}
