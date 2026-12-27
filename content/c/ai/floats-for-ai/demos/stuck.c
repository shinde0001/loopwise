#include <stdio.h>

int main(void) {
    float total = 16777214.0f;
    int seen = 0;
    for (int i = 0; i < 5; i++) {
        total += 1.0f;
        seen = (int)total;
        printf("%d\n", seen);
    }
    return 0;
}
