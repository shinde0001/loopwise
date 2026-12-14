#include <stdio.h>

#define MAX_NOTES 40

int main(void) {
    const int fee = 2;
    int balance = 240;

    balance = balance - 50 - fee;
    printf("Balance: %d\n", balance);
    printf("Fee: %d\n", fee);
    printf("At most %d notes at once\n", MAX_NOTES);
    return 0;
}
