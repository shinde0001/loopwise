#include <stdio.h>

int calls = 0;

int ways(int notes) {
    calls = calls + 1;
    if (notes <= 1) {
        return 1;
    }
    return ways(notes - 1) + ways(notes - 2);
}

int main(void) {
    printf("%d ways, ", ways(20));
    printf("%d calls\n", calls);
    return 0;
}
