#include <stdio.h>

int main(void) {
    int amounts[6] = {120, 40, 300, 75, 500, 60};
    int *first = &amounts[1];
    int *last = &amounts[4];

    printf("%td\n", last - first);
    printf("%td\n", first - last);
    printf("%d\n", first < last);
    printf("%d\n", first + 3 == last);
    return 0;
}
