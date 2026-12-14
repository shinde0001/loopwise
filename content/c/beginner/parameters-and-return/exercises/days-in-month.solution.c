#include <stdio.h>

// Returns 1 for a leap year, and 0 for any other year.
int is_leap_year(int year) {
    if (year % 400 == 0) {
        return 1;
    }
    if (year % 100 == 0) {
        return 0;
    }
    return year % 4 == 0;
}

int days_in_month(int month, int year) {
    if (month < 1 || month > 12) {
        return 0;
    }
    if (month == 2) {
        return 28 + is_leap_year(year);
    }
    if (month == 4 || month == 6 || month == 9 || month == 11) {
        return 30;
    }
    return 31;
}

int main(void) {
    int month = 0;
    int year = 0;
    scanf("%d %d", &month, &year);
    printf("Days: %d\n", days_in_month(month, year));
    return 0;
}
