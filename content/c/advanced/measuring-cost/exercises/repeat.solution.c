#include <stdio.h>

int main(void) {
    int n;
    int numbers[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &numbers[i]);
    }
    long comparisons = 0;
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            comparisons++;
            if (numbers[i] == numbers[j]) {
                printf("Repeat: %d, comparisons: %ld\n", numbers[i], comparisons);
                return 0;
            }
        }
    }
    printf("No repeat, comparisons: %ld\n", comparisons);
    return 0;
}
