#include <stdio.h>

#define SIDE 16

int main(void) {
    int table[SIDE][SIDE];
    char *start = (char *)&table[0][0];
    printf("table[0][0] at byte %td\n", (char *)&table[0][0] - start);
    printf("table[0][1] at byte %td\n", (char *)&table[0][1] - start);
    printf("table[1][0] at byte %td\n", (char *)&table[1][0] - start);
    printf("table[2][5] at byte %td\n", (char *)&table[2][5] - start);
    printf("one row has %zu bytes\n", sizeof table[0]);
    return 0;
}
