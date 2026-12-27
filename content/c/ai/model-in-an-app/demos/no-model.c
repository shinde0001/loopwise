#include <stdio.h>
#include <stdbool.h>

struct model { int version; float weight, bias; };

bool load(struct model *m, const char *name) {
    FILE *in = fopen(name, "r");
    if (in == NULL) {
        return false;
    }
    int got = fscanf(in, "%d %f %f", &m->version, &m->weight, &m->bias);
    fclose(in);
    return got == 3 && m->version == 1;
}

int main(void) {
    struct model m;
    bool ready = load(&m, "not-there.model");
    for (int day = 1; day <= 2; day++) {
        if (ready) {
            printf("day %d: order %.0f boxes\n", day, m.weight * 3 + m.bias);
        } else {
            printf("day %d: no model, the form goes to a person\n", day);
        }
    }
    return 0;
}
