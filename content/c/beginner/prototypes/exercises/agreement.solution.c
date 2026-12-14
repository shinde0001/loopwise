#include <stdio.h>

// The agreement of the team. Do not change these three lines.
int is_weekend(int day);
int closing_hour(int day);
void show_day(int day, int hour);

int main(void) {
    int day = 0;
    scanf("%d", &day);
    show_day(day, closing_hour(day));
    return 0;
}

int is_weekend(int day) {
    return day == 6 || day == 7;
}

int closing_hour(int day) {
    if (is_weekend(day)) {
        return 13;
    }
    return 18;
}

void show_day(int day, int hour) {
    printf("Day %d: open until %d\n", day, hour);
}
