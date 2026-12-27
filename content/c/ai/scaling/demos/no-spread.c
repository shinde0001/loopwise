#include <stdio.h>
#include <math.h>

static float scale(float value, float mean, float spread) {
    return spread > 0.0f ? (value - mean) / spread : 0.0f;
}

int main(void) {
    /* Every training value was 7, so the mean is 7 and the spread is 0. */
    float mean = 7.0f, spread = 0.0f;
    float careless = (7.0f - mean) / spread;
    printf("0 divided by 0 is a number: %s\n", isnan(careless) ? "no" : "yes");
    printf("with a check: %.1f\n", scale(7.0f, mean, spread));
    return 0;
}
