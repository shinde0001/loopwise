#include <stdio.h>

int larger(int a, int b);
double average(int a, int b);
void show_result(int largest, double mean);

int main(void) {
    int a = 0;
    int b = 0;
    scanf("%d %d", &a, &b);
    show_result(larger(a, b), average(a, b));
    return 0;
}

int larger(int a, int b) {
    if (a > b) {
        return a;
    }
    return b;
}

double average(int a, int b) {
    return (a + b) / 2.0;
}

void show_result(int largest, double mean) {
    printf("Larger: %d, average: %.1f\n", largest, mean);
}
