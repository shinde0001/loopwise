#include <stdio.h>

int mistakes(const int x[], const int y[], int n, int cut) {
    int wrong = 0;
    for (int i = 0; i < n; i++) {
        int p = x[i] < cut ? 1 : 0;
        if (p != y[i]) wrong++;
    }
    return wrong;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1 || n < 1 || n > 50) return 1;
    int x[50], y[50];
    for (int i = 0; i < n; i++) {
        if (scanf("%d %d", &x[i], &y[i]) != 2) return 1;
    }
    int best = 1;
    for (int cut = 2; cut <= 25; cut++) {
        if (mistakes(x, y, n, cut) < mistakes(x, y, n, best)) best = cut;
    }
    printf("cut %d, %d wrong\n", best, mistakes(x, y, n, best));
    return 0;
}
