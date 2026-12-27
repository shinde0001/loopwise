#include <stdio.h>

#define LOWEST  -40.0f
#define HIGHEST 125.0f

int main(void) {
    float raw[] = {29.5f, 30.5f, -999.0f, 31.0f, 305.0f, 30.0f, 68.0f};
    int n = sizeof raw / sizeof raw[0];
    float sum = 0.0f;
    int kept = 0;

    for (int i = 0; i < n; i++) {
        if (raw[i] < LOWEST || raw[i] > HIGHEST) {
            printf("%7.1f  left out\n", raw[i]);
            continue;
        }
        printf("%7.1f  kept%s\n", raw[i], raw[i] > 50.0f ? ", but ask about it" : "");
        sum += raw[i];
        kept++;
    }
    printf("kept %d of %d, mean %.1f\n", kept, n, sum / kept);
    return 0;
}
