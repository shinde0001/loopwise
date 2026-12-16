#include <stdio.h>

int count_down(int n) {
    return count_down(n - 1) + 1;
}

int main(void) {
    printf("%d\n", count_down(10));
    return 0;
}
