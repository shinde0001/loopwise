#include <stdio.h>
#include <math.h>

int main(void) {
    const char *names[3] = {"station", "village", "airport"};
    const float code[3] = {1.0f, 2.0f, 3.0f};
    const float one_hot[3][3] = {{1, 0, 0}, {0, 1, 0}, {0, 0, 1}};
    for (int a = 0; a < 3; a++) {
        for (int b = a + 1; b < 3; b++) {
            float apart = 0.0f;
            for (int i = 0; i < 3; i++) {
                apart += fabsf(one_hot[a][i] - one_hot[b][i]);
            }
            printf("%s and %s: one number %.0f apart, one-hot %.0f apart\n",
                   names[a], names[b], fabsf(code[a] - code[b]), apart);
        }
    }
    return 0;
}
