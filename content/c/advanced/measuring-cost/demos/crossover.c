#include <stdio.h>

long steps_a(int n) {
    long steps = 0;
    for (int i = 0; i < n; i++) {
        for (int k = 0; k < 100; k++) {
            steps++;
        }
    }
    return steps;
}

long steps_b(int n) {
    long steps = 0;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            steps++;
        }
    }
    return steps;
}

int main(void) {
    int sizes[3] = {50, 100, 500};
    for (int s = 0; s < 3; s++) {
        printf("n = %3d: A %6ld steps, B %6ld steps\n", sizes[s], steps_a(sizes[s]), steps_b(sizes[s]));
    }
    return 0;
}
