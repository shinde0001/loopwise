#include <stdio.h>
#include <math.h>

int main(void) {
    float degrees[4] = {30.0f, NAN, 32.0f, 31.0f};
    float sum = 0.0f, sum_known = 0.0f;
    int found_with_equals = 0, known = 0;
    for (int i = 0; i < 4; i++) {
        sum += degrees[i];
        if (degrees[i] == NAN) {
            found_with_equals++;
        }
        if (!isnan(degrees[i])) {
            sum_known += degrees[i];
            known++;
        }
    }
    printf("is the sum of all still a number? %s\n", isnan(sum) ? "no" : "yes");
    printf("missing values found with ==: %d\n", found_with_equals);
    printf("missing values found with isnan: %d\n", 4 - known);
    printf("mean of the known: %.1f\n", sum_known / known);
    return 0;
}
