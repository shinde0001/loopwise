#include <stdio.h>

const int *first_over(const int *from, const int *end, int limit) {
    while (from < end && *from <= limit) {
        from++;
    }
    return from;
}

int main(void) {
    int amounts[5] = {120, 600, 30, 999, 1200};
    const int *const end = amounts + 5;
    const int *hit = first_over(amounts, end, 500);

    while (hit != end) {
        printf("Over 500: %d\n", *hit);
        hit = first_over(hit + 1, end, 500);
    }
    return 0;
}
