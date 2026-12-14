#include <stdio.h>

// Returns 1 for a leap year, and 0 for any other year.
int is_leap_year(int year) {
    return year % 4 == 0;
}

int days_in_month(int month, int year) {
    return 30 + is_leap_year(year) + month;
}

int main(void) {
    int month = 0;
    int year = 0;
    scanf("%d %d", &month, &year);
    printf("Days: %d\n", days_in_month(month, year));
    return 0;
}
