#include <assert.h>
#include <stdio.h>

static_assert(sizeof(int) >= 4, "amounts need an int of at least 4 bytes");

int notes_for(int amount) {
    assert(amount > 0 && amount % 50 == 0);
    return amount / 50;
}

int main(void) {
    int amount = 0;
    if (scanf("%d", &amount) == 1 && amount > 0 && amount % 50 == 0) {
        printf("Notes: %d\n", notes_for(amount));
    } else {
        printf("Please choose a multiple of 50\n");
    }
    return 0;
}
