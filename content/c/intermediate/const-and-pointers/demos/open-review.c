#include <stdio.h>

int *first_over(const int *from, const int *end, int limit) {
    while (from < end && *from <= limit) {
        from++;
    }
    return from;
}

int main(void) {
    int amounts[6] = {120, 40, 300, 75, 500, 60};
    int *end = amounts + 6;
    int *hit = first_over(amounts, end, 250);

    *hit = 0;
    printf("%d\n", amounts[2]);
    return 0;
}
