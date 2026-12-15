// file: notes.h
#ifndef NOTES_H
#define NOTES_H

#define NOTE_VALUE 50

int notes_for(int amount);
int notes_rest(int amount);

#endif
// file: notes.c
#include "notes.h"

int notes_for(int amount) {
    return amount / NOTE_VALUE;
}

int notes_rest(int amount) {
    return amount % NOTE_VALUE;
}
// file: main.c
#include <stdio.h>
#include "notes.h"

int main(void) {
    int amount = 180;
    printf("%d notes of %d, %d left over\n", notes_for(amount), NOTE_VALUE, notes_rest(amount));
    return 0;
}
