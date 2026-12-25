#include <stdio.h>

struct bits {
    int sum;
    int carry;
};

int and_gate(int a, int b) { return a & b; }
int or_gate(int a, int b) { return a | b; }
int xor_gate(int a, int b) { return a ^ b; }

struct bits full_adder(int a, int b, int carry_in) {
    struct bits out;
    int half = xor_gate(a, b);
    out.sum = xor_gate(half, carry_in);
    out.carry = or_gate(and_gate(a, b), and_gate(half, carry_in));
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
    unsigned left[3] = {25, 100, 200};
    unsigned right[3] = {17, 155, 100};
    for (int k = 0; k < 3; k++) {
        int carry = 0;
        unsigned total = add_bytes(left[k], right[k], &carry);
        unsigned plus = left[k] + right[k];
        int same = total == (plus & 0xFF) && carry == (plus > 255);
        printf("%3u + %3u = %3u carry %d, %s\n", left[k], right[k], total, carry,
               same ? "same as +" : "DIFFERENT");
    }
    return 0;
}
