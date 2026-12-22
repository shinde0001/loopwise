// file: card.h
#ifndef CARD_H
#define CARD_H
typedef struct Card Card;
Card *card_create(const char *holder);
const char *card_holder(const Card *c);
void card_destroy(Card *c);
#endif
// file: card.c
#include <stdlib.h>
#include <string.h>
#include "card.h"

struct Card {
    char holder[32];
};

Card *card_create(const char *holder) {
    Card *c = malloc(sizeof *c);
    if (c == NULL) return NULL;
    strncpy(c->holder, holder, sizeof c->holder - 1);
    c->holder[sizeof c->holder - 1] = '\0';
    return c;
}

const char *card_holder(const Card *c) {
    return c->holder;
}

void card_destroy(Card *c) {
    free(c);
}
// file: main.c
#include <stdio.h>
#include "card.h"

int main(void) {
    Card *c = card_create("Mira");
    if (c == NULL) return 1;
    const char *name = card_holder(c);
    card_destroy(c);
    printf("%s\n", name);
    return 0;
}
