#include <stdio.h>
#include <stdlib.h>

int main(void) {
    const char *requests[] = {"300", "3OO", "4000", ""};
    for (int i = 0; i < 4; i++) {
        /* No check, no names, no log: a number comes out for every text. */
        printf("\"%s\" -> %.0f boxes\n", requests[i], 2 * (atof(requests[i]) - 250) / 100 + 6);
    }
    return 0;
}
