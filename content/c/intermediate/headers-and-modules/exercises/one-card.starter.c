// file: cards.c
struct card {
    int tries;
    int number;
};

int card_tries_left(const struct card *c) {
    return 3 - c->tries;
}
// file: main.c
#include <stdio.h>

struct card {
    int number;
    int tries;
};

int card_tries_left(const struct card *c);

int main(void) {
    struct card c;
    scanf("%d %d", &c.number, &c.tries);
    int left = card_tries_left(&c);
    printf("Tries left: %d\n", left);
    if (left == 0) {
        printf("Card blocked\n");
    }
    return 0;
}
