#include <stdio.h>

void show(int *a, int n) {
    for (int i = 0; i < n; i++) {
        printf("%d ", a[i]);
    }
    printf("\n");
}

int main(void) {
    const int limits[3] = {200, 500, 1000};

    show(limits, 3);
    return 0;
}
