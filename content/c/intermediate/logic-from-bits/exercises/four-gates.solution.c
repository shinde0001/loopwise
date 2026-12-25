#include <stdio.h>

int and_gate(int a, int b) { return a & b; }
int or_gate(int a, int b) { return a | b; }
int xor_gate(int a, int b) { return a ^ b; }
int nand_gate(int a, int b) { return !(a & b); }

int main(void) {
    int a = 0;
    int b = 0;
    if (scanf("%d %d", &a, &b) != 2 || a < 0 || a > 1 || b < 0 || b > 1) {
        return 1;
    }
    printf("AND %d\n", and_gate(a, b));
    printf("OR %d\n", or_gate(a, b));
    printf("XOR %d\n", xor_gate(a, b));
    printf("NAND %d\n", nand_gate(a, b));
    return 0;
}
