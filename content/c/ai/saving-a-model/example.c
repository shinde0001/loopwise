#include <math.h>
#include <stdbool.h>
#include <stdio.h>

#define INPUTS 25
#define HIDDEN 6
#define OUTPUTS 3
#define PICTURES 6
#define PARAMETERS (HIDDEN * INPUTS + HIDDEN + OUTPUTS * HIDDEN + OUTPUTS)
#define VERSION 1
#define TABLES 4

struct picture {
    const char *pixels;
    int label;
};

static const struct picture pictures[PICTURES] = {
    {".###." "#...#" "#...#" "#...#" ".###.", 0},
    {"..#.." ".##.." "..#.." "..#.." ".###.", 1},
    {"#####" "....#" "...#." "..#.." "..#..", 7},
    {".##.." "#..#." "#..#." "#..#." ".##..", 0},
    {"..#.." "..#.." "..#.." "..#.." ".###.", 1},
    {"####." "...#." "..#.." ".#..." ".#...", 7},
};
static const int labels[OUTPUTS] = {0, 1, 7};

static float hidden_weights[HIDDEN][INPUTS], hidden_bias[HIDDEN];
static float output_weights[OUTPUTS][HIDDEN], output_bias[OUTPUTS];
static float x[INPUTS], hidden[HIDDEN], p[OUTPUTS];

static unsigned seed = 1;
float random_weight(void) {
    seed = seed * 1103515245u + 12345u;
    return ((seed >> 16) & 0x7fff) / 32768.0f - 0.5f;
}

float neuron(const float *weights, float bias, const float *inputs, int n) {
    float z = bias;
    for (int j = 0; j < n; j++) z += weights[j] * inputs[j];
    return 1.0f / (1.0f + expf(-z));
}

void forward(const char *pixels) {
    for (int j = 0; j < INPUTS; j++) x[j] = pixels[j] == '#' ? 1.0f : 0.0f;
    for (int i = 0; i < HIDDEN; i++) hidden[i] = neuron(hidden_weights[i], hidden_bias[i], x, INPUTS);
    for (int i = 0; i < OUTPUTS; i++) p[i] = neuron(output_weights[i], output_bias[i], hidden, HIDDEN);
}

void move(float *weights, float *bias, const float *inputs, int n, float step) {
    for (int j = 0; j < n; j++) weights[j] -= step * inputs[j];
    *bias -= step;
}

void train_step(const struct picture *picture, float rate) {
    float output_blame[OUTPUTS], hidden_blame[HIDDEN];
    forward(picture->pixels);
    for (int i = 0; i < OUTPUTS; i++) {
        float y = labels[i] == picture->label ? 1.0f : 0.0f;
        output_blame[i] = 2 * (p[i] - y) / OUTPUTS * p[i] * (1 - p[i]);
    }
    for (int j = 0; j < HIDDEN; j++) {
        float sum = 0.0f;
        for (int i = 0; i < OUTPUTS; i++) sum += output_blame[i] * output_weights[i][j];
        hidden_blame[j] = sum * hidden[j] * (1 - hidden[j]);
    }
    for (int i = 0; i < OUTPUTS; i++) move(output_weights[i], &output_bias[i], hidden, HIDDEN, rate * output_blame[i]);
    for (int i = 0; i < HIDDEN; i++) move(hidden_weights[i], &hidden_bias[i], x, INPUTS, rate * hidden_blame[i]);
}

int answer(void) {
    int best = 0;
    for (int i = 1; i < OUTPUTS; i++) if (p[i] > p[best]) best = i;
    return labels[best];
}

void train(int epochs, float rate) {
    for (int i = 0; i < HIDDEN; i++) for (int j = 0; j < INPUTS; j++) hidden_weights[i][j] = random_weight();
    for (int i = 0; i < OUTPUTS; i++) for (int j = 0; j < HIDDEN; j++) output_weights[i][j] = random_weight();
    for (int epoch = 0; epoch < epochs; epoch++) {
        for (int n = 0; n < PICTURES; n++) train_step(&pictures[n], rate);
    }
}

struct table { float *numbers; int count; };
static const struct table tables[TABLES] = {
    {&hidden_weights[0][0], HIDDEN * INPUTS}, {hidden_bias, HIDDEN},
    {&output_weights[0][0], OUTPUTS * HIDDEN}, {output_bias, OUTPUTS},
};

bool save(const char *name) {
    FILE *out = fopen(name, "w");
    if (out == NULL) {
        return false;
    }
    fprintf(out, "digit-network %d\n", VERSION);
    fprintf(out, "sizes %d %d %d\n", INPUTS, HIDDEN, OUTPUTS);
    fprintf(out, "labels %d %d %d\n", labels[0], labels[1], labels[2]);
    for (int t = 0; t < TABLES; t++) {
        for (int i = 0; i < tables[t].count; i++) {
            fprintf(out, "%.9g\n", tables[t].numbers[i]);
        }
    }
    bool written = !ferror(out);
    return fclose(out) == 0 && written;
}

const char *load(const char *name) {
    float fresh[PARAMETERS];
    int version, inputs, hidden_count, outputs, l[OUTPUTS], n = 0;
    const char *problem = NULL;
    FILE *in = fopen(name, "r");
    if (in == NULL) {
        return "the file cannot be opened";
    }
    if (fscanf(in, "digit-network %d", &version) != 1) {
        problem = "this is not a network file";
    } else if (version != VERSION) {
        problem = "wrong version";
    } else if (fscanf(in, " sizes %d %d %d", &inputs, &hidden_count, &outputs) != 3
               || inputs != INPUTS || hidden_count != HIDDEN || outputs != OUTPUTS) {
        problem = "wrong sizes";
    } else if (fscanf(in, " labels %d %d %d", &l[0], &l[1], &l[2]) != 3
               || l[0] != labels[0] || l[1] != labels[1] || l[2] != labels[2]) {
        problem = "wrong labels";
    }
    while (problem == NULL && n < PARAMETERS && fscanf(in, "%f", &fresh[n]) == 1) {
        n++;
    }
    fclose(in);
    if (problem == NULL && n < PARAMETERS) {
        problem = "numbers are missing";
    }
    if (problem != NULL) {
        return problem;
    }
    n = 0;
    for (int t = 0; t < TABLES; t++) {
        for (int i = 0; i < tables[t].count; i++) {
            tables[t].numbers[i] = fresh[n++];
        }
    }
    return NULL;
}

void ask(const char *moment) {
    forward("####." "....#" "...#." "..#.." "..#..");
    printf("%s 0: %.6f  1: %.6f  7: %.6f\n", moment, p[0], p[1], p[2]);
}

int main(void) {
    train(200, 1.0f);
    ask("trained:  ");
    if (!save("digits.model")) {
        printf("saving failed\n");
        return 1;
    }
    for (int t = 0; t < TABLES; t++) {
        for (int i = 0; i < tables[t].count; i++) {
            tables[t].numbers[i] = 0;
        }
    }
    ask("forgotten:");
    const char *problem = load("digits.model");
    if (problem != NULL) {
        printf("not loaded: %s\n", problem);
        return 1;
    }
    ask("loaded:   ");
    printf("%d numbers came back\n", PARAMETERS);
    return 0;
}
