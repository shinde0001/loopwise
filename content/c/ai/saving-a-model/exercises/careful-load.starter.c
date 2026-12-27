#include <stdio.h>

struct model { float mean, spread, weight, bias; };

/* Gives NULL when the model is good, or the reason why it is refused. */
const char *load(struct model *m, FILE *in) {
    int version, inputs;
    /* This believes everything. Check each result, the version and the size. */
    int got = fscanf(in, " boxes-model %d", &version);
    got += fscanf(in, " inputs %d", &inputs);
    got += fscanf(in, " scaling %f %f", &m->mean, &m->spread);
    got += fscanf(in, " line %f %f", &m->weight, &m->bias);
    if (got == 0) {
        return "not a model";
    }
    return NULL;
}

int main(void) {
    struct model m = {0, 1, 0, 0};
    const char *problem = load(&m, stdin);
    if (problem != NULL) {
        printf("refused: %s\n", problem);
        return 0;
    }
    printf("300 customers: %.1f boxes\n", m.weight * (300 - m.mean) / m.spread + m.bias);
    return 0;
}
