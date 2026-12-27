#include <stdio.h>

#define DAYS 4

int main(void) {
    float x[DAYS] = {1.0f, 2.0f, 3.0f, 4.0f};   /* customers, in hundreds */
    float y[DAYS] = {3.0f, 5.0f, 7.0f, 9.0f};   /* boxes of notes needed  */
    for (int i = 0; i < DAYS; i++) {
        printf("known: %.0f00 customers   wanted: %.0f boxes\n", x[i], y[i]);
    }
    return 0;
}
