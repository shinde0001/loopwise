#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

struct model { int version; float mean, spread, weight, bias, lowest, highest; };
enum decision { ORDER, ASK_PERSON };

bool load(struct model *m, const char *name) {
    FILE *in = fopen(name, "r");
    if (in == NULL) {
        return false;
    }
    int got = fscanf(in, "boxes-model %d %f %f %f %f %f %f", &m->version,
                     &m->mean, &m->spread, &m->weight, &m->bias, &m->lowest, &m->highest);
    fclose(in);
    return got == 7 && m->version == 1 && m->spread > 0;
}

bool prepare(const struct model *m, const char *text, float *customers, float *x) {
    char *end;
    *customers = strtof(text, &end);
    if (end == text || *end != '\0') {
        return false;
    }
    *x = (*customers - m->mean) / m->spread;
    return *customers >= m->lowest && *customers <= m->highest;
}

float predict(const struct model *m, float x) {
    return m->weight * x + m->bias;
}

enum decision decide(float boxes) {
    return boxes >= 0 && boxes <= 12 ? ORDER : ASK_PERSON;
}

void handle(const struct model *m, const char *text, FILE *log) {
    float customers, x;
    if (!prepare(m, text, &customers, &x)) {
        printf("A person decides.\n");
        fprintf(log, "model %d, input \"%s\", refused\n", m->version, text);
        return;
    }
    float boxes = predict(m, x);
    if (decide(boxes) == ORDER) {
        printf("Order %.0f boxes.\n", boxes);
        fprintf(log, "model %d, input \"%s\", p %.2f, order\n", m->version, text, boxes);
    } else {
        printf("A person decides.\n");
        fprintf(log, "model %d, input \"%s\", p %.2f, person\n", m->version, text, boxes);
    }
}

int main(void) {
    FILE *file = fopen("boxes.model", "w");
    if (file == NULL) {
        return 1;
    }
    fprintf(file, "boxes-model 1\n250 100\n2 6\n100 400\n");
    fclose(file);

    struct model m;
    if (!load(&m, "boxes.model")) {
        printf("No model today. A person decides.\n");
        return 1;
    }
    FILE *log = fopen("app.log", "w+");
    if (log == NULL) {
        return 1;
    }
    const char *requests[] = {"300", "3OO", "4000"};
    for (int i = 0; i < 3; i++) {
        handle(&m, requests[i], log);
    }

    printf("--- the log ---\n");
    rewind(log);
    char line[120];
    while (fgets(line, sizeof line, log) != NULL) {
        printf("%s", line);
    }
    fclose(log);
    return 0;
}
