#include <stdio.h>

int not_gate(int a) { return !a; }
int and_gate(int a, int b) { return a & b; }
int or_gate(int a, int b) { return a | b; }
int xor_gate(int a, int b) { return a ^ b; }

int main(void) {
    printf("a b | AND OR XOR\n");
    for (int a = 0; a <= 1; a++) {
        for (int b = 0; b <= 1; b++) {
            printf("%d %d |  %d   %d   %d\n", a, b, and_gate(a, b), or_gate(a, b), xor_gate(a, b));
        }
    }
    printf("NOT 0 = %d, NOT 1 = %d\n", not_gate(0), not_gate(1));
    return 0;
}
