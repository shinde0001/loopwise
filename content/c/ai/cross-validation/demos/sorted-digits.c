#include <stdio.h>
#include <stdlib.h>
#define PICTURES 12
#define PARTS 3

int ink[PICTURES] = {12, 11, 13, 12, 5, 6, 6, 5, 9, 8, 9, 8};
int y[PICTURES] = {0, 0, 0, 0, 1, 1, 1, 1, 7, 7, 7, 7};

int count_right(int blocks) {
    int right = 0;
    for (int i = 0; i < PICTURES; i++) {
        int my_part = blocks ? i / 4 : i % PARTS;
        int best = -1;
        for (int j = 0; j < PICTURES; j++) {
            int part = blocks ? j / 4 : j % PARTS;
            if (part != my_part && (best < 0 || abs(ink[j] - ink[i]) < abs(ink[best] - ink[i]))) {
                best = j;
            }
        }
        right += y[best] == y[i];
    }
    return right;
}

int main(void) {
    printf("cut into blocks:  %d of %d right\n", count_right(1), PICTURES);
    printf("dealt like cards: %d of %d right\n", count_right(0), PICTURES);
    return 0;
}
