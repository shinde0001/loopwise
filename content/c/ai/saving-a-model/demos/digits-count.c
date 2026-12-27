#include <stdio.h>
#include <stdlib.h>

int main(void) {
    float weight = 1.98765432f;
    const int digits[] = {2, 4, 6, 9};
    for (int i = 0; i < 4; i++) {
        char text[40];
        snprintf(text, sizeof text, "%.*g", digits[i], weight);
        float back = strtof(text, NULL);
        printf("%d digits: %-11s %s\n", digits[i], text, back == weight ? "the same float" : "another float");
    }
    return 0;
}
