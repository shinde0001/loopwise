#include <assert.h>
#include <stdio.h>

#define NDEBUG

int notes_for(int amount) {
    assert(amount >= 0);
    return amount / 50;
}

int main(void) {
    int requested = 150;
    int refund = 300;
    printf("Notes: %d\n", notes_for(requested));
    printf("Notes: %d\n", notes_for(requested - refund));
    printf("Done\n");
    return 0;
}
