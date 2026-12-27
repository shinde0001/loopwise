#include <math.h>
#include <stdbool.h>
#include <stdio.h>
#include <string.h>

#define INPUTS 25
#define HIDDEN 6
#define OUTPUTS 3
#define PICTURES 6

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

bool prepare(const char *pixels) {
    if (strlen(pixels) != INPUTS || strspn(pixels, "#.") != INPUTS) {
        return false;
    }
    for (int j = 0; j < INPUTS; j++) x[j] = pixels[j] == '#' ? 1.0f : 0.0f;
    return true;
}

void forward(void) {
    for (int i = 0; i < HIDDEN; i++) hidden[i] = neuron(hidden_weights[i], hidden_bias[i], x, INPUTS);
    for (int i = 0; i < OUTPUTS; i++) p[i] = neuron(output_weights[i], output_bias[i], hidden, HIDDEN);
}

void move(float *weights, float *bias, const float *inputs, int n, float step) {
    for (int j = 0; j < n; j++) weights[j] -= step * inputs[j];
    *bias -= step;
}

void train_step(const struct picture *picture, float rate) {
    float output_blame[OUTPUTS], hidden_blame[HIDDEN];
    if (!prepare(picture->pixels)) return;
    forward();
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

int biggest(void) {
    int best = 0;
    for (int i = 1; i < OUTPUTS; i++) if (p[i] > p[best]) best = i;
    return best;
}

void train(int epochs, float rate) {
    for (int i = 0; i < HIDDEN; i++) for (int j = 0; j < INPUTS; j++) hidden_weights[i][j] = random_weight();
    for (int i = 0; i < OUTPUTS; i++) for (int j = 0; j < HIDDEN; j++) output_weights[i][j] = random_weight();
    for (int epoch = 0; epoch < epochs; epoch++) {
        for (int n = 0; n < PICTURES; n++) train_step(&pictures[n], rate);
    }
}

void read_slip(const char *pixels, float threshold) {
    if (!prepare(pixels)) {
        printf("not a picture of 5 by 5: a person looks at it\n");
        return;
    }
    forward();
    int best = biggest();
    printf("0: %.2f  1: %.2f  7: %.2f  ", p[0], p[1], p[2]);
    if (p[best] >= threshold) {
        printf("read as %d\n", labels[best]);
    } else {
        printf("not sure: a person looks at it\n");
    }
}

int main(void) {
    train(200, 1.0f);
    read_slip("####." "....#" "...#." "..#.." "..#..", 0.80f);
    read_slip(".#..." "##..." ".#..." ".#..." "###..", 0.80f);
    read_slip(".###." "#...#" "#...#" "#...", 0.80f);
    return 0;
}
