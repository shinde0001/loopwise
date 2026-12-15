#include <stdio.h>

int main(void) {
    int n;
    int amounts[50];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &amounts[i]);
    }
    int rises = 0;
    for (int i = 0; i < n; i++) {
        if (amounts[i] > amounts[i - 1]) {
            rises++;
        }
    }
    printf("Rises: %d\n", rises);
    return 0;
}
