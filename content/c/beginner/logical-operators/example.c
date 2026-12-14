#include <stdio.h>

int main(void) {
    int card_ok = 1;
    int pin_ok = 1;
    int hour = 23;
    int amount = 150;
    int night = hour >= 22 || hour < 6;

    if (!card_ok || !pin_ok) {
        printf("Access denied\n");
    } else if (night && amount > 200) {
        printf("At most 200 at night\n");
    } else {
        printf("Please take your %d\n", amount);
    }
    return 0;
}
