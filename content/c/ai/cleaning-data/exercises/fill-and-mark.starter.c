#include <stdio.h>

int main(void) {
    int n;
    float degrees[100];
    if (scanf("%d", &n) != 1 || n > 100) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        if (scanf("%f", &degrees[i]) != 1) {
            return 1;
        }
    }
    /* Calculate the mean of the known values. Then fill the gaps and mark them. */
    for (int i = 0; i < n; i++) {
        printf("%.1f\n", degrees[i]);
    }
    return 0;
}
