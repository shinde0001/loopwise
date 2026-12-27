#include <math.h>
#include <stdio.h>

#define INPUTS 25
#define HIDDEN 6
#define OUTPUTS 3
#define PICTURES 3

struct picture {
    const char *pixels;
    int label;
};

static const struct picture usual[PICTURES] = {
    {".###." "#...#" "#...#" "#...#" ".###.", 0},
    {"..#.." ".##.." "..#.." "..#.." ".###.", 1},
    {"#####" "....#" "...#." "..#.." "..#..", 7},
};
static const struct picture barred = {"####." "..#.." "####." "..#.." ".#...", 7};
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

/* A slip as a customer might write it: about 1 pixel in 10 is wrong. */
struct picture messy(const struct picture *clean, char *pixels) {
    for (int j = 0; j < INPUTS; j++) {
        int ink = clean->pixels[j] == '#';
        if (random_weight() < -0.4f) ink = !ink;
        pixels[j] = ink ? '#' : '.';
    }
    pixels[INPUTS] = '\0';
    return (struct picture){pixels, clean->label};
}

void train(int rounds, int with_bar) {
    char pixels[INPUTS + 1];
    seed = 1;
    for (int i = 0; i < HIDDEN; i++) for (int j = 0; j < INPUTS; j++) hidden_weights[i][j] = random_weight();
    for (int i = 0; i < OUTPUTS; i++) for (int j = 0; j < HIDDEN; j++) output_weights[i][j] = random_weight();
    for (int i = 0; i < HIDDEN; i++) hidden_bias[i] = 0;
    for (int i = 0; i < OUTPUTS; i++) output_bias[i] = 0;
    for (int r = 0; r < rounds; r++) {
        int bar_now = with_bar > 0 && r % (rounds / with_bar) == 0;
        for (int n = 0; n < PICTURES; n++) {
            struct picture slip = messy(bar_now && usual[n].label == 7 ? &barred : &usual[n], pixels);
            train_step(&slip, 1.0f);
        }
    }
}

int right_of(const struct picture *clean, int slips) {
    char pixels[INPUTS + 1];
    int right = 0;
    for (int s = 0; s < slips; s++) {
        struct picture slip = messy(clean, pixels);
        forward(slip.pixels);
        right += answer() == slip.label;
    }
    return right;
}

int main(void) {
    train(300, 0);
    int without = right_of(&usual[2], 900);
    int with = right_of(&barred, 100);
    printf("all sevens:    %d of 1000 right\n", without + with);
    printf("without a bar: %d of 900 right\n", without);
    printf("with a bar:    %d of 100 right\n", with);
    return 0;
}
