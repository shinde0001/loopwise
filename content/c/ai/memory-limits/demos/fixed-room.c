#include <stdint.h>
#include <stdio.h>

enum { INPUTS = 25, HIDDEN = 8, OUTPUTS = 3 };
enum { RAM_LIMIT = 1000 };

static const int8_t hidden_weights[HIDDEN][INPUTS] = {{0}};
static float x[INPUTS];
static float hidden[HIDDEN];
static float outputs[OUTPUTS];

_Static_assert(sizeof x + sizeof hidden + sizeof outputs <= RAM_LIMIT, "the working arrays do not fit");

int main(void) {
    printf("fixed for ever: %zu bytes\n", sizeof hidden_weights);
    printf("changes at work: %zu bytes of %d\n", sizeof x + sizeof hidden + sizeof outputs, RAM_LIMIT);
    return 0;
}
