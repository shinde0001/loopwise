#include <stdio.h>

int small_fee(int amount) {
    return amount / 100;
}

int large_fee(int amount) {
    return amount / 50;
}

int capped_fee(int amount) {
    int fee = amount / 100;
    return fee > 5 ? 5 : fee;
}

int main(void) {
    int type = 0;
    int amount = 0;

    scanf("%d %d", &type, &amount);
    // Declare a pointer `fee` to a function that takes an int and returns an int.
    // Point it at the right rule: type 1 is small_fee, 2 is large_fee, 3 is capped_fee.
    // For any other type, print "Unknown fee type" and stop.

    printf("Fee: %d\n", 0);
    return 0;
}
