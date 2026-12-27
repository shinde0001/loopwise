#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdbool.h>

struct model { int version; float mean, spread, weight, bias, lowest, highest; };

bool prepare(const struct model *m, const char *text, float *x) {
    char *end;
    float customers = strtof(text, &end);
    if (end == text || *end != '\0') {
        return false;
    }
    *x = (customers - m->mean) / m->spread;
    return customers >= m->lowest && customers <= m->highest;
}

float predict(const struct model *m, float x) {
    return m->weight * x + m->bias;
}

int main(void) {
    const struct model m = {1, 250, 100, 2, 6, 100, 400};
    char text[40];
    int asked = 0, refused = 0;
    printf("Customers expected, one number per line:\n");
    while (fgets(text, sizeof text, stdin) != NULL) {
        text[strcspn(text, "\n")] = '\0';
        float x;
        asked++;
        if (prepare(&m, text, &x)) {
            printf("order %.1f boxes\n", predict(&m, x));
        } else {
            refused++;
            printf("a person decides\n");
        }
    }
    printf("asked %d, refused %d\n", asked, refused);
    return 0;
}
