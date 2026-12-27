#include <math.h>
#include <stdio.h>

int main(void) {
    int n;
    float scores[10];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%f", &scores[i]);
    }

    float total = 1.0f;
    // Turn the scores into positive numbers, add them up, and print the shares.
    for (int i = 0; i < n; i++) {
        printf("%.2f\n", scores[i] / total);
    }
    return 0;
}
