#include <stdio.h>

int main(void) {
    int a[3] = {120, 40, 300};
    int b[3] = {120, 40, 300};

    if (a == b) {
        printf("equal\n");
    } else {
        printf("different\n");
    }
    return 0;
}
