#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1 || n < 1 || n > 10) {
        return 1;
    }
    int largest = 0;
    int place = 1;
    int sum = 0;
    for (int i = 1; i <= n; i++) {
        int samples;
        if (scanf("%d", &samples) != 1) {
            return 1;
        }
        // Keep the sum, and the largest count with its place.
    }
    printf("Hot spot: function %d, %d percent\n", place, sum == 0 ? 0 : 100 * largest / sum);
    return 0;
}
