#include <stdio.h>

int main(void) {
    int day1 = 120;
    int day2 = 40;
    int day3 = 300;
    int average = (day1 + day2 + day3) / 3;

    printf("Average: %d\n", average);
    if (day1 > average) {
        printf("Day 1 is above it\n");
    }
    if (day2 > average) {
        printf("Day 2 is above it\n");
    }
    if (day3 > average) {
        printf("Day 3 is above it\n");
    }
    return 0;
}
