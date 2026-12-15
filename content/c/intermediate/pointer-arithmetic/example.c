#include <stdio.h>

int *first_over(int *from, int *end, int limit) {
    while (from < end && *from <= limit) {
        from++;
    }
    return from;
}

int main(void) {
    int amounts[6] = {120, 40, 300, 75, 500, 60};
    int *end = amounts + 6;
    int *hit = first_over(amounts, end, 250);

    while (hit != end) {
        printf("Customer %td took %d\n", hit - amounts, *hit);
        hit = first_over(hit + 1, end, 250);
    }
    return 0;
}
