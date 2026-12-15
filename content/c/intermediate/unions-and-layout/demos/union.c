#include <stdio.h>
#include <string.h>

union payload {
    int amount;
    char code[8];
};

int main(void) {
    union payload p;

    printf("size %zu\n", sizeof p);
    p.amount = 50;
    printf("amount %d\n", p.amount);
    strcpy(p.code, "E-JAM");
    printf("code %s\n", p.code);
    printf("amount %d\n", p.amount);
    return 0;
}
