#include <stdint.h>
#include <stdio.h>

int main(void) {
    int8_t small[3] = {100, 90, 80};
    int8_t narrow = 0;
    int wide = 0;
    for (int i = 0; i < 3; i++) {
        narrow = (int8_t)(narrow + small[i]);
        wide = wide + small[i];
    }
    printf("sum in an int8_t: %d\n", narrow);
    printf("sum in an int:    %d\n", wide);
    return 0;
}
