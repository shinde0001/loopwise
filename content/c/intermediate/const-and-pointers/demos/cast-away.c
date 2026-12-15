#include <stdio.h>

const int max_notes = 40;

int main(void) {
    int *p = (int *)&max_notes;

    *p = 99;
    printf("%d\n", max_notes);
    return 0;
}
