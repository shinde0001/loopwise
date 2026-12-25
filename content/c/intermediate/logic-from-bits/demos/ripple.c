#include <stdio.h>

int main(void) {
    unsigned a = 6;
    unsigned b = 3;
    unsigned result = 0;
    int carry = 0;
    for (int i = 0; i < 4; i++) {
        int x = (a >> i) & 1;
        int y = (b >> i) & 1;
        int sum = x ^ y ^ carry;
        carry = (x & y) | (carry & (x ^ y));
        result |= (unsigned)sum << i;
        printf("column %d: %d + %d -> sum %d, carry %d\n", i, x, y, sum, carry);
    }
    printf("result %u, carry out %d\n", result, carry);
    return 0;
}
