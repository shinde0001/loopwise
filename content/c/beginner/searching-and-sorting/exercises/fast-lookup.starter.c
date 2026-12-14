#include <stdio.h>

int main(void) {
    int a[100] = {0};
    int n = 0;
    int wanted = 0;
    scanf("%d", &n);
    for (int i = 0; i < n && i < 100; i++) {
        scanf("%d", &a[i]);
    }
    scanf("%d", &wanted);

    int at = -1;
    int looks = 0;

    // Search for wanted between low and high.

    if (at == -1) {
        printf("Not found, looks: %d\n", looks);
    } else {
        printf("Index %d, looks: %d\n", at, looks);
    }
    return 0;
}
