#include <stdio.h>

int up(int x, int y) {
    return x < y;
}

int down(int x, int y) {
    return x > y;
}

int distance(int x) {
    return x > 100 ? x - 100 : 100 - x;
}

int near_100(int x, int y) {
    return distance(x) < distance(y);
}

// Sorts a so that before(a[j], a[j + 1]) holds wherever it can.
void sort(int *a, int n, int (*before)(int, int)) {
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - 1 - i; j++) {
            if (before(a[j + 1], a[j])) {
                int spare = a[j];
                a[j] = a[j + 1];
                a[j + 1] = spare;
            }
        }
    }
}

void show(const int *a, int n) {
    for (int i = 0; i < n; i++) {
        printf("%d ", a[i]);
    }
    printf("\n");
}

int main(void) {
    int amounts[5] = {120, 45, 300, 7, 88};

    sort(amounts, 5, up);
    show(amounts, 5);
    sort(amounts, 5, down);
    show(amounts, 5);
    sort(amounts, 5, near_100);
    show(amounts, 5);
    return 0;
}
