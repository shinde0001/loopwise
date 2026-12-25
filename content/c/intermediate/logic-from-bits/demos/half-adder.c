#include <stdio.h>

int main(void) {
    for (int a = 0; a <= 1; a++) {
        for (int b = 0; b <= 1; b++) {
            int sum = a ^ b;
            int carry = a & b;
            printf("%d + %d = carry %d, sum %d\n", a, b, carry, sum);
        }
    }
    return 0;
}
