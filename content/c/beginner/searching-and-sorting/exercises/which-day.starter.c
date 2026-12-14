#include <stdio.h>

int find(const int a[], int n, int wanted) {
    // This version looks only at the first element.
    if (n > 0 && a[0] == wanted) {
        return 0;
    }
    return -1;
}

int main(void) {
    int amounts[31] = {0};
    int days = 0;
    int wanted = 0;
    scanf("%d %d", &days, &wanted);
    for (int i = 0; i < days && i < 31; i++) {
        scanf("%d", &amounts[i]);
    }

    int at = find(amounts, days, wanted);
    if (at == -1) {
        printf("Not found\n");
    } else {
        printf("Day %d\n", at + 1);
    }
    return 0;
}
