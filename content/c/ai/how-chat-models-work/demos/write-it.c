#include <math.h>
#include <stdio.h>

enum { NEXT = 3 };

int main(void) {
    const char *words[NEXT] = {"flooded", "opened", "is"};
    float scores[NEXT] = {3.0f, 1.0f, 2.0f};
    float temperature = 1.0f;

    float chance[NEXT];
    float total = 0.0f;
    for (int i = 0; i < NEXT; i++) {
        chance[i] = expf(scores[i] / temperature);
        total += chance[i];
    }
    for (int i = 0; i < NEXT; i++) {
        printf("%-8s %.2f\n", words[i], chance[i] / total);
    }
    return 0;
}
