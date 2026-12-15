#include <assert.h>
#include <stdio.h>

int notes_for(int amount) {
    return amount / 50;
}

int main(void) {
    int amount = 0;
    scanf("%d", &amount);
    printf("Notes: %d\n", notes_for(amount));
    return 0;
}
