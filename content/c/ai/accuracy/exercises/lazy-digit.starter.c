#include <stdio.h>

int main(void) {
    int digits[3] = {0, 1, 7};
    int counts[3] = {0};
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        int y;
        scanf("%d", &y);
        // Count how often each digit comes.
    }
    int best = 0;
    // Find the place of the biggest count.
    printf("Always %d: %.1f%%\n", digits[best], 100.0f * counts[best] / n);
    return 0;
}
