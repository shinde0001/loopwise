#include <stdio.h>

void next_day(int day) {
    day = day + 1;
}

int main(void) {
    int day = 3;

    next_day(day);
    next_day(day);
    printf("Day %d\n", day);
    return 0;
}
