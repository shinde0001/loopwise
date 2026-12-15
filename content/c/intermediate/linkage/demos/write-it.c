// file: cards.h
#ifndef CARDS_H
#define CARDS_H
int card_try(int pin);
int card_blocked(void);
#endif
// file: cards.c
#include "cards.h"

static const int right_pin = 4711;
static int wrong_tries = 0;

static int is_right(int pin) {
    return pin == right_pin;
}

int card_try(int pin) {
    if (card_blocked()) {
        return 0;
    }
    if (is_right(pin)) {
        wrong_tries = 0;
        return 1;
    }
    wrong_tries = wrong_tries + 1;
    return 0;
}

int card_blocked(void) {
    return wrong_tries >= 3;
}
// file: main.c
#include <stdio.h>
#include "cards.h"

int main(void) {
    int tries[] = { 1234, 4711, 1111, 2222, 3333, 4711 };
    for (int i = 0; i < 6; i++) {
        int ok = card_try(tries[i]);
        printf("%d: %s\n", tries[i], ok ? "accepted" : card_blocked() ? "blocked" : "wrong");
    }
    return 0;
}
