#include <stdio.h>

int sum(const int a[], int n) {
    int total = 0;
    for (int i = 0; i < n; i++) {
        total = total + a[i];
    }
    return total;
}

int main(void) {
    int amounts[3] = {120, 40, 300};

    printf("%d\n", sum(amounts, 4));
    return 0;
}
