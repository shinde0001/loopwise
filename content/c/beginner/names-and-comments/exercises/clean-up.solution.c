#include <stdio.h>

int main(void) {
    int balance = 24000;
    int withdrawal = 5000;
    int fee = 200;
    int new_balance = balance - withdrawal - fee;

    printf("%d\n", new_balance);
    return 0;
}
