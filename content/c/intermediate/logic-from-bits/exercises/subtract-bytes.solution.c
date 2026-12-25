#include <stdio.h>

struct bits {
    int sum;
    int carry;
};

struct bits full_adder(int a, int b, int carry_in) {
    struct bits out;
    out.sum = a ^ b ^ carry_in;
    out.carry = (a & b) | (carry_in & (a ^ b));
    return out;
}

unsigned add_bytes(unsigned a, unsigned b, int carry_in, int *carry_out) {
    unsigned result = 0;
    int carry = carry_in;
    for (int i = 0; i < 8; i++) {
        struct bits column = full_adder((a >> i) & 1, (b >> i) & 1, carry);
        result |= (unsigned)column.sum << i;
        carry = column.carry;
    }
    *carry_out = carry;
    return result;
}

int main(void) {
    unsigned a = 0;
    unsigned b = 0;
    if (scanf("%u %u", &a, &b) != 2 || a > 255 || b > 255) {
        return 1;
    }
    int carry = 0;
    unsigned difference = add_bytes(a, ~b & 0xFF, 1, &carry);
    printf("%u - %u = %u\n", a, b, difference);
    return 0;
}
