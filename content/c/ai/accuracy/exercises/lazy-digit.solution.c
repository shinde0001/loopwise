#include <stdio.h>

int main(void) {
    int digits[3] = {0, 1, 7};
    int counts[3] = {0};
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        int y;
        scanf("%d", &y);
        for (int d = 0; d < 3; d++) {
            if (y == digits[d]) {
                counts[d]++;
            }
        }
    }
    int best = 0;
    for (int d = 1; d < 3; d++) {
        if (counts[d] > counts[best]) {
            best = d;
        }
    }
    printf("Always %d: %.1f%%\n", digits[best], 100.0f * counts[best] / n);
    return 0;
}
