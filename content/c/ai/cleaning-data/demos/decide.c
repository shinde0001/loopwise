#include <stdio.h>

int main(void) {
    float degrees[4] = {30.0f, -999.0f, 400.0f, 32.0f};
    float sum = 0.0f;
    int kept = 0, left_out = 0;
    for (int i = 0; i < 4; i++) {
        if (degrees[i] < -40.0f || degrees[i] > 125.0f) {
            left_out++;
        } else {
            sum += degrees[i];
            kept++;
        }
    }
    printf("kept %d, left out %d, mean %.1f\n", kept, left_out, sum / kept);
    return 0;
}
