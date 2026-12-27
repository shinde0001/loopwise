#include <stdio.h>
#include <string.h>

#define PLACES 3

static const char *place_names[PLACES] = {"station", "village", "airport"};

static int one_hot(const char *name, float x[PLACES]) {
    int found = 0;
    for (int i = 0; i < PLACES; i++) {
        x[i] = strcmp(name, place_names[i]) == 0 ? 1.0f : 0.0f;
        if (x[i] == 1.0f) {
            found = 1;
        }
    }
    return found;
}

int main(void) {
    const char *machines[5] = {"airport", "station", "village", "harbour", "station"};
    const float weights[PLACES] = {5.0f, 2.0f, 6.0f};

    for (int m = 0; m < 5; m++) {
        float x[PLACES];
        int known = one_hot(machines[m], x);
        float p = 0.0f;
        for (int i = 0; i < PLACES; i++) {
            p += weights[i] * x[i];
        }
        printf("%-8s -> %.0f %.0f %.0f", machines[m], x[0], x[1], x[2]);
        printf(known ? "  boxes %.0f\n" : "  unknown place, ask a person\n", p);
    }
    return 0;
}
