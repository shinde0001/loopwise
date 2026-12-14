#include <stdio.h>

// Write the function sort here.

int main(void) {
    int a[50] = {0};
    int n = 0;
    scanf("%d", &n);
    for (int i = 0; i < n && i < 50; i++) {
        scanf("%d", &a[i]);
    }

    // Call sort here.

    for (int i = 0; i < n; i++) {
        printf("%d ", a[i]);
    }
    printf("\n");
    return 0;
}
