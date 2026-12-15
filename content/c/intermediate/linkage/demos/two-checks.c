// file: fees.c
static int check(int amount) {
    return amount > 0 && amount % 10 == 0;
}

int fee_for(int amount) {
    return check(amount) ? amount / 40 : 0;
}
// file: cards.c
static int check(int pin) {
    return pin >= 1000 && pin <= 9999;
}

int card_accepts(int pin) {
    return check(pin);
}
// file: main.c
#include <stdio.h>

int fee_for(int amount);
int card_accepts(int pin);

int main(void) {
    printf("%d %d\n", fee_for(2000), card_accepts(4711));
    return 0;
}
