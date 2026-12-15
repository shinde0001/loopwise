#include <stdio.h>

int notes_for(int amount) {
    return amount / 50;
}

int main(void) {
    int requested = 150;
    int refund = 300;
    printf("Notes: %d\n", notes_for(requested));
    printf("Notes: %d\n", notes_for(requested - refund));
    return 0;
}
