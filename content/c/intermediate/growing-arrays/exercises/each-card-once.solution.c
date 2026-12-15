#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *cards = NULL;
    int size = 0;
    int capacity = 0;
    int card = 0;

    while (scanf("%d", &card) == 1) {
        int seen = 0;
        for (int i = 0; i < size; i++) {
            if (cards[i] == card) {
                seen = 1;
            }
        }
        if (seen) {
            continue;
        }
        if (size == capacity) {
            int bigger = capacity == 0 ? 4 : capacity * 2;
            int *grown = realloc(cards, bigger * sizeof *grown);
            if (grown == NULL) {
                free(cards);
                return 1;
            }
            cards = grown;
            capacity = bigger;
        }
        cards[size] = card;
        size++;
    }

    printf("%d different cards\n", size);
    for (int i = 0; i < size; i++) {
        printf("%d\n", cards[i]);
    }
    free(cards);
    return 0;
}
