#include <stdio.h>

int main(void) {
    int card_ok = 1;
    int pin_ok = 0;
    int amount = 150;

    if (card_ok && pin_ok && amount <= 200) {
        printf("Please take your notes\n");
    } else {
        printf("Refused\n");
    }
    return 0;
}
