// file: fees.c
static int check(int amount) {
    return amount > 0 && amount % 10 == 0;
}

int fee_accepts(int amount) {
    return check(amount);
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

int fee_accepts(int amount);
int card_accepts(int pin);

int main(void) {
    int amount;
    int pin;
    scanf("%d %d", &amount, &pin);
    printf("Amount %s\n", fee_accepts(amount) ? "ok" : "refused");
    printf("PIN %s\n", card_accepts(pin) ? "ok" : "refused");
    return 0;
}
