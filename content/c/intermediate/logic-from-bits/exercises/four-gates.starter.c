#include <stdio.h>

/* (void)a only says "a is not used yet". Replace the three lines of each gate. */
int and_gate(int a, int b) {
    (void)a;
    (void)b;
    return 0;
}

int or_gate(int a, int b) {
    (void)a;
    (void)b;
    return 0;
}

int xor_gate(int a, int b) {
    (void)a;
    (void)b;
    return 0;
}

int nand_gate(int a, int b) {
    (void)a;
    (void)b;
    return 0;
}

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
