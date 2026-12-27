#include <math.h>
#include <stdio.h>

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

int main(void) {
    enum { SLIPS = 300 };
    static float sure[SLIPS];
    static int right[SLIPS];
    train(200, 1.0f);
    for (int s = 0; s < SLIPS; s++) {
        const struct picture *clean = &pictures[s % PICTURES];
        char messy[INPUTS + 1] = "";
        for (int j = 0; j < INPUTS; j++) {
            int ink = clean->pixels[j] == '#';
            if (random_weight() < -0.3f) ink = !ink;
            messy[j] = ink ? '#' : '.';
        }
        forward(messy);
        right[s] = answer() == clean->label;
        for (int i = 0; i < OUTPUTS; i++) if (p[i] > sure[s]) sure[s] = p[i];
    }
    const float thresholds[] = {0.0f, 0.5f, 0.7f, 0.9f};
    printf("threshold  automatic  wrong  to a person\n");
    for (int t = 0; t < 4; t++) {
        int automatic = 0, wrong = 0;
        for (int s = 0; s < SLIPS; s++) {
            if (sure[s] >= thresholds[t]) {
                automatic++;
                wrong += !right[s];
            }
        }
        printf("     %.2f  %9d  %5d  %11d\n", thresholds[t], automatic, wrong, SLIPS - automatic);
    }
    return 0;
}
