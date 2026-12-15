#include <stdio.h>

void next(const int **at) {
    (*at)++;
}

int main(void) {
    int amounts[3] = {5, 20, 300};
    const int *cursor = amounts;

    next(&cursor);
    next(&cursor);
    printf("%d\n", *cursor);
    return 0;
}
