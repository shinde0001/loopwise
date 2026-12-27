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
        float total = 1.0f;
        // Go through the tokens from 0 to t. Add e to the score, and the weighted lists.
        printf("%.2f %.2f\n", mix[0] / total, mix[1] / total);
    }
    return 0;
}
