#include <stdio.h>

int main(void) {
    int year = 2026;
    int month = 3;
    int day = 9;
    int hour = 7;
    int minute = 5;

    printf("%d-%02d-%02d %02d:%02d Door opened\n", year, month, day, hour, minute);
    return 0;
}
