#include <stdio.h>

int main(void) {
    int year = 0;
    scanf("%d", &year);

    int leap = (year % 4 == 0 && year % 100 != 0) || year % 400 == 0;

    if (leap) {
        printf("29 days\n");
    } else {
        printf("28 days\n");
    }
    return 0;
}
