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
        for (int a = 0; a < n; a++) {
            for (int b = a + 1; b < n; b++) {
                if (x[a][c] == x[b][c] && y[a] != y[b]) {
                    gives_away = 0;
                }
            }
        }
        printf("%s: %s\n", names[c], gives_away ? "check it" : "fine");
    }
    return 0;
}
