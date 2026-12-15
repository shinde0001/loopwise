#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *cards = NULL;
    int size = 0;
    int capacity = 0;
    int card = 0;

    while (scanf("%d", &card) == 1) {
        // Store card only if it is not in the list yet.
        // Grow the block when it is full.
    }

    printf("%d different cards\n", size);
    for (int i = 0; i < size; i++) {
        printf("%d\n", cards[i]);
    }
    free(cards);
    return 0;
}
