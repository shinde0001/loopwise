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

unsigned add_bytes(unsigned a, unsigned b, int *carry_out) {
    unsigned result = 0;
    int carry = 0;
    for (int i = 0; i < 8; i++) {
        struct bits column = full_adder((a >> i) & 1, (b >> i) & 1, carry);
        result |= (unsigned)column.sum << i;
        carry = column.carry;
    }
    *carry_out = carry;
    return result;
}

int main(void) {
    unsigned counter = 250;
    for (int card = 1; card <= 7; card++) {
        int carry = 0;
        counter = add_bytes(counter, 1, &carry);
        printf("card %d: counter %3u, carry %d\n", card, counter, carry);
    }
    return 0;
}
