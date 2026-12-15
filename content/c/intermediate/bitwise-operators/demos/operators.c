#include <stdio.h>

void show(const char *label, unsigned value) {
    printf("%-10s ", label);
    for (int i = 7; i >= 0; i--) {
        printf("%u", (value >> i) & 1);
    }
    printf("  0x%02X\n", value);
}

int main(void) {
    unsigned a = 0x2D;
    unsigned b = 0x0F;
    show("a", a);
    show("b", b);
    show("a & b", a & b);
    show("a | b", a | b);
    show("a ^ b", a ^ b);
    show("~a", ~a & 0xFF);
    return 0;
}
