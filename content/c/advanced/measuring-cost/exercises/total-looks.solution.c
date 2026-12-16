#include <stdio.h>

int main(void) {
    int n;
    int numbers[1000];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        numbers[i] = i;
    }
    long total = 0;
    int worst = 0;
    for (int want = 0; want < n; want++) {
        int looks = 0;
        int low = 0;
        int high = n - 1;
        while (low <= high) {
            int middle = low + (high - low) / 2;
            looks++;
            if (numbers[middle] == want) {
                break;
            }
            if (numbers[middle] < want) {
                low = middle + 1;
            } else {
                high = middle - 1;
            }
        }
        total += looks;
        if (looks > worst) {
            worst = looks;
        }
    }
    printf("Total: %ld, worst: %d\n", total, worst);
    return 0;
}
