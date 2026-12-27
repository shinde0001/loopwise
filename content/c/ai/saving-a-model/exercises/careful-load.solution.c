#include <stdio.h>

struct model { float mean, spread, weight, bias; };

/* Gives NULL when the model is good, or the reason why it is refused. */
const char *load(struct model *m, FILE *in) {
    int version, inputs;
    if (fscanf(in, " boxes-model %d", &version) != 1) {
        return "not a model";
    }
    if (version != 1) {
        return "wrong version";
    }
    if (fscanf(in, " inputs %d", &inputs) != 1 || inputs != 1) {
        return "wrong size";
    }
    if (fscanf(in, " scaling %f %f", &m->mean, &m->spread) != 2) {
        return "not complete";
    }
    if (fscanf(in, " line %f %f", &m->weight, &m->bias) != 2) {
        return "not complete";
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
