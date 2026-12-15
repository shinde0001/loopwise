#include <assert.h>
#include <stdio.h>

int notes_for(int amount) {
    assert(amount > 0 && amount % 50 == 0);
    return amount / 50;
}

int main(void) {
    int amount = 0;
    scanf("%d", &amount);
    if (amount <= 0 || amount % 50 != 0) {
        printf("Refused %d\n", amount);
    } else {
        printf("Notes: %d\n", notes_for(amount));
    }
    return 0;
}
