#include <math.h>
#include <stdio.h>

int main(void) {
    int settings;
    int parts;
    scanf("%d %d", &settings, &parts);
    int best_k = 0;
    float best_mean = 0.0f;
    for (int s = 0; s < settings; s++) {
        int k;
        float losses[20];
        float mean = 0.0f;
        float squares = 0.0f;
        scanf("%d", &k);
        for (int i = 0; i < parts; i++) {
            scanf("%f", &losses[i]);
        }
        for (int i = 0; i < parts; i++) {
            mean += losses[i] / parts;
        }
        for (int i = 0; i < parts; i++) {
            squares += (losses[i] - mean) * (losses[i] - mean) / parts;
        }
        printf("k = %d: mean %.2f, spread %.2f\n", k, mean, sqrtf(squares));
        if (s == 0 || mean < best_mean) {
            best_mean = mean;
            best_k = k;
        }
    }
    printf("Choose k = %d\n", best_k);
    return 0;
}
