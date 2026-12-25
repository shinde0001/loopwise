#include <stdio.h>

int main(void) {
    unsigned a = 3;
    unsigned b = 1;
    unsigned result = 0;
    for (int i = 0; i < 8; i++) {
        int carry = 0;
        int x = (a >> i) & 1;
        int y = (b >> i) & 1;
        int sum = x ^ y ^ carry;
        carry = (x & y) | (carry & (x ^ y));
        result |= (unsigned)sum << i;
    }
    printf("3 + 1 = %u\n", result);
    return 0;
}
