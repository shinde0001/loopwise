// file: cards.h
#ifndef CARDS_H
#define CARDS_H

struct card {
    int number;
    int tries;
};

int card_tries_left(const struct card *c);

#endif
// file: cards.c
#include "cards.h"

int card_tries_left(const struct card *c) {
    return 3 - c->tries;
}
// file: main.c
#include <stdio.h>
#include "cards.h"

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
