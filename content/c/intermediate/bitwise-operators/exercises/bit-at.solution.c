#include <stdio.h>

int main(void) {
    unsigned status = 0;
    int position = 0;
    if (scanf("%u %d", &status, &position) != 2 || status > 255 || position < 0 || position > 7) {
        return 1;
    }
    printf("%u\n", (status >> position) & 1);
    return 0;
}
