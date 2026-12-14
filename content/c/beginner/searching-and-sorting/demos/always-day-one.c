#include <stdio.h>

int find(const int a[], int n, int wanted) {
    for (int i = 0; i < n; i++) {
        if (a[i] == wanted) {
            return i;
        }
    }
    return 0;
}

int main(void) {
    int amounts[5] = {120, 40, 300, 0, 210};

    printf("300: day %d\n", find(amounts, 5, 300) + 1);
    printf("75: day %d\n", find(amounts, 5, 75) + 1);
    return 0;
}
