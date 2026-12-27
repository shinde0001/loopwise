#include <math.h>
#include <stdio.h>

int main(void) {
    int n;
    float lists[10][2];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%f %f", &lists[i][0], &lists[i][1]);
    }

    for (int t = 0; t < n; t++) {
        float mix[2] = {0.0f, 0.0f};
        float total = 0.0f;
        for (int i = 0; i <= t; i++) {
            float weight = expf(lists[t][0] * lists[i][0] + lists[t][1] * lists[i][1]);
            total += weight;
            mix[0] += weight * lists[i][0];
            mix[1] += weight * lists[i][1];
        }
        printf("%.2f %.2f\n", mix[0] / total, mix[1] / total);
    }
    return 0;
}
