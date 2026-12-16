#include <stdio.h>

long steps = 0;

int find(const int *numbers, int n, int want) {
    for (int i = 0; i < n; i++) {
        steps++;
        if (numbers[i] == want) {
            return i;
        }
    }
    return -1;
}

int main(void) {
    int numbers[6] = {40, 15, 90, 60, 25, 70};
    find(numbers, 6, 25);
    printf("%ld looks\n", steps);
    steps = 0;
    find(numbers, 6, 99);
    printf("%ld looks\n", steps);
    return 0;
}
