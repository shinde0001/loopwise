#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int right = 0;
    for (int i = 0; i < n; i++) {
        int y;
        int p;
        scanf("%d %d", &y, &p);
        if (p == y) {
            right++;
        }
    }
    printf("Accuracy: %.1f%% (%d of %d)\n", 100.0f * right / n, right, n);
    return 0;
}
