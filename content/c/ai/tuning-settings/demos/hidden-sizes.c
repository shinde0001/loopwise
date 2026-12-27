#include <math.h>
#include <stdio.h>

#define INPUTS 25
#define MOST 8
#define OUTPUTS 3
#define SLIPS 60

static const char *shapes[OUTPUTS] = {
    ".###." "#...#" "#...#" "#...#" ".###.",
    "..#.." ".##.." "..#.." "..#.." ".###.",
    "#####" "....#" "...#." "..#.." "..#..",
};
struct slip { float x[INPUTS]; int label; };
static const int labels[OUTPUTS] = {0, 1, 7};

static int hidden_count;    /* the setting: how many of the MOST places are used */
static float hidden_weights[MOST][INPUTS], hidden_bias[MOST];
static float output_weights[OUTPUTS][MOST], output_bias[OUTPUTS];
static float hidden[MOST], p[OUTPUTS];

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

void forward(const float *x) {
    for (int i = 0; i < hidden_count; i++) hidden[i] = neuron(hidden_weights[i], hidden_bias[i], x, INPUTS);
    for (int i = 0; i < OUTPUTS; i++) p[i] = neuron(output_weights[i], output_bias[i], hidden, hidden_count);
}

void move(float *weights, float *bias, const float *inputs, int n, float step) {
    for (int j = 0; j < n; j++) weights[j] -= step * inputs[j];
    *bias -= step;
}

void train_step(const struct slip *slip, float rate) {
    float output_blame[OUTPUTS], hidden_blame[MOST];
    forward(slip->x);
    for (int i = 0; i < OUTPUTS; i++) {
        float y = labels[i] == slip->label ? 1.0f : 0.0f;
        output_blame[i] = 2 * (p[i] - y) / OUTPUTS * p[i] * (1 - p[i]);
    }
    for (int j = 0; j < hidden_count; j++) {
        float sum = 0.0f;
        for (int i = 0; i < OUTPUTS; i++) sum += output_blame[i] * output_weights[i][j];
        hidden_blame[j] = sum * hidden[j] * (1 - hidden[j]);
    }
    for (int i = 0; i < OUTPUTS; i++) move(output_weights[i], &output_bias[i], hidden, hidden_count, rate * output_blame[i]);
    for (int i = 0; i < hidden_count; i++) move(hidden_weights[i], &hidden_bias[i], slip->x, INPUTS, rate * hidden_blame[i]);
}

int answer(void) {
    int best = 0;
    for (int i = 1; i < OUTPUTS; i++) if (p[i] > p[best]) best = i;
    return labels[best];
}

/* A practice slip: one of the three shapes, and about 1 pixel in 5 is wrong. */
struct slip make_slip(int place) {
    struct slip s = {.label = labels[place]};
    for (int j = 0; j < INPUTS; j++) {
        s.x[j] = shapes[place][j] == '#';
        if (random_weight() < -0.3f) s.x[j] = 1 - s.x[j];
    }
    return s;
}

void train(const struct slip *slips, int epochs, float rate) {
    seed = 1;
    for (int i = 0; i < hidden_count; i++) for (int j = 0; j < INPUTS; j++) hidden_weights[i][j] = random_weight();
    for (int i = 0; i < OUTPUTS; i++) for (int j = 0; j < hidden_count; j++) output_weights[i][j] = random_weight();
    for (int i = 0; i < hidden_count; i++) hidden_bias[i] = 0;
    for (int i = 0; i < OUTPUTS; i++) output_bias[i] = 0;
    for (int epoch = 0; epoch < epochs; epoch++) {
        for (int n = 0; n < SLIPS; n++) train_step(&slips[n], rate);
    }
}

int count_right(const struct slip *slips) {
    int right = 0;
    for (int n = 0; n < SLIPS; n++) {
        forward(slips[n].x);
        right += answer() == slips[n].label;
    }
    return right;
}

int main(void) {
    static struct slip training[SLIPS], validation[SLIPS], test[SLIPS];
    for (int n = 0; n < SLIPS; n++) training[n] = make_slip(n % OUTPUTS);
    for (int n = 0; n < SLIPS; n++) validation[n] = make_slip(n % OUTPUTS);
    for (int n = 0; n < SLIPS; n++) test[n] = make_slip(n % OUTPUTS);

    const int sizes[] = {1, 2, 4, 6, 8};
    int best = -1, chosen = 0;
    for (int s = 0; s < 5; s++) {
        hidden_count = sizes[s];
        train(training, 200, 1.0f);
        int v = count_right(validation);
        printf("%d hidden: training %d of 60, validation %d of 60\n", hidden_count, count_right(training), v);
        if (v > best) {
            best = v;
            chosen = hidden_count;
        }
    }
    hidden_count = chosen;
    train(training, 200, 1.0f);
    printf("chosen: %d hidden, test %d of 60\n", chosen, count_right(test));
    return 0;
}
