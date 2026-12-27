#include <stdio.h>
#include <math.h>

int main(void) {
    float usual, spread, value, sum = 0;
    int n = 0;
    if (scanf("%f %f", &usual, &spread) != 2) {
        return 1;
    }
    while (scanf("%f", &value) == 1) {
        sum += value;
        n++;
    }
    if (n == 0) {
        printf("no days\n");
        return 0;
    }
    float moved = fabsf(sum / n - usual) / spread;
    printf("moved %.2f, %s\n", moved, moved > 1 ? "strange" : "usual");
    return 0;
}
