#include <stdio.h>

void raise_all(int a[], int n) {
    for (int i = 0; i < n; i++) {
        a[i] = a[i] + 10;
    }
}

int main(void) {
    int amounts[2] = {120, 40};

    raise_all(amounts, 2);
    printf("%d %d\n", amounts[0], amounts[1]);
    return 0;
}
