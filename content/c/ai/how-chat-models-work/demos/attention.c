#include <math.h>
#include <stdio.h>

int main(void) {
    const char *words[3] = {"the", "river", "bank"};
    float lists[3][2] = {{0, 0}, {2, 0}, {1, 1}};
    float share[3];
    float total = 0.0f;

    for (int i = 0; i < 3; i++) {
        float score = lists[2][0] * lists[i][0] + lists[2][1] * lists[i][1];
        share[i] = expf(score);
        total += share[i];
        printf("%-5s score %.1f, e to the score %.2f\n", words[i], score, share[i]);
    }

    float mix[2] = {0.0f, 0.0f};
    for (int i = 0; i < 3; i++) {
        share[i] = share[i] / total;
        mix[0] += share[i] * lists[i][0];
        mix[1] += share[i] * lists[i][1];
        printf("%-5s share %.2f\n", words[i], share[i]);
    }
    printf("bank was (1.00, 1.00) and is now (%.2f, %.2f)\n", mix[0], mix[1]);
    return 0;
}
