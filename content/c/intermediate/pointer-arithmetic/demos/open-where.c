#include <stdio.h>

int *first_over(int *from, int *end, int limit) {
    while (from < end && *from <= limit) {
        from++;
    }
    return from;
}

int main(void) {
    int amounts[6] = {120, 40, 300, 75, 500, 60};
    int *hit = first_over(amounts, amounts + 6, 250);

    printf("The list begins at  %p\n", (void *)amounts);
    printf("The first large one %p\n", (void *)hit);
    return 0;
}
