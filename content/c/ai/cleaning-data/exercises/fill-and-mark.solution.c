#include <stdio.h>

int main(void) {
    int n;
    float degrees[100];
    if (scanf("%d", &n) != 1 || n > 100) {
        return 1;
    }
    float sum = 0.0f;
    int known = 0;
    for (int i = 0; i < n; i++) {
        if (scanf("%f", &degrees[i]) != 1) {
            return 1;
        }
        if (degrees[i] != -999.0f) {
            sum += degrees[i];
            known++;
        }
    }
    float mean = known > 0 ? sum / known : 0.0f;
    for (int i = 0; i < n; i++) {
        if (degrees[i] == -999.0f) {
            printf("%.1f filled\n", mean);
        } else {
            printf("%.1f\n", degrees[i]);
        }
    }
    return 0;
}
