#include <stdio.h>

int main(void) {
    printf("a b in | carry sum\n");
    for (int a = 0; a <= 1; a++) {
        for (int b = 0; b <= 1; b++) {
            for (int in = 0; in <= 1; in++) {
                int half = a ^ b;
                int sum = half ^ in;
                int carry = (a & b) | (half & in);
                printf("%d %d  %d |   %d    %d\n", a, b, in, carry, sum);
            }
        }
    }
    return 0;
}
