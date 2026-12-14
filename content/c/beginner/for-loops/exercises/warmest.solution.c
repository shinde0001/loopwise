#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);

    int warmest;
    scanf("%d", &warmest);

    for (int i = 2; i <= n; i++) {
        int t;
        scanf("%d", &t);
        if (t > warmest) {
            warmest = t;
        }
    }
    printf("Warmest: %d\n", warmest);

    return 0;
}
