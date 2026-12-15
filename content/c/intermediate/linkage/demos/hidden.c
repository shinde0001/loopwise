// file: fees.c
static int rule(int amount) {
    return amount < 1000 ? 25 : amount / 40;
}

int fee_for(int amount) {
    return rule(amount);
}
// file: main.c
#include <stdio.h>

int rule(int amount);

int main(void) {
    printf("%d\n", rule(2000));
    return 0;
}
