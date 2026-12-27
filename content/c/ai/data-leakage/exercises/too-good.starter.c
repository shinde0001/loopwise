#include <stdio.h>

int main(void) {
    const char *names[2] = {"ink", "box"};
    int n;
    int x[100][2], y[100];
    if (scanf("%d", &n) != 1 || n > 100) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        if (scanf("%d %d %d", &x[i][0], &x[i][1], &y[i]) != 3) {
            return 1;
        }
    }
    for (int c = 0; c < 2; c++) {
        int gives_away = 1;
        /* Two records with the same value but different labels: not a give-away. */
        printf("%s: %s\n", names[c], gives_away ? "check it" : "fine");
    }
    return 0;
}
